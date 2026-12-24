import * as THREE from "three";
import { CIRCUIT, circuitFrame, circuitHeightAt } from "../sim/circuit.ts";
import type { VehicleState } from "../sim/vehicle.ts";

/** Greybox follow camera. Gate 3 chase-camera tuning is not part of this gate. */
export function createGreyboxCamera(aspect: number) {
  const camera = new THREE.PerspectiveCamera(62, aspect, 0.1, 900);
  camera.position.set(0, 7.5, -10);
  return camera;
}

export type ChaseGoal = {
  x: number;
  y: number;
  z: number;
  lookX: number;
  lookY: number;
  lookZ: number;
};

/** Camera goal that stays above the road and inside the barriers, so the scooter stays in view. */
export function chaseGoal(state: VehicleState, height = 0, onCircuit = false): ChaseGoal {
  const back = 6.2;
  let x = state.x - Math.sin(state.yaw) * back;
  let z = state.z - Math.cos(state.yaw) * back;
  let road = height;
  if (onCircuit) {
    const frame = circuitFrame(x, z);
    const limit = CIRCUIT.barrier - 1.4;
    if (Math.abs(frame.lateral) > limit) {
      const pull = (Math.abs(frame.lateral) - limit) / Math.max(Math.abs(frame.lateral), 1e-3);
      x += (state.x - x) * pull;
      z += (state.z - z) * pull;
    }
    road = Math.max(height, circuitHeightAt(x, z), circuitHeightAt(state.x, state.z));
  }
  return {
    x,
    y: road + 3.15,
    z,
    lookX: state.x + state.vx * 0.28,
    lookY: height + 0.7,
    lookZ: state.z + state.vz * 0.28,
  };
}

export function followCamera(
  camera: THREE.PerspectiveCamera,
  state: VehicleState,
  dt: number,
  height = 0,
  onCircuit = false,
  snap = false,
) {
  const goal = chaseGoal(state, height, onCircuit);
  const desired = new THREE.Vector3(goal.x, goal.y, goal.z);
  if (snap) camera.position.copy(desired);
  else camera.position.lerp(desired, 1 - Math.exp(-5 * dt));
  // A lagged camera can drop through a rising bridge. Keep it above the road under it.
  if (onCircuit) {
    const floor = circuitHeightAt(camera.position.x, camera.position.z) + 2.2;
    if (camera.position.y < floor) camera.position.y = floor;
  }
  camera.lookAt(goal.lookX, goal.lookY, goal.lookZ);
}
