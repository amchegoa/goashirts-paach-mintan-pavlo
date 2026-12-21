import * as THREE from "three";
import { makeCockpit, makeObstacle, makeScooter, paintCockpitDash } from "./models";
import { sampleTrack, trackPolyline, type TrackSample } from "./spline";

type Circuit = {
  id: string;
  length: number;
  rto: string;
  signs: string[];
  sea?: boolean;
};

type Obstacle = { id: number; kind: string; z: number; lane: number; depth?: number; pace?: number };
type Ride = {
  tuck?: boolean;
  patrao?: boolean;
  drafting?: boolean;
  invuln?: number;
  heat?: number;
  turbo?: boolean;
  sprint?: boolean;
  kmh?: number;
  smash?: boolean;
};

const ROAD_HALF = 3.55;
const KERB_OUT = 4.2;
const WALK_OUT = 6.15;
const LANE_M = 1.55;
const JUMP_SCALE = 1450;

const VILLA_COLORS = [0xf0c14a, 0xe0893a, 0xf4efe4, 0xd4654a, 0xf2d48a, 0xc9845a];
const ROOF = 0xb84332;
const SIGN_COPY = ["MORJIM BEACH", "CHAPORA FORT", "ANJUNA", "GOASHIRTS.COM", "MORJIM PWD"];

function flat(color: number, extras: THREE.MeshLambertMaterialParameters = {}) {
  return new THREE.MeshLambertMaterial({ color, ...extras });
}

function offset(point: TrackSample, side: number, y = 0) {
  return new THREE.Vector3(point.x + point.rx * side, point.y + y, point.z + point.rz * side);
}

function heading(point: TrackSample) {
  return Math.atan2(point.tx, point.tz);
}

function pitch(point: TrackSample) {
  return -Math.atan2(point.ty, Math.hypot(point.tx, point.tz) || 1);
}

function signTexture(text: string, bg = "#f4c430", fg = "#1a1a1a") {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = "#1a1a1a";
  ctx.fillRect(0, 0, 1024, 18);
  ctx.fillRect(0, 238, 1024, 18);
  ctx.fillStyle = fg;
  ctx.font = "700 92px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 512, 132);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function skyDome() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createLinearGradient(0, 0, 0, 512);
  gradient.addColorStop(0, "#3eb4f0");
  gradient.addColorStop(0.42, "#7ed0f6");
  gradient.addColorStop(0.72, "#c8eefc");
  gradient.addColorStop(1, "#f7fbff");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 512);
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  const puff = (x: number, y: number, s: number) => {
    ctx.beginPath();
    ctx.ellipse(x, y, 78 * s, 24 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 40 * s, y + 4, 46 * s, 18 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 36 * s, y + 6, 40 * s, 16 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  puff(180, 120, 1.1);
  puff(460, 90, 0.85);
  puff(760, 140, 1);
  puff(620, 170, 0.7);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(780, 24, 16),
    new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide, fog: false }),
  );
  return dome;
}

