import type { StaticWorld } from "./collision.ts";
import { ASPHALT, GRASS, SAND, type Surface } from "./surfaces.ts";

/**
 * Gate 2 closed circuit. A fictional coastal loop inspired by Morjim roads:
 * a long start straight, a long back straight, a long bridge straight, fast sweepers,
 * and one tight inland bend. Geometry only. Lap counting lives in race.ts and uses
 * ordered gates, not spline distance.
 */

export type CircuitSample = {
  x: number;
  z: number;
  tx: number;
  tz: number;
  nx: number;
  nz: number;
  s: number;
  curvature: number;
  bank: number;
  height: number;
  bridge: boolean;
  coastal: boolean;
};

export type Checkpoint = {
  index: number;
  ax: number;
  az: number;
  bx: number;
  bz: number;
  nx: number;
  nz: number;
};

export type StraightRun = {
  name: string;
  s0: number;
  s1: number;
  length: number;
  x: number;
  z: number;
  yaw: number;
};

const ROAD_HALF = 5.6;
const RUNOFF = 7.2;
const BARRIER = ROAD_HALF + RUNOFF;
const SPACING = 2;

type Point = { x: number; z: number; coastal?: boolean };

function tangent(heading: number) {
  return { x: Math.sin(heading), z: Math.cos(heading) };
}

function rightOf(heading: number) {
  return { x: Math.cos(heading), z: -Math.sin(heading) };
}

function addLine(points: Point[], x: number, z: number, heading: number, length: number, coastal = false) {
  const dir = tangent(heading);
  const steps = Math.max(1, Math.round(length / SPACING));
  for (let i = 1; i <= steps; i++) {
    const d = (length * i) / steps;
    points.push({ x: x + dir.x * d, z: z + dir.z * d, coastal });
  }
  return { x: x + dir.x * length, z: z + dir.z * length, heading };
}

/** delta > 0 turns right. The join stays tangent to the neighbouring straight. */
function addTurn(points: Point[], x: number, z: number, heading: number, radius: number, delta: number) {
  const sign = delta >= 0 ? 1 : -1;
  const turn = Math.abs(delta);
  const steps = Math.max(4, Math.round((radius * turn) / SPACING));
  const side0 = rightOf(heading);
  const outward0 = sign > 0 ? side0 : { x: -side0.x, z: -side0.z };
  const cx = x + outward0.x * radius;
  const cz = z + outward0.z * radius;
  for (let i = 1; i <= steps; i++) {
    const nextHeading = heading + sign * turn * (i / steps);
    const side = rightOf(nextHeading);
    const outward = sign > 0 ? side : { x: -side.x, z: -side.z };
    points.push({ x: cx - outward.x * radius, z: cz - outward.z * radius });
  }
  const end = points[points.length - 1];
  return { x: end.x, z: end.z, heading: heading + delta };
}

function pathLength(points: Point[]) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
  }
  return total;
}

/**
 * Three boost straights, each long enough to see the road, spend a short burst,
 * and still brake before the corner. The south end is one fast 180° sweeper.
 */
function centreLine(): { points: Point[]; coastal0: number; coastal1: number; bridge0: number; bridge1: number } {
  const gateZ = 140;
  const lead = 32;
  const startStraight = 260;
  const backStraight = 260;
  const sweeper = 70;
  const tight = 36;
  // Close the lap: the coastal straight drops the same distance the start straight, lead-in, and north sweeper climb.
  const coastalStraight = startStraight + lead + sweeper - tight;
  const points: Point[] = [{ x: 0, z: gateZ }];
  let pose = { x: 0, z: gateZ, heading: 0 };

  pose = addLine(points, pose.x, pose.z, pose.heading, startStraight);
  pose = addTurn(points, pose.x, pose.z, pose.heading, sweeper, Math.PI / 2);
  pose = addLine(points, pose.x, pose.z, pose.heading, backStraight);
  pose = addTurn(points, pose.x, pose.z, pose.heading, tight, Math.PI / 2);
  const coastal0 = pathLength(points);
  pose = addLine(points, pose.x, pose.z, pose.heading, coastalStraight, true);
  const coastal1 = pathLength(points);
  const gap = pose.x;
  pose = addTurn(points, pose.x, pose.z, pose.heading, gap / 2, Math.PI);
  // Lead-in so the grid, six metres before the gate, is still on the start straight.
  if (Math.abs(pose.x) > 0.05 || Math.abs(gateZ - pose.z - lead) > 0.05) {
    throw new Error(`circuit failed to close at ${pose.x.toFixed(2)}, ${pose.z.toFixed(2)}`);
  }
  pose = addLine(points, pose.x, pose.z, pose.heading, lead);
  const close = Math.hypot(pose.x - points[0].x, pose.z - points[0].z);
  if (close > 0.05) throw new Error(`circuit close gap ${close.toFixed(3)}`);

  const bridgePad = 48;
  return {
    points,
    coastal0,
    coastal1,
    bridge0: coastal0 + bridgePad,
    bridge1: coastal1 - bridgePad,
  };
}

