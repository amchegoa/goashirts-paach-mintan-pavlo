import assert from "node:assert/strict";
import test from "node:test";
import { CONFIG, DT, PHYSICS_VERSION } from "../sim/config.ts";
import { sweepCircleSegment } from "../sim/collision.ts";
import { advanceClock, createClock } from "../sim/loop.ts";
import { playbackReplay, recordReplay } from "../sim/replay.ts";
import { surfaceAt, testWorld } from "../sim/track.ts";
import { createVehicle, simulate, speedOf, type SimWorld, type VehicleInput } from "../sim/vehicle.ts";

const world: SimWorld = { surfaceAt, colliders: testWorld() };

function run(state = createVehicle(), input: VehicleInput, seconds: number) {
  const steps = Math.round(seconds / DT);
  for (let i = 0; i < steps; i++) simulate(state, input, world, DT);
  return state;
}

test("steering symmetry", () => {
  const left = createVehicle(0, 0, 0);
  const right = createVehicle(0, 0, 0);
  left.vz = 12;
  right.vz = 12;
  run(left, { steer: -0.7, throttle: 0.4, brake: 0 }, 1.2);
  run(right, { steer: 0.7, throttle: 0.4, brake: 0 }, 1.2);
  assert.ok(Math.abs(left.x + right.x) < 1e-6, `x ${left.x} ${right.x}`);
  assert.ok(Math.abs(left.z - right.z) < 1e-6, `z ${left.z} ${right.z}`);
  assert.ok(Math.abs(left.yaw + right.yaw) < 1e-6, `yaw ${left.yaw} ${right.yaw}`);
  assert.ok(right.yaw > 0.05, "positive steer turns right");
});

test("braking distance and no reverse", () => {
  const state = createVehicle(-18, 0, 0);
  state.vz = 15;
  const z0 = state.z;
  run(state, { steer: 0, throttle: 0, brake: 1 }, 3);
  const distance = state.z - z0;
  assert.ok(speedOf(state) < 0.35, `speed ${speedOf(state)}`);
  assert.ok(state.u >= -1e-6, `reversed to ${state.u}`);
  assert.ok(distance > 4 && distance < 28, `braking distance ${distance}`);
  console.log(`braking distance from 15 m/s: ${distance.toFixed(2)} m`);
});

test("grip limits lateral acceleration", () => {
  const state = createVehicle(0, 0, 0);
  state.vz = 16;
  let peak = 0;
  let peakGrip = 0;
  for (let i = 0; i < 240; i++) {
    const vx = state.vx;
    const vz = state.vz;
    simulate(state, { steer: 1, throttle: 0.2, brake: 0 }, world, DT);
    const ax = (state.vx - vx) / DT;
    const az = (state.vz - vz) / DT;
    peak = Math.max(peak, Math.hypot(ax, az));
    peakGrip = Math.max(peakGrip, state.gripF, state.gripR);
  }
  const limit = CONFIG.asphaltMu * CONFIG.gravity * 1.35;
  assert.ok(peak < limit, `peak accel ${peak} exceeds ${limit}`);
  assert.ok(peakGrip <= 1.001, `grip ${peakGrip}`);
  console.log(`peak accel in a full-steer turn: ${peak.toFixed(2)} m/s^2, grip ${peakGrip.toFixed(3)}`);
});

test("no NaN at zero speed", () => {
  const state = createVehicle();
  run(state, { steer: 1, throttle: 0, brake: 1 }, 1);
  run(state, { steer: -1, throttle: 1, brake: 0 }, 0.5);
  for (const value of Object.values(state)) {
    if (typeof value === "number") assert.ok(Number.isFinite(value));
  }
  assert.equal(speedOf(createVehicle()), 0);
});

test("collision sweep does not tunnel a wall", () => {
  const hit = sweepCircleSegment(0, 0, 0, 30, CONFIG.capsuleRadius, { ax: -4, az: 10, bx: 4, bz: 10 });
  assert.ok(hit, "expected a hit");
  assert.ok(hit!.t > 0 && hit!.t < 1);

  const state = createVehicle(24, 20, 0);
  state.vz = 36;
  let maxZ = state.z;
  for (let i = 0; i < 180; i++) {
    simulate(state, { steer: 0, throttle: 0, brake: 0 }, world, DT);
    maxZ = Math.max(maxZ, state.z);
  }
  assert.ok(maxZ < 40 - CONFIG.capsuleRadius + 0.08, `tunnelled to z=${maxZ}`);
  assert.ok(state.contact || state.z < 40, "expected wall contact");
});

test("off-track recovery without snapping", () => {
  const state = createVehicle(54, 10, -Math.PI / 2);
  assert.equal(surfaceAt(state.x, state.z).name, "sand");
  const startX = state.x;
  run(state, { steer: 0, throttle: 1, brake: 0 }, 3.2);
  assert.ok(state.x < startX - 2, `did not drive back, x=${state.x}`);
  assert.equal(surfaceAt(state.x, state.z).name, "asphalt");
  assert.ok(Number.isFinite(state.yaw));
});

test("frame-rate independence of the fixed step", () => {
  const a = createVehicle(-18, 0, 0);
  const b = createVehicle(-18, 0, 0);
  const clockA = createClock(a);
  const clockB = createClock(b);
  const input = { steer: 0.35, throttle: 1, brake: 0 };
  for (let i = 0; i < 90; i++) advanceClock(clockA, 1 / 30, input, world);
  for (let i = 0; i < 180; i++) advanceClock(clockB, 1 / 60, input, world);
  assert.ok(Math.abs(a.x - b.x) < 1e-6, `x ${a.x} ${b.x}`);
  assert.ok(Math.abs(a.z - b.z) < 1e-6, `z ${a.z} ${b.z}`);
  assert.ok(Math.abs(a.yaw - b.yaw) < 1e-6, `yaw ${a.yaw} ${b.yaw}`);
});

test("replay versioning", () => {
  const initial = createVehicle(-18, 0, 0);
  const inputs = Array.from({ length: 180 }, (_, i) => ({
    steer: i > 40 ? 0.4 : 0,
    throttle: 1,
    brake: i > 140 ? 1 : 0,
  }));
  const replay = recordReplay(initial, inputs, world);
  assert.equal(replay.version, PHYSICS_VERSION);
  const played = playbackReplay(initial, replay, world);
  const direct = createVehicle(-18, 0, 0);
  for (const input of inputs) simulate(direct, input, world, DT);
  assert.ok(Math.abs(played.x - direct.x) < 1e-9);
  assert.ok(Math.abs(played.z - direct.z) < 1e-9);
  assert.throws(() => playbackReplay(initial, { ...replay, version: "old-lane-replay" }, world));
});

test("circle and slalom stay finite", () => {
  const circle = createVehicle(26, 11, 0);
  circle.vz = 10;
  for (let i = 0; i < 480; i++) simulate(circle, { steer: 0.55, throttle: 0.35, brake: 0 }, world, DT);
  assert.ok(Number.isFinite(circle.x + circle.z + circle.yaw));

  const slalom = createVehicle(0, 2, 0);
  for (let i = 0; i < 600; i++) {
    const steer = Math.sin(i / 28) * 0.8;
    simulate(slalom, { steer, throttle: 0.7, brake: 0 }, world, DT);
  }
  assert.ok(Number.isFinite(slalom.x + slalom.z + slalom.yaw));
  assert.ok(slalom.z > 8, `slalom did not advance, z=${slalom.z}`);
});