function ribbon(circuit: Circuit, inner: number, outer: number, y: number, material: THREE.Material, step = 1.4) {
  const lengthM = circuit.length / 1000;
  const steps = Math.ceil(lengthM / step);
  const positions: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const point = sampleTrack(circuit.id, circuit.length, (i / steps) * lengthM);
    const a = offset(point, inner, y);
    const b = offset(point, outer, y);
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    if (i < steps) {
      const k = i * 2;
      indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}

function kerbMesh(circuit: Circuit, side: number) {
  const lengthM = circuit.length / 1000;
  const steps = Math.ceil(lengthM / 0.85);
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const inner = side * (ROAD_HALF - 0.04);
  const outer = side * KERB_OUT;
  for (let i = 0; i <= steps; i++) {
    const meters = (i / steps) * lengthM;
    const point = sampleTrack(circuit.id, circuit.length, meters);
    const a = offset(point, inner, 0.06);
    const b = offset(point, outer, 0.06);
    const c = offset(point, inner, 0.28);
    const d = offset(point, outer, 0.28);
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
    const band = Math.floor(meters / 1.05) % 2 === 0;
    const paint = band ? [0.98, 0.82, 0.12] : [0.08, 0.08, 0.08];
    for (let v = 0; v < 4; v++) colors.push(paint[0], paint[1], paint[2]);
    if (i < steps) {
      const k = i * 4;
      const n = k + 4;
      indices.push(k + 2, n + 2, k + 3, k + 3, n + 2, n + 3);
      indices.push(k, k + 2, n, n, k + 2, n + 2);
      indices.push(k + 1, n + 1, k + 3, k + 3, n + 1, n + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function cliffMesh(circuit: Circuit) {
  const lengthM = circuit.length / 1000;
  const steps = Math.ceil(lengthM / 1.6);
  const positions: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const point = sampleTrack(circuit.id, circuit.length, (i / steps) * lengthM);
    const top = offset(point, -WALK_OUT - 0.2, -0.05);
    const lip = offset(point, -WALK_OUT - 2.4, -1.8);
    const base = offset(point, -WALK_OUT - 3.2, -4.4);
    positions.push(top.x, top.y, top.z, lip.x, lip.y, lip.z, base.x, base.y, base.z);
    if (i < steps) {
      const k = i * 3;
      const n = k + 3;
      indices.push(k, n, k + 1, k + 1, n, n + 1);
      indices.push(k + 1, n + 1, k + 2, k + 2, n + 1, n + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, flat(0xc9845a, { side: THREE.DoubleSide }));
  mesh.receiveShadow = true;
  return mesh;
}

function laneDashes(circuit: Circuit, side: number) {
  const lengthM = circuit.length / 1000;
  const slots: number[] = [];
  for (let meters = 0; meters < lengthM; meters += 7) slots.push(meters);
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.03, 2.2), new THREE.MeshBasicMaterial({ color: 0xf7f4ea }), slots.length);
  const dummy = new THREE.Object3D();
  slots.forEach((meters, index) => {
    const point = sampleTrack(circuit.id, circuit.length, meters);
    dummy.position.copy(offset(point, side, 0.1));
    dummy.rotation.set(pitch(point), heading(point), 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

function villa(color: number, tall: boolean) {
  const group = new THREE.Group();
  const bodyH = tall ? 4.4 : 3.2;
  const body = new THREE.Mesh(new THREE.BoxGeometry(4.6, bodyH, 3.8), flat(color));
  body.position.y = bodyH / 2;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.5, 1.35, 4), flat(ROOF));
  roof.position.y = bodyH + 0.55;
  roof.rotation.y = Math.PI / 4;
  const balcony = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 0.7), flat(0xf7f1e4));
  balcony.position.set(0, tall ? 2.5 : 1.8, 2.15);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.42, 0.08), flat(0x3d6b4a));
  rail.position.set(0, tall ? 2.72 : 2.02, 2.46);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.3, 0.08), flat(0x5a3424));
  door.position.set(0, 0.7, 1.94);
  for (const x of [-1.3, 1.3]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 0.08), flat(0x7ec8e0));
    win.position.set(x, tall ? 2.55 : 1.9, 1.94);
    const shutterL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.84, 0.06), flat(0x2f6b45));
    shutterL.position.set(x - 0.42, win.position.y, 1.96);
    const shutterR = shutterL.clone();
    shutterR.position.x = x + 0.42;
    group.add(win, shutterL, shutterR);
  }
  group.add(body, roof, balcony, rail, door);
  group.traverse((node) => {
    if (node instanceof THREE.Mesh) {
      node.castShadow = true;
      node.receiveShadow = true;
    }
  });
  return group;
}

function palmTree(curve = 1) {
  const group = new THREE.Group();
  const trunkMat = flat(0x8a5a32);
  let y = 0;
  let x = 0;
  for (let i = 0; i < 8; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.12 - i * 0.006, 0.16 - i * 0.006, 0.72, 7), trunkMat);
    x += 0.08 * curve;
    y += 0.66;
    seg.position.set(x, y, 0);
    seg.rotation.z = -0.12 * curve;
    group.add(seg);
  }
  const crown = new THREE.Group();
  crown.position.set(x, y + 0.15, 0);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const frond = new THREE.Group();
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 2.5), flat(i % 2 ? 0x2f9a45 : 0x43c463));
    leaf.position.z = 1.15;
    frond.add(leaf);
    frond.rotation.y = angle;
    frond.rotation.x = 0.72;
    crown.add(frond);
  }
  const nut = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), flat(0x6b4226));
  crown.add(nut);
  group.add(crown);
  group.userData.crown = crown;
  group.traverse((node) => {
    if (node instanceof THREE.Mesh) node.castShadow = true;
  });
  return group;
}

function bloomTree() {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 2.2, 6), flat(0x6a4228));
  trunk.position.y = 1.1;
  group.add(trunk);
  const pinks = [0xff4fa3, 0xe23b9a, 0xff78c0, 0xd6288a];
  for (let i = 0; i < 9; i++) {
    const blob = new THREE.Mesh(new THREE.SphereGeometry(0.55 + (i % 3) * 0.12, 7, 6), flat(i % 3 === 0 ? 0x2f8a3c : pinks[i % pinks.length]));
    blob.position.set(((i % 3) - 1) * 0.55, 2.3 + (i % 4) * 0.28, ((i * 2) % 3 - 1) * 0.4);
    group.add(blob);
  }
  group.traverse((node) => {
    if (node instanceof THREE.Mesh) node.castShadow = true;
  });
  return group;
}

