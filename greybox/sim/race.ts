import type { Checkpoint } from "./circuit.ts";

export type GhostSample = {
  t: number;
  x: number;
  z: number;
  yaw: number;
};

export type RaceState = {
  next: number;
  lap: number;
  time: number;
  running: boolean;
  lastLap: number | null;
  bestLap: number | null;
  crossed: number;
};

function orient(ax: number, az: number, bx: number, bz: number, cx: number, cz: number) {
  return (bx - ax) * (cz - az) - (bz - az) * (cx - ax);
}

/** True when the move from previous to current crosses the gate in the forward direction. */
export function crossesGate(
  prevX: number,
  prevZ: number,
  x: number,
  z: number,
  gate: Checkpoint,
) {
  const d1 = orient(gate.ax, gate.az, gate.bx, gate.bz, prevX, prevZ);
  const d2 = orient(gate.ax, gate.az, gate.bx, gate.bz, x, z);
  if (d1 === 0 || d2 === 0 || d1 > 0 === d2 > 0) return false;
  const d3 = orient(prevX, prevZ, x, z, gate.ax, gate.az);
  const d4 = orient(prevX, prevZ, x, z, gate.bx, gate.bz);
  if (d3 === 0 || d4 === 0 || d3 > 0 === d4 > 0) return false;
  const moveX = x - prevX;
  const moveZ = z - prevZ;
  return moveX * gate.nx + moveZ * gate.nz > 0;
}

export function createRace(): RaceState {
  return { next: 0, lap: 0, time: 0, running: false, lastLap: null, bestLap: null, crossed: 0 };
}

export function resetRace(race: RaceState) {
  race.next = 0;
  race.lap = 0;
  race.time = 0;
  race.running = false;
  race.crossed = 0;
}

/**
 * Advance lap timing from ordered gate crossings.
 * The start gate begins the clock. A lap counts only after every later gate
 * has been crossed in order and the start gate is crossed again.
 */
export function stepRace(
  race: RaceState,
  prevX: number,
  prevZ: number,
  x: number,
  z: number,
  dt: number,
  gates: Checkpoint[],
): { lapCompleted: boolean; lapTime: number | null } {
  if (race.running) race.time += dt;
  const gate = gates[race.next];
  if (!gate || !crossesGate(prevX, prevZ, x, z, gate)) return { lapCompleted: false, lapTime: null };

  race.crossed += 1;
  if (race.next === 0 && !race.running) {
    race.running = true;
    race.time = 0;
    race.next = 1;
    return { lapCompleted: false, lapTime: null };
  }

  if (race.next === 0 && race.running) {
    const lapTime = race.time;
    race.lastLap = lapTime;
    race.lap += 1;
    if (race.bestLap == null || lapTime < race.bestLap) race.bestLap = lapTime;
    race.time = 0;
    race.next = 1;
    race.crossed = 1;
    return { lapCompleted: true, lapTime };
  }

  race.next = (race.next + 1) % gates.length;
  return { lapCompleted: false, lapTime: null };
}

export function ghostAt(samples: GhostSample[], time: number): GhostSample | null {
  if (samples.length === 0) return null;
  if (time <= samples[0].t) return samples[0];
  const last = samples[samples.length - 1];
  if (time >= last.t) return last;
  let lo = 0;
  let hi = samples.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].t < time) lo = mid;
    else hi = mid;
  }
  const a = samples[lo];
  const b = samples[hi];
  const span = b.t - a.t || 1;
  const u = (time - a.t) / span;
  let yawDelta = b.yaw - a.yaw;
  while (yawDelta > Math.PI) yawDelta -= Math.PI * 2;
  while (yawDelta < -Math.PI) yawDelta += Math.PI * 2;
  return {
    t: time,
    x: a.x + (b.x - a.x) * u,
    z: a.z + (b.z - a.z) * u,
    yaw: a.yaw + yawDelta * u,
  };
}
