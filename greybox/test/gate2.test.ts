import assert from "node:assert/strict";
import test from "node:test";
import { CHECKPOINTS, CIRCUIT, CIRCUIT_LENGTH, CIRCUIT_SAMPLES, circuitStart, circuitSurfaceAt, circuitWorldQuery } from "../sim/circuit.ts";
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
  assert.ok(CIRCUIT_LENGTH > 700 && CIRCUIT_LENGTH < 1400, `length ${CIRCUIT_LENGTH}`);
  assert.equal(CIRCUIT.roadHalf > 4, true);
  let sand = false;
  for (const sample of CIRCUIT_SAMPLES) {
    const surface = circuitSurfaceAt(sample.x + sample.nx * 8, sample.z + sample.nz * 8);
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

test("test driver completes a timed lap inside the gate window", () => {
  const result = driveLap();
  console.log(`circuit lap ${result.lapTime}s length ${result.length}m checkpoints ${result.checkpoints} contacts ${result.contacts}`);
  assert.equal(result.finished, true);
  assert.ok(result.lapTime != null && result.lapTime >= 45 && result.lapTime <= 75, `lap time ${result.lapTime}`);
  assert.equal(result.contacts, 0);
  assert.equal(result.checkpoints, gates.length);
  const open = driveLap({ useBrake: false });
  console.log(`unbraked lap finished ${open.finished} time ${open.lapTime} contacts ${open.contacts} maxOff ${open.maxOff}`);
});
