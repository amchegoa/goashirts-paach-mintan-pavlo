import { CONFIG } from "./config.ts";

export type Segment = { ax: number; az: number; bx: number; bz: number };
export type Circle = { x: number; z: number; r: number };

export type Hit = {
  t: number;
  nx: number;
  nz: number;
  px: number;
  pz: number;
};

export type StaticWorld = {
  segments: Segment[];
  circles: Circle[];
};

function closestOnSegment(px: number, pz: number, s: Segment) {
  const abx = s.bx - s.ax;
  const abz = s.bz - s.az;
  const len2 = abx * abx + abz * abz || 1e-9;
  let u = ((px - s.ax) * abx + (pz - s.az) * abz) / len2;
  u = Math.max(0, Math.min(1, u));
  return { x: s.ax + abx * u, z: s.az + abz * u };
}

/** Sweep a circle against one segment. Returns earliest hit in t = 0..1 along (dx, dz). */
export function sweepCircleSegment(
  x: number,
  z: number,
  dx: number,
  dz: number,
  radius: number,
  segment: Segment,
): Hit | null {
  const steps = 8;
  let best: Hit | null = null;
  // Continuous candidate: sample is not the tunnelling test. Use quadratic ray vs inflated segment.
  const hit = rayCapsule(x, z, dx, dz, radius, segment);
  if (hit) best = hit;

  // If already overlapping, report an immediate contact so the resolver can separate.
  const c = closestOnSegment(x, z, segment);
  const ox = x - c.x;
  const oz = z - c.z;
  const dist = Math.hypot(ox, oz);
  if (dist < radius - 1e-5) {
    const nx = dist > 1e-6 ? ox / dist : 1;
    const nz = dist > 1e-6 ? oz / dist : 0;
    const immediate: Hit = { t: 0, nx, nz, px: c.x, pz: c.z };
    if (!best || immediate.t <= best.t) best = immediate;
  }
  void steps;
  return best;
}

function rayCapsule(x: number, z: number, dx: number, dz: number, radius: number, s: Segment): Hit | null {
  let best: Hit | null = null;
  const consider = (hit: Hit | null) => {
    if (!hit) return;
    if (hit.t < -1e-6 || hit.t > 1 + 1e-6) return;
    if (!best || hit.t < best.t) best = hit;
  };

  consider(rayCircle(x, z, dx, dz, s.ax, s.az, radius));
  consider(rayCircle(x, z, dx, dz, s.bx, s.bz, radius));

  const abx = s.bx - s.ax;
  const abz = s.bz - s.az;
  const len = Math.hypot(abx, abz) || 1e-9;
  const tx = abx / len;
  const tz = abz / len;
  const nx = -tz;
  const nz = tx;
  // Two offset lines, radius away from the segment.
  for (const side of [-1, 1]) {
    const ox = s.ax + nx * radius * side;
    const oz = s.az + nz * radius * side;
    const denom = dx * nx + dz * nz;
    if (Math.abs(denom) < 1e-9) continue;
    const t = ((ox - x) * nx + (oz - z) * nz) / denom;
    if (t < 0 || t > 1) continue;
    const hx = x + dx * t;
    const hz = z + dz * t;
    const along = (hx - s.ax) * tx + (hz - s.az) * tz;
    if (along < 0 || along > len) continue;
    const cx = s.ax + tx * along;
    const cz = s.az + tz * along;
    let nnx = hx - cx;
    let nnz = hz - cz;
    const nl = Math.hypot(nnx, nnz) || 1;
    nnx /= nl;
    nnz /= nl;
    // Only count approaches from outside.
    if (dx * nnx + dz * nnz >= 0) continue;
    consider({ t, nx: nnx, nz: nnz, px: cx, pz: cz });
  }
  return best;
}

function rayCircle(
  x: number,
  z: number,
  dx: number,
  dz: number,
  cx: number,
  cz: number,
  radius: number,
): Hit | null {
  const fx = x - cx;
  const fz = z - cz;
  const a = dx * dx + dz * dz;
  if (a < 1e-12) return null;
  const b = 2 * (fx * dx + fz * dz);
  const c = fx * fx + fz * fz - radius * radius;
  const disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const root = Math.sqrt(disc);
  const t = (-b - root) / (2 * a);
  if (t < 0 || t > 1) return null;
  const hx = x + dx * t;
  const hz = z + dz * t;
  let nx = hx - cx;
  let nz = hz - cz;
  const nl = Math.hypot(nx, nz) || 1;
  nx /= nl;
  nz /= nl;
  if (dx * nx + dz * nz >= 0) return null;
  return { t, nx, nz, px: cx, pz: cz };
}

