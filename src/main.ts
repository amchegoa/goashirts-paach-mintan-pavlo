import { createAutopilot } from "../shared/autopilot.js";
import { CIRCUITS, HELMETS, TEES, VEHICLES, circuitById, playableCircuits } from "../shared/circuits.js";
import { riddleFor } from "../shared/riddles.js";
import { applyPitstop, bitsOf, createRun, kmhOf, resultOf, step } from "../shared/sim.js";
import { GarageView } from "./garage";
import { mountGoaMap, refreshGoaMap } from "./map";
import { CircuitWorld } from "./world";
import { RideAudio } from "./audio";
import { setPaintedFacade } from "./models";
import { setSurfaceMaps, type PaintedTextures } from "./textures";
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
  mode: "attract" as "attract" | "run" | "pitstop" | "result" | "panel" | "finish",
  tee: localStorage.getItem("ggp-tee") || "patrao",
  helmet: localStorage.getItem("ggp-helmet") || "black",
  cam: (localStorage.getItem("ggp-cam-v6") === "helmet" ? "helmet" : "chase") as "helmet" | "chase",
  smashUntil: 0,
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
const keys = { left: false, right: false, jump: false, honk: false, tuck: false };
let swipe: { x: number; y: number; t: number; moved: boolean } | null = null;
const swipeQueue: ("left" | "right" | "jump")[] = [];
let pulseClear = 0;
let finishUntil = 0;
let calloutUntil = 0;
let spaceDown = 0;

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
  hud.classList.add("hidden");
  document.body.classList.add("attract-on");
  resultEl.classList.add("hidden");
  pitstopEl.classList.add("hidden");
}

function mountCircuit(id: string) {
  state.circuitId = id;
  world?.dispose();
  world = new CircuitWorld(canvas, circuitById(id), teeName(state.tee), state.helmet, painted);
  world.setCamMode(state.cam);
  document.body.classList.toggle("helmet", state.cam === "helmet");
  const camBtn = document.querySelector("#cam-btn");
  if (camBtn) camBtn.textContent = state.cam === "helmet" ? "HELMET" : "CHASE";
  run = createRun(id, state.seed || 1);
  pilot = createAutopilot();
  state.mode = "attract";
  state.events = [];
  state.lastBits = 0;
  state.pitChoice = null;
  showAttract();
  world.sync(run.z, run.laneMilli, run.jumpY, run.obstacles, run.speed, run.boost);
}

function formatTimer(frame: number) {
  const total = Math.max(0, frame) / 60;
  const minutes = Math.floor(total / 60);
  const seconds = total - minutes * 60;
  return `${minutes}:${seconds.toFixed(2).padStart(5, "0")}`;
}

function drawSpeedo(kmh: number) {
  const canvas = document.querySelector<HTMLCanvasElement>("#speedo");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "rgba(12, 28, 24, 0.78)";
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, w * 0.46, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.86)";
  ctx.lineWidth = 4;
  ctx.stroke();
  const start = Math.PI * 0.75;
  const end = Math.PI * 2.25;
  ctx.strokeStyle = "#f4f1ea";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, w * 0.34, start, end);
  ctx.stroke();
  const t = Math.min(1, kmh / 160);
  ctx.strokeStyle = kmh > 130 ? "#ff5a4a" : "#ffe08a";
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, w * 0.34, start, start + (end - start) * t);
  ctx.stroke();
  const angle = start + (end - start) * t;
  ctx.strokeStyle = "#ff5a4a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2, h / 2);
  ctx.lineTo(w / 2 + Math.cos(angle) * w * 0.28, h / 2 + Math.sin(angle) * w * 0.28);
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.font = "700 28px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(String(kmh), w / 2, h / 2 + 8);
  ctx.font = "600 11px Poppins, sans-serif";
  ctx.fillText("KM/H", w / 2, h / 2 + 24);
}

