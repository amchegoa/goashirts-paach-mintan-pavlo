import { TOWNS, cleanUsername } from "/shared/names.js";
import {
  SUSEGAD_MAX,
  TIME_BUDGET,
  bitsOf,
  createRun,
  resultOf,
  step,
  zoneAt,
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
  username: $("username"),
  town: $("town"),
  email: $("email"),
  optIn: $("opt-in"),
  usernameStatus: $("username-status"),
  ride: $("ride-btn"),
  status: $("status"),
  lane: $("lane-label"),
  challenge: $("challenge-line"),
  start: $("start-screen"),
  end: $("end-screen"),
  profile: $("profile-screen"),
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
  hearts: $("hearts-val"),
  heartsChip: $("hearts-chip"),
  zone: $("zone-label"),
  honk: $("honk-btn"),
  jump: $("jump-btn"),
  sus: $("sus-btn"),
  susFill: $("sus-fill"),
  count: $("count"),
  live: $("live"),
  fps: $("fps"),
  copy: $("copy-link"),
  claimForm: $("claim-form"),
  profileUsername: $("profile-username"),
  profileTown: $("profile-town"),
  profileEmail: $("profile-email"),
  profileOptIn: $("profile-opt-in"),
  profileStatus: $("profile-status"),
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

function fillTowns(select) {
  for (const town of TOWNS) {
    const option = document.createElement("option");
    option.value = town;
    option.textContent = town;
    select.append(option);
  }
}
fillTowns(ui.town);
fillTowns(ui.profileTown);

function savedUsername() {
  return cleanUsername(store.get("pavlo.username"));
}

ui.username.value = savedUsername();
ui.town.value = store.get("pavlo.town");
ui.profileUsername.value = savedUsername();
ui.profileTown.value = store.get("pavlo.town");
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
let finalResult = null;
let payload = null;
let overAt = 0;
let shown = false;
let lastRank = null;
let callouts = [];
let shake = 0;
let flash = 0;
let crashAge = 0;
let attractZ = 600;
let viewW = 390;
let viewH = 700;
let fpsSmoothed = 60;
let boardPeriod = "daily";
let submitted = false;
const player = playerId();
const down = new Set();
const held = { left: false, right: false, honk: false, jump: false };
const pending = { left: false, right: false, honk: false, jump: false };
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

function rememberProfile(username, town) {
  if (username) store.set("pavlo.username", username);
  store.set("pavlo.town", town || "");
}

async function checkUsername(value, statusEl) {
  const username = cleanUsername(value);
  if (!username) {
    statusEl.textContent = value.trim() ? "Use 3–16 letters, numbers, or underscore." : "";
    return false;
  }
  try {
    const response = await fetch(`/api/players/check-username?username=${encodeURIComponent(username)}&playerId=${player}`);
    const body = await response.json();
    statusEl.textContent = body.available ? "That handle is free." : "That handle is taken.";
    return !!body.available;
  } catch {
    statusEl.textContent = "Could not check that handle.";
    return false;
  }
}

let checkTimer = 0;
function watchUsername(input, statusEl) {
  input.addEventListener("input", () => {
    clearTimeout(checkTimer);
    checkTimer = setTimeout(() => checkUsername(input.value, statusEl), 220);
  });
}
watchUsername(ui.username, ui.usernameStatus);
watchUsername(ui.profileUsername, ui.profileStatus);

async function ride() {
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
    beginRide();
  } catch {
    ui.status.textContent = "Can't reach the board. Try the ride again.";
    ui.ride.disabled = false;
  }
}

function beginRide() {
  run = createRun(seed);
  log = [];
  lastBits = 0;
  finalResult = null;
  payload = null;
  shown = false;
  submitted = false;
  lastRank = null;
  callouts = [];
  shake = 0;
  flash = 0;
  crashAge = 0;
  acc = 0;
  mode = "play";
  ui.start.hidden = true;
  ui.end.hidden = true;
  ui.profile.hidden = true;
  ui.count.hidden = true;
  ui.live.textContent = "Ride started";
  stage.dataset.mode = mode;
  ui.ride.disabled = false;
}