/** Sweep a heading-aligned capsule, approximated by circles along the body. */
export function sweepCapsuleWorld(
  x: number,
  z: number,
  yaw: number,
  dx: number,
  dz: number,
  radius: number,
  halfLength: number,
  world: StaticWorld,
): Hit | null {
  const fx = Math.sin(yaw);
  const fz = Math.cos(yaw);
  let best: Hit | null = null;
  for (const along of [-halfLength, 0, halfLength]) {
    const hit = sweepCircleWorld(x + fx * along, z + fz * along, dx, dz, radius, world);
    if (hit && (!best || hit.t < best.t)) best = hit;
  }
  return best;
}

/**
 * Sweep the drawn proxy. The centre capsule misses the nose and tail corners,
 * so those corners are sampled as well.
 */
export function sweepProxyWorld(
  x: number,
  z: number,
  yaw: number,
  dx: number,
  dz: number,
  world: StaticWorld,
): Hit | null {
  const fx = Math.sin(yaw);
  const fz = Math.cos(yaw);
  const rx = Math.cos(yaw);
  const rz = -Math.sin(yaw);
  const samples: Array<[number, number, number]> = [
    [0, 0, CONFIG.capsuleRadius],
    [0, CONFIG.capsuleHalfLength, CONFIG.capsuleRadius],
    [0, -CONFIG.capsuleHalfLength, CONFIG.capsuleRadius],
    [CONFIG.proxyHalfWidth, CONFIG.proxyFront, 0.04],
    [-CONFIG.proxyHalfWidth, CONFIG.proxyFront, 0.04],
    [CONFIG.proxyHalfWidth, -CONFIG.proxyRear, 0.04],
    [-CONFIG.proxyHalfWidth, -CONFIG.proxyRear, 0.04],
    [0, CONFIG.proxyFront, 0.04],
    [0, -CONFIG.proxyRear, 0.04],
  ];
  let best: Hit | null = null;
  for (const [lateral, along, radius] of samples) {
    const hit = sweepCircleWorld(
      x + rx * lateral + fx * along,
      z + rz * lateral + fz * along,
      dx,
      dz,
      radius,
      world,
    );
    if (hit && (!best || hit.t < best.t)) best = hit;
  }
  return best;
}

export function sweepCircleWorld(
  x: number,
  z: number,
  dx: number,
  dz: number,
  radius: number,
  world: StaticWorld,
): Hit | null {
  let best: Hit | null = null;
  for (const segment of world.segments) {
    const hit = sweepCircleSegment(x, z, dx, dz, radius, segment);
    if (hit && (!best || hit.t < best.t)) best = hit;
  }
  for (const circle of world.circles) {
    const hit = rayCircle(x, z, dx, dz, circle.x, circle.z, radius + circle.r);
    if (hit && (!best || hit.t < best.t)) best = hit;
    const dist = Math.hypot(x - circle.x, z - circle.z);
    if (dist < radius + circle.r - 1e-5) {
      const nx = dist > 1e-6 ? (x - circle.x) / dist : 1;
      const nz = dist > 1e-6 ? (z - circle.z) / dist : 0;
      const immediate = { t: 0, nx, nz, px: circle.x, pz: circle.z };
      if (!best || immediate.t <= best.t) best = immediate;
    }
  }
  return best;
}

export function resolveContact(
  vx: number,
  vz: number,
  hit: Hit,
  yawRate: number,
  x: number,
  z: number,
): { vx: number; vz: number; yawRate: number } {
  let nvx = vx;
  let nvz = vz;
  const vn = nvx * hit.nx + nvz * hit.nz;
  if (vn < 0) {
    nvx -= (1 + CONFIG.restitution) * vn * hit.nx;
    nvz -= (1 + CONFIG.restitution) * vn * hit.nz;
  }
  const nn = nvx * hit.nx + nvz * hit.nz;
  const tx = nvx - nn * hit.nx;
  const tz = nvz - nn * hit.nz;
  nvx -= tx * CONFIG.wallFriction;
  nvz -= tz * CONFIG.wallFriction;

  const rx = hit.px - x;
  const rz = hit.pz - z;
  const closing = Math.max(0, -vn);
  const lever = rx * hit.nz - rz * hit.nx;
  let nextYaw = yawRate + lever * closing * 0.045;
  nextYaw = Math.max(-4, Math.min(4, nextYaw));
  // Extra speed loss on a hard hit, without teleporting.
  if (closing > 2) {
    nvx *= 0.92;
    nvz *= 0.92;
  }
  return { vx: nvx, vz: nvz, yawRate: nextYaw };
}