function hearts() {
  document.querySelector("#hud-hearts")!.textContent = "♥ ".repeat(run.hearts).trim() || "—";
  document.querySelector("#hud-score")!.textContent = String(run.score);
  const pct = Math.min(100, Math.round((run.z / run.length) * 100));
  document.querySelector("#hud-progress")!.textContent = `${pct}%`;
  document.querySelector("#hud-kmh")!.textContent = String(kmhOf(run.speed));
  document.querySelector("#hud-place")!.textContent = `${run.place} / 8`;
  const timer = document.querySelector("#hud-timer");
  if (timer) timer.textContent = formatTimer(run.frame);
  const fill = document.querySelector<HTMLElement>("#boost-fill");
  if (fill) fill.style.width = `${Math.min(100, Math.round((run.boost / 90) * 100))}%`;
  const heat = document.querySelector("#hud-heat");
  if (heat) heat.textContent = run.patrao > 0 ? "PATRAO MODE" : run.z / run.length >= 0.75 ? "FINAL SPRINT!" : `HEAT x${run.heat || 1}`;
  const horn = document.querySelector("#horn-btn");
  horn?.classList.toggle("cool", run.honkCd > 0);
  document.querySelector("#patrao-tint")?.classList.toggle("hidden", !(run.patrao > 0));
  const lines = document.querySelector<HTMLElement>("#speedlines")!;
  const sprint = run.z / run.length >= 0.75;
  const kmhNow = kmhOf(run.speed);
  lines.classList.toggle("on", (kmhNow >= 115 || run.boost > 0) && (state.mode === "run" || state.mode === "finish"));
  lines.classList.toggle("sprint", kmhNow >= 115 && (sprint || run.patrao > 0));
  const kmh = kmhOf(run.speed);
  drawSpeedo(kmh);
  const map = document.querySelector<HTMLCanvasElement>("#minimap");
  if (map) world?.drawMinimap(map, run.z, run.obstacles);
  document.querySelector("#edge-blur")?.classList.toggle("on", state.cam === "helmet" && kmh >= 115 && (state.mode === "run" || state.mode === "finish"));
  if (performance.now() > calloutUntil) document.querySelector("#callout")?.classList.add("hidden");
}

