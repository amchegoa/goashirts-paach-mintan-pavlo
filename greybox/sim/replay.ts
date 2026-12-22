import { DT, PHYSICS_VERSION } from "./config.ts";
import { cloneVehicle, simulate, type SimWorld, type VehicleInput, type VehicleState } from "./vehicle.ts";

export type ReplaySnapshot = {
  tick: number;
  x: number;
  z: number;
  yaw: number;
  vx: number;
  vz: number;
};

export type Replay = {
  version: string;
  dt: number;
  inputs: VehicleInput[];
  snapshots: ReplaySnapshot[];
};

export function recordReplay(initial: VehicleState, inputs: VehicleInput[], world: SimWorld): Replay {
  const state = cloneVehicle(initial);
  const snapshots: ReplaySnapshot[] = [];
  inputs.forEach((input, tick) => {
    simulate(state, input, world, DT);
    if (tick % 30 === 0) {
      snapshots.push({ tick, x: state.x, z: state.z, yaw: state.yaw, vx: state.vx, vz: state.vz });
    }
  });
  return { version: PHYSICS_VERSION, dt: DT, inputs, snapshots };
}

export function playbackReplay(initial: VehicleState, replay: Replay, world: SimWorld): VehicleState {
  if (replay.version !== PHYSICS_VERSION) {
    throw new Error(`replay version ${replay.version} does not match ${PHYSICS_VERSION}`);
  }
  if (replay.dt !== DT) throw new Error("replay dt mismatch");
  const state = cloneVehicle(initial);
  for (const input of replay.inputs) simulate(state, input, world, DT);
  return state;
}
