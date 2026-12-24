import * as THREE from "three";
import type { VehicleState } from "../sim/vehicle.ts";

/** Greybox follow camera. Gate 3 chase-camera tuning is not part of this gate. */
export function createGreyboxCamera(aspect: number) {
  const camera = new THREE.PerspectiveCamera(62, aspect, 0.1, 900);
  camera.position.set(0, 7.5, -10);
  return camera;
}

export function followCamera(camera: THREE.PerspectiveCamera, state: VehicleState, dt: number, height = 0) {
  const back = 5.4;
  const desired = new THREE.Vector3(
    state.x - Math.sin(state.yaw) * back,
    2.8 + height,
    state.z - Math.cos(state.yaw) * back,
  );
  const look = new THREE.Vector3(state.x + state.vx * 0.35, 0.6 + height, state.z + state.vz * 0.35);
  const a = 1 - Math.exp(-4 * dt);
  camera.position.lerp(desired, a);
  camera.lookAt(look);
}