function takeInput(first) {
  const sus = down.has("sus");
  if (!first) return { left: false, right: false, honk: false, sus, jump: false };
  const input = {
    left: pending.left || pressed("left"),
    right: pending.right || pressed("right"),
    honk: pending.honk || pressed("honk"),
    jump: pending.jump || pressed("jump") || down.has("jump"),
    sus,
  };
  pending.left = false;
  pending.right = false;
  pending.honk = false;
  pending.jump = false;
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
    } else if (fx.k === "jump") {
      audio.jump();
      renderer.burst("dust");
    } else if (fx.k === "super") {
      shake = Math.max(shake, 10);
      flash = 0.35;
      audio.superJump();
      renderer.burst("spark");
    } else if (fx.k === "bump") {
      shake = 16;
      flash = 0.4;
      audio.bump();
      navigator.vibrate?.(30);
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
  payload = {
    token,
    playerId: player,
    username: savedUsername(),
    town: store.get("pavlo.town"),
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
    town: ui.town.value || store.get("pavlo.town"),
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
      : "Hearts gone. The shack is still waiting.";
  ui.endScore.textContent = finalResult.score.toLocaleString("en-IN");
  ui.endMeta.textContent = `${formatTime(finalResult.finishMs)} · ${Math.floor(finalResult.distance / 1000)} m · combo ${finalResult.maxCombo}`;
  if (rank) ui.endRank.textContent = rankSentence("Today", rank);
  else if (submitted) ui.endRank.textContent = "";
  else ui.endRank.textContent = "Pick a handle to take a spot on the board.";
  ui.endWeek.textContent = "";
  ui.username.value = savedUsername() || ui.username.value;
  ui.town.value = store.get("pavlo.town") || ui.town.value;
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
  if (!payload || submitted) return;
  const username = cleanUsername(payload.username || ui.username.value);
  if (!username) {
    ui.saveNote.textContent = "Pick a username to join the board.";
    showEnd(null);
    return;
  }
  payload.username = username;
  payload.town = ui.town.value || payload.town || "";
  ui.saveNote.textContent = "";
  try {
    const response = await fetch("/api/runs/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await response.json();
    if (response.status === 409 && body.error === "taken") {
      ui.usernameStatus.textContent = "That handle is taken.";
      ui.saveNote.textContent = "Pick another username.";
      showEnd(null);
      return;
    }
    if (response.status === 409) {
      ui.saveNote.textContent = "Already on the board.";
      submitted = true;
      showEnd(null);
      loadBoard();
      return;
    }
    if (!response.ok) {
      ui.saveNote.textContent = "The board didn't take that run.";
      showEnd(null);
      return;
    }
    submitted = true;
    rememberProfile(username, payload.town);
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

async function claimHandle({ username, town, email, optIn, statusEl }) {
  const cleaned = cleanUsername(username);
  if (!cleaned) {
    statusEl.textContent = "Use 3–16 letters, numbers, or underscore.";
    return null;
  }
  if (optIn && !email.trim()) {
    statusEl.textContent = "Add an email, or leave the box unticked.";
    return null;
  }
  const response = await fetch("/api/players/claim", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      playerId: player,
      username: cleaned,
      town,
      email: email.trim(),
      optIn: !!optIn,
    }),
  });
  const body = await response.json();
  if (response.status === 409) {
    statusEl.textContent = "That handle is taken.";
    return null;
  }
  if (!response.ok) {
    statusEl.textContent = body.error === "email" ? "That email doesn't look right." : "Could not save that handle.";
    return null;
  }
  rememberProfile(body.username, body.town || town);
  statusEl.textContent = "Handle saved.";
  return body;
}

function hud() {
  if (!run || mode === "attract") return;
  ui.score.textContent = run.score.toLocaleString("en-IN");
  ui.clock.textContent = formatClock(run.clock);
  ui.clockChip.classList.toggle("danger", run.clock / TIME_BUDGET < 0.14);
  const hearts = Math.max(0, run.hearts | 0);
  ui.hearts.textContent = `${"♥ ".repeat(hearts)}${"♡ ".repeat(Math.max(0, 3 - hearts))}`.trim();
  ui.hearts.setAttribute("aria-label", `${hearts} hearts`);
  ui.heartsChip.classList.toggle("hurt", run.invuln > 0 && Math.floor(run.invuln / 6) % 2 === 0);
  ui.zone.textContent = zoneAt(run.z).name;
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
      jumpY: 0,
      invuln: 0,
      hearts: 3,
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
    jumpY: run.jumpY,
    invuln: run.invuln,
    hearts: run.hearts,
  };
}

