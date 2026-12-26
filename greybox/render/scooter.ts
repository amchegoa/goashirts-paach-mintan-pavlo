import * as THREE from "three";
import type { VehicleState } from "../sim/vehicle.ts";
import { createContactShadow, MAPS, standardMaterial } from "./look.ts";

/** Readable scooter proxy with dry painted panels, rubber, and metal. */
export function createScooterProxy() {
  const root = new THREE.Group();
  const bodyMat = standardMaterial(MAPS.paint, { color: 0xf3efe4, roughness: 0.38, metalness: 0.12, envMapIntensity: 0.7 }, [2, 2]);
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xff6a45, roughness: 0.42, metalness: 0.08, envMapIntensity: 0.65 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x24282c, roughness: 0.88, metalness: 0.04, envMapIntensity: 0.25 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x9aa3a8, roughness: 0.32, metalness: 0.78, envMapIntensity: 0.9 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 1.15), bodyMat);
  body.position.set(0, 0.48, -0.05);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.55), accentMat);
  seat.position.set(0, 0.68, -0.28);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.7), bodyMat);
  deck.position.set(0, 0.34, 0.18);

  const wheelGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.12, 14);
  const rear = new THREE.Mesh(wheelGeo, darkMat);
  rear.rotation.z = Math.PI / 2;
  rear.position.set(0, 0.26, -0.52);

  const fork = new THREE.Group();
  fork.position.set(0, 0.26, 0.58);
  const front = new THREE.Mesh(wheelGeo, darkMat);
  front.rotation.z = Math.PI / 2;
  const bars = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.06), metalMat);
  bars.position.set(0, 0.62, 0);
  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.55, 0.06), metalMat);
  stem.position.set(0, 0.34, 0);
  fork.add(front, bars, stem);

  const glow = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.12, 0.42),
    new THREE.MeshStandardMaterial({ color: 0xffc14a, emissive: 0xffb000, emissiveIntensity: 1.6, roughness: 0.4 }),
  );
  glow.position.set(0, 0.34, -0.92);
  glow.visible = false;
  root.add(body, seat, deck, rear, fork, glow, createContactShadow());
  root.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (mesh.isMesh && mesh.name !== "contact-shadow") {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });
  root.userData.fork = fork;
  root.userData.glow = glow;
  return root;
}

export function setBoostGlow(root: THREE.Group, active: boolean) {
  const glow = root.userData.glow as THREE.Mesh | undefined;
  if (glow) glow.visible = active;
}

export function syncScooter(root: THREE.Group, state: VehicleState) {
  root.position.set(state.x, 0, state.z);
  root.rotation.order = "YXZ";
  root.rotation.y = state.yaw;
  root.rotation.z = -state.lean;
  const fork = root.userData.fork as THREE.Group;
  fork.rotation.y = state.steer;
}
