import * as THREE from "three";
import { GreyboxInput } from "../input/touch.ts";
import { createGreyboxCamera, followCamera } from "../render/camera.ts";
import { createCircuitScene, createGhostScooter, placeOnCircuit } from "../render/circuit.ts";
import { createGreyboxScene, syncVectors } from "../render/environment.ts";
import { configureRenderer, createLookComposer, followSun, installCoastalLook } from "../render/look.ts";
import { createScooterProxy, setBoostGlow, syncScooter } from "../render/scooter.ts";
import { createBoost, rechargeBoost, resetBoost, stepBoost, tryActivateBoost } from "../sim/boost.ts";
import { CHECKPOINTS, circuitHeightAt, circuitStart, circuitWorldQuery } from "../sim/circuit.ts";
import { CONFIG, DT } from "../sim/config.ts";
import { advanceClock, createClock, interpolate } from "../sim/loop.ts";
import { createRace, ghostAt, resetRace, stepRace, type GhostSample } from "../sim/race.ts";
import { surfaceAt, testWorld } from "../sim/track.ts";
import { createVehicle, type SimWorld } from "../sim/vehicle.ts";
import { FrameTelemetry } from "../telemetry/performance.ts";
import { renderBoost, renderHud, renderTiming } from "../ui/raceHud.ts";

const params = new URLSearchParams(location.search);
const gate1 = params.get("gate") === "1";
const canvas = document.querySelector<HTMLCanvasElement>("#view")!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight, false);
configureRenderer(renderer);

const world: SimWorld = gate1 ? { surfaceAt, colliders: testWorld() } : circuitWorldQuery();
const start = gate1 ? { x: -18, z: 0, yaw: 0 } : circuitStart();
const vehicle = createVehicle(start.x, start.z, start.yaw);
const clockState = createClock(vehicle);
const input = new GreyboxInput();
input.bind();
const telemetry = new FrameTelemetry();
const built = gate1 ? createGreyboxScene() : createCircuitScene();
const scene = built.scene;
const look = installCoastalLook(scene, renderer);
const vectors = gate1 && "velocity" in built ? built : null;
const scooter = createScooterProxy();
scene.add(scooter);
const ghostMesh = gate1 ? null : createGhostScooter(scooter);
if (ghostMesh) scene.add(ghostMesh);
const camera = createGreyboxCamera(window.innerWidth / window.innerHeight);
const composer = createLookComposer(renderer, scene, camera);
const timer = new THREE.Clock();
const race = createRace();
const boost = createBoost();
let hidden = false;
let snapCamera = true;
let contactHold = 0;
let heldNx = 0;
let heldNz = 0;
let lapSamples: GhostSample[] = [];
let bestSamples: GhostSample[] = loadGhost();
let sampleTick = 0;
let pendingBoost = false;

const help = document.querySelector("#help");
if (help) {
  help.textContent = gate1
    ? "Gate 1 test area · left and right steer · speed holds by itself · BOOST or Shift · hold BRAKE or S to slow, then reverse · R reset · T automatic speed"
    : "Gate 2 circuit · left and right steer · speed holds by itself · BOOST or Shift · hold BRAKE or S to slow, then reverse · R reset · T automatic speed";
}
const timing = document.querySelector<HTMLElement>("#timing");
if (timing && gate1) timing.hidden = true;

document.addEventListener("visibilitychange", () => {
  hidden = document.hidden;
  if (!hidden) timer.getDelta();
});

function loadGhost(): GhostSample[] {
  try {
    const raw = localStorage.getItem("greybox-best-ghost");
    if (!raw) return [];
    const parsed = JSON.parse(raw) as GhostSample[];
    if (!Array.isArray(parsed) || parsed.length < 2) return [];
    for (let i = 1; i < parsed.length; i++) {
      if (!(parsed[i].t > parsed[i - 1].t)) return [];
    }
    return parsed;
  } catch {
    return [];
  }
}

function saveGhost(samples: GhostSample[]) {
  try {
    localStorage.setItem("greybox-best-ghost", JSON.stringify(samples));
  } catch {
    // Private mode can refuse storage. The ghost still lasts for this session.
  }
}

function reset() {
  const pose = gate1 ? { x: -18, z: 0, yaw: 0 } : circuitStart();
  Object.assign(vehicle, createVehicle(pose.x, pose.z, pose.yaw));
  clockState.previous = { ...vehicle };
  clockState.current = vehicle;
  clockState.acc = 0;
  resetRace(race);
  resetBoost(boost);
  pendingBoost = false;
  lapSamples = [];
  sampleTick = 0;
  snapCamera = true;
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  composer.setSize(window.innerWidth, window.innerHeight);
});

