import { DT } from "./config.ts";
import { cloneVehicle, simulate, type SimWorld, type VehicleInput, type VehicleState } from "./vehicle.ts";

export type StepClock = {
  acc: number;
  previous: VehicleState;
  current: VehicleState;
};

export function createClock(state: VehicleState): StepClock {
  return { acc: 0, previous: cloneVehicle(state), current: state };
}

/** Fixed 120 Hz simulation. frameDelta is capped, and catch-up stops at 12 steps. */
export function advanceClock(
  clock: StepClock,
  frameDelta: number,
  input: VehicleInput,
  world: SimWorld,
  onStep?: (previous: VehicleState, current: VehicleState) => void,
  beforeStep?: () => VehicleInput,
): number {
  clock.acc += Math.min(Math.max(frameDelta, 0), 0.1);
  let steps = 0;
  while (clock.acc >= DT && steps < 12) {
    clock.previous = cloneVehicle(clock.current);
    simulate(clock.current, beforeStep ? beforeStep() : input, world, DT);
    onStep?.(clock.previous, clock.current);
    clock.acc -= DT;
    steps++;
  }
  if (steps === 12) clock.acc = 0;
  return steps;
}

export function interpolate(clock: StepClock): VehicleState {
  const a = clock.acc / DT;
  const p = clock.previous;
  const c = clock.current;
  const mix = (x: number, y: number) => x + (y - x) * a;
  let yawDelta = c.yaw - p.yaw;
  while (yawDelta > Math.PI) yawDelta -= Math.PI * 2;
  while (yawDelta < -Math.PI) yawDelta += Math.PI * 2;
  return {
    ...c,
    x: mix(p.x, c.x),
    z: mix(p.z, c.z),
    yaw: p.yaw + yawDelta * a,
    lean: mix(p.lean, c.lean),
    steer: mix(p.steer, c.steer),
  };
}
