import { TOWNS } from "/shared/names.js";
import {
  HONK_COOLDOWN,
  SUSEGAD_MAX,
  TIME_BUDGET,
  bitsOf,
  createRun,
  multiplier,
  resultOf,
  step,
} from "/shared/sim.js";
import { createAudio } from "/audio.js";
import { createRenderer } from "/render.js";
import { drawShareCard } from "/card.js";

const STEP = 1000 / 60;
const params = new URLSearchParams(location.search);
const embed = params.get("embed") === "1";
const debug = params.get("debug") === "1";
if (embed) document.body.classList.add("embed");

const $ = (id) => document.getElementById(id);
const stage = $("stage");
const canvas = $("game");
const ctx = canvas.getContext("2d", { alpha: false });
const audio = createAudio();
const renderer = createRenderer();

const ui = {
  name: $("name"),
  town: $("town"),
  ride: $("ride-btn"),
  status: $("status"),
  lane: $("lane-label"),
  challenge: $("challenge-line"),
  start: $("start-screen"),
  end: $("end-screen"),
  endTitle: $("end-title"),
  endDeck: $("end-deck"),
  endScore: $("end-score"),
  endMeta: $("end-meta"),
  endRank: $("end-rank"),
  endWeek: $("end-week"),
  saveNote: $("save-note"),
  card: $("card"),
  board: $("board"),
  boardList: $("board-list"),
  boardEmpty: $("board-empty"),
  boardYou: $("board-you"),
  boardReset: $("board-reset"),
  score: $("score-val"),
  clock: $("clock-val"),
  clockChip: $("clock-chip"),
  combo: $("combo-val"),
  honk: $("honk-btn"),
  sus: $("sus-btn"),
  susFill: $("sus-fill"),
  count: $("count"),
  live: $("live"),
  fps: $("fps"),
  copy: $("copy-link"),
};

const store = {
  get(key, fallback = "") {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* private mode */
    }
  },
};

function playerId() {
  let id = store.get("pavlo.player");
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    id = crypto.randomUUID();
    store.set("pavlo.player", id);
  }
  return id;
}

for (const town of TOWNS) {
  const option = document.createElement("option");
  option.value = town;
  option.textContent = town;
  ui.town.append(option);
}
ui.name.value = store.get("pavlo.name");
ui.town.value = store.get("pavlo.town");
let muted = store.get("pavlo.mute") === "1";
audio.setMuted(muted);
$("mute-btn").textContent = muted ? "Muted" : "Sound";

const challengeScore = Number(params.get("c") || 0);
if (challengeScore > 0) {
  ui.challenge.hidden = false;
  ui.challenge.textContent = `Beat ${challengeScore.toLocaleString("en-IN")} before Goan time runs out.`;
}

let mode = "attract";
let run = null;
let log = [];
let lastBits = 0;
let token = null;
let seed = 0x51ed;
let acc = 0;
let lastTs = 0;
let paused = false;
let countdownUntil = 0;
let finalResult = null;
let payload = null;
let overAt = 0;
let shown = false;
let lastRank = null;
let callouts = [];
let shake = 0;
let flash = 0;
let crashAge = 0;
let attractZ = 12000;
let viewW = 390;
let viewH = 700;
let fpsSmoothed = 60;
let boardPeriod = "daily";
const player = playerId();
const down = new Set();
const held = { left: false, right: false, honk: false };
const pending = { left: false, right: false, honk: false };
const pointers = new Map();

function fit() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  viewW = Math.max(1, rect.width);
  viewH = Math.max(1, rect.height);
  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
new ResizeObserver(fit).observe(stage);
fit();

