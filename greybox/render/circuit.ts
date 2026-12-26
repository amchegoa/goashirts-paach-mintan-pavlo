import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { CONFIG } from "../sim/config.ts";
import { CHECKPOINTS, CIRCUIT, CIRCUIT_SAMPLES, circuitHeightAt } from "../sim/circuit.ts";
import type { VehicleState } from "../sim/vehicle.ts";
import { MAPS, standardMaterial } from "./look.ts";

function roadPoint(sample: (typeof CIRCUIT_SAMPLES)[number], lateral: number) {
  const y = sample.height + lateral * Math.sin(sample.bank);
  return new THREE.Vector3(sample.x + sample.nx * lateral, y, sample.z + sample.nz * lateral);
}

function ribbonGeometry(
  pointAt: (sample: (typeof CIRCUIT_SAMPLES)[number], side: number) => THREE.Vector3,
  sides: [number, number],
  vScale: number,
) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const n = CIRCUIT_SAMPLES.length;
  const push = (p: THREE.Vector3, u: number, v: number) => {
    positions.push(p.x, p.y, p.z);
    uvs.push(u, v);
  };
  for (let i = 0; i < n; i++) {
    const a = CIRCUIT_SAMPLES[i];
    const b = CIRCUIT_SAMPLES[(i + 1) % n];
    const a0 = pointAt(a, sides[0]);
    const a1 = pointAt(a, sides[1]);
    const b0 = pointAt(b, sides[0]);
    const b1 = pointAt(b, sides[1]);
    const v0 = a.s / vScale;
    const v1 = (i === n - 1 ? a.s + Math.hypot(b.x - a.x, b.z - a.z) : b.s) / vScale;
    push(a0, 0, v0);
    push(a1, 1, v0);
    push(b0, 0, v1);
    push(a1, 1, v0);
    push(b1, 1, v1);
    push(b0, 0, v1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function markShadow(mesh: THREE.Mesh, cast: boolean, receive: boolean) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

export function createCircuitScene() {
  const scene = new THREE.Scene();

  const grass = markShadow(new THREE.Mesh(
    new THREE.PlaneGeometry(720, 760),
    standardMaterial(MAPS.grass, { envMapIntensity: 0.28 }, [48, 52]),
  ), false, true);
  grass.rotation.x = -Math.PI / 2;
  // Banked edges drop below y=0, so the ground sits under the lowest shoulder.
  grass.position.set(150, -2.4, 140);
  scene.add(grass);

  const sand = markShadow(new THREE.Mesh(
    new THREE.PlaneGeometry(90, 340),
    standardMaterial(MAPS.sand, { envMapIntensity: 0.32 }, [8, 28]),
  ), false, true);
  sand.rotation.x = -Math.PI / 2;
  sand.position.set(368, -2.35, 270);
  scene.add(sand);

  const sea = new THREE.Mesh(
    new THREE.PlaneGeometry(220, 520),
    new THREE.MeshStandardMaterial({
      color: 0x2a6a80,
      roughness: 0.34,
      metalness: 0.04,
      envMapIntensity: 0.55,
    }),
  );
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(470, -1.7, 270);
  scene.add(sea);

  const road = markShadow(new THREE.Mesh(
    ribbonGeometry((sample, lateral) => roadPoint(sample, lateral), [CIRCUIT.roadHalf, -CIRCUIT.roadHalf], 7),
    standardMaterial(MAPS.asphalt, {
      side: THREE.DoubleSide,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.22,
    }, [2.2, 1]),
  ), false, true);
  scene.add(road);

  const n = CIRCUIT_SAMPLES.length;
  const shoulderPos: number[] = [];
  const shoulderUv: number[] = [];
  const sandPos: number[] = [];
  const sandUv: number[] = [];
  const pushQuad = (
    positions: number[],
    uvs: number[],
    a: THREE.Vector3,
    b: THREE.Vector3,
    c: THREE.Vector3,
    d: THREE.Vector3,
    v0: number,
    v1: number,
  ) => {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    positions.push(b.x, b.y, b.z, d.x, d.y, d.z, c.x, c.y, c.z);
    uvs.push(0, v0, 1, v0, 0, v1);
    uvs.push(1, v0, 1, v1, 0, v1);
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
      const v0 = a.s / 6;
      const v1 = (a.s + Math.hypot(b.x - a.x, b.z - a.z)) / 6;
      if (coastalSand) pushQuad(sandPos, sandUv, innerA, outerA, innerB, outerB, v0, v1);
      else pushQuad(shoulderPos, shoulderUv, innerA, outerA, innerB, outerB, v0, v1);
    }
  }
  const addRibbon = (positions: number[], uvs: number[], maps: typeof MAPS.grass, repeat: [number, number]) => {
    if (positions.length === 0) return;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    const mesh = markShadow(new THREE.Mesh(geo, standardMaterial(maps, { side: THREE.DoubleSide, envMapIntensity: 0.28 }, repeat)), false, true);
    scene.add(mesh);
  };
  addRibbon(shoulderPos, shoulderUv, MAPS.grass, [1.4, 1]);
  addRibbon(sandPos, sandUv, MAPS.sand, [1.2, 1]);

  const wallMat = standardMaterial(MAPS.laterite, { envMapIntensity: 0.28 }, [1.5, 1]);
  const wallGeos: THREE.BufferGeometry[] = [];
  const wallMatrix = new THREE.Matrix4();
  const wallQuat = new THREE.Quaternion();
  const wallPos = new THREE.Vector3();
  const wallScale = new THREE.Vector3(1, 1, 1);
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
      const geo = new THREE.BoxGeometry(CONFIG.wallThickness, 0.9, len);
      const edgeY = (roadPoint(a, lateral).y + roadPoint(b, lateral).y) / 2;
      wallPos.set((ax + bx) / 2, edgeY + 0.45, (az + bz) / 2);
      wallQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(bx - ax, bz - az));
      wallMatrix.compose(wallPos, wallQuat, wallScale);
      geo.applyMatrix4(wallMatrix);
      wallGeos.push(geo);
    }
  }
  const walls = mergeGeometries(wallGeos, false);
  if (walls) scene.add(markShadow(new THREE.Mesh(walls, wallMat), true, true));
  for (const geo of wallGeos) geo.dispose();

  const bridgeMat = standardMaterial(MAPS.concrete, { envMapIntensity: 0.4 }, [1, 1]);
  const bridgeSide = standardMaterial(MAPS.concrete, { color: 0x8d8680, envMapIntensity: 0.3 }, [1, 1]);
  const railGeos: THREE.BufferGeometry[] = [];
  const pierGeos: THREE.BufferGeometry[] = [];
  const pieceMatrix = new THREE.Matrix4();
  const pieceQuat = new THREE.Quaternion();
  const piecePos = new THREE.Vector3();
  const pieceScale = new THREE.Vector3(1, 1, 1);
  const addPiece = (target: THREE.BufferGeometry[], geo: THREE.BufferGeometry, x: number, y: number, z: number, yaw: number) => {
    piecePos.set(x, y, z);
    pieceQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    pieceMatrix.compose(piecePos, pieceQuat, pieceScale);
    geo.applyMatrix4(pieceMatrix);
    target.push(geo);
  };
  for (let i = 0; i < n; i++) {
    const sample = CIRCUIT_SAMPLES[i];
    if (!sample.bridge) continue;
    const next = CIRCUIT_SAMPLES[(i + 1) % n];
    const len = Math.hypot(next.x - sample.x, next.z - sample.z) || 1;
    const yaw = Math.atan2(sample.tx, sample.tz);
    for (const side of [1, -1]) {
      const lateral = side * (CIRCUIT.roadHalf + 0.28);
      addPiece(
        railGeos,
        new THREE.BoxGeometry(0.28, 0.7, len + 0.2),
        sample.x + sample.nx * lateral,
        sample.height + 0.45,
        sample.z + sample.nz * lateral,
        yaw,
      );
    }
    if (sample.height > 0.8) {
      const pierTop = sample.height - 0.18;
      const pierHeight = pierTop - -2.4;
      addPiece(
        pierGeos,
        new THREE.BoxGeometry(CIRCUIT.roadHalf * 2, pierHeight, 0.7),
        sample.x,
        -2.4 + pierHeight / 2,
        sample.z,
        yaw,
      );
    }
  }
  const rails = mergeGeometries(railGeos, false);
  const piers = mergeGeometries(pierGeos, false);
  if (rails) scene.add(markShadow(new THREE.Mesh(rails, bridgeMat), true, true));
  if (piers) scene.add(markShadow(new THREE.Mesh(piers, bridgeSide), true, true));
  for (const geo of railGeos) geo.dispose();
  for (const geo of pierGeos) geo.dispose();

  const gateMat = new THREE.MeshStandardMaterial({ color: 0xf0c14a, roughness: 0.45, metalness: 0.15, envMapIntensity: 0.5 });
  const startMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.4, metalness: 0.08, envMapIntensity: 0.45 });
  for (const gate of CHECKPOINTS) {
    const mat = gate.index === 0 ? startMat : gateMat;
    for (const end of [
      { x: gate.ax, z: gate.az },
      { x: gate.bx, z: gate.bz },
    ]) {
      const post = markShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.4, 8), mat), true, false);
      post.position.set(end.x, 0.7 + circuitHeightAt(end.x, end.z), end.z);
      scene.add(post);
    }
  }

  addPalms(scene);
  return { scene };
}

