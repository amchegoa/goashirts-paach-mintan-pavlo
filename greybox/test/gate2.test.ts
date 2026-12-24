import assert from "node:assert/strict";
import test from "node:test";
import { chaseGoal } from "../render/camera.ts";
import { createBoost, rechargeBoost, resetBoost, stepBoost, tryActivateBoost } from "../sim/boost.ts";
import { DT } from "../sim/config.ts";
import { simulate, speedOf } from "../sim/vehicle.ts";
import { CHECKPOINTS, CIRCUIT, CIRCUIT_LENGTH, CIRCUIT_SAMPLES, circuitHeightAt, circuitStart, circuitStraights, circuitSurfaceAt, circuitWorldQuery } from "../sim/circuit.ts";
import { createVehicle } from "../sim/vehicle.ts";
import { CONFIG } from "../sim/config.ts";
import { createRace, crossesGate, resetRace, stepRace } from "../sim/race.ts";
import { driveLap } from "./lap.ts";

const gates = CHECKPOINTS;

function cross(race: ReturnType<typeof createRace>, gateIndex: number, forward = true) {
  const gate = gates[gateIndex];
  const midX = (gate.ax + gate.bx) / 2;
  const midZ = (gate.az + gate.bz) / 2;
  const dir = forward ? 1 : -1;
  return stepRace(
    race,
    midX - gate.nx * 1.2 * dir,
    midZ - gate.nz * 1.2 * dir,
    midX + gate.nx * 1.2 * dir,
    midZ + gate.nz * 1.2 * dir,
    1 / 120,
    gates,
  );
}

test("circuit checkpoints only count in order", () => {
  assert.ok(gates.length >= 8, `checkpoint count ${gates.length}`);
  const race = createRace();
  const skipped = cross(race, 2);
  assert.equal(skipped.lapCompleted, false);
  assert.equal(race.next, 0, "a later gate must not count before the start gate");
  assert.equal(race.lap, 0);

  cross(race, 0);
  assert.equal(race.running, true);
  assert.equal(race.next, 1);

  const backwards = cross(race, 1, false);
  assert.equal(race.next, 1, "a reverse crossing must not advance the checkpoint");
  assert.equal(backwards.lapCompleted, false);

  cross(race, 3);
  assert.equal(race.next, 1, "skipping checkpoint 1 must not advance");

  for (let i = 1; i < gates.length; i++) cross(race, i);
  assert.equal(race.next, 0);
  assert.equal(race.lap, 0, "the finish must wait for the ordered gates");
  const finish = cross(race, 0);
  assert.equal(finish.lapCompleted, true);
  assert.equal(race.lap, 1);
  assert.ok((race.lastLap ?? 0) > 0);
});

test("reset clears the current lap and keeps the best time", () => {
  const race = createRace();
  cross(race, 0);
  for (let i = 1; i < gates.length; i++) cross(race, i);
  cross(race, 0);
  const best = race.bestLap;
  resetRace(race);
  assert.equal(race.running, false);
  assert.equal(race.time, 0);
  assert.equal(race.next, 0);
  assert.equal(race.lap, 0);
  assert.equal(race.bestLap, best);
});

test("a gate crossing needs the forward direction", () => {
  const gate = gates[0];
  const midX = (gate.ax + gate.bx) / 2;
  const midZ = (gate.az + gate.bz) / 2;
  assert.equal(crossesGate(midX - gate.nx, midZ - gate.nz, midX + gate.nx, midZ + gate.nz, gate), true);
  assert.equal(crossesGate(midX + gate.nx, midZ + gate.nz, midX - gate.nx, midZ - gate.nz, gate), false);
});

