import { createAutopilot } from "../shared/autopilot.js";
import { CIRCUITS, HELMETS, TEES, VEHICLES, circuitById, playableCircuits } from "../shared/circuits.js";
import { riddleFor } from "../shared/riddles.js";
import { applyPitstop, bitsOf, createRun, kmhOf, resultOf, step } from "../shared/sim.js";
import { GarageView } from "./garage";
import { mountGoaMap, refreshGoaMap } from "./map";
import { CircuitWorld } from "./world";
import { RideAudio } from "./audio";
import { setPaintedFacade } from "./models";
import { loadPaintedTextures, type PaintedTextures } from "./textures";
import "./style.css";

type Circuit = ReturnType<typeof circuitById>;

// On GitHub Pages the API lives on Render; elsewhere it is same-origin.
const API_BASE = /(^|\.)github\.io$/.test(location.hostname) ? "https://goashirts-paach-mintan-pavlo.onrender.com" : "";
function apiFetch(path: string, init: RequestInit = {}, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(API_BASE + path, { ...init, signal: controller.signal }).finally(() => clearTimeout(timer));
}

const canvas = document.querySelector<HTMLCanvasElement>("#view")!;
const attract = document.querySelector<HTMLElement>("#attract")!;
const hud = document.querySelector<HTMLElement>("#hud")!;
const pitstopEl = document.querySelector<HTMLElement>("#pitstop")!;
const resultEl = document.querySelector<HTMLElement>("#result")!;
const garageEl = document.querySelector<HTMLElement>("#garage")!;
const mapEl = document.querySelector<HTMLElement>("#map")!;
const boardEl = document.querySelector<HTMLElement>("#board")!;

const playerId = localStorage.getItem("ggp-player") || crypto.randomUUID();
localStorage.setItem("ggp-player", playerId);

const state = {
  circuitId: new URLSearchParams(location.search).get("circuit") || "morjim",
  mode: "attract" as "attract" | "run" | "pitstop" | "result" | "panel",
  tee: localStorage.getItem("ggp-tee") || "patrao",
  helmet: localStorage.getItem("ggp-helmet") || "black",
  invite: localStorage.getItem("ggp-invite") === "1",
  cleared: JSON.parse(localStorage.getItem("ggp-cleared") || "[]") as string[],
  token: "",
  seed: 1,
  events: [] as { f: number; v: number }[],
  lastBits: 0,
  pitChoice: null as number | null,
  pending: null as null | ReturnType<typeof resultOf>,
};

let world: CircuitWorld | null = null;
let painted: PaintedTextures | null = null;
const audio = new RideAudio();
let lastLaneTarget = 0;
let lastPlace = 8;
let garage: GarageView | null = null;
let run = createRun(state.circuitId, 1);
let pilot = createAutopilot();
let acc = 0;
let last = performance.now();
let pitLeft = 6;
let pitTimer = 0;
const keys = { left: false, right: false, jump: false };
let swipe: { x: number; y: number } | null = null;

function teeName(id: string) {
  return TEES.find((tee) => tee.id === id)?.name || "PATRAO";
}

function unlocked(circuit: Circuit) {
  if (!circuit.playable) return false;
  if (circuit.n === 1) return true;
  const prev = playableCircuits().find((item) => item.n === circuit.n - 1);
  return !!prev && state.cleared.includes(prev.id);
}

function gps(circuit: Circuit) {
  return `${circuit.lat.toFixed(4)}°N, ${circuit.lon.toFixed(4)}°E`;
}

function bestOf(id: string) {
  const value = Number(localStorage.getItem(`ggp-best-${id}`) || 0);
  return value > 0 ? String(value) : "—";
}

function showAttract() {
  const circuit = circuitById(state.circuitId);
  document.querySelector("#attract-name")!.textContent = circuit.name;
  document.querySelector("#attract-gps")!.textContent = gps(circuit);
  document.querySelector("#attract-best")!.textContent = `Personal best ${bestOf(circuit.id)}`;
  document.querySelector("#hud-circuit")!.textContent = circuit.name;
  attract.classList.remove("hidden");
  resultEl.classList.add("hidden");
  pitstopEl.classList.add("hidden");
}

function mountCircuit(id: string) {
  state.circuitId = id;
  world?.dispose();
  world = new CircuitWorld(canvas, circuitById(id), teeName(state.tee), state.helmet, painted);
  run = createRun(id, state.seed || 1);
  pilot = createAutopilot();
  state.mode = "attract";
  state.events = [];
  state.lastBits = 0;
  state.pitChoice = null;
  showAttract();
  world.sync(run.z, run.laneMilli, run.jumpY, run.obstacles, run.speed, run.boost);
}