function shack(label: string) {
  const group = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.2, 2.6), flat(0xd2a56a));
  wall.position.y = 1.1;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.1, 4), flat(0x3f8a45));
  roof.position.y = 2.75;
  roof.rotation.y = Math.PI / 4;
  const awning = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 1.2), flat(i % 2 ? 0xf4f1ea : 0xe23b3b));
    stripe.position.set(-1.3 + i * 0.52, 1.95, 1.55);
    stripe.rotation.x = 0.28;
    awning.add(stripe);
  }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.42), new THREE.MeshBasicMaterial({ map: signTexture(label, "#1b4d3e", "#f6e7b2") }));
  sign.position.set(0, 1.5, 1.34);
  group.add(wall, roof, awning, sign);
  group.traverse((node) => {
    if (node instanceof THREE.Mesh) node.castShadow = true;
  });
  return group;
}

function streetLight() {
  const group = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.4, 6), flat(0x3a3a3a));
  pole.position.y = 2.2;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.06), flat(0x3a3a3a));
  arm.position.set(0.35, 4.3, 0);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff1c2 }));
  lamp.position.set(0.75, 4.15, 0);
  group.add(pole, arm, lamp);
  pole.castShadow = true;
  return group;
}

function bunting() {
  const group = new THREE.Group();
  const colors = [0xe23b3b, 0xf0c419, 0x2f9e44, 0x2f6fdb, 0xf4f1ea, 0xff4fa3];
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 12.4, 5), flat(0x3a2a1c));
  rope.rotation.z = Math.PI / 2;
  rope.position.y = 5.7;
  group.add(rope);
  for (const x of [-6.1, 6.1]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 5.7, 6), flat(0x5a4634));
    pole.position.set(x, 2.85, 0);
    group.add(pole);
  }
  for (let i = 0; i < 11; i++) {
    const flag = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.38, 3), flat(colors[i % colors.length]));
    flag.rotation.x = Math.PI;
    flag.position.set(-5 + i * 1.0, 5.38, 0);
    group.add(flag);
  }
  return group;
}

function roadSign(text: string) {
  const group = new THREE.Group();
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 1.15),
    new THREE.MeshBasicMaterial({ map: signTexture(text), side: THREE.DoubleSide }),
  );
  board.position.y = 3.5;
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.5, 0.1), flat(0x333333));
  postL.position.set(-1.8, 1.75, 0);
  const postR = postL.clone();
  postR.position.x = 1.8;
  group.add(board, postL, postR);
  return group;
}

export class CircuitWorld {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(58, 1, 0.08, 980);
  scooter: THREE.Group;
  cockpit: THREE.Group;
  camMode: "helmet" | "chase" = "chase";
  circuit: Circuit;
  celebrate = 0;
  private canvas: HTMLCanvasElement;
  private obstacles = new Map<number, THREE.Group>();
  private palms: THREE.Group[] = [];
  private scenery: { node: THREE.Object3D; z: number }[] = [];
  private lastLane = 0;
  private shake = 0;
  private sky: THREE.Object3D;
  private sun = new THREE.DirectionalLight(0xffe2b0, 1.85);
  private bursts: { mesh: THREE.Mesh; life: number; vx: number; vy: number; vz: number }[] = [];
  private flyers: { mesh: THREE.Group; life: number; spin: number }[] = [];
  private skids: THREE.Mesh[] = [];
  private skidAt = 0;
  private sparks: THREE.Mesh[] = [];
  private camPos = new THREE.Vector3();
  private lookPos = new THREE.Vector3();
  private wasAir = false;
  private landBounce = 0;
  private polyline: { x: number; z: number }[] = [];
  private confetti: THREE.Points | null = null;
  private headLean = 0;
  private blob: THREE.Mesh | null = null;
  private exhaust: THREE.Mesh[] = [];

  constructor(canvas: HTMLCanvasElement, circuit: Circuit, tee: string, helmet: string, _painted: unknown = null) {
    this.canvas = canvas;
    this.circuit = circuit;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.scooter = makeScooter(circuit.rto.replace("-", " "), tee, helmet);
    this.cockpit = makeCockpit(0xd0121a);
    this.scene.add(this.camera);
    this.camera.add(this.cockpit);
    this.cockpit.scale.setScalar(0.5);
    this.cockpit.position.set(0, -0.46, -0.74);
    this.cockpit.visible = false;
    this.sky = skyDome();
    this.build();
    this.resize();
  }

  private sample(meters: number) {
    return sampleTrack(this.circuit.id, this.circuit.length, meters);
  }

  private build() {
    const circuit = this.circuit;
    const coastal = circuit.sea || circuit.id === "morjim" || circuit.id === "baga" || circuit.id === "panjim";
    this.scene.background = new THREE.Color(0x6ec8f2);
    this.scene.fog = new THREE.Fog(0xb7e4f6, 90, 280);
    this.scene.add(this.sky);
    this.scene.add(new THREE.HemisphereLight(0xe7f6ff, 0xb08958, 0.62));
    this.sun.intensity = 2.35;
    this.sun.castShadow = true;
    const shadowSize = window.innerWidth < 720 ? 1024 : 2048;
    this.sun.shadow.mapSize.set(shadowSize, shadowSize);
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 80;
    this.sun.shadow.camera.left = -28;
    this.sun.shadow.camera.right = 28;
    this.sun.shadow.camera.top = 28;
    this.sun.shadow.camera.bottom = -28;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);

