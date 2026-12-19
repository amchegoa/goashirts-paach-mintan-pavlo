import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import {
  circuitBoard,
  claimGgpPlayer,
  clearedCircuits,
  findGgpPlayer,
  findGgpUsername,
  findInvite,
  insertGgpPlayer,
  listGgpSubscribers,
  openStore,
  saveGgpRun,
  seasonBoard,
  unlockInvite,
} from "./db.js";
import { loadSecret, signToken, timingOk, verifyToken } from "./token.js";
import { istDateString } from "../shared/time.js";
import { SEASON_ID, circuitById, playableCircuits } from "../shared/circuits.js";
import { SIM_VERSION, replay, seedFor } from "../shared/sim.js";
import { cleanEmail, cleanTown, cleanUsername } from "../shared/names.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FRAME_ANCESTORS = "frame-ancestors 'self' https://goashirts.com https://*.goashirts.com";
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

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

function makeInvite() {
  let code = "GOA-";
  for (let i = 0; i < 4; i++) code += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
  return code;
}

function eventsOk(events) {
  if (!Array.isArray(events) || events.length > 8000) return false;
  let last = -1;
  for (const event of events) {
    if (!event || !Number.isInteger(event.f) || !Number.isInteger(event.v)) return false;
    if (event.f < last || event.f < 0 || event.f > 20000) return false;
    if (event.v < 0 || event.v > 7) return false;
    last = event.f;
  }
  return true;
}

async function ensurePlayer(store, playerId) {
  const existing = await findGgpPlayer(store, playerId);
  if (existing) return existing;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      await insertGgpPlayer(store, { playerId, inviteCode: makeInvite(), now: Date.now() });
      return findGgpPlayer(store, playerId);
    } catch (error) {
      const message = String(error?.message || error);
      if (!message.includes("UNIQUE") && !message.includes("duplicate key")) throw error;
    }
  }
  return findGgpPlayer(store, playerId);
}

