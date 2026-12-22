import * as THREE from "three";
import { CONFIG } from "../sim/config.ts";
import { TEST_AREA, testWorld } from "../sim/track.ts";
import type { VehicleState } from "../sim/vehicle.ts";

export function createGreyboxScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8ea0aa);
  scene.add(new THREE.HemisphereLight(0xf2f5f7, 0x6d675c, 0.9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(20, 30, 10);
  scene.add(sun);

  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshLambertMaterial({ color: 0x6f7d52 }),
  );
  grass.rotation.x = -Math.PI / 2;
  grass.position.y = -0.02;
  scene.add(grass);

  const sand = TEST_AREA.sand;
  const sandMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(sand.maxX - sand.minX, sand.maxZ - sand.minZ),
    new THREE.MeshLambertMaterial({ color: 0xc2ae86 }),
  );
  sandMesh.rotation.x = -Math.PI / 2;
  sandMesh.position.set((sand.minX + sand.maxX) / 2, -0.01, (sand.minZ + sand.maxZ) / 2);
  scene.add(sandMesh);

  const asphalt = TEST_AREA.asphalt;
  const pad = new THREE.Mesh(
    new THREE.PlaneGeometry(asphalt.maxX - asphalt.minX, asphalt.maxZ - asphalt.minZ),
    new THREE.MeshLambertMaterial({ color: 0x3c4248 }),
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.set((asphalt.minX + asphalt.maxX) / 2, 0, (asphalt.minZ + asphalt.maxZ) / 2);
  scene.add(pad);

  const circle = new THREE.Mesh(
    new THREE.RingGeometry(TEST_AREA.circle.r - 0.12, TEST_AREA.circle.r + 0.12, 64),
    new THREE.MeshBasicMaterial({ color: 0xf0c14a, side: THREE.DoubleSide }),
  );
  circle.rotation.x = -Math.PI / 2;
  circle.position.set(TEST_AREA.circle.x, 0.02, TEST_AREA.circle.z);
  scene.add(circle);

  const lineMat = new THREE.MeshBasicMaterial({ color: 0xe7e1d2 });
  for (let z = 0; z <= 60; z += 5) {
    const mark = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.02, 0.12), lineMat);
    mark.position.set(TEST_AREA.brakeLaneX, 0.02, z);
    scene.add(mark);
  }

  const world = testWorld();
  const wallMat = new THREE.MeshLambertMaterial({ color: 0xb85c38 });
  const halfWall = CONFIG.wallThickness / 2;
  for (const segment of world.segments) {
    const dx = segment.bx - segment.ax;
    const dz = segment.bz - segment.az;
    const len = Math.hypot(dx, dz) || 1;
    // Segment is the inner face. Shift the box outward so that face stays put.
    const ox = (dz / len) * halfWall;
    const oz = (-dx / len) * halfWall;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(CONFIG.wallThickness, 1.1, len), wallMat);
    wall.position.set((segment.ax + segment.bx) / 2 + ox, 0.55, (segment.az + segment.bz) / 2 + oz);
    wall.rotation.y = Math.atan2(dx, dz);
    scene.add(wall);
  }
  const postMat = new THREE.MeshLambertMaterial({ color: 0xf0c14a });
  for (const circlePost of world.circles) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(circlePost.r, circlePost.r, 1.1, 10), postMat);
    post.position.set(circlePost.x, 0.55, circlePost.z);
    scene.add(post);
  }

  const vectors = new THREE.Group();
  const velocity = arrow(0x4cc3ff);
  const heading = arrow(0xf6f1e6);
  const normal = arrow(0xff5a3c);
  vectors.add(velocity, heading, normal);
  scene.add(vectors);

  return { scene, vectors, velocity, heading, normal };
}

function arrow(color: number) {
  const group = new THREE.Group();
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 1, 6),
    new THREE.MeshBasicMaterial({ color }),
  );
  shaft.position.y = 0.5;
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 8), new THREE.MeshBasicMaterial({ color }));
  head.position.y = 1.1;
  group.add(shaft, head);
  return group;
}

export function syncVectors(
  velocity: THREE.Group,
  heading: THREE.Group,
  normal: THREE.Group,
  state: VehicleState,
) {
  placeArrow(velocity, state.x, state.z, state.vx, state.vz, Math.hypot(state.vx, state.vz) * 0.35);
  placeArrow(heading, state.x, state.z, Math.sin(state.yaw), Math.cos(state.yaw), 2.2);
  if (state.contact) {
    normal.visible = true;
    placeArrow(normal, state.x, state.z, state.contactNx, state.contactNz, 2.4);
  } else {
    normal.visible = false;
  }
}

function placeArrow(group: THREE.Group, x: number, z: number, dx: number, dz: number, length: number) {
  group.position.set(x, 1.25, z);
  const len = Math.hypot(dx, dz);
  group.visible = length > 0.05 && len > 1e-4;
  if (!group.visible) return;
  group.scale.set(1, Math.max(0.2, length), 1);
  group.rotation.y = Math.atan2(dx, dz);
  group.rotation.x = Math.PI / 2;
}