function frame() {
  requestAnimationFrame(frame);
  if (hidden) return;
  const dt = timer.getDelta();
  if (input.wantsReset()) reset();
  const drive = input.sample(dt, Math.hypot(vehicle.vx, vehicle.vz));
  if (input.takeBoostPress()) pendingBoost = true;
  const steps = advanceClock(clockState, dt, drive, world, (previous, current) => {
    if (gate1) return;
    const runningBefore = race.running;
    const result = stepRace(race, previous.x, previous.z, current.x, current.z, DT, CHECKPOINTS);
    if (!runningBefore && race.running) rechargeBoost(boost);
    if (race.running && lapSamples.length === 0) {
      lapSamples.push({ t: 0, x: current.x, z: current.z, yaw: current.yaw });
    }
    if (result.lapCompleted && result.lapTime != null) {
      rechargeBoost(boost);
      // Record the finish pose at the lap time. stepRace has already reset race.time to 0.
      lapSamples.push({ t: result.lapTime, x: current.x, z: current.z, yaw: current.yaw });
      if (race.bestLap === result.lapTime) {
        bestSamples = lapSamples.filter((sample, index, all) => index === 0 || sample.t > all[index - 1].t);
        saveGhost(bestSamples);
      }
      lapSamples = race.running ? [{ t: 0, x: current.x, z: current.z, yaw: current.yaw }] : [];
      sampleTick = 0;
    } else if (race.running) {
      sampleTick += 1;
      if (sampleTick % 4 === 0) lapSamples.push({ t: race.time, x: current.x, z: current.z, yaw: current.yaw });
    }
  }, () => {
    if (pendingBoost) {
      if (drive.brake <= 0.15) tryActivateBoost(boost);
      pendingBoost = false;
    }
    stepBoost(boost, DT, drive.brake);
    return { ...drive, boost: boost.active };
  });
  const view = interpolate(clockState);
  syncScooter(scooter, view);
  setBoostGlow(scooter, boost.active);
  if (!gate1) placeOnCircuit(scooter, view);
  if (ghostMesh) {
    const ghost = race.running ? ghostAt(bestSamples, race.time) : null;
    ghostMesh.visible = !!ghost;
    if (ghost) {
      ghostMesh.position.set(ghost.x, circuitHeightAt(ghost.x, ghost.z), ghost.z);
      ghostMesh.rotation.order = "YXZ";
      ghostMesh.rotation.y = ghost.yaw;
    }
  }
  if (vehicle.contact) {
    contactHold = 0.35;
    heldNx = vehicle.contactNx;
    heldNz = vehicle.contactNz;
  } else {
    contactHold = Math.max(0, contactHold - dt);
  }
  const shown = contactHold > 0
    ? { ...vehicle, contact: true, contactNx: heldNx, contactNz: heldNz }
    : vehicle;
  if (vectors) syncVectors(vectors.velocity, vectors.heading, vectors.normal, shown);
  followCamera(camera, view, dt, gate1 ? 0 : circuitHeightAt(view.x, view.z), !gate1, snapCamera);
  followSun(look.sun, view.x, view.z);
  snapCamera = false;
  const fovTarget = boost.active ? 68 : 62;
  camera.fov += (fovTarget - camera.fov) * (1 - Math.exp(-8 * dt));
  camera.updateProjectionMatrix();
  telemetry.mark(steps);
  const boostLine = renderBoost(boost.charges, CONFIG.boostCharges, boost.remaining, boost.active);
  renderHud(shown, telemetry, input.assist, boostLine);
  if (!gate1) renderTiming(race, CHECKPOINTS.length, bestSamples.length > 0);
  composer.render();
}

frame();

declare global {
  interface Window {
    __greybox?: () => unknown;
  }
}

const qa = params.has("qa");
if (qa) {
  (window as unknown as { __greyboxPlace: (x: number, z: number, yaw: number, speed: number) => void }).__greyboxPlace = (
    x,
    z,
    yaw,
    speed,
  ) => {
    Object.assign(vehicle, createVehicle(x, z, yaw));
    vehicle.vx = Math.sin(yaw) * speed;
    vehicle.vz = Math.cos(yaw) * speed;
    clockState.previous = { ...vehicle };
    clockState.acc = 0;
  };
}

window.__greybox = () => ({
  x: vehicle.x,
  y: gate1 ? 0 : circuitHeightAt(vehicle.x, vehicle.z),
  z: vehicle.z,
  yaw: vehicle.yaw,
  speed: Math.hypot(vehicle.vx, vehicle.vz),
  u: vehicle.u,
  v: vehicle.v,
  steer: vehicle.steer,
  lean: vehicle.lean,
  slipF: vehicle.alphaF,
  slipR: vehicle.alphaR,
  yawRate: vehicle.yawRate,
  gripF: vehicle.gripF,
  gripR: vehicle.gripR,
  contact: vehicle.contact,
  contactNx: vehicle.contactNx,
  contactNz: vehicle.contactNz,
  surface: vehicle.surface,
  lap: race.lap,
  lapTime: race.time,
  lastLap: race.lastLap,
  bestLap: race.bestLap,
  checkpoint: race.next,
  ghost: bestSamples.length > 0,
  ghostX: race.running ? ghostAt(bestSamples, race.time)?.x ?? null : null,
  ghostZ: race.running ? ghostAt(bestSamples, race.time)?.z ?? null : null,
  throttle: input.throttle,
  brake: input.brake,
  steerCmd: input.steer,
  touch: input.touchState(),
  boostCharges: boost.charges,
  boostActive: boost.active,
  boostRemaining: boost.remaining,
  frame: telemetry.summary(),
});
