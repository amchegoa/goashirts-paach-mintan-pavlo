import { CONFIG } from "./config.ts";

export type Surface = {
  name: "asphalt" | "grass" | "sand";
  mu: number;
  dragScale: number;
};

export const ASPHALT: Surface = { name: "asphalt", mu: CONFIG.asphaltMu, dragScale: 1 };
export const GRASS: Surface = { name: "grass", mu: CONFIG.grassMu, dragScale: 1.85 };
export const SAND: Surface = { name: "sand", mu: CONFIG.sandMu, dragScale: 2.2 };

export type SurfaceQuery = (x: number, z: number) => Surface;
