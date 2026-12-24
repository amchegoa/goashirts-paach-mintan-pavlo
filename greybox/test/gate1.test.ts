import assert from "node:assert/strict";
import test from "node:test";
import { assistThrottle, createDigitalSteer, driveThrottle, mapPlayerSteer, screenOffset, steerFromHold, stepDigitalSteer } from "../input/steer.ts";
import { HeldPointers } from "../input/touch.ts";
import { runSlalom } from "./slalom.ts";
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
  assert.ok(right.yaw > 0.05, "positive simulation steer increases yaw");
});

test("right input turns toward the right of the chase camera", () => {
  const drive = (left: boolean, right: boolean) => {
    const state = createVehicle(0, 0, 0);
    state.vz = 10;
    const steer = mapPlayerSteer(left, right);
    run(state, { steer, throttle: 0.5, brake: 0 }, 0.9);
    const noseX = state.x + Math.sin(state.yaw) * 2;
    const noseZ = state.z + Math.cos(state.yaw) * 2;
    return { state, screen: screenOffset(noseX, noseZ, 0), steer };
  };
  const right = drive(false, true);
  const left = drive(true, false);
  assert.ok(right.steer < 0, "right input maps to the screen-right steer sign");
  assert.ok(left.steer > 0, "left input maps to the screen-left steer sign");
  assert.ok(right.screen > 0.6, `right input went screen ${right.screen}`);
  assert.ok(left.screen < -0.6, `left input went screen ${left.screen}`);
  assert.ok(right.state.steer < 0, "handlebar steer follows the right turn");
  assert.ok(left.state.steer > 0, "handlebar steer follows the left turn");
  assert.ok(Math.abs(right.screen + left.screen) < 0.05, "screen turns are symmetric");
});

test("steering command builds and returns without snapping", () => {
  const digital = createDigitalSteer();
  const rise: number[] = [];
  for (let i = 0; i < 8; i++) rise.push(stepDigitalSteer(digital, false, true, DT));
  assert.ok(rise[0] > -0.2 && rise[0] < 0, `first step snapped to ${rise[0]}`);
  assert.ok(Math.abs(rise[rise.length - 1]) < 0.45, `short hold already at full lock, ${rise[rise.length - 1]}`);
  assert.ok(steerFromHold(0.08, -1) > -0.4, "a short hold should stay partial");
  for (let i = 0; i < 60; i++) stepDigitalSteer(digital, false, true, DT);
  assert.ok(digital.command < -0.82 && digital.command > -0.98, `held steer lock ${digital.command}`);
  for (let i = 1; i < rise.length; i++) assert.ok(rise[i] <= rise[i - 1] + 1e-9);
  const fall: number[] = [];
  for (let i = 0; i < 18; i++) fall.push(stepDigitalSteer(digital, false, false, DT));
  assert.ok(fall[0] < -0.55 && fall[0] > -0.92, `release snapped to ${fall[0]}`);
  assert.equal(digital.command, 0);

  const state = createVehicle(0, 0, 0);
  state.vz = 12;
  let prev = 0;
  for (let i = 0; i < 90; i++) {
    simulate(state, { steer: -1, throttle: 0.4, brake: 0 }, world, DT);
    if (i > 8) assert.ok(state.yawRate <= prev + 0.08, `yaw rate jumped ${prev} -> ${state.yawRate}`);
    prev = state.yawRate;
  }
  for (let i = 0; i < 60; i++) simulate(state, { steer: 0, throttle: 0.4, brake: 0 }, world, DT);
  assert.ok(Math.abs(state.steer) < 0.02, `steer did not return, ${state.steer}`);
  assert.ok(Math.abs(state.yawRate) < 0.08, `yaw rate did not settle, ${state.yawRate}`);
});