function hearts() {
  document.querySelector("#hud-hearts")!.textContent = "♥ ".repeat(run.hearts).trim() || "—";
  document.querySelector("#hud-score")!.textContent = String(run.score);
  const pct = Math.min(100, Math.round((run.z / run.length) * 100));
  document.querySelector("#hud-progress")!.textContent = `${pct}%`;
  document.querySelector("#hud-kmh")!.textContent = String(kmhOf(run.speed));
  document.querySelector("#hud-place")!.textContent = `${run.place}/8`;
  const lines = document.querySelector<HTMLElement>("#speedlines")!;
  const rush = run.boost > 0 || run.speed > 540;
  lines.classList.toggle("on", rush && state.mode === "run");
}

async function startRanked() {
  const circuit = circuitById(state.circuitId);
  if (!circuit.playable) return;
  try {
    const response = await apiFetch("/api/ggp/runs/start", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId, circuitId: circuit.id }),
    });
    if (response.ok) {
      const body = await response.json();
      state.token = body.token;
      state.seed = body.seed;
    } else {
      state.token = "";
      state.seed = (Date.now() / 1000) | 0;
    }
  } catch {
    state.token = "";
    state.seed = 1;
  }
  run = createRun(circuit.id, state.seed);
  pilot = createAutopilot();
  state.mode = "run";
  state.events = [];
  state.lastBits = 0;
  state.pitChoice = null;
  attract.classList.add("hidden");
  resultEl.classList.add("hidden");
  hearts();
}

function openPitstop() {
  const riddle = riddleFor(state.circuitId);
  state.mode = "pitstop";
  pitLeft = 6;
  pitTimer = performance.now();
  document.querySelector("#pit-q")!.textContent = riddle.q;
  document.querySelector("#pit-timer")!.textContent = "6";
  const box = document.querySelector("#pit-options")!;
  box.innerHTML = "";
  riddle.options.forEach((option: string, index: number) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => answerPit(index));
    box.appendChild(button);
  });
  pitstopEl.classList.remove("hidden");
}

function answerPit(choice: number | null) {
  if (state.mode !== "pitstop") return;
  if (choice !== null) {
    state.pitChoice = choice;
    applyPitstop(run, choice);
  }
  pitstopEl.classList.add("hidden");
  state.mode = "run";
}

function markClear() {
  if (run.state === "pavlo" && !state.cleared.includes(state.circuitId)) {
    state.cleared.push(state.circuitId);
    localStorage.setItem("ggp-cleared", JSON.stringify(state.cleared));
  }
  const best = Number(localStorage.getItem(`ggp-best-${state.circuitId}`) || 0);
  if (run.score > best) localStorage.setItem(`ggp-best-${state.circuitId}`, String(run.score));
}

async function finishRun() {
  const result = resultOf(run);
  state.pending = result;
  markClear();
  state.mode = "result";
  document.querySelector("#result-kicker")!.textContent = result.finishState === "PAVLO" ? "Circuit clear" : "Falya";
  document.querySelector("#result-title")!.textContent = result.finishState === "PAVLO" ? "Pavlo" : "Ride again";
  document.querySelector("#result-score")!.textContent = `${result.score} · ${(result.finishMs / 1000).toFixed(1)}s · ${run.hearts} hearts`;
  const sponsor = document.querySelector("#result-sponsor")!;
  if (result.pitstopCorrect) {
    sponsor.textContent = `Pitstop bonus · ${riddleFor(state.circuitId).sponsor}`;
    sponsor.classList.remove("hidden");
  } else sponsor.classList.add("hidden");
  resultEl.classList.remove("hidden");
  attract.classList.add("hidden");
  if (state.token) await submitRun();
}

async function submitRun() {
  if (!state.pending || !state.token) return;
  const username = localStorage.getItem("ggp-username") || "";
  try {
    await apiFetch("/api/ggp/runs/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: state.token,
        playerId,
        username,
        events: state.events,
        pitstopChoice: state.pitChoice,
        ...state.pending,
        circuitId: state.circuitId,
      }),
    });
  } catch {
    /* offline personal best still counts locally */
  }
}

function shiftCircuit(dir: number) {
  const list = playableCircuits();
  const index = list.findIndex((circuit) => circuit.id === state.circuitId);
  const next = list[(index + dir + list.length) % list.length];
  mountCircuit(next.id);
}

function inputNow() {
  if (state.mode === "attract") return pilot(run);
  return { left: keys.left, right: keys.right, jump: keys.jump };
}