function formatTime(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function formatClock(clock) {
  const secs = Math.max(0, clock / 6000);
  if (secs < 10) return secs.toFixed(1);
  const whole = Math.ceil(secs);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function challengeUrl(score) {
  const url = new URL(location.href);
  url.search = "";
  url.hash = "";
  if (score) url.searchParams.set("c", String(score));
  if (embed) url.searchParams.set("embed", "1");
  return url.toString();
}

function shareText(result, rank) {
  const headline = result.finishState === "PAVLO" ? "PAVLO" : "FALYA YETAM";
  const lines = [
    `${headline} · ${result.score.toLocaleString("en-IN")} pts in ${formatTime(result.finishMs)}`,
    "Paach Mintan Pavlo · goashirts",
  ];
  if (ui.town.value) lines.push(ui.town.value);
  if (rank?.rank) lines.push(`#${rank.rank} today`);
  lines.push(`Beat this: ${challengeUrl(result.score)}`);
  return lines.join("\n");
}

function rememberProfile() {
  store.set("pavlo.name", ui.name.value.trim());
  store.set("pavlo.town", ui.town.value);
}

async function ride() {
  rememberProfile();
  audio.unlock();
  audio.setMuted(muted);
  ui.ride.disabled = true;
  ui.status.textContent = "";
  try {
    const response = await fetch("/api/runs/start", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId: player }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "start");
    token = body.token;
    seed = body.seed;
    beginCountdown();
  } catch {
    ui.status.textContent = "Can't reach the board. Try the ride again.";
    ui.ride.disabled = false;
  }
}

function beginCountdown() {
  run = createRun(seed);
  log = [];
  lastBits = 0;
  finalResult = null;
  payload = null;
  shown = false;
  lastRank = null;
  callouts = [];
  shake = 0;
  flash = 0;
  crashAge = 0;
  acc = 0;
  mode = "countdown";
  countdownUntil = performance.now() + 2100;
  ui.start.hidden = true;
  ui.end.hidden = true;
  ui.count.hidden = false;
  ui.live.textContent = "Ride started";
  stage.dataset.mode = mode;
}

function takeInput(first) {
  const sus = down.has("sus");
  if (!first) return { left: false, right: false, honk: false, sus };
  const left = pressed("left");
  const right = pressed("right");
  const honk = pressed("honk");
  const input = {
    left: pending.left || left,
    right: pending.right || right,
    honk: pending.honk || honk,
    sus,
  };
  pending.left = false;
  pending.right = false;
  pending.honk = false;
  return input;
}

function pressed(name) {
  const now = down.has(name);
  const fire = now && !held[name];
  held[name] = now;
  return fire;
}

function recordAndStep(input) {
  const bits = bitsOf(input);
  if (bits !== lastBits) {
    log.push({ f: run.frame, v: bits });
    lastBits = bits;
  }
  step(run, input);
}

function drainFx() {
  for (const fx of run.fx) {
    if (fx.text) callouts.push({ text: fx.text, sub: fx.sub || "", life: 68, max: 68, k: fx.k });
    if (fx.k === "near") {
      shake = Math.max(shake, 8);
      flash = Math.max(flash, 0.22);
      audio.whoosh();
      renderer.burst("spark");
    } else if (fx.k === "honk") {
      shake = Math.max(shake, 3);
      audio.honk();
      navigator.vibrate?.(18);
    } else if (fx.k === "chai") {
      flash = 0.45;
      audio.chime();
    } else if (fx.k === "gate") {
      shake = Math.max(shake, 9);
      audio.whoosh();
      renderer.burst("spark");
    } else if (fx.k === "crash") {
      shake = 18;
      audio.thud();
      navigator.vibrate?.(40);
    } else if (fx.k === "pavlo") {
      audio.jingle();
    } else if (fx.k === "late") {
      audio.fail();
    } else if (fx.k === "rattle") {
      shake = Math.max(shake, 6);
      audio.rattle();
    }
  }
  run.fx.length = 0;
  if (callouts.length > 4) callouts.splice(0, callouts.length - 4);
}

function finishRun() {
  mode = "over";
  stage.dataset.mode = mode;
  overAt = performance.now();
  finalResult = resultOf(run);
  const nickname = (ui.name.value.trim() || "Goenkar").slice(0, 18);
  payload = {
    token,
    playerId: player,
    nickname,
    town: ui.town.value,
    score: finalResult.score,
    finishMs: finalResult.finishMs,
    distance: finalResult.distance,
    maxCombo: finalResult.maxCombo,
    finishState: finalResult.finishState,
    events: log.slice(),
  };
  ui.live.textContent = finalResult.finishState === "PAVLO" ? "Pavlo" : "Falya yetam";
}

function paintCard(rank) {
  const result = finalResult;
  drawShareCard(ui.card, {
    finishState: result.finishState,
    score: result.score,
    timeText: formatTime(result.finishMs),
    town: ui.town.value,
    comboText: result.maxCombo > 1 ? `combo ${result.maxCombo}` : "",
    rankText: rank?.rank ? `#${rank.rank} TODAY` : "THE DAILY LANE",
    dateText: new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" }).toUpperCase(),
  });
}

function showEnd(rank) {
  if (rank) lastRank = rank;
  const pavlo = finalResult.finishState === "PAVLO";
  ui.endTitle.textContent = pavlo ? "Pavlo!" : "Falya yetam";
  ui.endDeck.textContent = pavlo
    ? "You actually made it."
    : finalResult.reason === "late"
      ? "Goan time ran out. Falya yetam."
      : "Watt lagli. The shack is still waiting.";
  ui.endScore.textContent = finalResult.score.toLocaleString("en-IN");
  ui.endMeta.textContent = `${formatTime(finalResult.finishMs)} · ${Math.floor(finalResult.distance / 1000)} m · combo ${finalResult.maxCombo}`;
  ui.endRank.textContent = rank ? rankSentence("Today", rank) : "Saving your run…";
  ui.endWeek.textContent = "";
  paintCard(rank);
  ui.count.hidden = true;
  ui.end.hidden = false;
  shown = true;
}

function rankSentence(label, you) {
  if (!you) return "";
  if (you.rank === 1) return `${label} #1. The lane is yours.`;
  if (!you.behind) return `${label} #${you.rank}, level with ${you.aheadName}. They were quicker.`;
  return `${label} #${you.rank}, ${you.behind.toLocaleString("en-IN")} behind #${you.aheadRank}.`;
}

async function submitRun() {
  if (!payload) return;
  ui.saveNote.textContent = "";
  try {
    const response = await fetch("/api/runs/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await response.json();
    if (response.status === 409) {
      ui.saveNote.textContent = "Already on the board.";
      showEnd(null);
      loadBoard();
      return;
    }
    if (!response.ok) {
      ui.saveNote.textContent = "The board didn't take that run.";
      showEnd(null);
      return;
    }
    showEnd(body.rank?.daily);
    ui.endWeek.textContent = [rankSentence("Week", body.rank?.weekly), rankSentence("All-time", body.rank?.alltime)]
      .filter(Boolean)
      .join(" · ");
    paintCard(body.rank?.daily);
    loadBoard();
  } catch {
    ui.saveNote.textContent = "The board didn't take that run.";
    showEnd(null);
  }
}

function hud() {
  if (!run || mode === "attract") return;
  ui.score.textContent = run.score.toLocaleString("en-IN");
  ui.clock.textContent = formatClock(run.clock);
  ui.clockChip.classList.toggle("danger", run.clock / TIME_BUDGET < 0.14);
  ui.combo.textContent = run.combo > 0 ? `x${multiplier(run.combo)}` : "—";
  ui.susFill.style.width = `${Math.round((run.susMeter / SUSEGAD_MAX) * 100)}%`;
  ui.honk.classList.toggle("cool", run.honkCd > 0);
  ui.sus.classList.toggle("on", run.susOn);
}

function viewAt(now) {
  const t = now / 1000;
  if (mode === "attract") {
    attractZ += 240;
    return {
      t,
      z: attractZ,
      laneMilli: Math.sin(t * 0.7) * 180,
      targetLane: 0,
      speed: 190,
      seed: 0x51ed,
      ambient: true,
      obstacles: [],
      state: "attract",
      reason: "",
      crashAge: 0,
      boost: 0,
      susOn: false,
      shake,
      flash,
      clockRatio: 1,
      callouts,
      frame: 0,
    };
  }
  return {
    t,
    z: run.z,
    laneMilli: run.laneMilli,
    targetLane: run.targetLane,
    speed: run.speed,
    seed: run.seed,
    ambient: false,
    obstacles: run.obstacles,
    state: run.state === "run" ? "run" : run.state,
    reason: run.reason,
    crashAge,
    boost: run.boost,
    susOn: run.susOn,
    shake,
    flash,
    clockRatio: run.clock / TIME_BUDGET,
    callouts,
    frame: run.frame,
  };
}

function frame(now) {
  const dt = lastTs ? Math.min(100, now - lastTs) : 16;
  lastTs = now;
  if (mode === "countdown") {
    const left = countdownUntil - now;
    ui.count.textContent = left > 1400 ? "3" : left > 700 ? "2" : "1";
    if (left <= 0) {
      mode = "play";
      stage.dataset.mode = mode;
      ui.count.hidden = true;
      acc = 0;
      lastTs = now;
    }
  } else if (mode === "play" && run && !paused) {
    acc += dt;
    let steps = 0;
    let first = true;
    while (acc >= STEP && steps < 5 && run.state === "run") {
      recordAndStep(takeInput(first));
      first = false;
      drainFx();
      acc -= STEP;
      steps += 1;
    }
    if (acc > STEP * 5) acc = 0;
    if (run.state !== "run") finishRun();
  }
  if (mode === "over" && run?.reason === "crash") crashAge += dt / 1000;
  if (mode === "over" && !shown && now - overAt > 680) {
    showEnd(null);
    submitRun();
  }
  for (const callout of callouts) callout.life -= 1;
  callouts = callouts.filter((callout) => callout.life > 0);
  shake *= 0.86;
  flash *= 0.9;
  renderer.draw(ctx, viewW, viewH, viewAt(now));
  hud();
  const playing = mode === "play" || mode === "countdown";
  audio.setSpeed(run?.speed || 0, playing, run?.susOn, (run?.boost || 0) > 0);
  if (debug) {
    const fps = 1000 / Math.max(1, dt);
    fpsSmoothed = fpsSmoothed * 0.9 + fps * 0.1;
    ui.fps.hidden = false;
    ui.fps.textContent = `${fpsSmoothed.toFixed(0)} fps`;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

$("play-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (mode === "attract" || mode === "over") ride();
});
$("again").addEventListener("click", () => ride());

function bindHold(button, key) {
  const on = (event) => {
    event.preventDefault();
    event.stopPropagation();
    button.setPointerCapture?.(event.pointerId);
    down.add(key);
    audio.unlock();
  };
  const off = () => down.delete(key);
  button.addEventListener("pointerdown", on);
  button.addEventListener("pointerup", off);
  button.addEventListener("pointercancel", off);
  button.addEventListener("lostpointercapture", off);
}
bindHold(ui.honk, "honk");
bindHold(ui.sus, "sus");

canvas.addEventListener("pointerdown", (event) => {
  if (mode !== "play") return;
  if (event.pointerType !== "mouse") event.preventDefault();
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
});
canvas.addEventListener("pointerup", (event) => {
  const start = pointers.get(event.pointerId);
  pointers.delete(event.pointerId);
  if (!start || mode !== "play") return;
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
    if (dx > 0) pending.right = true;
    else pending.left = true;
  } else if (Math.abs(dx) < 24 && Math.abs(dy) < 24) {
    const rect = canvas.getBoundingClientRect();
    if (event.clientX - rect.left < rect.width * 0.5) pending.left = true;
    else pending.right = true;
  }
});
canvas.addEventListener("pointercancel", (event) => pointers.delete(event.pointerId));

document.addEventListener("touchmove", (event) => {
  if (!event.target.closest(".scroll")) event.preventDefault();
}, { passive: false });
document.addEventListener("gesturestart", (event) => event.preventDefault());

window.addEventListener("keydown", (event) => {
  const key = mapKey(event);
  if (!key) return;
  if (event.target?.closest?.("input, select, textarea")) return;
  if (mode === "play") event.preventDefault();
  if (event.repeat || mode !== "play") return;
  down.add(key);
});
window.addEventListener("keyup", (event) => {
  const key = mapKey(event);
  if (key) down.delete(key);
});

function mapKey(event) {
  const key = event.key.toLowerCase();
  if (key === "arrowleft" || key === "a") return "left";
  if (key === "arrowright" || key === "d") return "right";
  if (key === " " || key === "w") return "honk";
  if (key === "shift" || key === "s") return "sus";
  return "";
}

$("mute-btn").addEventListener("click", () => {
  muted = !muted;
  audio.unlock();
  audio.setMuted(muted);
  store.set("pavlo.mute", muted ? "1" : "0");
  $("mute-btn").textContent = muted ? "Muted" : "Sound";
});

function setBoard(open) {
  ui.board.hidden = !open;
  paused = open && mode === "play";
  if (open) loadBoard();
}
$("board-btn").addEventListener("click", () => setBoard(ui.board.hidden));
$("board-close").addEventListener("click", () => setBoard(false));

for (const [id, period] of [["tab-daily", "daily"], ["tab-weekly", "weekly"], ["tab-all", "alltime"]]) {
  $(id).addEventListener("click", () => {
    boardPeriod = period;
    for (const tab of document.querySelectorAll(".tabs button")) tab.classList.remove("on");
    $(id).classList.add("on");
    loadBoard();
  });
}

async function loadBoard() {
  try {
    const response = await fetch(`/api/leaderboard?period=${boardPeriod}&playerId=${player}`);
    const body = await response.json();
    ui.boardReset.textContent = `${body.label} · ${body.reset}`;
    ui.boardEmpty.hidden = !body.empty;
    ui.boardEmpty.textContent = boardPeriod === "daily" ? "No scores yet today. The lane is yours." : "No scores yet. The lane is yours.";
    ui.boardList.replaceChildren();
    for (const entry of body.entries) {
      const row = document.createElement("div");
      row.className = entry.you ? "row you" : "row";
      const who = document.createElement("div");
      const name = document.createElement("b");
      name.className = "who";
      name.textContent = entry.nickname;
      const where = document.createElement("span");
      where.className = "where";
      where.textContent = entry.town || entry.finishState;
      who.append(name, where);
      const rank = document.createElement("b");
      rank.textContent = String(entry.rank);
      const pts = document.createElement("div");
      pts.className = "pts";
      pts.textContent = entry.score.toLocaleString("en-IN");
      row.append(rank, who, pts);
      ui.boardList.append(row);
    }
    ui.boardYou.textContent = body.you ? rankSentence(boardPeriod === "daily" ? "Today" : boardPeriod === "weekly" ? "This week" : "All-time", body.you) : "Finish a run to take a spot.";
  } catch {
    ui.boardYou.textContent = "The board is quiet right now.";
  }
}

$("whatsapp").addEventListener("click", () => {
  if (!finalResult) return;
  const text = shareText(finalResult, lastRank);
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
$("copy-link").addEventListener("click", async () => {
  if (!finalResult) return;
  const text = challengeUrl(finalResult.score);
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.append(area);
    area.select();
    ok = document.execCommand("copy");
    area.remove();
  }
  ui.copy.textContent = ok ? "Copied" : "Copy link";
  setTimeout(() => {
    ui.copy.textContent = "Copy link";
  }, 1400);
});
$("save-card").addEventListener("click", () => {
  ui.card.toBlob((blob) => {
    if (!blob) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "paach-mintan-pavlo.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1500);
  });
});

fetch("/api/health")
  .then((response) => response.json())
  .then((body) => {
    ui.lane.textContent = `${body.label} lane. You told them five minutes. The shack is still down the road.`;
  })
  .catch(() => {});
loadBoard();

if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
  window.__pavlo = {
    get mode() {
      return mode;
    },
    get run() {
      return run;
    },
    get result() {
      return finalResult;
    },
    ride,
    tap(dir) {
      if (dir < 0) pending.left = true;
      else pending.right = true;
    },
    honk() {
      pending.honk = true;
    },
    sus(on) {
      if (on) down.add("sus");
      else down.delete("sus");
    },
  };
}
