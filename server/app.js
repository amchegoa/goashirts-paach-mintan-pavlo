import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import {
  bestRuns,
  claimPlayer,
  findPlayer,
  findSubscriber,
  findUsername,
  listSubscribers,
  openStore,
  saveRun,
} from "./db.js";
import { loadSecret, signToken, timingOk, verifyToken } from "./token.js";
import { formatIstDay, istDateString, istWeekStart, mondayOnOrBefore } from "../shared/time.js";
import { COURSE_MM, SIM_VERSION, TIME_BUDGET, replay, seedFromIstDate } from "../shared/sim.js";
import { cleanEmail, cleanTown, cleanUsername } from "../shared/names.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const FRAME_ANCESTORS = "frame-ancestors 'self' https://goashirts.com https://*.goashirts.com";

function createLimiter() {
  const buckets = new Map();
  return {
    hit(key, windowMs, max) {
      const now = Date.now();
      const kept = (buckets.get(key) || []).filter((stamp) => now - stamp < windowMs);
      if (kept.length >= max) {
        buckets.set(key, kept);
        return false;
      }
      kept.push(now);
      buckets.set(key, kept);
      return true;
    },
  };
}

function cleanPlayer(value) {
  const id = String(value ?? "").trim().toLowerCase();
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id) ? id : "";
}

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length) return forwarded.split(",")[0].trim().slice(0, 80);
  return req.socket?.remoteAddress || "local";
}

function ipHash(req, secret) {
  return crypto.createHash("sha256").update(`${clientIp(req)}|${secret}`).digest("hex").slice(0, 24);
}