function showCallout(text: string) {
  const el = document.querySelector("#callout");
  if (!el) return;
  el.textContent = text;
  el.classList.remove("hidden");
  calloutUntil = performance.now() + 2400;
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
  document.body.classList.remove("attract-on");
  hud.classList.remove("hidden");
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

function beginFinish() {
  const result = resultOf(run);
  state.pending = result;
  state.mode = "finish";
  finishUntil = performance.now() + 2000;
  if (world) world.celebrate = 2;
  audio.cue(result.finishState === "PAVLO" ? "finish" : "bump");
  const place = run.place === 1 ? "1ST PLACE!" : `${run.place} PLACE`;
  showCallout(result.finishState === "PAVLO" ? `FINISH! · ${place}` : "FALYA");
}

async function finishRun() {
  const result = state.pending || resultOf(run);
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
  if (pulseClear > 0) {
    pulseClear -= 1;
    if (pulseClear === 0) {
      keys.left = false;
      keys.right = false;
      keys.jump = false;
      keys.honk = false;
    }
  } else if (swipeQueue.length && state.mode === "run") {
    const next = swipeQueue.shift()!;
    keys.left = next === "left";
    keys.right = next === "right";
    keys.jump = next === "jump";
    pulseClear = 2;
  }
  if (swipe && !swipe.moved && state.mode === "run" && performance.now() - swipe.t > 180) keys.tuck = true;
  return { left: keys.left, right: keys.right, jump: keys.jump, honk: keys.honk, tuck: keys.tuck };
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
          } else if (fx.k === "ramp") {
            audio.cue("ramp");
            showCallout("PAACH MINTAN!");
          } else if (fx.k === "near") {
            audio.cue("near");
            world?.burst("pickup");
            showCallout("NEAR MISS! +50");
          } else if (fx.k === "bump" || fx.k === "crash") {
            audio.cue("bump");
            world?.impact(fx.k);
            showCallout(run.boost > 0 || run.patrao > 0 ? "PATRAO!" : ((fx as { text?: string }).text || "ARRE!"));
          } else if (fx.k === "cutmar" || fx.k === "turbo" || fx.k === "honk" || fx.k === "patrao" || fx.k === "smash" || fx.k === "sprint" || fx.k === "clear" || fx.k === "coin") {
            audio.cue(fx.k);
            if (fx.k === "smash") state.smashUntil = now + 220;
            if (fx.k === "smash" || fx.k === "honk" || fx.k === "clear") world?.impact(fx.k);
            if (fx.k === "cutmar") showCallout("CUT-MAR!");
            else if (fx.k === "honk") showCallout("PIP-PIP!");
            else if (fx.k === "patrao") showCallout("PATRAO!");
            else showCallout((fx as { text?: string }).text || fx.k.toUpperCase());
          }
        }
      }
      if (run.fx.some((fx: { k: string }) => fx.k === "pitstop") && state.mode === "run") openPitstop();
      run.fx = [];
      acc -= 1 / 60;
      if (run.state !== "run") break;
    }
    world.sync(run.z, run.laneMilli, run.jumpY, run.obstacles, run.speed, run.boost, { tuck: run.tucking, patrao: run.patrao > 0, drafting: run.drafting, invuln: run.invuln, heat: run.heat, turbo: run.turbo > 0, sprint: run.z / run.length >= 0.75, kmh: kmhOf(run.speed), smash: now < state.smashUntil });
    world.render(now);
    audio.tick(Number(document.querySelector("#hud-kmh")?.textContent || 0), state.mode === "run" && run.state === "run", dt);
    if (state.mode === "run") hearts();
    if (run.state !== "run" && state.mode === "run") beginFinish();
    if (run.state !== "run" && state.mode === "attract") {
      run = createRun(state.circuitId, state.seed || 1);
      pilot = createAutopilot();
    }
  } else if (world && state.mode === "finish") {
    const coast = Math.min(1, Math.max(0, 1 - (finishUntil - now) / 2000));
    world.sync(Math.min(run.length + 18000, run.z + coast * 16000), run.laneMilli, 0, run.obstacles, Math.max(80, run.speed * (1 - coast)), 0, { patrao: false, drafting: false, invuln: 0, heat: run.heat, sprint: true, kmh: kmhOf(run.speed) });
    world.render(now);
    hearts();
    if (now >= finishUntil) void finishRun();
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
  const held = performance.now() - swipe.t;
  const tucked = keys.tuck;
  swipe = null;
  keys.tuck = false;
  if (tucked || held > 180) return;
  if (Math.hypot(dx, dy) < 28) return;
  if (state.mode === "attract") {
    if (Math.abs(dy) > Math.abs(dx)) shiftCircuit(dy < 0 ? 1 : -1);
    else startRanked();
    return;
  }
  if (state.mode !== "run") return;
  if (Math.abs(dx) > Math.abs(dy)) swipeQueue.push(dx < 0 ? "left" : "right");
  else if (dy < 0) swipeQueue.push("jump");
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
  if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
    keys.jump = true;
    event.preventDefault();
  }
  if (event.key === " " || event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
    spaceDown = performance.now();
    window.setTimeout(() => {
      if (spaceDown && performance.now() - spaceDown >= 180) keys.tuck = true;
    }, 180);
    event.preventDefault();
  }
  if (event.key === "h" || event.key === "H") {
    keys.honk = true;
    pulseClear = 2;
  }
  if (state.mode === "attract" && (event.key === "Enter" || event.key === "ArrowLeft" || event.key === "ArrowRight")) startRanked();
});
window.addEventListener("keyup", (event) => {
  if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") keys.left = false;
  if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") keys.right = false;
  if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") keys.jump = false;
  if (event.key === " " || event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
    if (!keys.tuck && performance.now() - spaceDown < 180) swipeQueue.push("jump");
    keys.tuck = false;
    spaceDown = 0;
  }
});
canvas.addEventListener("pointerdown", (event) => {
  audio.unlock();
  swipe = { x: event.clientX, y: event.clientY, t: performance.now(), moved: false };
});
canvas.addEventListener("pointermove", (event) => {
  if (!swipe) return;
  if (Math.hypot(event.clientX - swipe.x, event.clientY - swipe.y) > 18) swipe.moved = true;
});
document.querySelector("#cam-btn")?.addEventListener("pointerdown", (event) => {
  event.stopPropagation();
  state.cam = state.cam === "helmet" ? "chase" : "helmet";
  localStorage.setItem("ggp-cam-v6", state.cam);
  world?.setCamMode(state.cam);
  document.body.classList.toggle("helmet", state.cam === "helmet");
  const camBtn = document.querySelector("#cam-btn");
  if (camBtn) camBtn.textContent = state.cam === "helmet" ? "HELMET" : "CHASE";
});
document.querySelector("#horn-btn")?.addEventListener("pointerdown", (event) => {
  event.stopPropagation();
  audio.unlock();
  if (state.mode !== "run" || run.honkCd > 0) return;
  keys.honk = true;
  pulseClear = 2;
});
function bindHold(id: string, key: "left" | "right" | "tuck") {
  const button = document.querySelector(id);
  button?.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
    event.preventDefault();
    audio.unlock();
    if (state.mode !== "run") return;
    keys[key] = true;
  });
  const release = () => {
    keys[key] = false;
  };
  button?.addEventListener("pointerup", release);
  button?.addEventListener("pointerleave", release);
  button?.addEventListener("pointercancel", release);
}
bindHold("#steer-left", "left");
bindHold("#steer-right", "right");
bindHold("#boost-btn", "tuck");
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
  painted = null;
  setPaintedFacade(null);
  setSurfaceMaps(null);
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
