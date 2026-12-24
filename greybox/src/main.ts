import * as THREE from "three";
import { GreyboxInput } from "../input/touch.ts";
import { createGreyboxCamera, followCamera } from "../render/camera.ts";
import { createGreyboxScene, syncVectors } from "../render/environment.ts";
import { createScooterProxy, syncScooter } from "../render/scooter.ts";
import { advanceClock, createClock, interpolate } from "../sim/loop.ts";
import { surfaceAt, testWorld } from "../sim/track.ts";
import { createVehicle, type SimWorld } from "../sim/vehicle.ts";
import { FrameTelemetry } from "../telemetry/performance.ts";
import { renderHud } from "../ui/raceHud.ts";

const canvas = document.querySelector<HTMLCanvasElement>("#view")!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight, false);

const world: SimWorld = { surfaceAt, colliders: testWorld() };
const vehicle = createVehicle(-18, 0, 0);
const clockState = createClock(vehicle);
const input = new GreyboxInput();
input.bind();
const telemetry = new FrameTelemetry();
const { scene, velocity, heading, normal } = createGreyboxScene();
const scooter = createScooterProxy();
scene.add(scooter);
const camera = createGreyboxCamera(window.innerWidth / window.innerHeight);
const timer = new THREE.Clock();
let hidden = false;
let contactHold = 0;
let heldNx = 0;
let heldNz = 0;

document.addEventListener("visibilitychange", () => {
  hidden = document.hidden;
  if (!hidden) timer.getDelta();
});

function reset() {
  Object.assign(vehicle, createVehicle(-18, 0, 0));
  clockState.previous = { ...vehicle };
  clockState.current = vehicle;
  clockState.acc = 0;
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight, false);
});

function frame() {
  requestAnimationFrame(frame);
  if (hidden) return;
  const dt = timer.getDelta();
  if (input.wantsReset()) reset();
  const steps = advanceClock(clockState, dt, input.sample(dt, Math.hypot(vehicle.vx, vehicle.vz)), world);
  const view = interpolate(clockState);
  syncScooter(scooter, view);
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
  syncVectors(velocity, heading, normal, shown);
  followCamera(camera, view, dt);
  telemetry.mark(steps);
  renderHud(shown, telemetry, input.assist);
  renderer.render(scene, camera);
}

frame();

declare global {
  interface Window {
    __greybox?: () => unknown;
  }
}

const qa = new URLSearchParams(location.search).has("qa");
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
  frame: telemetry.summary(),
});
