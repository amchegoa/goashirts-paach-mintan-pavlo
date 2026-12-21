import * as THREE from "three";

export type TrackSample = {
  x: number;
  y: number;
  z: number;
  tx: number;
  ty: number;
  tz: number;
  rx: number;
  rz: number;
};

const LENGTH_M: Record<string, number> = {
  morjim: 2060,
  mapusa: 2080,
  baga: 2180,
  panjim: 2280,
  valpoi: 2420,
};

const cache = new Map<string, THREE.CatmullRomCurve3>();

function loopPoints(count: number, radiusX: number, radiusZ: number, wobble: number, waves: number, y0: number, yAmp: number) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const bend = 1 + wobble * Math.sin(a * waves) + wobble * 0.45 * Math.sin(a * (waves + 2) + 0.7);
    const y = y0 + Math.sin(a * 2) * yAmp + Math.sin(a * 5 + 0.4) * yAmp * 0.35;
    points.push(new THREE.Vector3(Math.cos(a) * radiusX * bend, y, Math.sin(a) * radiusZ * bend));
  }
  return points;
}

function pointsFor(id: string): THREE.Vector3[] {
  if (id === "mapusa") return loopPoints(16, 150, 118, 0.16, 4, 2.2, 1.4);
  if (id === "baga") return loopPoints(18, 168, 126, 0.14, 4, 1.8, 1.3);
  if (id === "panjim") return loopPoints(16, 176, 132, 0.14, 3, 2.2, 1.5);
  if (id === "valpoi") return loopPoints(16, 160, 124, 0.18, 3, 22, 12);
  return loopPoints(18, 188, 142, 0.17, 3, 4.4, 3.8);
}

export function circuitCurve(id: string) {
  const hit = cache.get(id);
  if (hit) return hit;
  const rawPoints = pointsFor(id);
  const raw = new THREE.CatmullRomCurve3(rawPoints, true, "centripetal", 0.5);
  raw.arcLengthDivisions = 1600;
  const target = LENGTH_M[id] || 2060;
  const scale = target / Math.max(1, raw.getLength());
  const scaled = rawPoints.map((point) => new THREE.Vector3(point.x * scale, point.y, point.z * scale));
  const curve = new THREE.CatmullRomCurve3(scaled, true, "centripetal", 0.5);
  curve.arcLengthDivisions = 2000;
  curve.updateArcLengths();
  cache.set(id, curve);
  return curve;
}

export function sampleTrack(id: string, lengthMm: number, meters: number): TrackSample {
  const curve = circuitCurve(id);
  const lengthM = Math.max(1, lengthMm / 1000);
  const u = meters / lengthM;
  const wrapped = ((u % 1) + 1) % 1;
  const onLoop = u >= 0 && u <= 1;
  const point = curve.getPointAt(onLoop ? u : wrapped);
  const tangent = curve.getTangentAt(onLoop ? u : wrapped).normalize();
  if (!onLoop) {
    const extra = meters < 0 ? meters : meters - lengthM;
    point.addScaledVector(tangent, extra);
  }
  const flat = Math.hypot(tangent.x, tangent.z) || 1;
  return {
    x: point.x,
    y: point.y,
    z: point.z,
    tx: tangent.x,
    ty: tangent.y,
    tz: tangent.z,
    rx: -tangent.z / flat,
    rz: tangent.x / flat,
  };
}

export function trackPolyline(id: string, lengthMm: number, steps = 120) {
  const pts: { x: number; z: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const sample = sampleTrack(id, lengthMm, (i / steps) * (lengthMm / 1000));
    pts.push({ x: sample.x, z: sample.z });
  }
  return pts;
}