test("off-road grip is lower than the circuit asphalt", () => {
  const start = circuitStart();
  const road = circuitSurfaceAt(start.x, start.z);
  const sample = circuitWorldQuery();
  assert.equal(road.name, "asphalt");
  assert.equal(road.mu, CONFIG.asphaltMu);
  // Step sideways off the start straight onto the runoff.
  const grass = circuitSurfaceAt(start.x + 8, start.z);
  assert.notEqual(grass.name, "asphalt");
  assert.ok(grass.mu < road.mu, `off-road mu ${grass.mu}`);
  assert.equal(CONFIG.grassMu, 0.52);
  assert.equal(CONFIG.sandMu, 0.46);
  assert.ok(sample.bankAt);
  assert.ok(CIRCUIT_LENGTH > 1200 && CIRCUIT_LENGTH < 1800, `length ${CIRCUIT_LENGTH}`);
  assert.equal(CIRCUIT.roadHalf > 4, true);
  let sand = false;
  for (const sample of CIRCUIT_SAMPLES) {
    const outside = sample.coastal ? -8 : 8;
    const surface = circuitSurfaceAt(sample.x + sample.nx * outside, sample.z + sample.nz * outside);
    if (surface.name === "sand") {
      sand = true;
      assert.equal(surface.mu, CONFIG.sandMu);
    }
  }
  assert.equal(sand, true, "the coastal runoff includes sand");
});

test("road and barrier edges stay clear of the tightest bend", () => {
  const samples = CIRCUIT_SAMPLES;
  const n = samples.length;
  let minRadius = Infinity;
  for (let i = 0; i < n; i++) {
    const prev = samples[(i - 1 + n) % n];
    const sample = samples[i];
    const next = samples[(i + 1) % n];
    const ab = Math.hypot(sample.x - prev.x, sample.z - prev.z);
    const bc = Math.hypot(next.x - sample.x, next.z - sample.z);
    const ca = Math.hypot(next.x - prev.x, next.z - prev.z);
    const area = Math.abs((sample.x - prev.x) * (next.z - prev.z) - (sample.z - prev.z) * (next.x - prev.x)) / 2;
    if (area > 1e-6) minRadius = Math.min(minRadius, (ab * bc * ca) / (4 * area));
    for (const lateral of [CIRCUIT.roadHalf, -CIRCUIT.roadHalf, CIRCUIT.barrier, -CIRCUIT.barrier]) {
      const ax = sample.x + sample.nx * lateral;
      const az = sample.z + sample.nz * lateral;
      const bx = next.x + next.nx * lateral;
      const bz = next.z + next.nz * lateral;
      const along = (bx - ax) * sample.tx + (bz - az) * sample.tz;
      assert.ok(along > 0, `edge fold at s ${sample.s.toFixed(1)} lateral ${lateral}`);
    }
  }
  assert.ok(minRadius > CIRCUIT.barrier + 4, `min radius ${minRadius}`);
  assert.equal(CHECKPOINTS.length, 10);
});

test("scooter height follows the bridge, banks, and runoff", () => {
  let checked = 0;
  for (const sample of CIRCUIT_SAMPLES) {
    if (!sample.bridge && Math.abs(sample.bank) < 0.04 && sample.height < 0.2) continue;
    for (const lateral of [0, CIRCUIT.roadHalf, -CIRCUIT.roadHalf, 9, -9, CIRCUIT.barrier - 0.4, -(CIRCUIT.barrier - 0.4)]) {
      const x = sample.x + sample.nx * lateral;
      const z = sample.z + sample.nz * lateral;
      const mesh = sample.height + lateral * Math.sin(sample.bank);
      const height = circuitHeightAt(x, z);
      assert.ok(Math.abs(height - mesh) < 0.08, `height ${height} != mesh ${mesh} at s ${sample.s} lat ${lateral}`);
      checked += 1;
    }
  }
  assert.ok(checked > 40, `visibility samples ${checked}`);
});