function tick(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (garage && !garageEl.classList.contains("hidden")) {
    garage.render(now);
  } else if (world && (state.mode === "attract" || state.mode === "run")) {
    acc += dt;
    while (acc >= 1 / 60) {
      const input = inputNow();
      if (state.mode === "run") {
        const bits = bitsOf(input);
        if (bits !== state.lastBits) {
          state.events.push({ f: run.frame, v: bits });
          state.lastBits = bits;
        }
      }
      step(run, input);
      if (state.mode === "run") {
        if (run.targetLane !== lastLaneTarget) audio.cue("lane");
        lastLaneTarget = run.targetLane;
        if (run.place < lastPlace) {
          audio.cue("pickup");
          world?.burst("pickup");
        }
        lastPlace = run.place;
        for (const fx of run.fx as { k: string }[]) {
          if (fx.k === "jump") audio.cue("jump");
          else if (fx.k === "boost") {
            audio.cue("boost");
            world?.burst("boost");
          } else if (fx.k === "ramp") audio.cue("ramp");
          else if (fx.k === "near") audio.cue("near");
          else if (fx.k === "bump" || fx.k === "crash") audio.cue("bump");
        }
      }
      if (run.fx.some((fx: { k: string }) => fx.k === "pitstop") && state.mode === "run") openPitstop();
      run.fx = [];
      acc -= 1 / 60;
      if (run.state !== "run") break;
    }
    world.sync(run.z, run.laneMilli, run.jumpY, run.obstacles, run.speed, run.boost);
    world.render(now);
    audio.tick(Number(document.querySelector("#hud-kmh")?.textContent || 0), state.mode === "run" && run.state === "run", dt);
    if (state.mode === "run") hearts();
    if (run.state !== "run" && state.mode === "run") finishRun();
    if (run.state !== "run" && state.mode === "attract") {
      run = createRun(state.circuitId, state.seed || 1);
      pilot = createAutopilot();
    }
  } else if (world) {
    if (state.mode === "pitstop") world.sync(run.z, run.laneMilli, run.jumpY, run.obstacles, run.speed, run.boost);
    world.render(now);
  }

  if (state.mode === "pitstop") {
    const left = Math.max(0, 6 - (now - pitTimer) / 1000);
    document.querySelector("#pit-timer")!.textContent = String(Math.ceil(left));
    if (left <= 0) answerPit(null);
  }
  requestAnimationFrame(tick);
}

function onSwipeEnd(x: number, y: number) {
  if (!swipe) return;
  const dx = x - swipe.x;
  const dy = y - swipe.y;
  swipe = null;
  if (Math.hypot(dx, dy) < 28) return;
  if (state.mode === "attract") {
    if (Math.abs(dy) > Math.abs(dx)) shiftCircuit(dy < 0 ? 1 : -1);
    else startRanked();
    return;
  }
  if (state.mode !== "run") return;
  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) pulse("left");
    else pulse("right");
  } else if (dy < 0) pulse("jump");
}

function pulse(which: "left" | "right" | "jump") {
  keys[which] = true;
  window.setTimeout(() => {
    keys[which] = false;
  }, 220);
}

function fillGarage() {
  const teeRow = document.querySelector("#tee-row")!;
  const helmetRow = document.querySelector("#helmet-row")!;
  const vehicleRow = document.querySelector("#vehicle-row")!;
  teeRow.innerHTML = "";
  TEES.forEach((tee) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = tee.name;
    button.className = state.tee === tee.id ? "on" : "";
    button.addEventListener("click", () => {
      state.tee = tee.id;
      localStorage.setItem("ggp-tee", tee.id);
      garage?.setLook(teeName(state.tee), state.helmet);
      fillGarage();
    });
    teeRow.appendChild(button);
  });
  helmetRow.innerHTML = "";
  HELMETS.forEach((helmet) => {
    const button = document.createElement("button");
    button.type = "button";
    const locked = helmet.locked && !state.invite;
    button.textContent = locked ? `${helmet.name} · invite` : helmet.name;
    button.disabled = locked;
    button.className = state.helmet === helmet.id ? "on" : "";
    button.addEventListener("click", () => {
      state.helmet = helmet.id;
      localStorage.setItem("ggp-helmet", helmet.id);
      garage?.setLook(teeName(state.tee), state.helmet);
      fillGarage();
    });
    helmetRow.appendChild(button);
  });
  vehicleRow.innerHTML = "";
  VEHICLES.forEach((vehicle) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = vehicle.locked ? `${vehicle.name} · upcoming` : vehicle.name;
    button.disabled = vehicle.locked;
    button.className = vehicle.locked ? "" : "on";
    vehicleRow.appendChild(button);
  });
  document.querySelector("#invite-code")!.textContent = localStorage.getItem("ggp-code") || "GOA-····";
}