    this.polyline = trackPolyline(circuit.id, circuit.length, 140);
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const point of this.polyline) {
      minX = Math.min(minX, point.x);
      maxX = Math.max(maxX, point.x);
      minZ = Math.min(minZ, point.z);
      maxZ = Math.max(maxZ, point.z);
    }
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(maxX - minX + 220, maxZ - minZ + 220),
      flat(coastal ? 0xe2c48a : 0x7faf55),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set((minX + maxX) / 2, circuit.id === "valpoi" ? 2 : -0.35, (minZ + maxZ) / 2);
    ground.receiveShadow = true;
    this.scene.add(ground);

    if (coastal) {
      const sea = new THREE.Mesh(
        new THREE.PlaneGeometry(maxX - minX + 420, maxZ - minZ + 420),
        new THREE.MeshBasicMaterial({ color: 0x1ec8c4 }),
      );
      sea.rotation.x = -Math.PI / 2;
      sea.position.set((minX + maxX) / 2, -1.7, (minZ + maxZ) / 2);
      this.scene.add(sea);
      this.scene.add(cliffMesh(circuit));
      this.scene.add(ribbon(circuit, -WALK_OUT - 18, -WALK_OUT - 2.2, -1.55, new THREE.MeshBasicMaterial({ color: 0x19b7c8, side: THREE.DoubleSide })));
    }

    this.scene.add(ribbon(circuit, -ROAD_HALF, ROAD_HALF, 0.06, flat(0x4e545c)));
    this.scene.add(laneDashes(circuit, -LANE_M));
    this.scene.add(laneDashes(circuit, LANE_M));
    this.scene.add(kerbMesh(circuit, -1));
    this.scene.add(kerbMesh(circuit, 1));
    this.scene.add(ribbon(circuit, -WALK_OUT, -KERB_OUT, 0.16, flat(0xe7c9a0)));
    this.scene.add(ribbon(circuit, KERB_OUT, WALK_OUT, 0.16, flat(0xe7c9a0)));
    this.scene.add(ribbon(circuit, WALK_OUT, WALK_OUT + 8, -0.02, flat(coastal ? 0xd7b57a : 0x6fa34a)));
    this.scene.add(ribbon(circuit, -WALK_OUT - 1.2, -WALK_OUT, 0.02, flat(0xc9845a)));

    this.dress();
    this.buildVfx();
    this.scooter.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
    this.scooter.scale.setScalar(1.18);
    this.scene.add(this.scooter);
    this.blob = new THREE.Mesh(
      new THREE.CircleGeometry(0.7, 18),
      new THREE.MeshBasicMaterial({ color: 0x1a120c, transparent: true, opacity: 0.38, depthWrite: false }),
    );
    this.blob.rotation.x = -Math.PI / 2;
    this.scene.add(this.blob);
    for (const x of [-0.22, 0.22]) {
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.16, 1.8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff7a18, transparent: true, opacity: 0.95 }),
      );
      flame.visible = false;
      flame.userData.side = x;
      this.exhaust.push(flame);
      this.scene.add(flame);
      const core = new THREE.Mesh(
        new THREE.ConeGeometry(0.08, 1.1, 8),
        new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: 0.95 }),
      );
      core.visible = false;
      core.userData.side = x;
      core.userData.core = true;
      this.exhaust.push(core);
      this.scene.add(core);
    }
    const sunBall = new THREE.Mesh(new THREE.SphereGeometry(14, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff4c4, fog: false }));
    sunBall.position.set(80, 120, -40);
    this.scene.add(sunBall);
  }

  private place(node: THREE.Object3D, meters: number, side: number, y = 0) {
    const point = this.sample(meters);
    node.position.copy(offset(point, side, y));
    node.rotation.y = heading(point) + (side < 0 ? Math.PI / 2 : -Math.PI / 2);
    this.scene.add(node);
    this.scenery.push({ node, z: meters });
  }

  private dress() {
    const lengthM = this.circuit.length / 1000;
    const shackLabels = ["FISH THALI", "MORJIM SHACK", "CHILLED BEER", "SUSEGAD"];
    let index = 0;
    for (let meters = 8; meters < lengthM - 6; meters += 8) {
      const land = index % 2 === 0 ? 1 : -1;
      if (index % 3 === 0) {
        const palm = palmTree(index % 2 === 0 ? 1 : -0.7);
        palm.scale.setScalar(1.15 + (index % 3) * 0.08);
        this.place(palm, meters, land * (WALK_OUT + 1.6));
        this.palms.push(palm);
      } else if (index % 3 === 1) {
        const house = villa(VILLA_COLORS[index % VILLA_COLORS.length], index % 4 === 0);
        this.place(house, meters, 1 * (WALK_OUT + 4.4));
      } else {
        const bloom = bloomTree();
        bloom.scale.setScalar(1.35);
        this.place(bloom, meters, land * (WALK_OUT + 2.2));
      }
      if (index % 4 === 0) {
        const light = streetLight();
        this.place(light, meters + 3, (index % 8 === 0 ? 1 : -1) * (WALK_OUT + 0.4));
      }
      if (index % 7 === 2) {
        const hut = shack(shackLabels[index % shackLabels.length]);
        this.place(hut, meters, -1 * (WALK_OUT + 3.6));
      }
      index += 1;
    }
    for (let meters = 28; meters < lengthM - 20; meters += 46) {
      const flags = bunting();
      const point = this.sample(meters);
      flags.position.copy(offset(point, 0, 0));
      flags.rotation.y = heading(point);
      this.scene.add(flags);
      this.scenery.push({ node: flags, z: meters });
    }
    SIGN_COPY.forEach((text, i) => {
      const meters = 42 + i * 78;
      const sign = roadSign(text);
      sign.scale.setScalar(1.25);
      const point = this.sample(meters);
      sign.position.copy(offset(point, 0, 0.2));
      sign.rotation.y = heading(point) + Math.PI;
      this.scene.add(sign);
      this.scenery.push({ node: sign, z: meters });
    });
    const finish = this.sample(48);
    const gantry = new THREE.Group();
    const bar = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.4, 0.4), flat(0x1a1a1a));
    bar.position.y = 5.2;
    const banner = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 1.1),
      new THREE.MeshBasicMaterial({ map: signTexture("GOA GRAND PRIX", "#121212", "#ffe08a"), side: THREE.DoubleSide }),
    );
    banner.position.y = 4.4;
    gantry.add(bar, banner);
    for (const x of [-4.4, 4.4]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.2, 0.28), flat(0xf0c419));
      post.position.set(x, 2.6, 0);
      gantry.add(post);
    }
    gantry.position.copy(offset(finish, 0, 0));
    gantry.rotation.y = heading(finish);
    this.scene.add(gantry);
  }

  private buildVfx() {
    for (let i = 0; i < 28; i++) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 7, 6),
        new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.95 }),
      );
      mesh.visible = false;
      this.bursts.push({ mesh, life: 0, vx: 0, vy: 0, vz: 0 });
      this.scene.add(mesh);
    }
    for (let i = 0; i < 18; i++) {
      const spark = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffd24a }));
      spark.visible = false;
      this.sparks.push(spark);
      this.scene.add(spark);
    }
    const skidMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a, transparent: true, opacity: 0.45, depthWrite: false });
    for (let i = 0; i < 40; i++) {
      const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.7), skidMat);
      mark.rotation.x = -Math.PI / 2;
      mark.visible = false;
      this.skids.push(mark);
      this.scene.add(mark);
    }
    const positions = new Float32Array(80 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.confetti = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xffe08a, size: 0.18 }));
    this.confetti.visible = false;
    this.scene.add(this.confetti);
  }

  setCamMode(mode: "helmet" | "chase") {
    this.camMode = mode;
    this.cockpit.visible = mode === "helmet";
  }

  burst(kind: string) {
    this.explode(this.scooter.position, kind === "boost" ? 0x7af0ff : 0xffe08a, 8);
  }

  impact(kind: string) {
    const origin = this.scooter.position.clone();
    let best: THREE.Group | null = null;
    let bestDist = 22;
    for (const mesh of this.obstacles.values()) {
      if (!mesh.visible) continue;
      const kind = mesh.userData.kind as string | undefined;
      if (kind && kind !== "rival" && kind !== "taxi" && kind !== "bus" && kind !== "hatch" && kind !== "jeep" && kind !== "delivery" && kind !== "cow") continue;
      const dist = mesh.position.distanceTo(origin);
      if (dist < bestDist) {
        best = mesh;
        bestDist = dist;
      }
    }
    const color = kind === "honk" || kind === "clear" ? 0xffe08a : 0xff6a3a;
    this.explode(best ? best.position : origin, color, 14);
    this.shake = kind === "smash" || kind === "bump" ? 0.16 : 0.1;
    if (best) {
      this.flyers.push({ mesh: best, life: 1.4, spin: (Math.random() > 0.5 ? 1 : -1) * 0.34 });
      best.userData.flying = true;
    }
  }

  private explode(at: THREE.Vector3, color: number, count: number) {
    let used = 0;
    for (const item of this.bursts) {
      if (item.life > 0) continue;
      item.life = 1;
      item.mesh.visible = true;
      item.mesh.position.copy(at);
      item.mesh.position.y += 0.6;
      (item.mesh.material as THREE.MeshBasicMaterial).color.set(used % 3 === 0 ? 0xffffff : color);
      item.vx = (Math.random() - 0.5) * 0.28;
      item.vy = 0.08 + Math.random() * 0.18;
      item.vz = (Math.random() - 0.5) * 0.28;
      item.mesh.scale.setScalar(0.5 + Math.random());
      used += 1;
      if (used >= count) break;
    }
  }

  drawMinimap(canvas: HTMLCanvasElement, zMm: number, obstacles: Obstacle[]) {
    const ctx = canvas.getContext("2d");
    if (!ctx || this.polyline.length < 2) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(12, 28, 24, 0.72)";
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 16);
    ctx.fill();
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const point of this.polyline) {
      minX = Math.min(minX, point.x);
      maxX = Math.max(maxX, point.x);
      minZ = Math.min(minZ, point.z);
      maxZ = Math.max(maxZ, point.z);
    }
    const pad = 14;
    const scale = Math.min((w - pad * 2) / Math.max(1, maxX - minX), (h - pad * 2) / Math.max(1, maxZ - minZ));
    const map = (x: number, z: number) => ({
      x: pad + (x - minX) * scale + (w - pad * 2 - (maxX - minX) * scale) / 2,
      y: pad + (z - minZ) * scale + (h - pad * 2 - (maxZ - minZ) * scale) / 2,
    });
    ctx.strokeStyle = "#f4f1ea";
    ctx.lineWidth = 5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    this.polyline.forEach((point, index) => {
      const p = map(point.x, point.z);
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = "#1ec8c4";
    ctx.lineWidth = 2;
    ctx.stroke();
    for (const item of obstacles) {
      if (item.kind !== "rival") continue;
      const sample = this.sample(item.z / 1000);
      const p = map(sample.x + sample.rx * item.lane * LANE_M, sample.z + sample.rz * item.lane * LANE_M);
      ctx.fillStyle = "#ff5a4a";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    const here = this.sample(zMm / 1000);
    const me = map(here.x, here.z);
    ctx.fillStyle = "#ffe08a";
    ctx.beginPath();
    ctx.arc(me.x, me.y, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#121212";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  sync(zMm: number, laneMilli: number, jumpY: number, obstacles: Obstacle[], speed = 0, boost = 0, ride: Ride = {}) {
    const point = this.sample(zMm / 1000);
    const lane = (laneMilli / 1000) * LANE_M;
    const hop = jumpY / JUMP_SCALE;
    this.sky.position.set(point.x, point.y, point.z);
    const airborne = hop > 0.08;
    if (this.wasAir && !airborne) this.landBounce = 0.18;
    this.wasAir = airborne;
    this.landBounce *= 0.84;
    this.scooter.position.copy(offset(point, lane, 0.05 + hop + this.landBounce));
    if (this.blob) {
      this.blob.position.copy(offset(point, lane, 0.08));
      this.blob.scale.setScalar(1 + hop * 0.15);
      (this.blob.material as THREE.MeshBasicMaterial).opacity = hop > 0.2 ? 0.18 : 0.4;
    }
    this.scooter.visible = this.camMode !== "helmet" && !(ride.invuln && ride.invuln % 6 < 3);
    this.cockpit.visible = this.camMode === "helmet";
    this.sun.position.copy(offset(point, -18, 22));
    this.sun.position.x -= point.tx * 8;
    this.sun.position.z -= point.tz * 8;
    this.sun.target.position.copy(offset(point, 0, 0));
    this.sun.target.updateMatrixWorld();

    const drifting = Math.abs(laneMilli - this.lastLane) > 18 && speed > 360;
    const lean = THREE.MathUtils.clamp((laneMilli - this.lastLane) * 0.018, -0.48, 0.48);
    const bank = lean + (laneMilli / 1000) * 0.12;
    this.scooter.rotation.y = heading(point);
    this.scooter.rotation.x = THREE.MathUtils.lerp(this.scooter.rotation.x, pitch(point) + (boost > 40 || hop > 0.2 ? -0.18 : 0), 0.22);
    this.scooter.rotation.z = THREE.MathUtils.lerp(this.scooter.rotation.z, bank, 0.34);
    const rider = this.scooter.userData.rider as THREE.Group;
    rider.rotation.z = THREE.MathUtils.lerp(rider.rotation.z, bank * 0.7, 0.3);
    rider.rotation.x = THREE.MathUtils.lerp(rider.rotation.x, ride.tuck ? 0.42 : 0, 0.25);
    const scarf = this.scooter.userData.scarf as THREE.Object3D | undefined;
    if (scarf) {
      scarf.rotation.x = -1.05 + Math.sin(performance.now() * 0.012) * 0.08;
      scarf.rotation.z = 0.16;
    }
    if (drifting) {
      const mark = this.skids[this.skidAt % this.skids.length];
      this.skidAt += 1;
      mark.visible = true;
      mark.position.copy(offset(point, lane, 0.08));
      mark.position.x -= point.tx * 0.7;
      mark.position.z -= point.tz * 0.7;
      mark.rotation.z = -heading(point);
    }
    this.lastLane = laneMilli;

    const lit = boost > 0 || !!ride.turbo || !!ride.patrao;
    const pulse = 1.05 + Math.sin(performance.now() * 0.04) * 0.16;
    const flames = this.scooter.userData.flame as THREE.Object3D[] | undefined;
    if (flames) {
      for (const flame of flames) {
        flame.visible = lit;
        flame.scale.setScalar(lit ? pulse : 1);
      }
    }
    for (const flame of this.exhaust) {
      flame.visible = lit && this.camMode !== "helmet";
      if (!flame.visible) continue;
      const side = flame.userData.side as number;
      const back = flame.userData.core ? 1.15 : 1.45;
      flame.position.copy(offset(point, lane + side, 0.38 + hop));
      flame.position.x -= point.tx * back;
      flame.position.z -= point.tz * back;
      flame.rotation.set(pitch(point) - Math.PI / 2, heading(point), 0);
      flame.scale.setScalar(pulse);
    }
    const wheels = this.scooter.userData.spin as THREE.Object3D[] | undefined;
    if (wheels) for (const wheel of wheels) wheel.rotation.x += 0.28 + speed * 0.0004;

    this.sparks.forEach((spark, index) => {
      spark.visible = drifting || boost > 0;
      if (!spark.visible) return;
      const back = 0.7 + (index % 6) * 0.18;
      spark.position.copy(offset(point, lane + ((index % 5) - 2) * 0.08, 0.08));
      spark.position.x -= point.tx * back;
      spark.position.z -= point.tz * back;
      spark.position.y += (index % 3) * 0.04;
    });

    for (const item of this.bursts) {
      if (item.life <= 0) continue;
      item.life -= 0.04;
      item.mesh.position.x += item.vx;
      item.mesh.position.y += item.vy;
      item.mesh.position.z += item.vz;
      item.vy -= 0.008;
      item.mesh.scale.setScalar(0.4 + (1 - Math.max(0, item.life)) * 2.2);
      (item.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, item.life);
      if (item.life <= 0) item.mesh.visible = false;
    }
    for (const flyer of this.flyers) {
      if (flyer.life <= 0) continue;
      flyer.life -= 0.018;
      flyer.mesh.position.y += 0.34 + flyer.life * 0.16;
      flyer.mesh.position.x += flyer.spin * 0.12;
      flyer.mesh.rotation.x += flyer.spin * 1.4;
      flyer.mesh.rotation.z += flyer.spin;
      if (flyer.life <= 0) flyer.mesh.userData.flying = false;
    }
    this.flyers = this.flyers.filter((flyer) => flyer.life > 0);

    const here = zMm / 1000;
    for (const item of this.scenery) {
      const dz = item.z - here;
      const wrapped = Math.min(Math.abs(dz), Math.abs(dz - this.circuit.length / 1000), Math.abs(dz + this.circuit.length / 1000));
      item.node.visible = wrapped < 120 || item.z > this.circuit.length / 1000 - 8;
    }

    const seen = new Set<number>();
    const ahead = this.sample(zMm / 1000 + 18);
    const turn = heading(ahead) - heading(point);
    const wrappedTurn = Math.atan2(Math.sin(turn), Math.cos(turn));
    for (const item of obstacles) {
      const dz = item.z - zMm;
      if (dz < -12000 || dz > 90000) continue;
      seen.add(item.id);
      let mesh = this.obstacles.get(item.id);
      if (!mesh) {
        mesh = makeObstacle(item.kind, `${this.circuit.rto} ${item.id}`, this.circuit.id);
        mesh.userData.kind = item.kind;
        if (item.kind === "ramp") mesh.scale.setScalar(1.35);
        mesh.traverse((node) => {
          if (node instanceof THREE.Mesh) {
            node.castShadow = true;
            node.receiveShadow = true;
          }
        });
        this.obstacles.set(item.id, mesh);
        this.scene.add(mesh);
      }
      if (mesh.userData.flying) continue;
      const op = this.sample(item.z / 1000);
      const lift = item.kind === "pothole" || item.kind === "puddle" ? 0.07 : 0.05;
      mesh.position.copy(offset(op, item.lane * LANE_M, lift));
      mesh.rotation.set(pitch(op), heading(op), 0);
      if (item.kind === "rival") {
        const curve = THREE.MathUtils.clamp(-wrappedTurn * 1.2, -0.28, 0.28);
        mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, curve, 0.16);
      }
      mesh.visible = item.z > zMm - 2500;
      const spin = mesh.userData.spin as THREE.Object3D[] | undefined;
      if (spin) for (const wheel of spin) wheel.rotation.x += 0.2;
      const orb = mesh.userData.orb as THREE.Object3D | undefined;
      if (orb) orb.rotation.z += 0.06;
      if (item.kind === "boost") mesh.position.y += Math.sin(performance.now() * 0.008) * 0.04;
    }
    for (const [id, mesh] of this.obstacles) {
      if (!seen.has(id) && !mesh.userData.flying) {
        this.scene.remove(mesh);
        this.obstacles.delete(id);
      }
    }

    this.placeCamera(point, lane, hop, speed, boost, ride, wrappedTurn);
  }

  private placeCamera(point: TrackSample, lane: number, hop: number, speed: number, boost: number, ride: Ride, turn: number) {
    const portrait = this.camera.aspect < 0.8;
    const kmh = ride.kmh ?? Math.round(speed * 0.216);
    if (this.camMode === "helmet") {
      const eye = offset(point, lane, 1.42 + hop * 0.7);
      eye.x += point.tx * 0.22;
      eye.z += point.tz * 0.22;
      this.camera.position.copy(eye);
      const look = offset(point, lane * 0.15, 1.18 + hop * 0.2);
      look.x += point.tx * 16;
      look.z += point.tz * 16;
      look.y += point.ty * 16;
      this.camera.lookAt(look);
      this.camera.fov = Math.min(86, 72 + Math.max(0, kmh - 90) * 0.12);
      const bars = this.cockpit.userData.bars as THREE.Group | undefined;
      if (bars) bars.rotation.z = -this.scooter.rotation.z * 1.4;
      paintCockpitDash(this.cockpit, {
        kmh,
        heat: ride.heat ?? 1,
        patrao: !!ride.patrao,
        sprint: !!ride.sprint,
        cutmar: !!ride.drafting || boost > 40,
        turbo: !!ride.turbo,
      }, performance.now());
    } else {
      const air = hop > 0.15;
      const back = (portrait ? 6.2 : 5.5) + (air ? 1.1 : 0) + Math.min(1.1, Math.max(0, kmh - 100) * 0.018);
      const height = (portrait ? 2.7 : 2.25) + hop * 0.55 + (air ? 0.35 : 0);
      const desired = offset(point, lane * 0.22, height);
      desired.x -= point.tx * back;
      desired.z -= point.tz * back;
      desired.y -= point.ty * back * 0.35;
      if (this.camPos.lengthSq() < 0.01) this.camPos.copy(desired);
      else this.camPos.lerp(desired, air ? 0.08 : 0.14);
      this.camera.position.copy(this.camPos);
      const look = offset(point, lane * 0.08, 1.25 + hop * 0.45);
      const lookAhead = air ? 12 : 22;
      look.x += point.tx * lookAhead;
      look.z += point.tz * lookAhead;
      look.y += point.ty * lookAhead;
      if (this.lookPos.lengthSq() < 0.01) this.lookPos.copy(look);
      else this.lookPos.lerp(look, 0.16);
      this.camera.lookAt(this.lookPos);
      const targetLean = THREE.MathUtils.clamp(-turn * 0.55 - this.scooter.rotation.z * 0.25, -0.12, 0.12);
      this.headLean = THREE.MathUtils.lerp(this.headLean, targetLean, 0.08);
      this.camera.rotateZ(this.headLean);
      const rush = THREE.MathUtils.clamp((kmh - 88) / 70, 0, 1);
      const surge = boost > 0 || ride.turbo || ride.patrao ? 7 : 0;
      this.camera.fov = (portrait ? 70 : 62) + rush * 10 + surge;
    }
    this.camera.updateProjectionMatrix();
    if (boost > 70 || ride.smash) this.shake = Math.max(this.shake, ride.smash ? 0.14 : 0.07);
    if (this.shake > 0.002) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake;
      this.camera.position.y += (Math.random() - 0.5) * this.shake * 0.6;
      this.shake *= 0.84;
    }
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  screenState() {
    const width = this.renderer.domElement.clientWidth || window.innerWidth;
    const height = this.renderer.domElement.clientHeight || window.innerHeight;
    const body = this.scooter.position.clone().project(this.camera);
    const helmet = this.scooter.position.clone();
    helmet.y += 1.7;
    helmet.project(this.camera);
    const feet = this.scooter.position.clone();
    feet.y -= 0.05;
    feet.project(this.camera);
    const toScreen = (item: THREE.Vector3) => ({
      x: (item.x * 0.5 + 0.5) * width,
      y: (-item.y * 0.5 + 0.5) * height,
    });
    return { body: toScreen(body), helmet: toScreen(helmet), feet: toScreen(feet), width, height };
  }

  render(time = 0) {
    const sway = Math.sin(time * 0.0014) * 0.06;
    for (const palm of this.palms) {
      const crown = palm.userData.crown as THREE.Group | undefined;
      if (crown) crown.rotation.z = sway;
    }
    if (this.celebrate > 0 && this.confetti) {
      this.confetti.visible = true;
      const attr = this.confetti.geometry.getAttribute("position");
      for (let i = 0; i < attr.count; i++) {
        attr.setXYZ(i, (Math.random() - 0.5) * 6, 1 + Math.random() * 3, (Math.random() - 0.5) * 4);
      }
      attr.needsUpdate = true;
      this.confetti.position.copy(this.scooter.position);
      this.celebrate -= 0.016;
    } else if (this.confetti) this.confetti.visible = false;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
    this.obstacles.clear();
    this.palms = [];
    this.scenery = [];
  }
}