function addPalms(scene: THREE.Scene) {
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8a6238, roughness: 0.86, metalness: 0.0 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3f6b38, roughness: 0.78, metalness: 0.0, side: THREE.DoubleSide });
  const spots: Array<[number, number]> = [];
  for (let i = 0; i < CIRCUIT_SAMPLES.length; i += 28) {
    const sample = CIRCUIT_SAMPLES[i];
    if (sample.bridge || Math.abs(sample.curvature) > 0.01) continue;
    const side = sample.coastal ? 1 : -1;
    const lateral = side * (CIRCUIT.barrier + 4.5);
    spots.push([sample.x + sample.nx * lateral, sample.z + sample.nz * lateral]);
  }
  for (const [x, z] of spots) {
    const palm = new THREE.Group();
    const trunk = markShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 4.2, 6), trunkMat), true, false);
    trunk.position.y = 2.1;
    palm.add(trunk);
    for (let k = 0; k < 7; k++) {
      const angle = (k / 7) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 2.3), leafMat);
      leaf.position.set(Math.sin(angle) * 0.95, 4.02, Math.cos(angle) * 0.95);
      leaf.rotation.order = "YXZ";
      leaf.rotation.y = angle;
      leaf.rotation.x = 0.62;
      palm.add(leaf);
    }
    palm.position.set(x, circuitHeightAt(x, z), z);
    scene.add(palm);
  }
}

export function createGhostScooter(source: THREE.Group) {
  const ghost = source.clone(true);
  ghost.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (mesh.name === "contact-shadow") {
      mesh.visible = false;
      return;
    }
    const material = (mesh.material as THREE.MeshStandardMaterial).clone();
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