function openGarage() {
  state.mode = "panel";
  garageEl.classList.remove("hidden");
  attract.classList.add("hidden");
  const host = document.querySelector<HTMLElement>("#garage-stage")!;
  garage?.dispose();
  garage = new GarageView(host, teeName(state.tee), state.helmet);
  fillGarage();
}

function closePanels() {
  garageEl.classList.add("hidden");
  mapEl.classList.add("hidden");
  boardEl.classList.add("hidden");
  garage?.dispose();
  garage = null;
  if (state.pending && resultEl.classList.contains("hidden") === false) state.mode = "result";
  else if (run.state === "run" && attract.classList.contains("hidden")) state.mode = "run";
  else {
    state.mode = "attract";
    showAttract();
  }
}

function fillMap() {
  const host = document.querySelector<HTMLElement>("#leaflet-map")!;
  const canvasMap = document.querySelector<HTMLCanvasElement>("#map-canvas")!;
  mountGoaMap(
    host,
    canvasMap,
    state.circuitId,
    (circuit) => (!circuit.playable ? "Coming soon" : unlocked(circuit) ? "Play" : "Preview"),
    (id) => {
      closePanels();
      mountCircuit(id);
    },
  );
  refreshGoaMap();
  const list = document.querySelector("#map-list")!;
  list.innerHTML = "";
  CIRCUITS.forEach((circuit) => {
    const item = document.createElement("li");
    if (circuit.playable) {
      const button = document.createElement("button");
      button.type = "button";
      const gate = unlocked(circuit) ? "Play" : "Preview";
      button.textContent = `${String(circuit.n).padStart(2, "0")} ${circuit.name} · ${circuit.difficulty} · ${gate}`;
      button.addEventListener("click", () => {
        closePanels();
        mountCircuit(circuit.id);
      });
      item.appendChild(button);
    } else {
      item.textContent = `${String(circuit.n).padStart(2, "0")} ${circuit.name} · ${circuit.lat.toFixed(3)}°N ${circuit.lon.toFixed(3)}°E · ${circuit.difficulty} · Coming soon`;
    }
    list.appendChild(item);
  });
}

async function fillBoard(scope: "season" | "circuit") {
  const list = document.querySelector("#board-list")!;
  const you = document.querySelector("#board-you")!;
  list.innerHTML = "";
  you.textContent = "Loading";
  try {
    const query = new URLSearchParams({ scope, circuitId: state.circuitId, playerId });
    const response = await apiFetch(`/api/ggp/leaderboard?${query}`);
    const body = await response.json();
    if (!body.entries?.length) you.textContent = "The board is open. Finish a circuit and claim a name.";
    else you.textContent = body.you ? `You are #${body.you.rank}` : "";
    for (const entry of body.entries || []) {
      const item = document.createElement("li");
      item.textContent = `${entry.rank}. ${entry.nickname} · ${entry.score}`;
      list.appendChild(item);
    }
  } catch {
    you.textContent = "Board unavailable offline.";
  }
}

document.querySelector("#play-btn")!.addEventListener("click", () => startRanked());
document.querySelector("#prev-circuit")!.addEventListener("click", () => shiftCircuit(-1));
document.querySelector("#next-circuit")!.addEventListener("click", () => shiftCircuit(1));
document.querySelector("#open-map")!.addEventListener("click", () => {
  mapEl.classList.remove("hidden");
  attract.classList.add("hidden");
  state.mode = "panel";
  fillMap();
});
document.querySelector("#pit-skip")!.addEventListener("click", () => answerPit(null));
document.querySelector("#again-btn")!.addEventListener("click", () => startRanked());
document.querySelector("#result-garage")!.addEventListener("click", openGarage);
document.querySelector("#result-map")!.addEventListener("click", () => {
  mapEl.classList.remove("hidden");
  fillMap();
});
document.querySelector("#result-board")!.addEventListener("click", () => {
  boardEl.classList.remove("hidden");
  fillBoard("season");
});
document.querySelector("#garage-close")!.addEventListener("click", closePanels);
document.querySelector("#map-close")!.addEventListener("click", closePanels);
document.querySelector("#board-close")!.addEventListener("click", closePanels);
document.querySelectorAll<HTMLButtonElement>(".board-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".board-tabs button").forEach((item) => item.classList.remove("on"));
    button.classList.add("on");
    fillBoard(button.dataset.scope === "circuit" ? "circuit" : "season");
  });
});