test("braking distance, then reverse from a stop", () => {
  const state = createVehicle(-18, 0, 0);
  state.vz = 15;
  state.u = 15;
  const z0 = state.z;
  let t = 0;
  while (t < 4) {
    simulate(state, { steer: 0, throttle: 0, brake: 1 }, world, DT);
    t += DT;
    if (speedOf(state) <= 0.3 || state.u <= 0.3) break;
  }
  const distance = state.z - z0;
  assert.ok(state.u < 0.35, `did not stop, u ${state.u}`);
  assert.ok(distance > 4 && distance < 28, `braking distance ${distance}`);
  const stoppedZ = state.z;
  run(state, { steer: 0, throttle: 1, brake: 1 }, 1.1);
  assert.ok(state.u < -1.5, `held brake did not reverse, u ${state.u}`);
  assert.ok(state.z < stoppedZ - 1.2, `reverse travel ${stoppedZ - state.z}`);
  assert.ok(state.u > -CONFIG.reverseSpeed - 0.05, `reverse faster than cap, u ${state.u}`);
  run(state, { steer: 0, throttle: 1, brake: 0 }, 1.2);
  assert.ok(state.u > 1.5, `release did not return to forward drive, u ${state.u}`);
  console.log(`braking distance from 15 m/s: ${distance.toFixed(2)} m`);
});

function hitWall(x: number, z: number, yaw: number, speed: number) {
  const state = createVehicle(x, z, yaw);
  state.vx = Math.sin(yaw) * speed;
  state.vz = Math.cos(yaw) * speed;
  let hit = false;
  for (let i = 0; i < 360; i++) {
    simulate(state, { steer: 0, throttle: 1, brake: 0 }, world, DT);
    if (state.contact) hit = true;
    if (hit && i > 30 && speedOf(state) < 1.2) break;
  }
  assert.ok(hit, "expected a wall hit");
  return state;
}

function noseGap(state: { z: number; yaw: number }) {
  const face = 40 - CONFIG.wallThickness / 2;
  return face - (state.z + Math.cos(state.yaw) * CONFIG.proxyFront);
}

test("wall contact can be escaped by steering or reverse", () => {
  const cases = [
    { name: "nose", x: 24, z: 34, yaw: 0, speed: 12, steer: mapPlayerSteer(false, true) },
    { name: "angled", x: 22, z: 34, yaw: 0.7, speed: 12, steer: 1 },
    { name: "graze", x: 20, z: 36, yaw: 1.15, speed: 10, steer: 1 },
  ];
  for (const item of cases) {
    const steered = hitWall(item.x, item.z, item.yaw, item.speed);
    const startGap = noseGap(steered);
    run(steered, { steer: item.steer, throttle: 1, brake: 0 }, 2);
    assert.ok(Number.isFinite(steered.x + steered.z + steered.yaw), `${item.name} steer went non-finite`);
    assert.ok(noseGap(steered) > -0.05, `${item.name} steer pushed through the wall, gap ${noseGap(steered)}`);
    assert.ok(
      speedOf(steered) > 2 && (noseGap(steered) > startGap + 0.15 || Math.abs(steered.yaw) > 0.7),
      `${item.name} steer stayed pinned, speed ${speedOf(steered)} gap ${noseGap(steered)} yaw ${steered.yaw}`,
    );

    const backed = hitWall(item.x, item.z, item.yaw, item.speed);
    run(backed, { steer: 0, throttle: 1, brake: 1 }, 1.6);
    assert.ok(backed.u < -1, `${item.name} reverse failed, u ${backed.u}`);
    assert.ok(noseGap(backed) > 1.1, `${item.name} reverse did not leave the wall, gap ${noseGap(backed)}`);
    assert.ok(noseGap(backed) > -0.05, `${item.name} reverse tunnelled, gap ${noseGap(backed)}`);
  }
});