test("chase camera keeps the scooter above the road and in front of the camera", () => {
  for (const sample of CIRCUIT_SAMPLES.filter((_, index) => index % 8 === 0)) {
    for (const lateral of [0, 8, -8]) {
      const state = createVehicle(sample.x + sample.nx * lateral, sample.z + sample.nz * lateral, Math.atan2(sample.tx, sample.tz));
      const height = circuitHeightAt(state.x, state.z);
      const goal = chaseGoal(state, height, true);
      const cameraRoad = circuitHeightAt(goal.x, goal.z);
      assert.ok(goal.y > cameraRoad + 1.6, `camera y ${goal.y} sank toward road ${cameraRoad} at s ${sample.s}`);
      assert.ok(goal.y > height + 1.6, `camera y ${goal.y} is not above scooter ${height}`);
      const dx = state.x - goal.x;
      const dz = state.z - goal.z;
      const ahead = dx * Math.sin(state.yaw) + dz * Math.cos(state.yaw);
      assert.ok(ahead > 1.5, `scooter is not in front of the camera, ahead ${ahead} at s ${sample.s}`);
      const frame = circuitWorldQuery();
      assert.ok(frame.surfaceAt);
    }
  }
});

test("the lap has three long straights for the three boosts", () => {
  const straights = circuitStraights(180).filter((run) => run.name === "start" || run.name === "back" || run.name === "bridge");
  assert.equal(straights.length, 3, `straight count ${straights.length}`);
  for (const straight of straights) {
    assert.ok(straight.length >= 220, `${straight.name} straight is only ${straight.length.toFixed(1)} m`);
  }
  console.log(`straights ${straights.map((run) => `${run.name} ${run.length.toFixed(1)}m`).join(", ")} length ${CIRCUIT_LENGTH.toFixed(1)}m`);
});

test("boost spends one charge, lasts 1.4 seconds, and ignores a second press", () => {
  assert.equal(CONFIG.boostCharges, 3);
  assert.equal(CONFIG.boostDuration, 1.4);
  const boost = createBoost();
  assert.equal(boost.charges, 3);
  assert.equal(tryActivateBoost(boost), true);
  assert.equal(boost.charges, 2);
  assert.equal(boost.active, true);
  assert.equal(tryActivateBoost(boost), false);
  assert.equal(boost.charges, 2, "a press during an active boost spent another charge");
  let activeTime = 0;
  while (boost.active && activeTime < 4) {
    stepBoost(boost, DT, 0);
    activeTime += DT;
  }
  assert.ok(Math.abs(activeTime - CONFIG.boostDuration) < DT * 1.5, `boost lasted ${activeTime}`);
  assert.equal(boost.active, false);
  assert.equal(boost.charges, 2);

  boost.charges = 0;
  assert.equal(tryActivateBoost(boost), false);
  assert.equal(boost.charges, 0);
  assert.equal(boost.active, false);

  resetBoost(boost);
  assert.equal(boost.charges, 3);
  tryActivateBoost(boost);
  rechargeBoost(boost);
  assert.equal(boost.charges, 3);
  assert.equal(boost.active, true, "lap recharge cancelled a burst already running");
});

test("boost raises speed above the normal cap and braking cancels it without a spin", () => {
  const open = {
    surfaceAt: () => ({ name: "asphalt", mu: CONFIG.asphaltMu, dragScale: 1 }),
    colliders: { segments: [], circles: [] },
  };
  const state = createVehicle(0, 0, 0);
  for (let i = 0; i < Math.round(8 / DT); i++) simulate(state, { steer: 0, throttle: 1, brake: 0 }, open, DT);
  const normal = speedOf(state);
  assert.ok(normal > 28 && normal < CONFIG.topSpeed + 0.6, `normal speed ${normal}`);
  let peak = normal;
  for (let i = 0; i < Math.round(CONFIG.boostDuration / DT); i++) {
    simulate(state, { steer: 0, throttle: 1, brake: 0, boost: true }, open, DT);
    peak = Math.max(peak, speedOf(state));
  }
  console.log(`boost peak ${peak.toFixed(2)} m/s from ${normal.toFixed(2)} m/s`);
  assert.ok(peak > 37, `boost only reached ${peak}`);
  assert.ok(peak < 39.2, `boost ran away to ${peak}`);
  for (let i = 0; i < Math.round(3 / DT); i++) simulate(state, { steer: 0, throttle: 1, brake: 0, boost: false }, open, DT);
  const settled = speedOf(state);
  assert.ok(settled < CONFIG.topSpeed + 0.8, `speed stayed boosted at ${settled}`);

  const turning = createVehicle(0, 0, 0);
  turning.vz = 36;
  turning.u = 36;
  const boost = createBoost();
  tryActivateBoost(boost);
  let peakSlip = 0;
  let yawTravel = 0;
  let prevYaw = turning.yaw;
  for (let i = 0; i < Math.round(0.8 / DT); i++) {
    stepBoost(boost, DT, 1);
    simulate(turning, { steer: 0.8, throttle: 0, brake: 1, boost: boost.active }, open, DT);
    peakSlip = Math.max(peakSlip, Math.abs(turning.alphaF), Math.abs(turning.alphaR));
    let dy = turning.yaw - prevYaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    yawTravel += Math.abs(dy);
    prevYaw = turning.yaw;
  }
  assert.equal(boost.active, false, "brake did not cancel boost");
  assert.ok(speedOf(turning) < 32, `brake during boost did not slow, ${speedOf(turning)}`);
  assert.ok(peakSlip < 18 * Math.PI / 180, `boost brake slip ${peakSlip}`);
  assert.ok(yawTravel < 55 * Math.PI / 180, `boost brake spun ${yawTravel}`);
});