document.querySelector("#claim-form")!.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = (document.querySelector<HTMLInputElement>("#claim-user")!).value.trim();
  const email = (document.querySelector<HTMLInputElement>("#claim-email")!).value.trim();
  const optIn = (document.querySelector<HTMLInputElement>("#claim-opt")!).checked;
  const msg = document.querySelector("#claim-msg")!;
  try {
    const response = await apiFetch("/api/ggp/players/claim", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId, username, email, optIn }),
    });
    const body = await response.json();
    if (!response.ok) {
      msg.textContent = body.error === "taken" ? "That name is taken." : "Use 3–16 letters, numbers, or _.";
      return;
    }
    localStorage.setItem("ggp-username", body.username);
    msg.textContent = `Riding as ${body.username}`;
    await submitRun();
  } catch {
    msg.textContent = "Saved on this phone. Board syncs when the server is back.";
  }
});

document.querySelector("#invite-form")!.addEventListener("submit", async (event) => {
  event.preventDefault();
  const code = (document.querySelector<HTMLInputElement>("#invite-input")!).value.trim().toUpperCase();
  const msg = document.querySelector("#invite-msg")!;
  try {
    const response = await apiFetch("/api/ggp/invite/redeem", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId, code }),
    });
    const body = await response.json();
    if (!response.ok) {
      msg.textContent = "That invite code did not unlock a skin.";
      return;
    }
    state.invite = true;
    localStorage.setItem("ggp-invite", "1");
    msg.textContent = body.message || "Invite helmet unlocked. Cosmetic only.";
    fillGarage();
  } catch {
    msg.textContent = "Invite check needs the server.";
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") keys.left = true;
  if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") keys.right = true;
  if (event.key === "ArrowUp" || event.key === " " || event.key === "w" || event.key === "W") {
    keys.jump = true;
    event.preventDefault();
  }
  if (state.mode === "attract" && (event.key === "Enter" || event.key === "ArrowLeft" || event.key === "ArrowRight")) startRanked();
});
window.addEventListener("keyup", (event) => {
  if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") keys.left = false;
  if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") keys.right = false;
  if (event.key === "ArrowUp" || event.key === " " || event.key === "w" || event.key === "W") keys.jump = false;
});
canvas.addEventListener("pointerdown", (event) => {
  audio.unlock();
  swipe = { x: event.clientX, y: event.clientY };
});
document.querySelector("#play-btn")?.addEventListener("pointerdown", () => audio.unlock());
const muteBtn = document.querySelector<HTMLButtonElement>("#mute-btn");
if (muteBtn) {
  muteBtn.textContent = audio.muted ? "×" : "♪";
  muteBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    audio.unlock();
    audio.setMuted(!audio.muted);
    muteBtn.textContent = audio.muted ? "×" : "♪";
  });
}
window.addEventListener("pointerup", (event) => onSwipeEnd(event.clientX, event.clientY));
window.addEventListener("resize", () => {
  world?.resize();
  garage?.resize();
});

async function boot() {
  try {
    const response = await apiFetch("/api/ggp/session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ playerId }),
    });
    if (response.ok) {
      const body = await response.json();
      if (body.inviteCode) localStorage.setItem("ggp-code", body.inviteCode);
      if (body.inviteUnlocked) {
        state.invite = true;
        localStorage.setItem("ggp-invite", "1");
      }
      if (Array.isArray(body.cleared)) {
        state.cleared = body.cleared;
        localStorage.setItem("ggp-cleared", JSON.stringify(state.cleared));
      }
    }
  } catch {
    /* instant play does not wait on the network */
  }
  try {
    painted = await loadPaintedTextures();
    setPaintedFacade(painted.fontainhas);
  } catch {
    painted = null;
  }
  const requested = circuitById(state.circuitId);
  mountCircuit(requested.playable ? requested.id : "morjim");
  requestAnimationFrame(tick);
}

if (new URLSearchParams(location.search).get("qa") === "1") {
  (window as unknown as { __ggp?: () => typeof run; __ggpView?: () => ReturnType<CircuitWorld["screenState"]> | null }).__ggp = () => run;
  (window as unknown as { __ggpView?: () => ReturnType<CircuitWorld["screenState"]> | null }).__ggpView = () => world?.screenState() ?? null;
}
boot();
hud.classList.remove("hidden");
if (new URLSearchParams(location.search).get("embed") === "1") document.body.classList.add("embed");
