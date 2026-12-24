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
  while (t < 6) {
    simulate(state, { steer: 0, throttle: 0, brake: 1 }, world, DT);
    t += DT;
    if (speedOf(state) <= 0.3 || state.u <= 0.3) break;
  }
  return { speed, distance: state.z - z0, time: t, endSpeed: speedOf(state) };
}

function turn(target: number, steer: number) {
  const state = createVehicle(0, 0, 0);
  const radii: number[] = [];
  const speeds: number[] = [];
  const steps = 120 * 8;
  for (let i = 0; i < steps; i++) {
    const speed = speedOf(state);
    simulate(
      state,
      { steer, throttle: speed < target - 0.15 ? 1 : speed < target ? 0.25 : 0, brake: speed > target + 0.25 ? 0.15 : 0 },
      open,
      DT,
    );
    if (i > steps - 180) {
      const held = speedOf(state);
      speeds.push(held);
      radii.push(held / Math.max(1e-4, Math.abs(state.yawRate)));
    }
  }
  const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  return {
    target,
    steer,
    speed: avg(speeds),
    yawRate: state.yawRate,
    radius: avg(radii),
    steerDeg: (state.steer * 180) / Math.PI,
  };
}

const top = createVehicle(0, 0, 0);
for (let i = 0; i < 120 * 12; i++) simulate(top, { steer: 0, throttle: 1, brake: 0 }, open, DT);

console.log(JSON.stringify({
  topSpeed: speedOf(top),
  braking: [brakeFrom(10), brakeFrom(15), brakeFrom(20)],
  turns: [
    turn(6, 0.25), turn(6, 0.5), turn(6, 1),
    turn(12, 0.25), turn(12, 0.5), turn(12, 1),
    turn(18, 0.25), turn(18, 0.5), turn(18, 1),
  ],
  slide: slideRecovery(),
}, null, 2));

function slideRecovery() {
  const state = createVehicle(0, 0, 0);
  state.vz = 14;
  for (let i = 0; i < 90; i++) simulate(state, { steer: 0.7, throttle: 0.45, brake: 0 }, open, DT);
  let peak = 0;
  for (let i = 0; i < 70; i++) {
    simulate(state, { steer: 0.7, throttle: 0, brake: 1 }, open, DT);
    peak = Math.max(peak, Math.abs(state.alphaR));
  }
  let recoveredAt = -1;
  for (let i = 0; i < 120; i++) {
    const slip = Math.atan2(state.v, Math.max(state.u, 1));
    const settled = Math.abs(state.alphaR) < 0.12 && Math.abs(state.v) < 1.2;
    simulate(state, { steer: settled ? 0 : slip >= 0 ? 1 : -1, throttle: 1, brake: 0 }, open, DT);
    if (recoveredAt < 0 && Math.abs(state.alphaR) < 0.12 && Math.abs(state.v) < 1.2) recoveredAt = (i + 1) * DT;
  }
  for (let i = 0; i < 48; i++) simulate(state, { steer: 0, throttle: 1, brake: 0 }, open, DT);
  return { peakSlipDeg: (peak * 180) / Math.PI, recoveredAt, endSlipDeg: (state.alphaR * 180) / Math.PI };
}
