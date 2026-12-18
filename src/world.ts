import * as THREE from "three";
import { routePoint } from "../shared/circuits.js";
import { makeHouse, makeObstacle, makePalm, makeScooter } from "./models";
import { signTexture, textTexture } from "./textures";

type Circuit = {
  id: string;
  length: number;
  rto: string;
  sky: string[];
  fog: string;
  ground: string;
  sea?: boolean;
  palms?: boolean;
  houses: string;
  kerb: string;
  signs: string[];
};

type Obstacle = { id: number; kind: string; z: number; lane: number };

const ROAD_HALF = 2.35;
const KERB_OUT = 2.85;
const WALK_OUT = 4.4;
const LANE_M = 1.15;

function sample(circuit: Circuit, t: number) {
  const point = routePoint(circuit, t);
  const ahead = routePoint(circuit, Math.min(1, t + 0.004));
  const dx = ahead.x - point.x;
  const dz = ahead.z - point.z;
  const len = Math.hypot(dx, dz) || 1;
  const tx = dx / len;
  const tz = dz / len;
  return { ...point, tx, tz, rx: tz, rz: -tx };
}

function offset(point: ReturnType<typeof sample>, side: number, y = 0) {
  return new THREE.Vector3(point.x + point.rx * side, point.y + y, point.z + point.rz * side);
}

function ribbon(circuit: Circuit, inner: number, outer: number, y: number, color: number) {
  const steps = 160;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const point = sample(circuit, i / steps);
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
  return new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.92,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    }),
  );
}

function kerbMesh(circuit: Circuit, side: number) {
  const steps = 160;
  const positions: number[] = [];
  const indices: number[] = [];
  const inner = side * ROAD_HALF;
  const outer = side * KERB_OUT;
  for (let i = 0; i <= steps; i++) {
    const point = sample(circuit, i / steps);
    const a = offset(point, inner, 0.02);
    const b = offset(point, outer, 0.02);
    const c = offset(point, inner, 0.28);
    const d = offset(point, outer, 0.28);
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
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
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const color = circuit.kerb === "laterite" ? 0xb55238 : 0xf4f1ea;
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.7, side: THREE.DoubleSide }));
  return mesh;
}

function kerbStripes(circuit: Circuit, side: number) {
  const group = new THREE.Group();
  const lengthM = circuit.length / 1000;
  const steps = Math.floor(lengthM / 2.2);
  for (let i = 0; i < steps; i++) {
    const point = sample(circuit, (i + 0.5) / steps);
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.32, 1.6),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xd23b2f : 0xf7f4ee, roughness: 0.6 }),
    );
    const at = offset(point, side * (ROAD_HALF + 0.22), 0.18);
    stripe.position.copy(at);
    stripe.rotation.y = Math.atan2(point.tx, point.tz);
    group.add(stripe);
  }
  return group;
}

function skyDome(colors: string[]) {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(0.55, colors[1]);
    gradient.addColorStop(1, colors[2]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(420, 20, 12),
    new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide, fog: false }),
  );
  return mesh;
}

const HOUSE_COLORS: Record<string, number[]> = {
  beach: [0xf0d7a2, 0xe7c48a, 0xf6efe4],
  market: [0xd9c2a0, 0xc9a27a, 0xefe6d2],
  strip: [0x2c2438, 0x3a2a48, 0x1d2430],
  fontainhas: [0xe2c15a, 0x3e4f86, 0xc46545, 0xf3efe6],
  ghat: [0x6d7d62, 0x8a7a62],
};