function frame(now) {
  const dt = lastTs ? Math.min(100, now - lastTs) : 16;
  lastTs = now;
  if (mode === "play" && run && !paused) {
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
    if (savedUsername()) submitRun();
  }
  for (const callout of callouts) callout.life -= 1;
  callouts = callouts.filter((callout) => callout.life > 0);
  shake *= 0.86;
  flash *= 0.9;
  renderer.draw(ctx, viewW, viewH, viewAt(now));
  hud();
  const playing = mode === "play";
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

ui.ride.addEventListener("click", () => {
  if (mode === "attract" || mode === "over") ride();
});
$("again").addEventListener("click", () => ride());

ui.claimForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const saved = await claimHandle({
    username: ui.username.value,
    town: ui.town.value,
    email: ui.email.value,
    optIn: ui.optIn.checked,
    statusEl: ui.usernameStatus,
  });
  if (!saved) return;
  ui.username.value = saved.username;
  if (payload) {
    payload.username = saved.username;
    payload.town = ui.town.value;
    await submitRun();
  }
});

$("profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const saved = await claimHandle({
    username: ui.profileUsername.value,
    town: ui.profileTown.value,
    email: ui.profileEmail.value,
    optIn: ui.profileOptIn.checked,
    statusEl: ui.profileStatus,
  });
  if (!saved) return;
  ui.username.value = saved.username;
  ui.town.value = ui.profileTown.value;
});

function bindHold(button, key) {
  const on = (event) => {
    event.preventDefault();
    event.stopPropagation();
    button.setPointerCapture?.(event.pointerId);
    down.add(key);
    if (key === "jump") pending.jump = true;
    audio.unlock();
  };
  const off = () => down.delete(key);
  button.addEventListener("pointerdown", on);
  button.addEventListener("pointerup", off);
  button.addEventListener("pointercancel", off);
  button.addEventListener("lostpointercapture", off);
}
bindHold(ui.honk, "honk");
bindHold(ui.jump, "jump");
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
  if (dy < -28 && Math.abs(dy) > Math.abs(dx)) {
    pending.jump = true;
  } else if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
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
  if (key === "jump") pending.jump = true;
});
window.addEventListener("keyup", (event) => {
  const key = mapKey(event);
  if (key) down.delete(key);
});

function mapKey(event) {
  const key = event.key.toLowerCase();
  if (key === "arrowleft" || key === "a") return "left";
  if (key === "arrowright" || key === "d") return "right";
  if (key === "arrowup" || key === "w") return "jump";
  if (key === " ") return "honk";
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
$("profile-btn").addEventListener("click", () => {
  ui.profileUsername.value = savedUsername();
  ui.profileTown.value = store.get("pavlo.town");
  ui.profile.hidden = false;
});
$("profile-close").addEventListener("click", () => {
  ui.profile.hidden = true;
});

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
    jump() {
      pending.jump = true;
    },
    sus(on) {
      if (on) down.add("sus");
      else down.delete("sus");
    },
    finishSoon() {
      if (!run) return;
      run.z = run.courseLength - 400;
    },
  };
}