function csvCell(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function adminKeyOk(req, expected) {
  if (!expected) return false;
  const header = req.headers["x-admin-key"];
  const query = typeof req.query.key === "string" ? req.query.key : "";
  const given = typeof header === "string" && header ? header : query;
  if (!given) return false;
  const left = Buffer.from(given);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

async function boardPayload(store, period, istDate, istWeek, playerId) {
  const rows = await bestRuns(store, period, istDate, istWeek);
  const entries = rows.slice(0, 20).map((row, index) => ({
    rank: index + 1,
    nickname: row.nickname,
    town: row.town,
    score: Number(row.score),
    finishMs: Number(row.finish_ms),
    finishState: row.finish_state,
    maxCombo: Number(row.max_combo),
    you: !!playerId && row.player_id === playerId,
  }));
  let you = null;
  const index = playerId ? rows.findIndex((row) => row.player_id === playerId) : -1;
  if (index >= 0) {
    const ahead = index > 0 ? rows[index - 1] : null;
    you = {
      rank: index + 1,
      score: Number(rows[index].score),
      finishMs: Number(rows[index].finish_ms),
      behind: ahead ? Number(ahead.score) - Number(rows[index].score) : 0,
      aheadRank: ahead ? index : null,
      aheadName: ahead ? ahead.nickname : "",
      total: rows.length,
    };
  }
  const reset = period === "daily" ? "Resets midnight IST" : period === "weekly" ? "Resets Monday IST" : "All-time";
  return {
    period,
    istDate,
    istWeek,
    label: formatIstDay(istDate),
    weekLabel: formatIstDay(istWeek),
    reset,
    entries,
    you,
    empty: rows.length === 0,
  };
}

function eventsOk(events) {
  if (!Array.isArray(events) || events.length > 8000) return false;
  let last = -1;
  for (const event of events) {
    if (!event || !Number.isInteger(event.f) || !Number.isInteger(event.v)) return false;
    if (event.f < last || event.f < 0 || event.f > 20000) return false;
    if (event.v < 0 || event.v > 31) return false;
    last = event.f;
  }
  return true;
}

async function usernameState(store, username, playerId) {
  const cleaned = cleanUsername(username);
  if (!cleaned) return { username: "", available: false, reason: "invalid" };
  const owner = await findUsername(store, cleaned.toLowerCase());
  if (!owner || (playerId && owner.player_id === playerId)) {
    return { username: cleaned, available: true, reason: "" };
  }
  return { username: cleaned, available: false, reason: "taken" };
}

export async function createApp(options = {}) {
  const secret = options.secret || loadSecret(path.join(root, "data", "secret.txt"));
  const store = await openStore({
    dbPath: options.dbPath || path.join(root, "data", "pavlo.sqlite"),
    databaseUrl: options.databaseUrl,
  });
  const relaxTiming = !!options.relaxTiming;
  const adminKey = options.adminKey ?? process.env.ADMIN_EXPORT_KEY ?? "";
  const limits = {
    startPerMin: 30,
    submitPer10Min: 80,
    playerPer10Min: 30,
    claimPer10Min: 40,
    checkPerMin: 60,
    ...(options.limits || {}),
  };
  const limiter = createLimiter();
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "160kb" }));

  app.use((req, res, next) => {
    res.setHeader(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self'",
        "font-src 'self'",
        "img-src 'self' data: blob:",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        FRAME_ANCESTORS,
      ].join("; "),
    );
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.removeHeader("X-Frame-Options");
    res.setHeader("Cache-Control", req.path.startsWith("/api/") ? "no-store" : "no-cache");
    next();
  });

  app.get("/api/health", (_req, res) => {
    const istDate = istDateString();
    res.json({
      ok: true,
      simVersion: SIM_VERSION,
      db: store.kind,
      istDate,
      istWeek: istWeekStart(),
      label: formatIstDay(istDate),
    });
  });

  app.get("/api/players/check-username", async (req, res) => {
    const ip = ipHash(req, secret);
    if (!limiter.hit(`chk:${ip}`, 60_000, limits.checkPerMin)) return res.status(429).json({ error: "rate" });
    const playerId = cleanPlayer(req.query.playerId);
    const state = await usernameState(store, req.query.username, playerId);
    res.json(state);
  });

  app.get("/api/players/me", async (req, res) => {
    const playerId = cleanPlayer(req.query.playerId);
    if (!playerId) return res.status(400).json({ error: "player" });
    const player = await findPlayer(store, playerId);
    if (!player) return res.json({ username: "", town: "", email: "" });
    res.json({ username: player.username, town: player.town, email: player.email ? "saved" : "" });
  });

  app.post("/api/players/claim", async (req, res) => {
    const body = req.body || {};
    const playerId = cleanPlayer(body.playerId);
    const username = cleanUsername(body.username);
    const town = cleanTown(body.town);
    const wantsEmail = body.optIn === true;
    const email = wantsEmail ? cleanEmail(body.email) : "";
    if (!playerId || !username) return res.status(400).json({ error: "player" });
    if (wantsEmail && !email) return res.status(400).json({ error: "email" });
    const ip = ipHash(req, secret);
    if (!limiter.hit(`clm:${ip}`, 600_000, limits.claimPer10Min)) return res.status(429).json({ error: "rate" });

    let claimedName = username;
    if (email) {
      const prior = await findSubscriber(store, email);
      if (prior && prior.username) claimedName = prior.username;
    }
    const state = await usernameState(store, claimedName, playerId);
    if (!state.available) return res.status(409).json({ error: "taken", username: state.username });

    const existing = await findPlayer(store, playerId);
    await claimPlayer(store, {
      playerId,
      username: state.username,
      usernameKey: state.username.toLowerCase(),
      town: town || existing?.town || "",
      email: email || existing?.email || "",
      updatedAt: Date.now(),
    });
    res.json({ ok: true, username: state.username, town: town || existing?.town || "" });
  });

  app.post("/api/runs/start", (req, res) => {
    const playerId = cleanPlayer(req.body?.playerId);
    if (!playerId) return res.status(400).json({ error: "player" });
    const ip = ipHash(req, secret);
    if (!limiter.hit(`start:${ip}`, 60_000, limits.startPerMin)) return res.status(429).json({ error: "rate" });
    const istDate = istDateString();
    const istWeek = mondayOnOrBefore(istDate);
    const startedAt = Date.now();
    const payload = {
      jti: crypto.randomBytes(16).toString("hex"),
      seed: seedFromIstDate(istDate),
      istDate,
      istWeek,
      startedAt,
      exp: startedAt + 240_000,
      v: SIM_VERSION,
    };
    res.json({
      token: signToken(secret, payload),
      seed: payload.seed,
      istDate,
      istWeek,
      startedAt,
      simVersion: SIM_VERSION,
      courseLength: COURSE_MM,
      timeBudget: TIME_BUDGET,
    });
  });

  app.post("/api/runs/submit", async (req, res) => {
    const body = req.body || {};
    const playerId = cleanPlayer(body.playerId);
    const username = cleanUsername(body.username || body.nickname);
    const town = cleanTown(body.town);
    if (!playerId || !username) return res.status(400).json({ error: "player" });
    const token = verifyToken(secret, body.token);
    if (!token || token.v !== SIM_VERSION || !Number.isInteger(token.seed)) {
      return res.status(401).json({ error: "bad token" });
    }
    if (!eventsOk(body.events)) return res.status(400).json({ error: "events" });
    const ip = ipHash(req, secret);
    if (!limiter.hit(`sub:${ip}`, 600_000, limits.submitPer10Min)) return res.status(429).json({ error: "rate" });
    if (!limiter.hit(`ply:${playerId}`, 600_000, limits.playerPer10Min)) return res.status(429).json({ error: "rate" });

    const state = await usernameState(store, username, playerId);
    if (!state.available) return res.status(409).json({ error: "taken" });

    const replayed = replay(token.seed, body.events).result;
    const now = Date.now();
    if (!timingOk({ now, startedAt: token.startedAt, exp: token.exp, finishMs: replayed.finishMs, relax: relaxTiming })) {
      return res.status(422).json({ error: "timing" });
    }
    if (replayed.score < 0 || replayed.score > 200000 || replayed.finishMs < 2000 || replayed.finishMs > 160000) {
      return res.status(422).json({ error: "bounds" });
    }
    const claimedOk =
      body.score === replayed.score &&
      body.finishMs === replayed.finishMs &&
      body.distance === replayed.distance &&
      body.maxCombo === replayed.maxCombo &&
      body.finishState === replayed.finishState;
    if (!claimedOk) return res.status(422).json({ error: "mismatch" });

    const existing = await findPlayer(store, playerId);
    try {
      await claimPlayer(store, {
        playerId,
        username: state.username,
        usernameKey: state.username.toLowerCase(),
        town: town || existing?.town || "",
        email: existing?.email || "",
        updatedAt: now,
      });
    } catch (error) {
      const message = String(error?.message || error);
      if (message.includes("UNIQUE") || message.includes("duplicate key")) return res.status(409).json({ error: "taken" });
      throw error;
    }

    const saved = await saveRun(store, token.jti, {
      id: crypto.randomUUID(),
      playerId,
      nickname: state.username,
      town: town || existing?.town || "",
      score: replayed.score,
      finishMs: replayed.finishMs,
      distance: replayed.distance,
      maxCombo: replayed.maxCombo,
      finishState: replayed.finishState,
      reason: replayed.reason,
      istDate: token.istDate,
      istWeek: token.istWeek,
      createdAt: now,
      ipHash: ip,
    });
    if (!saved) return res.status(409).json({ error: "used" });

    const daily = await boardPayload(store, "daily", token.istDate, token.istWeek, playerId);
    const weekly = await boardPayload(store, "weekly", token.istDate, token.istWeek, playerId);
    const alltime = await boardPayload(store, "alltime", token.istDate, token.istWeek, playerId);
    res.json({
      ok: true,
      score: replayed.score,
      finishMs: replayed.finishMs,
      distance: replayed.distance,
      maxCombo: replayed.maxCombo,
      finishState: replayed.finishState,
      reason: replayed.reason,
      rank: {
        daily: daily.you,
        weekly: weekly.you,
        alltime: alltime.you,
      },
    });
  });

  app.get("/api/leaderboard", async (req, res) => {
    const period = req.query.period === "weekly" || req.query.period === "alltime" ? req.query.period : "daily";
    const istDate = istDateString();
    const istWeek = istWeekStart();
    const playerId = cleanPlayer(req.query.playerId);
    res.json(await boardPayload(store, period, istDate, istWeek, playerId));
  });

  app.get("/api/admin/subscribers.csv", async (req, res) => {
    if (!adminKey) return res.status(404).json({ error: "missing" });
    if (!adminKeyOk(req, adminKey)) return res.status(401).json({ error: "unauthorized" });
    const rows = await listSubscribers(store);
    const lines = ["email,username,town,created_at"];
    for (const row of rows) {
      lines.push([csvCell(row.email), csvCell(row.username), csvCell(row.town), csvCell(row.created_at)].join(","));
    }
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", "attachment; filename=\"subscribers.csv\"");
    res.send(`${lines.join("\n")}\n`);
  });

  app.use("/shared", express.static(path.join(root, "shared")));
  app.use(express.static(path.join(root, "public")));

  app.use((error, _req, res, next) => {
    if (res.headersSent) return next(error);
    if (error?.type === "entity.parse.failed" || error?.type === "entity.too.large") {
      return res.status(400).json({ error: "bad json" });
    }
    console.error(error);
    return res.status(500).json({ error: "server" });
  });

  app.db = store;
  return app;
}