function boardPayload(rows, playerId) {
  const entries = rows.slice(0, 20).map((row, index) => ({
    rank: index + 1,
    nickname: row.nickname,
    score: Number(row.score),
    you: !!playerId && row.player_id === playerId,
  }));
  const index = playerId ? rows.findIndex((row) => row.player_id === playerId) : -1;
  const you = index >= 0 ? { rank: index + 1, score: Number(rows[index].score) } : null;
  return { entries, you, empty: rows.length === 0 };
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
    claimPer10Min: 40,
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
        "img-src 'self' data: blob: https://*.basemaps.cartocdn.com https://*.tile.openstreetmap.org https://tile.openstreetmap.org",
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

  // CORS for the GitHub Pages frontend (public game API only; admin routes excluded).
  const CORS_ORIGINS = new Set(["https://amchegoa.github.io"]);
  app.use("/api", (req, res, next) => {
    const origin = req.headers.origin;
    if (origin && CORS_ORIGINS.has(origin) && !req.path.startsWith("/admin")) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "content-type");
      res.setHeader("Access-Control-Max-Age", "86400");
      if (req.method === "OPTIONS") return res.status(204).end();
    }
    next();
  });

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      simVersion: SIM_VERSION,
      db: store.kind,
      season: SEASON_ID,
      istDate: istDateString(),
      circuits: playableCircuits().map((circuit) => circuit.id),
    });
  });

  app.post("/api/ggp/session", async (req, res) => {
    const playerId = cleanPlayer(req.body?.playerId);
    if (!playerId) return res.status(400).json({ error: "player" });
    const player = await ensurePlayer(store, playerId);
    res.json({
      inviteCode: player.invite_code,
      inviteUnlocked: !!player.invite_unlocked,
      username: player.username || "",
      tee: player.tee,
      helmet: player.helmet,
      cleared: await clearedCircuits(store, playerId),
    });
  });

  app.get("/api/ggp/players/check-username", async (req, res) => {
    const playerId = cleanPlayer(req.query.playerId);
    const username = cleanUsername(req.query.username);
    if (!username) return res.json({ available: false, reason: "invalid" });
    const owner = await findGgpUsername(store, username.toLowerCase());
    const available = !owner || (playerId && owner.player_id === playerId);
    res.json({ username, available, reason: available ? "" : "taken" });
  });

  app.post("/api/ggp/players/claim", async (req, res) => {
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
    const player = await ensurePlayer(store, playerId);
    const owner = await findGgpUsername(store, username.toLowerCase());
    if (owner && owner.player_id !== playerId) return res.status(409).json({ error: "taken" });
    await claimGgpPlayer(store, {
      playerId,
      username,
      usernameKey: username.toLowerCase(),
      town: town || player.town || "",
      email: email || player.email || "",
      tee: player.tee || "patrao",
      helmet: player.helmet || "black",
      updatedAt: Date.now(),
    });
    res.json({ ok: true, username });
  });

  app.post("/api/ggp/invite/redeem", async (req, res) => {
    const playerId = cleanPlayer(req.body?.playerId);
    const code = String(req.body?.code || "").trim().toUpperCase();
    if (!playerId || !/^GOA-[A-Z0-9]{4}$/.test(code)) return res.status(400).json({ error: "code" });
    const player = await ensurePlayer(store, playerId);
    if (player.invite_code === code) return res.status(400).json({ error: "own" });
    const host = await findInvite(store, code);
    if (!host) return res.status(404).json({ error: "missing" });
    await unlockInvite(store, playerId, host.player_id, Date.now());
    res.json({ ok: true, cosmetic: "invite", message: "Invite helmet unlocked. Cosmetic only." });
  });

  app.post("/api/ggp/runs/start", async (req, res) => {
    const playerId = cleanPlayer(req.body?.playerId);
    const circuit = circuitById(req.body?.circuitId);
    if (!playerId || !circuit.playable || circuit.id !== req.body?.circuitId) return res.status(400).json({ error: "circuit" });
    const ip = ipHash(req, secret);
    if (!limiter.hit(`start:${ip}`, 60_000, limits.startPerMin)) return res.status(429).json({ error: "rate" });
    await ensurePlayer(store, playerId);
    const istDate = istDateString();
    const startedAt = Date.now();
    const payload = {
      jti: crypto.randomBytes(16).toString("hex"),
      playerId,
      circuitId: circuit.id,
      seed: seedFor(circuit.id, istDate),
      istDate,
      startedAt,
      exp: startedAt + 180_000,
      v: SIM_VERSION,
    };
    res.json({
      token: signToken(secret, payload),
      seed: payload.seed,
      circuitId: circuit.id,
      istDate,
      startedAt,
      simVersion: SIM_VERSION,
      courseLength: circuit.length,
    });
  });

  app.post("/api/ggp/runs/submit", async (req, res) => {
    const body = req.body || {};
    const playerId = cleanPlayer(body.playerId);
    if (!playerId) return res.status(400).json({ error: "player" });
    const token = verifyToken(secret, body.token);
    if (!token || token.v !== SIM_VERSION || token.playerId !== playerId || !Number.isInteger(token.seed)) {
      return res.status(401).json({ error: "bad token" });
    }
    if (body.circuitId && body.circuitId !== token.circuitId) return res.status(400).json({ error: "circuit" });
    if (!eventsOk(body.events)) return res.status(400).json({ error: "events" });
    const ip = ipHash(req, secret);
    if (!limiter.hit(`sub:${ip}`, 600_000, limits.submitPer10Min)) return res.status(429).json({ error: "rate" });

    const choice = body.pitstopChoice;
    const pitstopChoice = choice === 0 || choice === 1 || choice === 2 ? choice : null;
    const replayed = replay(token.circuitId, token.seed, body.events, pitstopChoice).result;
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
      body.finishState === replayed.finishState;
    if (!claimedOk) return res.status(422).json({ error: "mismatch" });

    const player = await ensurePlayer(store, playerId);
    const nickname = player.username || "";
    const saved = await saveGgpRun(store, token.jti, {
      id: crypto.randomUUID(),
      playerId,
      circuitId: token.circuitId,
      seasonId: SEASON_ID,
      nickname,
      score: replayed.score,
      finishMs: replayed.finishMs,
      distance: replayed.distance,
      hearts: replayed.hearts,
      finishState: replayed.finishState,
      pitstopCorrect: replayed.pitstopCorrect,
      istDate: token.istDate,
      createdAt: now,
      ipHash: ip,
    });
    if (!saved) return res.status(409).json({ error: "used" });
    res.json({ ok: true, ...replayed, cleared: await clearedCircuits(store, playerId) });
  });

  app.get("/api/ggp/leaderboard", async (req, res) => {
    const playerId = cleanPlayer(req.query.playerId);
    const scope = req.query.scope === "circuit" ? "circuit" : "season";
    const circuitId = typeof req.query.circuitId === "string" ? req.query.circuitId : "morjim";
    const rows = scope === "circuit" ? await circuitBoard(store, SEASON_ID, circuitId) : await seasonBoard(store, SEASON_ID);
    res.json({ scope, season: SEASON_ID, circuitId, ...boardPayload(rows, playerId) });
  });

  app.get("/api/admin/subscribers.csv", async (req, res) => {
    if (!adminKey) return res.status(404).json({ error: "missing" });
    if (!adminKeyOk(req, adminKey)) return res.status(401).json({ error: "unauthorized" });
    const rows = await listGgpSubscribers(store);
    const lines = ["email,username,created_at"];
    for (const row of rows) lines.push([csvCell(row.email), csvCell(row.username), csvCell(row.created_at)].join(","));
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", "attachment; filename=\"subscribers.csv\"");
    res.send(`${lines.join("\n")}\n`);
  });

  const dist = path.join(root, "dist");
  if (fs.existsSync(dist)) app.use(express.static(dist));
  app.use(express.static(path.join(root, "public")));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    const index = path.join(dist, "index.html");
    if (fs.existsSync(index)) return res.sendFile(index);
    return res.status(503).send("Build the game with npm run build.");
  });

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