test("grip limits lateral acceleration", () => {
  const open: SimWorld = {
    surfaceAt: () => ({ name: "asphalt", mu: CONFIG.asphaltMu, dragScale: 1 }),
    colliders: { segments: [], circles: [] },
  };
  const state = createVehicle(0, 0, 0);
  state.vz = 16;
  let peak = 0;
  let peakGrip = 0;
  for (let i = 0; i < 240; i++) {
    const vx = state.vx;
    const vz = state.vz;
    simulate(state, { steer: 1, throttle: 0.2, brake: 0 }, open, DT);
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
  const nose = maxZ + CONFIG.proxyFront;
  const innerFace = 40 - CONFIG.wallThickness / 2;
  assert.ok(nose < innerFace + 0.06, `nose tunnelled to z=${nose}, face ${innerFace}`);
  assert.ok(state.contact || state.z < innerFace, "expected wall contact");
});

test("drawn proxy fits inside the collision capsule", () => {
  const reach = CONFIG.capsuleHalfLength + CONFIG.capsuleRadius;
  assert.ok(reach + 1e-6 >= CONFIG.proxyFront, `front ${CONFIG.proxyFront} exceeds ${reach}`);
  assert.ok(reach + 1e-6 >= CONFIG.proxyRear, `rear ${CONFIG.proxyRear} exceeds ${reach}`);
  assert.ok(CONFIG.capsuleRadius + 1e-6 >= CONFIG.proxyHalfWidth, "proxy wider than capsule");
  const corner = Math.hypot(CONFIG.proxyHalfWidth, CONFIG.proxyFront - CONFIG.capsuleHalfLength);
  assert.ok(corner > CONFIG.capsuleRadius, "corner sample is unnecessary");
});

test("steering input maps monotonically to turn radius", () => {
  const open: SimWorld = {
    surfaceAt: () => ({ name: "asphalt", mu: CONFIG.asphaltMu, dragScale: 1 }),
    colliders: { segments: [], circles: [] },
  };
  const radiusAt = (steer: number, target: number) => {
    const state = createVehicle(0, 0, 0);
    const radii: number[] = [];
    for (let i = 0; i < 120 * 7; i++) {
      const speed = speedOf(state);
      simulate(
        state,
        { steer, throttle: speed < target - 0.15 ? 1 : speed < target ? 0.25 : 0, brake: speed > target + 0.25 ? 0.15 : 0 },
        open,
        DT,
      );
      if (i > 120 * 7 - 180) {
        radii.push(speedOf(state) / Math.max(1e-4, Math.abs(state.yawRate)));
      }
    }
    return radii.reduce((a, b) => a + b, 0) / radii.length;
  };
  for (const speed of [6, 12, 18]) {
    const quarter = radiusAt(0.25, speed);
    const half = radiusAt(0.5, speed);
    const full = radiusAt(1, speed);
    assert.ok(full < half - 0.4, `speed ${speed}: full ${full} not tighter than half ${half}`);
    assert.ok(half < quarter - 0.4, `speed ${speed}: half ${half} not tighter than quarter ${quarter}`);
  }
});

function brakeInTurn(open: SimWorld) {
  const state = createVehicle(0, 0, 0);
  state.vz = 14;
  for (let i = 0; i < 90; i++) simulate(state, { steer: 0.7, throttle: 0.45, brake: 0 }, open, DT);
  let peak = 0;
  for (let i = 0; i < 70; i++) {
    simulate(state, { steer: 0.7, throttle: 0, brake: 1 }, open, DT);
    peak = Math.max(peak, Math.abs(state.alphaR));
  }
  return { state, peak };
}

test("braking while steering slows the scooter without spinning it", () => {
  const open: SimWorld = {
    surfaceAt: () => ({ name: "asphalt", mu: CONFIG.asphaltMu, dragScale: 1 }),
    colliders: { segments: [], circles: [] },
  };
  const measure = (steer: number, speed: number) => {
    const state = createVehicle(0, 0, 0);
    state.vz = speed;
    state.u = speed;
    let peakSlip = 0;
    let yawTravel = 0;
    let prevYaw = state.yaw;
    const start = speedOf(state);
    for (let i = 0; i < Math.round(0.9 / DT); i++) {
      simulate(state, { steer, throttle: 0, brake: 1 }, open, DT);
      peakSlip = Math.max(peakSlip, Math.abs(state.alphaF), Math.abs(state.alphaR), Math.abs(Math.atan2(state.v, Math.max(Math.abs(state.u), 1))));
      let dy = state.yaw - prevYaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      yawTravel += Math.abs(dy);
      prevYaw = state.yaw;
    }
    return { state, peakSlip, yawTravel, start, end: speedOf(state) };
  };

  const straight = measure(0, 18);
  assert.ok(straight.end < straight.start - 4, `straight brake did not slow, ${straight.end}`);
  assert.ok(straight.yawTravel < 4 * Math.PI / 180, `straight brake yawed ${straight.yawTravel}`);
  assert.ok(straight.peakSlip < 6 * Math.PI / 180, `straight brake slip ${straight.peakSlip}`);

  for (const steer of [0.85, -0.85]) {
    const turned = measure(steer, 18);
    console.log(
      `brake steer ${steer}: slip ${(turned.peakSlip * 180 / Math.PI).toFixed(1)} deg, yaw ${(turned.yawTravel * 180 / Math.PI).toFixed(1)} deg, speed ${turned.start.toFixed(2)} -> ${turned.end.toFixed(2)}`,
    );
    assert.ok(turned.end < turned.start - 3, `brake in turn did not slow, ${turned.end}`);
    assert.ok(turned.peakSlip < 18 * Math.PI / 180, `brake in turn slip ${turned.peakSlip}`);
    assert.ok(turned.yawTravel < 55 * Math.PI / 180, `brake in turn spun ${turned.yawTravel}`);
    assert.ok(turned.yawTravel > 4 * Math.PI / 180, `brake in turn did not keep steering, ${turned.yawTravel}`);
    assert.ok(Math.sign(turned.state.yaw) === Math.sign(steer) || Math.abs(turned.state.yaw) < 0.02, "turn went the wrong way");
  }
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

test("released steering straightens and holds the line", () => {
  const state = createVehicle(-18, 0, 0);
  state.vz = 6.6;
  state.u = 6.6;
  const digital = createDigitalSteer();
  const cruise = () => ({ steer: stepDigitalSteer(digital, false, false, DT), throttle: assistThrottle(speedOf(state)), brake: 0 });
  for (let i = 0; i < 40; i++) simulate(state, cruise(), world, DT);
  for (let i = 0; i < Math.round(0.6 / DT); i++) {
    simulate(state, { steer: stepDigitalSteer(digital, false, true, DT), throttle: assistThrottle(speedOf(state)), brake: 0 }, world, DT);
  }
  const held = state.yaw;
  const releaseYaw = state.yaw;
  for (let i = 0; i < Math.round(0.7 / DT); i++) simulate(state, cruise(), world, DT);
  const extra = Math.abs(state.yaw - releaseYaw);
  const settled = state.yaw;
  for (let i = 0; i < Math.round(0.8 / DT); i++) simulate(state, cruise(), world, DT);
  const hold = Math.abs(state.yaw - settled);
  console.log(`release after 0.6s right: held ${(held * 180 / Math.PI).toFixed(1)} deg, extra ${(extra * 180 / Math.PI).toFixed(1)} deg, later ${(hold * 180 / Math.PI).toFixed(2)} deg`);
  assert.ok(Math.abs(held) > 0.12 && Math.abs(held) < 0.7, `turn size ${held}`);
  assert.ok(extra < 4.5 * Math.PI / 180, `heading kept changing by ${extra}`);
  assert.ok(hold < 1.2 * Math.PI / 180, `line did not hold, ${hold}`);
  assert.ok(Math.abs(state.yawRate) < 0.05, `yaw rate ${state.yawRate}`);
});

test("low speed steering stays controllable", () => {
  const state = createVehicle(-18, 0, 0);
  state.vz = 6.6;
  state.u = 6.6;
  while (speedOf(state) > 2.6) simulate(state, { steer: 0, throttle: 0, brake: 0.35 }, world, DT);
  const yaw0 = state.yaw;
  const speed0 = speedOf(state);
  const digital = createDigitalSteer();
  for (let i = 0; i < Math.round(0.45 / DT); i++) {
    simulate(state, { steer: stepDigitalSteer(digital, false, true, DT), throttle: 0.18, brake: 0 }, world, DT);
  }
  const turned = Math.abs(state.yaw - yaw0);
  const releaseYaw = state.yaw;
  for (let i = 0; i < Math.round(0.7 / DT); i++) {
    simulate(state, { steer: stepDigitalSteer(digital, false, false, DT), throttle: 0.18, brake: 0 }, world, DT);
  }
  const extra = Math.abs(state.yaw - releaseYaw);
  console.log(`low speed turn ${(turned * 180 / Math.PI).toFixed(1)} deg from ${speed0.toFixed(2)} m/s, extra ${(extra * 180 / Math.PI).toFixed(1)} deg`);
  assert.ok(turned > 6 * Math.PI / 180 && turned < 36 * Math.PI / 180, `low speed turn ${turned}`);
  assert.ok(extra < 8 * Math.PI / 180, `low speed heading kept changing by ${extra}`);
  assert.ok(Math.abs(state.yawRate) < 0.12, `low speed yaw rate ${state.yawRate}`);
  assert.ok(Number.isFinite(state.x + state.z + state.yaw));
});

test("automatic speed holds and brake still wins", () => {
  assert.equal(driveThrottle(0, false, true), 1);
  assert.equal(driveThrottle(0, true, false), 1);
  assert.equal(driveThrottle(0, false, false), 0);
  assert.equal(driveThrottle(1, true, true), 0);
  assert.equal(driveThrottle(1, false, true), 0);
});

test("releasing one finger leaves the other control held", () => {
  const pointers = new HeldPointers();
  pointers.down(1, "left");
  pointers.down(2, "brake");
  assert.equal(pointers.isDown("left"), true);
  assert.equal(pointers.isDown("brake"), true);
  pointers.up(2);
  assert.equal(pointers.isDown("left"), true, "releasing brake cleared the steer finger");
  assert.equal(pointers.isDown("brake"), false);
  pointers.down(3, "right");
  pointers.up(1);
  assert.equal(pointers.isDown("right"), true, "releasing left cleared the other finger");
  assert.equal(pointers.isDown("left"), false);
  pointers.up(3);
  assert.equal(pointers.isDown("right"), false);
});

test("speed stays up through a steer and drops only while braking", () => {
  const open: SimWorld = {
    surfaceAt: () => ({ name: "asphalt", mu: CONFIG.asphaltMu, dragScale: 1 }),
    colliders: { segments: [], circles: [] },
  };
  const state = createVehicle(0, 0, 0);
  const digital = createDigitalSteer();
  const drive = (left: boolean, right: boolean, brake: number) => ({
    steer: stepDigitalSteer(digital, left, right, DT),
    throttle: driveThrottle(brake, false, true),
    brake,
  });
  for (let i = 0; i < Math.round(6 / DT); i++) simulate(state, drive(false, false, 0), open, DT);
  const held = speedOf(state);
  assert.ok(held > 26, `automatic speed only reached ${held}`);
  let minSteerSpeed = held;
  for (let i = 0; i < Math.round(1.2 / DT); i++) {
    simulate(state, drive(false, true, 0), open, DT);
    minSteerSpeed = Math.min(minSteerSpeed, speedOf(state));
  }
  for (let i = 0; i < Math.round(1.2 / DT); i++) {
    simulate(state, drive(true, false, 0), open, DT);
    minSteerSpeed = Math.min(minSteerSpeed, speedOf(state));
  }
  assert.ok(minSteerSpeed > 22, `steering dropped speed to ${minSteerSpeed}`);
  assert.ok(minSteerSpeed > CONFIG.assistCruise + 4, `steering fell back toward cruise, ${minSteerSpeed}`);
  const beforeBrake = speedOf(state);
  for (let i = 0; i < Math.round(0.6 / DT); i++) simulate(state, drive(false, true, 1), open, DT);
  const braked = speedOf(state);
  assert.ok(braked < beforeBrake - 3, `brake did not slow the scooter, ${beforeBrake} -> ${braked}`);
  for (let i = 0; i < Math.round(2.2 / DT); i++) simulate(state, drive(false, false, 0), open, DT);
  const recovered = speedOf(state);
  console.log(`auto speed ${held.toFixed(2)} m/s, steer min ${minSteerSpeed.toFixed(2)}, brake ${braked.toFixed(2)}, recovered ${recovered.toFixed(2)}`);
  assert.ok(recovered > braked + 3, `speed did not return after brake release, ${recovered}`);
  assert.ok(recovered > 22, `released brake settled at ${recovered}`);
});

test("delayed phone driver weaves the slalom", () => {
  for (const delay of [0.15, 0.2, 0.25]) {
    const result = runSlalom({ delay });
    console.log(
      `slalom delay ${delay.toFixed(2)}: clean ${result.clean}/6 contacts ${result.contacts} stuck ${result.stuck} yaw ${result.yawTravel} margin ${result.margin} minSpeed ${result.minSpeed}`,
    );
    assert.equal(result.stuck, false, `delay ${delay} stuck after ${result.stuckTime}s`);
    assert.equal(result.contacts, 0, `delay ${delay} contacts ${result.contacts}`);
    assert.equal(result.clean, 6, `delay ${delay} clean ${result.clean}: ${JSON.stringify(result.detail)}`);
    assert.ok(result.finished, `delay ${delay} did not finish, z ${result.end.z}`);
    assert.ok(result.yawTravel < 16, `delay ${delay} heading spun through ${result.yawTravel} rad`);
    assert.ok(result.margin >= 1.05, `delay ${delay} closest cone gap ${result.margin}`);
    assert.ok(result.minSpeed >= 4.5, `delay ${delay} slowed to ${result.minSpeed}`);
  }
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