function blankSample(x: number, z: number, s: number): CircuitSample {
  return {
    x,
    z,
    tx: 0,
    tz: 1,
    nx: 1,
    nz: 0,
    s,
    curvature: 0,
    bank: 0,
    height: 0,
    bridge: false,
    coastal: false,
  };
}

function resample(points: Array<{ x: number; z: number }>): CircuitSample[] {
  const closed = points.concat([points[0]]);
  let total = 0;
  for (let i = 1; i < closed.length; i++) {
    total += Math.hypot(closed[i].x - closed[i - 1].x, closed[i].z - closed[i - 1].z);
  }
  const sampleCount = Math.max(32, Math.round(total / SPACING));
  const step = total / sampleCount;
  const samples: CircuitSample[] = [];
  let walked = 0;
  let cursor = 0;
  for (let i = 0; i < sampleCount; i++) {
    const target = i * step;
    while (cursor < closed.length - 2) {
      const seg = Math.hypot(closed[cursor + 1].x - closed[cursor].x, closed[cursor + 1].z - closed[cursor].z);
      if (walked + seg >= target) break;
      walked += seg;
      cursor += 1;
    }
    const a = closed[cursor];
    const b = closed[cursor + 1];
    const seg = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    const u = Math.max(0, Math.min(1, (target - walked) / seg));
    samples.push(blankSample(a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u, target));
  }
  return samples;
}

function buildSamples(): CircuitSample[] {
  const built = centreLine();
  const samples = resample(built.points);
  const n = samples.length;
  for (let i = 0; i < n; i++) {
    const prevSample = samples[(i - 1 + n) % n];
    const next = samples[(i + 1) % n];
    let tx = next.x - prevSample.x;
    let tz = next.z - prevSample.z;
    const mag = Math.hypot(tx, tz) || 1;
    tx /= mag;
    tz /= mag;
    samples[i].tx = tx;
    samples[i].tz = tz;
    samples[i].nx = tz;
    samples[i].nz = -tx;
    const inX = samples[i].x - prevSample.x;
    const inZ = samples[i].z - prevSample.z;
    const outX = next.x - samples[i].x;
    const outZ = next.z - samples[i].z;
    const ds = (Math.hypot(inX, inZ) + Math.hypot(outX, outZ)) / 2 || 1;
    // Positive curvature turns left. Heading change over the neighbouring steps gives 1/radius.
    samples[i].curvature = -wrapAngle(Math.atan2(outX, outZ) - Math.atan2(inX, inZ)) / ds;
  }

  for (const sample of samples) {
    const turn = Math.max(-1, Math.min(1, sample.curvature * 36));
    // Positive curvature turns left. Bank the outside edge up so the road helps the corner.
    sample.bank = Math.abs(sample.curvature) < 0.005 ? 0 : turn * ((9 * Math.PI) / 180);
    const onCoast = sample.s >= built.coastal0 - 1 && sample.s <= built.coastal1 + 1;
    sample.coastal = onCoast;
    const onBridge = sample.s >= built.bridge0 && sample.s <= built.bridge1;
    sample.bridge = onBridge;
    if (onBridge) {
      const u = (sample.s - built.bridge0) / (built.bridge1 - built.bridge0);
      sample.height = Math.sin(u * Math.PI) * 3.4;
    }
  }
  return samples;
}

export const CIRCUIT_SAMPLES = buildSamples();
export const CIRCUIT_LENGTH = CIRCUIT_SAMPLES[CIRCUIT_SAMPLES.length - 1].s
  + Math.hypot(
    CIRCUIT_SAMPLES[0].x - CIRCUIT_SAMPLES[CIRCUIT_SAMPLES.length - 1].x,
    CIRCUIT_SAMPLES[0].z - CIRCUIT_SAMPLES[CIRCUIT_SAMPLES.length - 1].z,
  );

export const CIRCUIT = {
  roadHalf: ROAD_HALF,
  runoff: RUNOFF,
  barrier: BARRIER,
  length: CIRCUIT_LENGTH,
};

function wrapAngle(angle: number) {
  let value = angle;
  while (value > Math.PI) value -= Math.PI * 2;
  while (value < -Math.PI) value += Math.PI * 2;
  return value;
}

