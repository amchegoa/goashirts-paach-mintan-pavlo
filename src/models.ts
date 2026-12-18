import * as THREE from "three";
import { plateTexture, teeTexture } from "./textures";

function shadow(radius: number) {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 18),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.03;
  return mesh;
}

function mat(color: number, extras: THREE.MeshStandardMaterialParameters = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.08, ...extras });
}

function paint(color: number) {
  return new THREE.MeshLambertMaterial({ color });
}

export function makeScooter(plate: string, tee: string, helmet: string) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.38, 1.15), mat(0xd0121a, { metalness: 0.42, roughness: 0.22 }));
  body.position.set(0, 0.52, 0.02);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), mat(0xd0121a, { metalness: 0.42, roughness: 0.22 }));
  nose.scale.set(1, 0.8, 1.1);
  nose.position.set(0, 0.5, 0.52);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.48), mat(0x141414));
  seat.position.set(0, 0.76, -0.18);
  const wheelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.14, 16);
  const wheelMat = mat(0x161616, { roughness: 0.85 });
  const front = new THREE.Mesh(wheelGeo, wheelMat);
  front.rotation.z = Math.PI / 2;
  front.position.set(0, 0.24, 0.58);
  const rear = front.clone();
  rear.position.z = -0.46;
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.05), mat(0x222222));
  bar.position.set(0, 0.98, 0.38);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), mat(0xfff1c2, { emissive: 0xffe08a, emissiveIntensity: 0.6 }));
  lamp.position.set(0, 0.62, 0.74);
  const plateMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.22), new THREE.MeshBasicMaterial({ map: plateTexture(plate) }));
  plateMesh.position.set(0, 0.4, -0.62);
  plateMesh.rotation.y = Math.PI;
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.06), mat(0xff2a2a, { emissive: 0xaa1010, emissiveIntensity: 0.8 }));
  tail.position.set(0, 0.58, -0.58);

  const rider = new THREE.Group();
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.26), mat(0x141414, { roughness: 0.75 }));
  torso.position.set(0, 1.16, -0.12);
  const print = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.42), new THREE.MeshBasicMaterial({ map: teeTexture(tee) }));
  print.position.set(0, 1.16, -0.26);
  print.rotation.y = Math.PI;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), mat(helmet === "white" ? 0xf2f2f2 : helmet === "invite" ? 0xd4af37 : 0x121212));
  head.position.set(0, 1.56, -0.06);
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.46), mat(0x1a1a1a));
  armL.position.set(-0.26, 1.08, 0.16);
  const armR = armL.clone();
  armR.position.x = 0.26;
  rider.add(torso, print, head, armL, armR);
  group.add(body, nose, seat, front, rear, bar, lamp, plateMesh, tail, rider, shadow(0.85));
  group.userData.rider = rider;
  group.userData.torso = print;
  return group;
}

export function setTee(scooter: THREE.Group, tee: string) {
  const print = scooter.userData.torso as THREE.Mesh;
  const material = print.material as THREE.MeshBasicMaterial;
  material.map = teeTexture(tee);
  material.needsUpdate = true;
}

export function makeObstacle(kind: string, plate: string) {
  const group = new THREE.Group();
  if (kind === "bus") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 4.4), mat(0xf4f7fb));
    body.position.y = 1.05;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.28, 4.42), mat(0x1d4f91));
    stripe.position.y = 0.7;
    const label = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.28), new THREE.MeshBasicMaterial({ map: plateTexture("GOA") }));
    label.position.set(0, 1.15, -2.22);
    label.rotation.y = Math.PI;
    group.add(body, stripe, label, shadow(1.3));
  } else if (kind === "cow") {
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.7, 4, 8), mat(0xf3f0e6));
    body.rotation.z = Math.PI / 2;
    body.position.y = 0.55;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.32), mat(0xf3f0e6));
    head.position.set(0, 0.62, 0.55);
    const spot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), mat(0x2a2a2a));
    spot.position.set(0.16, 0.62, 0.05);
    group.add(body, head, spot, shadow(0.7));
  } else if (kind === "scooter") {
    const mini = makeScooter(plate, "GOA", "black");
    mini.scale.setScalar(0.92);
    group.add(mini);
  } else if (kind === "barrier") {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.18, 0.18), mat(0xd23b2f));
    rail.position.y = 0.7;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), mat(0xf2f2f2));
    legL.position.set(-0.5, 0.35, 0);
    const legR = legL.clone();
    legR.position.x = 0.5;
    group.add(rail, legL, legR, shadow(0.7));
  } else if (kind === "pothole") {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16), mat(0x2a2420, { roughness: 1 }));
    hole.rotation.x = -Math.PI / 2;
    hole.position.y = 0.04;
    group.add(hole, shadow(0.5));
  } else {
    const bump = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.42), mat(0xe0b423));
    bump.position.y = 0.08;
    group.add(bump, shadow(0.8));
  }
  return group;
}

export function makePalm() {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 3.4, 6), mat(0x8a5a32));
  trunk.position.y = 1.7;
  const crown = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.1, 7), mat(0x2f7a3a));
  crown.position.y = 3.5;
  group.add(trunk, crown);
  return group;
}

export function makeHouse(color: number, tall = false) {
  const group = new THREE.Group();
  const h = tall ? 5.4 : 4.2;
  const body = new THREE.Mesh(new THREE.BoxGeometry(4.2, h, 3.6), paint(color));
  body.position.y = h / 2;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.3, 4), mat(0x9a4030));
  roof.position.y = h + 0.45;
  roof.rotation.y = Math.PI / 4;
  const balcony = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.7), mat(0xf7f1e6));
  balcony.position.set(0, 2.3, 1.95);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 0.06), mat(0x2c2c2c));
  rail.position.set(0, 2.55, 2.25);
  for (const x of [-1.1, 1.1]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.08), mat(0xf4efe4));
    win.position.set(x, 1.7, 1.84);
    group.add(win);
    const shutter = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.1, 0.06), mat(0x3d6b45));
    shutter.position.set(x - 0.42, 1.7, 1.88);
    group.add(shutter);
  }
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.5, 0.08), mat(0x5a3424));
  door.position.set(0, 0.75, 1.84);
  group.add(body, roof, balcony, rail, door);
  return group;
}
