import type { StaticWorld } from "./collision.ts";
import { ASPHALT, GRASS, SAND, type Surface } from "./surfaces.ts";

/** Flat Gate 1 test area. Geometry only. It never writes vehicle position. */
export const TEST_AREA = {
  asphalt: { minX: -48, maxX: 48, minZ: -8, maxZ: 72 },
  sand: { minX: -62, maxX: 62, minZ: -20, maxZ: 84 },
  circle: { x: 26, z: 22, r: 11 },
  brakeLaneX: -18,
  slalomX: 0,
  wall: { ax: 14, az: 40, bx: 36, bz: 40 },
};

export function surfaceAt(x: number, z: number): Surface {
  const a = TEST_AREA.asphalt;
  if (x >= a.minX && x <= a.maxX && z >= a.minZ && z <= a.maxZ) return ASPHALT;
  const s = TEST_AREA.sand;
  if (x >= s.minX && x <= s.maxX && z >= s.minZ && z <= s.maxZ) return SAND;
  return GRASS;
}

export function testWorld(): StaticWorld {
  const a = TEST_AREA.sand;
  const pad = 1.2;
  // Collision sits on the inner face of the drawn wall, not its centre line.
  const inset = 0.175;
  const minX = a.minX - pad + inset;
  const maxX = a.maxX + pad - inset;
  const minZ = a.minZ - pad + inset;
  const maxZ = a.maxZ + pad - inset;
  const wall = TEST_AREA.wall;
  const segments = [
    { ax: minX, az: minZ, bx: maxX, bz: minZ },
    { ax: maxX, az: minZ, bx: maxX, bz: maxZ },
    { ax: maxX, az: maxZ, bx: minX, bz: maxZ },
    { ax: minX, az: maxZ, bx: minX, bz: minZ },
    // Wound so the playable side is south of the wall.
    { ax: wall.bx, az: wall.bz - inset, bx: wall.ax, bz: wall.az - inset },
  ];
  const circles = [];
  for (let i = 0; i < 6; i++) {
    circles.push({ x: TEST_AREA.slalomX, z: 8 + i * 7, r: 0.28 });
  }
  return { segments, circles };
}
