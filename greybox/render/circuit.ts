import * as THREE from "three";
import { CONFIG } from "../sim/config.ts";
import { CHECKPOINTS, CIRCUIT, CIRCUIT_SAMPLES, circuitHeightAt } from "../sim/circuit.ts";
import type { VehicleState } from "../sim/vehicle.ts";

function roadPoint(sample: (typeof CIRCUIT_SAMPLES)[number], lateral: number) {
  const y = sample.height + lateral * Math.sin(sample.bank);
  return new THREE.Vector3(sample.x + sample.nx * lateral, y, sample.z + sample.nz * lateral);
}

export function createCircuitScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8ea0aa);
  scene.add(new THREE.HemisphereLight(0xf2f5f7, 0x6d675c, 0.9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(40, 50, 20);
  scene.add(sun);

  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(720, 760),
    new THREE.MeshLambertMaterial({ color: 0x6f7d52 }),
  );
  grass.rotation.x = -Math.PI / 2;
  // Banked edges drop below y=0, so the ground sits under the lowest shoulder.
  grass.position.set(150, -2.4, 140);
  scene.add(grass);

  const sand = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 340),
    new THREE.MeshLambertMaterial({ color: 0xc2ae86 }),
  );
  sand.rotation.x = -Math.PI / 2;
  sand.position.set(368, -2.35, 270);
  scene.add(sand);

  const positions: number[] = [];
  const n = CIRCUIT_SAMPLES.length;
  for (let i = 0; i < n; i++) {
    const a = CIRCUIT_SAMPLES[i];
    const b = CIRCUIT_SAMPLES[(i + 1) % n];
    const aL = roadPoint(a, CIRCUIT.roadHalf);
    const aR = roadPoint(a, -CIRCUIT.roadHalf);
    const bL = roadPoint(b, CIRCUIT.roadHalf);
    const bR = roadPoint(b, -CIRCUIT.roadHalf);
    positions.push(aL.x, aL.y, aL.z, aR.x, aR.y, aR.z, bL.x, bL.y, bL.z);
    positions.push(aR.x, aR.y, aR.z, bR.x, bR.y, bR.z, bL.x, bL.y, bL.z);
  }
  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  roadGeo.computeVertexNormals();
  const road = new THREE.Mesh(roadGeo, new THREE.MeshLambertMaterial({ color: 0x3c4248, side: THREE.DoubleSide }));
  scene.add(road);

  const shoulderPos: number[] = [];
  const sandPos: number[] = [];
  const pushQuad = (target: number[], a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3) => {
    target.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    target.push(b.x, b.y, b.z, d.x, d.y, d.z, c.x, c.y, c.z);
  };
  for (let i = 0; i < n; i++) {
    const a = CIRCUIT_SAMPLES[i];
    const b = CIRCUIT_SAMPLES[(i + 1) % n];
    for (const side of [1, -1]) {
      const innerA = roadPoint(a, side * CIRCUIT.roadHalf);
      const outerA = roadPoint(a, side * CIRCUIT.barrier);
      const innerB = roadPoint(b, side * CIRCUIT.roadHalf);
      const outerB = roadPoint(b, side * CIRCUIT.barrier);
      innerA.y -= 0.03;
      outerA.y -= 0.03;
      innerB.y -= 0.03;
      outerB.y -= 0.03;
      const coastalSand = a.coastal && side < 0;
      pushQuad(coastalSand ? sandPos : shoulderPos, innerA, outerA, innerB, outerB);
    }
  }
  const addRibbon = (positions: number[], color: number) => {
    if (positions.length === 0) return;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    scene.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide })));
  };
  addRibbon(shoulderPos, 0x6f7d52);
  addRibbon(sandPos, 0xc2ae86);

  const wallMat = new THREE.MeshLambertMaterial({ color: 0xb85c38 });
  for (let i = 0; i < n; i += 2) {
    const a = CIRCUIT_SAMPLES[i];
    const b = CIRCUIT_SAMPLES[(i + 2) % n];
    for (const side of [1, -1]) {
      const lateral = side * CIRCUIT.barrier;
      const ax = a.x + a.nx * lateral;
      const az = a.z + a.nz * lateral;
      const bx = b.x + b.nx * lateral;
      const bz = b.z + b.nz * lateral;
      const len = Math.hypot(bx - ax, bz - az) || 1;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(CONFIG.wallThickness, 0.9, len), wallMat);
      const edgeY = (roadPoint(a, lateral).y + roadPoint(b, lateral).y) / 2;
      wall.position.set((ax + bx) / 2, edgeY + 0.45, (az + bz) / 2);
      wall.rotation.y = Math.atan2(bx - ax, bz - az);
      scene.add(wall);
    }
  }

  const bridgeMat = new THREE.MeshLambertMaterial({ color: 0x8d8680 });
  const bridgeSide = new THREE.MeshLambertMaterial({ color: 0x5e5852 });
  for (let i = 0; i < n; i++) {
    const sample = CIRCUIT_SAMPLES[i];
    if (!sample.bridge) continue;
    const next = CIRCUIT_SAMPLES[(i + 1) % n];
    const len = Math.hypot(next.x - sample.x, next.z - sample.z) || 1;
    for (const side of [1, -1]) {
      const lateral = side * (CIRCUIT.roadHalf + 0.28);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.7, len + 0.2), bridgeMat);
      rail.position.set(
        sample.x + sample.nx * lateral,
        sample.height + 0.45,
        sample.z + sample.nz * lateral,
      );
      rail.rotation.y = Math.atan2(sample.tx, sample.tz);
      scene.add(rail);
    }
    if (sample.height > 0.8) {
      const pierTop = sample.height - 0.18;
      const pierHeight = pierTop - -2.4;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(CIRCUIT.roadHalf * 2, pierHeight, 0.7), bridgeSide);
      pier.position.set(sample.x, -2.4 + pierHeight / 2, sample.z);
      pier.rotation.y = Math.atan2(sample.tx, sample.tz);
      scene.add(pier);
    }
  }

  const gateMat = new THREE.MeshLambertMaterial({ color: 0xf0c14a });
  const startMat = new THREE.MeshLambertMaterial({ color: 0xf4f0e6 });
  for (const gate of CHECKPOINTS) {
    const mat = gate.index === 0 ? startMat : gateMat;
    for (const end of [
      { x: gate.ax, z: gate.az },
      { x: gate.bx, z: gate.bz },
    ]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.4, 8), mat);
      post.position.set(end.x, 0.7 + circuitHeightAt(end.x, end.z), end.z);
      scene.add(post);
    }
  }

  return { scene };
}

export function createGhostScooter(source: THREE.Group) {
  const ghost = source.clone(true);
  ghost.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    const material = (mesh.material as THREE.MeshLambertMaterial).clone();
    material.transparent = true;
    material.opacity = 0.84;
    material.color = new THREE.Color(0x5ec8ff);
    material.depthWrite = false;
    mesh.material = material;
  });
  ghost.visible = false;
  return ghost;
}

export function placeOnCircuit(root: THREE.Group, state: VehicleState) {
  root.position.y = circuitHeightAt(state.x, state.z);
  root.visible = true;
}
