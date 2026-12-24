import type { StaticWorld } from "./collision.ts";
import { ASPHALT, GRASS, SAND, type Surface } from "./surfaces.ts";

/**
 * Gate 2 closed circuit. A fictional coastal loop inspired by Morjim roads:
 * a start straight, a seafront sweeper, a short bridge, and one tight inland bend.
 * Geometry only. Lap counting lives in race.ts and uses ordered gates, not spline distance.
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

const ROAD_HALF = 5.6;
const RUNOFF = 7.2;
const BARRIER = ROAD_HALF + RUNOFF;
const SPACING = 2;

/** Control points of the closed centre line, metres. */
const CONTROLS: Array<[number, number]> = [
  [0, 0],
  [0, 55],
  [0, 110],
  [14, 155],
  [48, 190],
  [92, 214],
  [128, 252],
  [142, 298],
  [126, 340],
  [86, 364],
  [42, 368],
  [6, 348],
  [-18, 318],
  [-28, 286],
  [-52, 258],
  [-74, 214],
  [-78, 162],
  [-62, 112],
  [-36, 68],
  [-54, 24],
  [-68, -18],
  [-70, -38],
  [-78, -78],
  [-48, -112],
  [-12, -96],
  [0, -56],
  [0, -24],
];

function centripetal(p0: [number, number], p1: [number, number], p2: [number, number], p3: [number, number], t: number) {
  const dist = (a: [number, number], b: [number, number]) => Math.hypot(b[0] - a[0], b[1] - a[1]) ** 0.5;
  const t0 = 0;
  const t1 = t0 + Math.max(1e-3, dist(p0, p1));
  const t2 = t1 + Math.max(1e-3, dist(p1, p2));
  const t3 = t2 + Math.max(1e-3, dist(p2, p3));
  const u = t1 + (t2 - t1) * t;
  const lerp = (a: [number, number], b: [number, number], ta: number, tb: number, now: number): [number, number] => {
    const w = (now - ta) / (tb - ta || 1);
    return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w];
  };
  const a1 = lerp(p0, p1, t0, t1, u);
  const a2 = lerp(p1, p2, t1, t2, u);
  const a3 = lerp(p2, p3, t2, t3, u);
  const b1 = lerp(a1, a2, t0, t2, u);
  const b2 = lerp(a2, a3, t1, t3, u);
  return lerp(b1, b2, t1, t2, u);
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

/** Round the centre line until the road and barriers can offset without folding. */
function relax(samples: CircuitSample[], passes: number) {
  const n = samples.length;
  for (let pass = 0; pass < passes; pass++) {
    const xs = new Float64Array(n);
    const zs = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const prev = samples[(i - 1 + n) % n];
      const next = samples[(i + 1) % n];
      xs[i] = samples[i].x * 0.5 + (prev.x + next.x) * 0.25;
      zs[i] = samples[i].z * 0.5 + (prev.z + next.z) * 0.25;
    }
    for (let i = 0; i < n; i++) {
      samples[i].x = xs[i];
      samples[i].z = zs[i];
    }
  }
}

function buildSamples(): CircuitSample[] {
  const raw: Array<{ x: number; z: number }> = [];
  const count = CONTROLS.length;
  for (let i = 0; i < count; i++) {
    const p0 = CONTROLS[(i - 1 + count) % count];
    const p1 = CONTROLS[i];
    const p2 = CONTROLS[(i + 1) % count];
    const p3 = CONTROLS[(i + 2) % count];
    for (let step = 0; step < 12; step++) {
      const point = centripetal(p0, p1, p2, p3, step / 12);
      raw.push({ x: point[0], z: point[1] });
    }
  }

  let samples = resample(raw);
  relax(samples, 8);
  samples = resample(samples);

  const n = samples.length;
  const length = samples[n - 1].s + Math.hypot(samples[0].x - samples[n - 1].x, samples[0].z - samples[n - 1].z);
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
    const hx = next.x - samples[i].x;
    const hz = next.z - samples[i].z;
    const hmag = Math.hypot(hx, hz) || 1;
    const cross = tx * (hz / hmag) - tz * (hx / hmag);
    samples[i].curvature = cross / Math.max(1e-3, hmag);
  }

  // Bridge sits on the far coastal crest, after the long right sweeper.
  const bridgeStart = length * 0.46;
  const bridgeEnd = length * 0.54;
  for (const sample of samples) {
    const turn = Math.max(-1, Math.min(1, sample.curvature * 36));
    // Positive curvature turns left. Bank the outside edge up so the road helps the corner.
    sample.bank = Math.abs(sample.curvature) < 0.012 ? 0 : turn * ((9 * Math.PI) / 180);
    const onBridge = sample.s >= bridgeStart && sample.s <= bridgeEnd;
    sample.bridge = onBridge;
    if (onBridge) {
      const u = (sample.s - bridgeStart) / (bridgeEnd - bridgeStart);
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
  // Coastal runoff on the outside of the eastern sweeper is sand. Elsewhere it is grass.
  if (abs <= BARRIER && sample.x > 70 && lateral > 0) return SAND;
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
