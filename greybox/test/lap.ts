import { createDigitalSteer, stepDigitalSteer } from "../input/steer.ts";
import { createBoost, rechargeBoost, stepBoost, tryActivateBoost } from "../sim/boost.ts";
import { CHECKPOINTS, CIRCUIT_LENGTH, CIRCUIT_SAMPLES, circuitStart, circuitStraights, circuitWorldQuery } from "../sim/circuit.ts";
import { CONFIG, DT } from "../sim/config.ts";
import { createRace, stepRace } from "../sim/race.ts";
import { createVehicle, simulate, speedOf } from "../sim/vehicle.ts";

const world = circuitWorldQuery();

function wrap(angle: number) {
  let value = angle;
  while (value > Math.PI) value -= Math.PI * 2;
  while (value < -Math.PI) value += Math.PI * 2;
  return value;
}

function nearestIndex(x: number, z: number) {
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i < CIRCUIT_SAMPLES.length; i++) {
    const sample = CIRCUIT_SAMPLES[i];
    const d = (sample.x - x) ** 2 + (sample.z - z) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  }
  return best;
}

function onStraight(s: number, straight: { s0: number; s1: number }) {
  const length = CIRCUIT_LENGTH;
  const start = ((straight.s0 % length) + length) % length;
  const end = ((straight.s1 % length) + length) % length;
  if (start <= end) return s >= start && s <= end;
  return s >= start || s <= end;
}

function remainingStraight(s: number, straight: { s0: number; s1: number }) {
  const length = CIRCUIT_LENGTH;
  const end = ((straight.s1 % length) + length) % length;
  return (end - s + length) % length;
}

/** Centre-line driver used only to measure a lap. Lap counting still uses ordered gates. */
export function driveLap({ seconds = 120, useBrake = true, boostStraights = false } = {}) {
  const start = circuitStart();
  const state = createVehicle(start.x, start.z, start.yaw);
  const race = createRace();
  const digital = createDigitalSteer();
  const boost = createBoost();
  const straights = circuitStraights(160);
  const usedStraights = new Set<string>();
  let prevX = state.x;
  let prevZ = state.z;
  let t = 0;
  let lapTime: number | null = null;
  let maxOff = 0;
  let contacts = 0;
  let wasContact = false;
  let peak = 0;
  let boostsUsed = 0;
  const surfaces = new Set<string>();

  while (t < seconds) {
    const index = nearestIndex(state.x, state.z);
    const speed = speedOf(state);
    const lookAhead = Math.max(8, Math.min(18, Math.round(6 + speed * 0.45)));
    const look = CIRCUIT_SAMPLES[(index + lookAhead) % CIRCUIT_SAMPLES.length];
    const err = wrap(Math.atan2(look.x - state.x, look.z - state.z) - state.yaw);
    const demand = Math.max(-1, Math.min(1, -(2.6 * err - 0.45 * state.yawRate)));
    const left = demand < -0.1;
    const right = demand > 0.1;
    const steer = stepDigitalSteer(digital, left, right, DT);
    const alongNow = CIRCUIT_SAMPLES[nearestIndex(state.x, state.z)].s;
    const onBoostStraight = boostStraights && straights.some((run) => onStraight(alongNow, run));
    let cornerSpeed = onBoostStraight || boost.active ? CONFIG.boostTopSpeed : CONFIG.topSpeed;
    for (let ahead = 4; ahead <= 48; ahead++) {
      const curvature = Math.abs(CIRCUIT_SAMPLES[(index + ahead) % CIRCUIT_SAMPLES.length].curvature);
      if (curvature < 0.008) continue;
      const radius = 1 / curvature;
      cornerSpeed = Math.min(cornerSpeed, Math.sqrt(0.46 * CONFIG.asphaltMu * CONFIG.gravity * radius));
    }
    const sample = CIRCUIT_SAMPLES[index];
    const lateral = (state.x - sample.x) * sample.nx + (state.z - sample.z) * sample.nz;
    if (Math.abs(err) > 0.22 || Math.abs(lateral) > 2.4) cornerSpeed = Math.min(cornerSpeed, 13.5);
    const brake = useBrake && speed > cornerSpeed + 0.4 ? 0.78 : 0;
    // Live controls hold full throttle unless BRAKE is down. Corners are taken by braking.
    const throttle = brake > 0 ? 0 : 1;
    const along = CIRCUIT_SAMPLES[index].s;
    if (boostStraights && race.running && brake === 0 && !boost.active && boost.charges > 0 && speed > 29.5 && Math.abs(lateral) < 2.2 && Math.abs(err) < 0.16) {
      const straight = straights.find((run) => onStraight(along, run) && !usedStraights.has(run.name));
      if (straight && remainingStraight(along, straight) > 145) {
        if (tryActivateBoost(boost)) {
          boostsUsed += 1;
          usedStraights.add(straight.name);
        }
      }
    }
    stepBoost(boost, DT, brake);
    simulate(state, { steer, throttle, brake, boost: boost.active }, world, DT);
    peak = Math.max(peak, speedOf(state));
    const runningBefore = race.running;
    const result = stepRace(race, prevX, prevZ, state.x, state.z, DT, CHECKPOINTS);
    if (!runningBefore && race.running) rechargeBoost(boost);
    if (result.lapCompleted) rechargeBoost(boost);
    prevX = state.x;
    prevZ = state.z;
    t += DT;
    surfaces.add(state.surface);
    const after = CIRCUIT_SAMPLES[nearestIndex(state.x, state.z)];
    maxOff = Math.max(maxOff, Math.hypot(state.x - after.x, state.z - after.z));
    if (state.contact && !wasContact) contacts += 1;
    wasContact = state.contact;
    if (result.lapCompleted) {
      lapTime = result.lapTime;
      break;
    }
  }

  return {
    lapTime: lapTime == null ? null : +lapTime.toFixed(3),
    finished: lapTime != null,
    length: +CIRCUIT_LENGTH.toFixed(1),
    checkpoints: CHECKPOINTS.length,
    contacts,
    maxOff: +maxOff.toFixed(2),
    endSpeed: +speedOf(state).toFixed(2),
    surfaces: [...surfaces],
    time: +t.toFixed(2),
    peak: +peak.toFixed(2),
    boostsUsed,
  };
}

if (process.argv[1]?.endsWith("lap.ts")) console.log(JSON.stringify(driveLap()));