test("test driver completes a timed lap", () => {
  const result = driveLap();
  console.log(`circuit lap ${result.lapTime}s length ${result.length}m checkpoints ${result.checkpoints} contacts ${result.contacts} top ${CONFIG.topSpeed}`);
  assert.equal(result.finished, true);
  assert.ok(result.lapTime != null && result.lapTime >= 45 && result.lapTime <= 75, `lap time ${result.lapTime}`);
  assert.equal(result.contacts, 0);
  assert.equal(result.checkpoints, gates.length);
  const open = driveLap({ useBrake: false });
  console.log(`unbraked lap finished ${open.finished} time ${open.lapTime} contacts ${open.contacts} maxOff ${open.maxOff}`);
});

test("test driver uses all three boosts on the long straights without a wall contact", () => {
  const result = driveLap({ boostStraights: true });
  console.log(`boost lap ${result.lapTime}s contacts ${result.contacts} boosts ${result.boostsUsed} peak ${result.peak}`);
  assert.equal(result.finished, true);
  assert.equal(result.boostsUsed, 3);
  assert.equal(result.contacts, 0);
  assert.ok(result.peak > 37, `boost lap peak ${result.peak}`);
  assert.ok(result.lapTime != null && result.lapTime >= 45 && result.lapTime <= 75, `boost lap time ${result.lapTime}`);
});

test("braking while turning stays stable on the redesigned circuit", () => {
  const world = circuitWorldQuery();
  const corner = CIRCUIT_SAMPLES.find((sample) => Math.abs(sample.bank) > 0.08 && Math.abs(sample.curvature) > 0.015);
  assert.ok(corner, "expected a banked tight bend");
  const state = createVehicle(corner.x, corner.z, Math.atan2(corner.tx, corner.tz));
  state.vz = Math.cos(state.yaw) * 28;
  state.vx = Math.sin(state.yaw) * 28;
  state.u = 28;
  // Positive curvature turns left, so steer into the bend while braking.
  const steer = corner.curvature > 0 ? 0.7 : -0.7;
  let peakSlip = 0;
  let yawTravel = 0;
  let prevYaw = state.yaw;
  let contacts = 0;
  for (let i = 0; i < Math.round(0.8 / DT); i++) {
    simulate(state, { steer, throttle: 0, brake: 1 }, world, DT);
    peakSlip = Math.max(peakSlip, Math.abs(state.alphaF), Math.abs(state.alphaR));
    let dy = state.yaw - prevYaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    yawTravel += Math.abs(dy);
    prevYaw = state.yaw;
    if (state.contact) contacts += 1;
  }
  assert.equal(contacts, 0, "brake in the tight bend hit a wall");
  assert.ok(speedOf(state) < 22, `brake in the bend did not slow, ${speedOf(state)}`);
  assert.ok(peakSlip < 18 * Math.PI / 180, `circuit brake slip ${peakSlip}`);
  assert.ok(yawTravel < 70 * Math.PI / 180, `circuit brake spun ${yawTravel}`);
});