export class CircuitWorld {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(58, 1, 0.1, 500);
  scooter: THREE.Group;
  circuit: Circuit;
  private obstacles = new Map<number, THREE.Group>();
  private pit: THREE.Group;
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, circuit: Circuit, tee: string, helmet: string) {
    this.canvas = canvas;
    this.circuit = circuit;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scooter = makeScooter(circuit.rto.replace("-", " "), tee, helmet);
    this.pit = new THREE.Group();
    this.build();
    this.resize();
  }

  private build() {
    const circuit = this.circuit;
    this.scene.fog = new THREE.Fog(circuit.fog, 42, 220);
    this.scene.background = new THREE.Color(circuit.sky[1]);
    this.scene.add(skyDome(circuit.sky));
    this.scene.add(new THREE.HemisphereLight(0xfff4e4, 0x6a5a48, 1.05));
    const sun = new THREE.DirectionalLight(circuit.id === "baga" ? 0xffc8a0 : 0xfff1d2, 1.35);
    sun.position.set(-18, 32, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 80;
    sun.shadow.camera.left = -20;
    sun.shadow.camera.right = 20;
    sun.shadow.camera.top = 20;
    sun.shadow.camera.bottom = -20;
    this.scene.add(sun);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(900, 900),
      new THREE.MeshStandardMaterial({ color: circuit.ground, roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = circuit.id === "valpoi" ? -8 : -0.06;
    ground.receiveShadow = true;
    this.scene.add(ground);
    this.scene.add(ribbon(circuit, -36, 36, -0.28, new THREE.Color(circuit.ground).getHex()));

    if (circuit.sea) {
      this.scene.add(ribbon(circuit, -78, -16, -0.02, 0x2f86a8));
    }

    const road = ribbon(circuit, -ROAD_HALF, ROAD_HALF, 0.08, 0x2c2c2e);
    road.receiveShadow = true;
    const roadMat = road.material as THREE.MeshStandardMaterial;
    roadMat.polygonOffset = true;
    roadMat.polygonOffsetFactor = -2;
    roadMat.polygonOffsetUnits = -2;
    this.scene.add(road);
    this.scene.add(ribbon(circuit, -0.06, 0.06, 0.11, 0xf2f2f2));
    this.scene.add(ribbon(circuit, -1.18, -1.08, 0.11, 0xf2f2f2));
    this.scene.add(ribbon(circuit, 1.08, 1.18, 0.11, 0xf2f2f2));
    this.scene.add(kerbMesh(circuit, -1));
    this.scene.add(kerbMesh(circuit, 1));
    this.scene.add(kerbStripes(circuit, -1));
    this.scene.add(kerbStripes(circuit, 1));
    const walk = circuit.kerb === "laterite" ? 0xc4b49a : 0xd8d2c8;
    this.scene.add(ribbon(circuit, -WALK_OUT, -KERB_OUT, 0.16, walk));
    this.scene.add(ribbon(circuit, KERB_OUT, WALK_OUT, 0.16, walk));

    this.dress();
    this.scooter.traverse((node) => {
      if (node instanceof THREE.Mesh) node.castShadow = true;
    });
    this.scene.add(this.scooter);
  }

  private dress() {
    const circuit = this.circuit;
    const colors = circuit.id === "panjim"
      ? [0xf0c94a, 0x3d4f9a, 0xd4653c, 0xf7f3ea]
      : HOUSE_COLORS[circuit.houses] || HOUSE_COLORS.beach;
    const lengthM = circuit.length / 1000;
    let houseIndex = 0;
    for (let metre = 18; metre < lengthM - 8; metre += circuit.id === "valpoi" ? 16 : 12) {
      const point = sample(circuit, metre / lengthM);
      const side = houseIndex % 2 === 0 ? -1 : 1;
      if (circuit.palms || circuit.id === "valpoi") {
        const palm = makePalm();
        palm.scale.setScalar(circuit.id === "valpoi" ? 1.8 : 1.45);
        const at = offset(point, side * 6.2);
        palm.position.copy(at);
        this.scene.add(palm);
      }
      if (circuit.houses !== "ghat") {
        const house = makeHouse(colors[houseIndex % colors.length], circuit.houses === "fontainhas");
        houseIndex += 1;
        const at = offset(point, side * 8.4);
        house.position.copy(at);
        house.lookAt(point.x, at.y, point.z);
        this.scene.add(house);
      }
    }

    const hoardings = [
      ["goashirts.com", "GOA, LIKE NOWHERE ELSE"],
      ["PATRAO", "goashirts"],
      ["SUSEGAD", "goashirts"],
      ["PAACH MINTAN PAVLO", "goashirts"],
      ["Cafe Tato", "PITSTOP"],
      ["Healthkey Lab", "PITSTOP"],
      ["Crown Medical", "PITSTOP"],
    ];
    hoardings.forEach((lines, index) => {
      const t = 0.05 + index * 0.1;
      const point = sample(circuit, t);
      const board = new THREE.Mesh(
        new THREE.PlaneGeometry(6.2, 2.8),
        new THREE.MeshBasicMaterial({ map: textTexture(lines, "#121212", "#ffffff"), side: THREE.DoubleSide }),
      );
      const at = offset(point, 6.6, 2.6);
      board.position.copy(at);
      board.lookAt(point.x, at.y, point.z);
      this.scene.add(board);
    });

    circuit.signs.forEach((text, index) => {
      const point = sample(circuit, 0.18 + index * 0.22);
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, 0.6),
        new THREE.MeshBasicMaterial({ map: signTexture(text), side: THREE.DoubleSide }),
      );
      const at = offset(point, -5.2, 1.6);
      sign.position.copy(at);
      sign.lookAt(point.x, at.y, point.z);
      this.scene.add(sign);
    });

    if (circuit.id === "mapusa") {
      const point = sample(circuit, 0.72);
      const arch = new THREE.Group();
      const left = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.2, 0.4), new THREE.MeshStandardMaterial({ color: 0xd8c4a4 }));
      left.position.set(-1.4, 1.6, 0);
      const right = left.clone();
      right.position.x = 1.4;
      const top = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.4, 0.5), new THREE.MeshStandardMaterial({ color: 0xc4a882 }));
      top.position.y = 3.2;
      arch.add(left, right, top);
      arch.position.copy(offset(point, 9, 0));
      this.scene.add(arch);
    }
    if (circuit.id === "panjim") {
      const point = sample(circuit, 0.86);
      const church = makeHouse(0xf7f4ee, true);
      church.position.copy(offset(point, 11));
      this.scene.add(church);
      const river = new THREE.Mesh(
        new THREE.PlaneGeometry(40, 180),
        new THREE.MeshStandardMaterial({ color: 0x6aa0b4, roughness: 0.3 }),
      );
      river.rotation.x = -Math.PI / 2;
      const riverAt = offset(point, -28, -0.1);
      river.position.copy(riverAt);
      this.scene.add(river);
    }
    if (circuit.id === "valpoi") {
      for (let i = 0; i < 4; i++) {
        const point = sample(circuit, 0.2 + i * 0.18);
        const fall = new THREE.Mesh(
          new THREE.PlaneGeometry(3.2, 8),
          new THREE.MeshBasicMaterial({ color: 0xd7eef5, transparent: true, opacity: 0.72 }),
        );
        const at = offset(point, 12, 4);
        fall.position.copy(at);
        fall.lookAt(point.x, at.y, point.z);
        this.scene.add(fall);
      }
    }
    if (circuit.id === "baga") {
      for (let i = 0; i < 6; i++) {
        const point = sample(circuit, 0.15 + i * 0.12);
        const neon = new THREE.Mesh(
          new THREE.BoxGeometry(2.4, 0.4, 0.2),
          new THREE.MeshStandardMaterial({ color: 0xff4fd8, emissive: 0xff4fd8, emissiveIntensity: 1.4 }),
        );
        neon.position.copy(offset(point, 7.4, 2.6));
        this.scene.add(neon);
      }
    }

    const pitPoint = sample(circuit, 0.52);
    const bay = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.08, 6),
      new THREE.MeshStandardMaterial({ color: 0x1d1d1d, emissive: 0xffb000, emissiveIntensity: 0.35 }),
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 1.1),
      new THREE.MeshBasicMaterial({ map: textTexture(["PITSTOP", "FOOD · FUEL · FEEL GOOD"], "#111111", "#ffd27a", 1024, 512), side: THREE.DoubleSide }),
    );
    sign.position.set(0, 1.8, 0);
    this.pit.add(bay, sign);
    this.pit.position.copy(offset(pitPoint, 6.4, 0.2));
    this.pit.lookAt(pitPoint.x, this.pit.position.y, pitPoint.z);
    this.scene.add(this.pit);
  }

  sync(zMm: number, laneMilli: number, jumpY: number, obstacles: Obstacle[]) {
    const t = Math.max(0, Math.min(1, zMm / this.circuit.length));
    const point = sample(this.circuit, t);
    const lane = (laneMilli / 1000) * LANE_M;
    const pos = offset(point, lane, 0.02 + jumpY / 420);
    this.scooter.position.copy(pos);
    this.scooter.rotation.y = Math.atan2(point.tx, point.tz);

    const camBack = offset(point, lane * 0.25, 2.45);
    camBack.x -= point.tx * 6.1;
    camBack.z -= point.tz * 6.1;
    if (this.camera.position.lengthSq() < 0.01) this.camera.position.copy(camBack);
    else this.camera.position.lerp(camBack, 0.28);
    const look = offset(point, lane * 0.15, 1.05);
    look.x += point.tx * 12;
    look.z += point.tz * 12;
    this.camera.lookAt(look);

    const seen = new Set<number>();
    for (const item of obstacles) {
      if (item.z < zMm - 8000 || item.z > zMm + 70000) continue;
      seen.add(item.id);
      let mesh = this.obstacles.get(item.id);
      if (!mesh) {
        mesh = makeObstacle(item.kind, this.circuit.rto.replace("-", " "));
        mesh.traverse((node) => {
          if (node instanceof THREE.Mesh) node.castShadow = true;
        });
        this.obstacles.set(item.id, mesh);
        this.scene.add(mesh);
      }
      const ot = Math.max(0, Math.min(1, item.z / this.circuit.length));
      const op = sample(this.circuit, ot);
      mesh.position.copy(offset(op, item.lane * LANE_M, 0.02));
      mesh.rotation.y = Math.atan2(op.tx, op.tz);
    }
    for (const [id, mesh] of this.obstacles) {
      if (!seen.has(id)) {
        this.scene.remove(mesh);
        this.obstacles.delete(id);
      }
    }
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
    this.obstacles.clear();
  }
}
