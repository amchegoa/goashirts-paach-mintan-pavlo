import { DT } from "../sim/config.ts";
import { surfaceAt, testWorld } from "../sim/track.ts";
import { createVehicle, simulate, speedOf, type SimWorld } from "../sim/vehicle.ts";

const world: SimWorld = { surfaceAt, colliders: testWorld() };
const open: SimWorld = {
  surfaceAt: () => ({ name: "asphalt", mu: 1.08, dragScale: 1 }),
  colliders: { segments: [], circles: [] },
};

function brakeFrom(speed: number) {
  const state = createVehicle(-18, 0, 0);
  state.vz = speed;
  const z0 = state.z;
  let t = 0;
  while (speedOf(state) > 0.3 && t < 6) {
    simulate(state, { steer: 0, throttle: 0, brake: 1 }, world, DT);
    t += DT;
  }
  return { speed, distance: state.z - z0, time: t, endSpeed: speedOf(state) };
}

function turn(target: number, steer: number) {
  const state = createVehicle(0, 0, 0);
  for (let i = 0; i < 120 * 8; i++) {
    const speed = speedOf(state);
    simulate(
      state,
      { steer, throttle: speed < target ? 1 : 0.2, brake: speed > target + 0.5 ? 0.25 : 0 },
      open,
      DT,
    );
  }
  const speed = speedOf(state);
  const radius = speed / Math.max(1e-4, Math.abs(state.yawRate));
  return { target, steer, speed, yawRate: state.yawRate, radius, steerDeg: (state.steer * 180) / Math.PI };
}

const top = createVehicle(0, 0, 0);
for (let i = 0; i < 120 * 12; i++) simulate(top, { steer: 0, throttle: 1, brake: 0 }, open, DT);

console.log(JSON.stringify({
  topSpeed: speedOf(top),
  braking: [brakeFrom(10), brakeFrom(15), brakeFrom(20)],
  turns: [turn(6, 1), turn(12, 1), turn(18, 1), turn(12, 0.5), turn(18, 0.45)],
}, null, 2));