/** Straight runs whose heading stays within 2 degrees, longest first. */
export function circuitStraights(minLength = 40): StraightRun[] {
  const samples = CIRCUIT_SAMPLES;
  const n = samples.length;
  const runs: StraightRun[] = [];
  let i = 0;
  while (i < n) {
    const yaw0 = Math.atan2(samples[i].tx, samples[i].tz);
    let j = i;
    while (j + 1 < n && Math.abs(wrapAngle(Math.atan2(samples[j + 1].tx, samples[j + 1].tz) - yaw0)) < (2 * Math.PI) / 180) {
      j += 1;
    }
    const length = samples[j].s - samples[i].s;
    if (length >= minLength) {
      runs.push({
        name: "straight",
        s0: samples[i].s,
        s1: samples[j].s,
        length,
        x: samples[i].x,
        z: samples[i].z,
        yaw: yaw0,
      });
    }
    i = Math.max(i + 1, j);
  }
  // The start straight crosses the lap line, so join a tail run to the opening run.
  if (runs.length >= 2) {
    const first = runs[0];
    const last = runs[runs.length - 1];
    if (first.s0 < 1 && last.s1 > CIRCUIT_LENGTH - 8 && Math.abs(wrapAngle(first.yaw - last.yaw)) < 0.05) {
      first.s0 = last.s0 - CIRCUIT_LENGTH;
      first.length += last.length;
      first.x = last.x;
      first.z = last.z;
      runs.pop();
    }
  }
  runs.sort((a, b) => b.length - a.length);
  for (const run of runs) {
    const heading = wrapAngle(run.yaw);
    if (Math.abs(heading) < 0.2) run.name = "start";
    else if (Math.abs(heading - Math.PI / 2) < 0.2) run.name = "back";
    else if (Math.abs(Math.abs(heading) - Math.PI) < 0.2) run.name = "bridge";
  }
  return runs;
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
  return { index: best, dist: Math.sqrt(bestDist) };
}

export function circuitFrame(x: number, z: number) {
  const hit = nearestIndex(x, z);
  const sample = CIRCUIT_SAMPLES[hit.index];
  const lateral = (x - sample.x) * sample.nx + (z - sample.z) * sample.nz;
  return { sample, lateral, dist: hit.dist };
}

export function circuitSurfaceAt(x: number, z: number): Surface {
  const { sample, lateral } = circuitFrame(x, z);
  const abs = Math.abs(lateral);
  if (abs <= ROAD_HALF) return ASPHALT;
  // Coastal runoff on the outside of the bridge straight is sand. Elsewhere it is grass.
  if (abs <= BARRIER && sample.coastal && lateral < 0) return SAND;
  if (abs <= BARRIER + 8) return GRASS;
  return GRASS;
}

export function circuitBankAt(x: number, z: number) {
  const { sample, lateral } = circuitFrame(x, z);
  if (Math.abs(lateral) > ROAD_HALF + 0.4) return 0;
  return sample.bank;
}

export function circuitHeightAt(x: number, z: number) {
  const { sample, lateral } = circuitFrame(x, z);
  // The rendered shoulder and bridge deck stay raised out to the barrier.
  // Dropping to y=0 just past the asphalt sank the scooter through the bridge.
  if (Math.abs(lateral) > BARRIER + 0.8) return 0;
  return sample.height + lateral * Math.sin(sample.bank);
}

function gateAt(sample: CircuitSample, index: number): Checkpoint {
  const half = BARRIER - 0.4;
  return {
    index,
    ax: sample.x - sample.nx * half,
    az: sample.z - sample.nz * half,
    bx: sample.x + sample.nx * half,
    bz: sample.z + sample.nz * half,
    nx: sample.tx,
    nz: sample.tz,
  };
}

export function circuitCheckpoints(): Checkpoint[] {
  const gates: Checkpoint[] = [];
  const spacing = CIRCUIT_LENGTH / 10;
  let nextAt = 0;
  for (const sample of CIRCUIT_SAMPLES) {
    if (sample.s + 1e-6 >= nextAt) {
      gates.push(gateAt(sample, gates.length));
      nextAt += spacing;
    }
  }
  if (gates.length < 8) throw new Error("circuit needs ordered checkpoints");
  return gates;
}

export const CHECKPOINTS = circuitCheckpoints();

function offsetPoint(sample: CircuitSample, lateral: number) {
  return { x: sample.x + sample.nx * lateral, z: sample.z + sample.nz * lateral };
}

export function circuitWorld(): StaticWorld {
  const segments = [];
  const n = CIRCUIT_SAMPLES.length;
  for (let i = 0; i < n; i++) {
    const a = CIRCUIT_SAMPLES[i];
    const b = CIRCUIT_SAMPLES[(i + 1) % n];
    const leftA = offsetPoint(a, BARRIER);
    const leftB = offsetPoint(b, BARRIER);
    const rightA = offsetPoint(a, -BARRIER);
    const rightB = offsetPoint(b, -BARRIER);
    // Wind each barrier so the inward side faces the road.
    segments.push({ ax: leftA.x, az: leftA.z, bx: leftB.x, bz: leftB.z });
    segments.push({ ax: rightB.x, az: rightB.z, bx: rightA.x, bz: rightA.z });
  }
  return { segments, circles: [] };
}

export function circuitStart() {
  const sample = CIRCUIT_SAMPLES[0];
  // Stand just before the start gate, facing along the circuit.
  return {
    x: sample.x - sample.tx * 6,
    z: sample.z - sample.tz * 6,
    yaw: Math.atan2(sample.tx, sample.tz),
  };
}

export function circuitWorldQuery() {
  return {
    surfaceAt: circuitSurfaceAt,
    colliders: circuitWorld(),
    bankAt: circuitBankAt,
  };
}
