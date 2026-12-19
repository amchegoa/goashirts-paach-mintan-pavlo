import * as THREE from "three";
import { routePoint } from "../shared/circuits.js";
import { makeBillboard, makeBloom, makeBunting, makeCheckpointGantry, makeHouse, makeJungleTree, makeObstacle, makePalm, makePitstopBay, makeScooter, makeShack } from "./models";
import { asphaltTexture, fallTexture, grassTexture, lateriteTexture, sandTexture, signTexture, tileTexture, waterTexture } from "./textures";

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

type Obstacle = { id: number; kind: string; z: number; lane: number; depth?: number };
type Sample = { x: number; y: number; z: number; tx: number; tz: number; rx: number; rz: number };

const ROAD_HALF = 2.42;
const KERB_OUT = 2.92;
const WALK_OUT = 4.6;
const LANE_M = 1.15;
const BACK_M = 42;
const AHEAD_M = 22;
const JUMP_SCALE = 3200;

const TOON = (() => {
  const data = new Uint8Array([92, 78, 70, 255, 168, 150, 132, 255, 226, 214, 196, 255, 255, 255, 255, 255]);
  const texture = new THREE.DataTexture(data, 4, 1);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.needsUpdate = true;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
})();

function rawPoint(circuit: Circuit, t: number) {
  return routePoint(circuit, Math.max(0, Math.min(1, t)));
}

function sampleMeters(circuit: Circuit, meters: number): Sample {
  const lengthM = circuit.length / 1000;
  const t = meters / lengthM;
  const clamped = Math.max(0, Math.min(1, t));
  const point = rawPoint(circuit, clamped);
  const ahead = rawPoint(circuit, Math.min(1, clamped + 0.004));
  const dx = ahead.x - point.x;
  const dz = ahead.z - point.z || 0.001;
  const len = Math.hypot(dx, dz) || 1;
  const tx = dx / len;
  const tz = dz / len;
  let x = point.x;
  let z = point.z;
  if (t < 0) {
    x += tx * meters;
    z += tz * meters;
  } else if (t > 1) {
    x += tx * (meters - lengthM);
    z += tz * (meters - lengthM);
  }
  return { x, y: point.y, z, tx, tz, rx: -tz, rz: tx };
}

function offset(point: Sample, side: number, y = 0) {
  return new THREE.Vector3(point.x + point.rx * side, point.y + y, point.z + point.rz * side);
}

function ribbon(
  circuit: Circuit,
  inner: number,
  outer: number,
  y: number,
  material: THREE.Material,
) {
  const lengthM = circuit.length / 1000;
  const start = -BACK_M;
  const end = lengthM + AHEAD_M;
  const steps = Math.ceil((end - start) / 1.0);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const meters = start + ((end - start) * i) / steps;
    const point = sampleMeters(circuit, meters);
    const a = offset(point, inner, y);
    const b = offset(point, outer, y);
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    uvs.push(0, meters / 8, 1, meters / 8);
    if (i < steps) {
      const k = i * 2;
      indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}

function surface(color: number, map?: THREE.Texture, extras: THREE.MeshStandardMaterialParameters = {}) {
  const { roughness: _rough, metalness: _metal, ...rest } = extras;
  return new THREE.MeshToonMaterial({
    color,
    map,
    gradientMap: TOON,
    side: THREE.DoubleSide,
    ...rest,
  });
}

function kerbMesh(circuit: Circuit, side: number) {
  const lengthM = circuit.length / 1000;
  const start = -BACK_M;
  const end = lengthM + AHEAD_M;
  const steps = Math.ceil((end - start) / 0.9);
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const inner = side * (ROAD_HALF - 0.08);
  const outer = side * KERB_OUT;
  const laterite = circuit.kerb === "laterite";
  for (let i = 0; i <= steps; i++) {
    const meters = start + ((end - start) * i) / steps;
    const point = sampleMeters(circuit, meters);
    const a = offset(point, inner, 0.05);
    const b = offset(point, outer, 0.05);
    const c = offset(point, inner, 0.22);
    const d = offset(point, outer, 0.22);
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
    const band = Math.floor(meters / 1.15) % 2 === 0;
    const paint = band ? [0.82, 0.22, 0.18] : laterite ? [0.78, 0.42, 0.28] : [0.96, 0.94, 0.9];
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
  return new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide }),
  );
}

function laneDashes(circuit: Circuit, side: number) {
  const lengthM = circuit.length / 1000;
  const slots: { meters: number }[] = [];
  for (let meters = -BACK_M; meters < lengthM + AHEAD_M; meters += 6) {
    for (let piece = 0; piece < 4; piece++) slots.push({ meters: meters + piece * 0.55 });
  }
  const mesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.12, 0.02, 0.5),
    new THREE.MeshBasicMaterial({ color: 0xf7f4ea }),
    slots.length,
  );
  const dummy = new THREE.Object3D();
  slots.forEach((slot, index) => {
    const point = sampleMeters(circuit, slot.meters);
    dummy.position.copy(offset(point, side, 0.12));
    dummy.rotation.set(0, Math.atan2(point.tx, point.tz), 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

function skyDome(circuit: Circuit) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, circuit.id === "baga" ? circuit.sky[0] : "#ef6a32");
    gradient.addColorStop(0.38, circuit.id === "baga" ? circuit.sky[1] : "#f4a24e");
    gradient.addColorStop(0.62, circuit.id === "baga" ? circuit.sky[2] : "#f8d48a");
    gradient.addColorStop(1, circuit.id === "baga" ? "#2a1838" : "#7eb8cc");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1024, 512);
    if (circuit.id !== "baga") {
      const glow = ctx.createRadialGradient(740, 250, 8, 740, 250, 120);
      glow.addColorStop(0, "rgba(255, 248, 214, 1)");
      glow.addColorStop(0.22, "rgba(255, 196, 90, 0.95)");
      glow.addColorStop(1, "rgba(255, 150, 60, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(600, 120, 280, 260);
      ctx.fillStyle = "rgba(255,255,255,0.78)";
      const puff = (x: number, y: number, s: number) => {
        ctx.beginPath();
        ctx.ellipse(x, y, 70 * s, 22 * s, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 36 * s, y + 6, 42 * s, 16 * s, 0, 0, Math.PI * 2);
        ctx.ellipse(x - 34 * s, y + 8, 38 * s, 14 * s, 0, 0, Math.PI * 2);
        ctx.fill();
      };
      puff(160, 150, 1.1);
      puff(430, 120, 0.9);
      puff(860, 170, 1);
      puff(620, 190, 0.7);
      ctx.fillStyle = "rgba(78, 92, 108, 0.72)";
      ctx.beginPath();
      ctx.moveTo(0, 318);
      ctx.lineTo(90, 268);
      ctx.lineTo(180, 300);
      ctx.lineTo(280, 248);
      ctx.lineTo(390, 292);
      ctx.lineTo(520, 236);
      ctx.lineTo(640, 286);
      ctx.lineTo(760, 250);
      ctx.lineTo(900, 300);
      ctx.lineTo(1024, 270);
      ctx.lineTo(1024, 512);
      ctx.lineTo(0, 512);
      ctx.fill();
      ctx.fillStyle = "rgba(46, 78, 92, 0.55)";
      ctx.fillRect(0, 340, 1024, 40);
    }
    if (circuit.id === "baga") {
      ctx.fillStyle = "rgba(255, 120, 180, 0.18)";
      ctx.fillRect(0, 280, 1024, 80);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(
    new THREE.SphereGeometry(420, 20, 12),
    new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide, fog: false }),
  );
}

const HOUSE_COLORS: Record<string, number[]> = {
  beach: [0xf0d7a2, 0xe7c48a, 0xf6efe4],
  market: [0xe7c27a, 0xd9896a, 0xf3e2c4, 0x7ea0b8],
  strip: [0x2c2438, 0x3a2a48, 0x1d2430],
  fontainhas: [0xf0b429, 0x2a62d6, 0xd64532, 0xf7f3ea, 0xe8893a],
  ghat: [0x6d7d62, 0x8a7a62],
};

export class CircuitWorld {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(56, 1, 0.1, 720);
  scooter: THREE.Group;
  circuit: Circuit;
  private obstacles = new Map<number, THREE.Group>();
  private palms: THREE.Group[] = [];
  private water: THREE.Texture | null = null;
  private falls: THREE.Texture | null = null;
  private canvas: HTMLCanvasElement;
  private lastLane = 0;
  private scenery: { node: THREE.Object3D; z: number }[] = [];
  private shake = 0;
  private horizon = new THREE.Group();
  private sparks: THREE.Mesh[] = [];

  constructor(canvas: HTMLCanvasElement, circuit: Circuit, tee: string, helmet: string) {
    this.canvas = canvas;
    this.circuit = circuit;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scooter = makeScooter(circuit.rto.replace("-", " "), tee, helmet);
    this.build();
    this.resize();
  }

  private build() {
    const circuit = this.circuit;
    this.scene.fog = new THREE.Fog(circuit.fog, 70, 320);
    this.scene.background = new THREE.Color(circuit.sky[1]);
    this.scene.add(skyDome(circuit));
    this.scene.add(new THREE.HemisphereLight(0xfff4e4, 0x6a5a48, 1.05));
    const sun = new THREE.DirectionalLight(circuit.id === "baga" ? 0xffc8a0 : 0xfff1d2, 1.3);
    sun.position.set(-18, 32, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    this.scene.add(sun);

    const groundMap = circuit.id === "valpoi" ? grassTexture() : circuit.id === "morjim" ? sandTexture() : circuit.id === "baga" ? tileTexture(circuit.ground, "#00000022") : lateriteTexture();
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), surface(0xffffff, groundMap));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = circuit.id === "valpoi" ? -10 : -0.08;
    this.scene.add(ground);
    this.scene.add(ribbon(circuit, -42, 42, -0.22, surface(0xffffff, groundMap)));

    if (circuit.sea) {
      this.water = waterTexture();
      const sea = new THREE.MeshBasicMaterial({ map: this.water, color: 0x7ec8de, side: THREE.DoubleSide });
      this.scene.add(ribbon(circuit, -78, -5.6, 0.02, sea));
      this.scene.add(ribbon(circuit, -6.4, -5.15, 0.05, new THREE.MeshBasicMaterial({ color: 0xf7f4ea, side: THREE.DoubleSide })));
    }

    const roadRough = circuit.id === "baga" ? 0.28 : 0.82;
    const roadMetal = circuit.id === "baga" ? 0.22 : 0.04;
    const road = ribbon(circuit, -ROAD_HALF, ROAD_HALF, 0.08, surface(0xffffff, asphaltTexture(), { roughness: roadRough, metalness: roadMetal }));
    this.scene.add(road);
    this.scene.add(laneDashes(circuit, -1.15));
    this.scene.add(laneDashes(circuit, 1.15));
    this.scene.add(kerbMesh(circuit, -1));
    this.scene.add(kerbMesh(circuit, 1));
    const walkMap = circuit.id === "morjim" ? sandTexture() : circuit.id === "valpoi" ? grassTexture() : tileTexture("#d9d0c2", "#c8bba8");
    this.scene.add(ribbon(circuit, -WALK_OUT, -KERB_OUT, 0.16, surface(0xffffff, walkMap)));
    this.scene.add(ribbon(circuit, KERB_OUT, WALK_OUT, 0.16, surface(0xffffff, walkMap)));

    if (circuit.id === "morjim" || circuit.id === "panjim") {
      const sunAt = sampleMeters(circuit, 86);
      const sunPos = offset(sunAt, 6, 30);
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(9, 16, 12),
        new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.28, fog: false, depthWrite: false }),
      );
      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(5.4, 18, 14),
        new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false }),
      );
      glow.position.copy(sunPos);
      sun.position.copy(sunPos);
      this.scene.add(glow, sun);
    }
    this.hills();
    this.buildHorizon();
    this.buildSparks();
    this.dress();
    this.scooter.traverse((node) => {
      if (node instanceof THREE.Mesh) node.castShadow = true;
    });
    this.scene.add(this.scooter);
  }

  private hills() {
    const circuit = this.circuit;
    const color = circuit.id === "valpoi" ? 0x2a5c34 : circuit.id === "baga" ? 0x2a2038 : 0x7f9aa4;
    for (let i = 0; i < 10; i++) {
      const hill = new THREE.Mesh(
        new THREE.SphereGeometry(22 + (i % 3) * 8, 12, 8),
        new THREE.MeshLambertMaterial({ color }),
      );
      const point = sampleMeters(circuit, 30 + i * 48);
      const side = i % 2 === 0 ? -1 : 1;
      hill.position.copy(offset(point, side * (circuit.id === "valpoi" ? 42 : 78), circuit.id === "valpoi" ? 10 : 1.5));
      hill.scale.set(1.3, circuit.id === "valpoi" ? 0.85 : 0.32, 1.1);
      this.scene.add(hill);
      if (circuit.id === "valpoi") {
        const ridge = new THREE.Mesh(
          new THREE.SphereGeometry(14, 8, 6),
          new THREE.MeshLambertMaterial({ color: 0x3d7340 }),
        );
        ridge.position.copy(offset(point, side * 28, 6));
        ridge.scale.set(1.6, 0.55, 1);
        this.scene.add(ridge);
      }
    }
  }

  private dress() {
    const circuit = this.circuit;
    const colors = HOUSE_COLORS[circuit.houses] || HOUSE_COLORS.beach;
    const lengthM = circuit.length / 1000;
    let houseIndex = 0;
    for (let metre = 16; metre < lengthM - 6; metre += circuit.id === "valpoi" ? 16 : 14) {
      const point = sampleMeters(circuit, metre);
      const side = houseIndex % 2 === 0 ? -1 : 1;
      if (circuit.id === "valpoi") {
        const tree = makeJungleTree();
        tree.scale.setScalar(1.15 + (houseIndex % 3) * 0.12);
        tree.position.copy(offset(point, side * 16.5));
        this.scene.add(tree);
      } else if (circuit.palms || circuit.id === "morjim") {
        const palm = makePalm();
        palm.scale.setScalar(1.45);
        const palmSide = circuit.sea ? (houseIndex % 3 === 0 ? 1 : -1) : side;
        palm.position.copy(offset(point, palmSide * (circuit.sea ? 6.6 : 6.1)));
        this.scene.add(palm);
        this.palms.push(palm);
        this.scenery.push({ node: palm, z: metre });
        if (houseIndex % 2 === 0) {
          const bloom = makeBloom();
          bloom.position.copy(offset(point, palmSide * 5.4));
          this.scene.add(bloom);
          this.scenery.push({ node: bloom, z: metre });
        }
      }
      if (circuit.houses !== "ghat") {
        const house = makeHouse(
          colors[houseIndex % colors.length],
          circuit.houses === "fontainhas",
          circuit.houses === "fontainhas" ? "#3d4f9a" : circuit.houses === "strip" ? "#1a1a1a" : "#2f6b45",
        );
        houseIndex += 1;
        const houseSide = circuit.sea ? 1 : side;
        const panjimSide = circuit.id === "panjim" && houseSide < 0 ? -9.6 : houseSide * (circuit.id === "panjim" ? 9.2 : 10.2);
        const at = offset(point, circuit.id === "panjim" ? panjimSide : houseSide * 10.2);
        house.position.copy(at);
        house.lookAt(point.x, at.y, point.z);
        this.scene.add(house);
        this.scenery.push({ node: house, z: metre });
      } else {
        houseIndex += 1;
      }
    }

    const hoardings = [
      ["goashirts.com", "GOA, LIKE NOWHERE ELSE"],
      ["PATRAO", "goashirts"],
      ["SUSEGAD", "goashirts"],
      ["PAACH MINTAN PAVLO", "goashirts"],
      ["Cafe Tato", "PITSTOP"],
      ["Healthkey Lab", "PITSTOP"],
    ];
    for (let metre = 22; metre < lengthM - 10; metre += 22) {
      const point = sampleMeters(circuit, metre);
      const bunting = makeBunting();
      bunting.position.copy(offset(point, 0, 0));
      bunting.rotation.y = Math.atan2(point.tx, point.tz) + Math.PI;
      this.scene.add(bunting);
      this.scenery.push({ node: bunting, z: metre });
    }

    hoardings.forEach((lines, index) => {
      const point = sampleMeters(circuit, 28 + index * Math.max(42, lengthM / 8));
      const board = makeBillboard(lines);
      const side = index % 2 === 0 ? 1 : -1;
      const boardSide = circuit.sea ? 1 : side;
      const at = offset(point, boardSide * 7.6);
      board.position.copy(at);
      board.lookAt(point.x, at.y + 1.2, point.z);
      board.rotateY(boardSide * (Math.PI / 9));
      this.scene.add(board);
      this.scenery.push({ node: board, z: 28 + index * Math.max(42, lengthM / 8) });
    });

    circuit.signs.forEach((text, index) => {
      const point = sampleMeters(circuit, 50 + index * 70);
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 0.62),
        new THREE.MeshBasicMaterial({ map: signTexture(text), side: THREE.DoubleSide }),
      );
      const at = offset(point, -5.4, 1.7);
      sign.position.copy(at);
      sign.lookAt(point.x, at.y, point.z);
      this.scene.add(sign);
    });

    if (circuit.id === "morjim") this.beachShacks();
    if (circuit.id === "mapusa") this.mapusaMarket();
    if (circuit.id === "panjim") this.panjimLandmarks();
    if (circuit.id === "valpoi") this.valpoiFalls();
    if (circuit.id === "baga") this.bagaNeon();

    for (const metres of [36, circuit.length / 2000, circuit.length / 1000 - 8]) {
      const pitPoint = sampleMeters(circuit, metres);
      const gantry = makeCheckpointGantry(metres < 40 ? "CHECKPOINT" : metres > circuit.length / 1000 - 20 ? "FINISH" : "PITSTOP");
      gantry.position.copy(offset(pitPoint, 0, 0));
      gantry.rotation.y = Math.atan2(pitPoint.tx, pitPoint.tz);
      this.scene.add(gantry);
      const bay = makePitstopBay();
      bay.position.copy(offset(pitPoint, 7.6, 0));
      bay.rotation.y = Math.atan2(pitPoint.tx, pitPoint.tz);
      this.scene.add(bay);
    }
  }

  private beachShacks() {
    const lengthM = this.circuit.length / 1000;
    for (let metre = 24; metre < lengthM; metre += 36) {
      const point = sampleMeters(this.circuit, metre);
      const shack = makeShack();
      shack.position.copy(offset(point, 12.2));
      shack.lookAt(point.x, shack.position.y, point.z);
      this.scene.add(shack);
    }
  }

  private mapusaMarket() {
    const canopy = [0xd23b2f, 0xe0b423, 0x2f7a3a, 0x2f5f9a];
    for (let i = 0; i < 10; i++) {
      const point = sampleMeters(this.circuit, 30 + i * 28);
      const stall = new THREE.Group();
      const top = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 2.2), new THREE.MeshLambertMaterial({ color: canopy[i % canopy.length] }));
      top.position.y = 2.1;
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.5, 0.08), new THREE.MeshLambertMaterial({ color: canopy[(i + 1) % canopy.length] }));
      cloth.position.set(0, 1.85, 1.05);
      stall.add(top, cloth);
      stall.position.copy(offset(point, i % 2 === 0 ? 7.4 : -7.4));
      this.scene.add(stall);
    }
    const point = sampleMeters(this.circuit, this.circuit.length / 1000 * 0.72);
    const arch = new THREE.Group();
    const white = new THREE.MeshLambertMaterial({ color: 0xf7f4ee });
    const left = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.6, 0.45), white);
    left.position.set(-1.6, 1.8, 0);
    const right = left.clone();
    right.position.x = 1.6;
    const curve = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.22, 8, 16, Math.PI), white);
    curve.position.y = 3.5;
    arch.add(left, right, curve);
    arch.position.copy(offset(point, 10));
    this.scene.add(arch);
  }

  private panjimLandmarks() {
    const riverPoint = sampleMeters(this.circuit, 96);
    this.water = this.water || waterTexture();
    const river = ribbon(this.circuit, -48, -13.2, 0.02, new THREE.MeshBasicMaterial({ map: this.water, color: 0x4fd0cc, side: THREE.DoubleSide }));
    this.scene.add(ribbon(this.circuit, -13.5, -12.9, 0.07, new THREE.MeshBasicMaterial({ color: 0xf7f4ea, side: THREE.DoubleSide })));
    this.scene.add(river);
    const rail = new THREE.MeshLambertMaterial({ color: 0xf4f1ea });
    for (let metre = 18; metre < this.circuit.length / 1000 - 8; metre += 3.2) {
      const point = sampleMeters(this.circuit, metre);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.95, 0.12), rail);
      post.position.copy(offset(point, -12.7, 0.62));
      this.scene.add(post);
      if (Math.round(metre) % 10 < 4) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 3.1), rail);
        bar.position.copy(offset(point, -12.7, 1.05));
        bar.rotation.y = Math.atan2(point.tx, point.tz);
        this.scene.add(bar);
      }
    }
    const churchAt = offset(sampleMeters(this.circuit, 90), 16, 0);
    const church = new THREE.Group();
    const white = new THREE.MeshLambertMaterial({ color: 0xf7f4ee });
    const nave = new THREE.Mesh(new THREE.BoxGeometry(6.2, 5.2, 8), white);
    nave.position.y = 2.6;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(2, 9.4, 2), white);
    tower.position.set(0, 4.7, 3.1);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 8), white);
    dome.position.set(0, 9.6, 3.1);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.12), white);
    crossV.position.set(0, 10.7, 3.1);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 0.12), white);
    crossH.position.set(0, 10.85, 3.1);
    church.add(nave, tower, dome, crossV, crossH);
    church.position.copy(churchAt);
    this.scene.add(church);

    const bridge = new THREE.Group();
    const steel = new THREE.MeshBasicMaterial({ color: 0xf7fbff, fog: false });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(42, 0.7, 3.2), steel);
    deck.position.y = 7.2;
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.1, 18, 1.2), steel);
    pylon.position.y = 12;
    bridge.add(deck, pylon);
    for (const side of [-1, 1]) {
      for (let i = 1; i <= 4; i++) {
        const cable = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 8 + i * 1.4), steel);
        cable.position.set(side * (3 + i * 3.2), 12.4 - i * 1.1, 0);
        cable.rotation.z = side * (0.72 - i * 0.08);
        bridge.add(cable);
      }
    }
    bridge.scale.setScalar(0.72);
    bridge.position.copy(offset(riverPoint, -11, 3.4));
    bridge.rotation.y = Math.atan2(riverPoint.tx, riverPoint.tz) + Math.PI / 2;
    this.scene.add(bridge);
  }

  private buildHorizon() {
    const circuit = this.circuit;
    const hillColor = circuit.id === "baga" ? 0x3a2848 : circuit.id === "valpoi" ? 0x2f6a3c : 0x6d8494;
    for (let i = 0; i < 7; i++) {
      const hill = new THREE.Mesh(
        new THREE.SphereGeometry(16 + (i % 3) * 5, 10, 8),
        new THREE.MeshBasicMaterial({ color: hillColor, fog: false }),
      );
      hill.scale.set(1.6, 0.42, 0.7);
      hill.position.set(-48 + i * 16, 4.5, 118);
      this.horizon.add(hill);
    }
    if (circuit.id !== "baga") {
      const sun = new THREE.Mesh(new THREE.SphereGeometry(7.5, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff1c2, fog: false }));
      sun.position.set(28, 22, 130);
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(13, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.28, fog: false, depthWrite: false }),
      );
      glow.position.copy(sun.position);
      this.horizon.add(glow, sun);
      for (const [x, y, z, s] of [[-30, 18, 120, 1.2], [8, 24, 126, 1], [46, 16, 118, 0.9]] as const) {
        const cloud = new THREE.Group();
        for (const [cx, cy, cs] of [[0, 0, 1], [4, 0.4, 0.7], [-3.6, 0.2, 0.65]] as const) {
          const puff = new THREE.Mesh(
            new THREE.SphereGeometry(4.2 * cs, 8, 6),
            new THREE.MeshBasicMaterial({ color: 0xfff6ea, fog: false }),
          );
          puff.scale.set(1.5, 0.55, 0.8);
          puff.position.set(cx, cy, 0);
          cloud.add(puff);
        }
        cloud.position.set(x, y, z);
        cloud.scale.setScalar(s);
        this.horizon.add(cloud);
      }
    }
    if (circuit.id === "panjim" || circuit.id === "morjim") {
      const water = new THREE.Mesh(
        new THREE.PlaneGeometry(90, 16),
        new THREE.MeshBasicMaterial({ color: circuit.id === "panjim" ? 0x2ec4c0 : 0x3ec8d4, fog: false }),
      );
      water.rotation.x = -Math.PI / 2;
      water.position.set(0, 0.4, 108);
      this.horizon.add(water);
    }
    if (circuit.id === "panjim") {
      const fort = new THREE.Group();
      const stone = new THREE.MeshBasicMaterial({ color: 0xc4b49a, fog: false });
      const wall = new THREE.Mesh(new THREE.BoxGeometry(16, 4.2, 3), stone);
      wall.position.y = 2.1;
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 7, 8), stone);
      tower.position.set(-5, 3.5, 0);
      fort.add(wall, tower);
      fort.position.set(-22, 1.2, 112);
      this.horizon.add(fort);
    }
    this.scene.add(this.horizon);
  }

  private buildSparks() {
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.9 });
    const dustMat = new THREE.MeshBasicMaterial({ color: 0xe8d2b0, transparent: true, opacity: 0.45 });
    for (let i = 0; i < 16; i++) {
      const spark = new THREE.Mesh(new THREE.SphereGeometry(i % 3 === 0 ? 0.028 : 0.016, 5, 4), i % 3 === 0 ? dustMat : sparkMat);
      spark.visible = false;
      this.sparks.push(spark);
      this.scene.add(spark);
    }
  }

  private valpoiFalls() {
    const rock = new THREE.MeshLambertMaterial({ color: 0x5d6a52 });
    const moss = new THREE.MeshLambertMaterial({ color: 0x2f6a38 });
    this.falls = fallTexture();
    for (let i = 0; i < 7; i++) {
      const point = sampleMeters(this.circuit, 18 + i * 48);
      const side = i % 2 === 0 ? -1 : 1;
      const cliff = new THREE.Group();
      for (let k = 0; k < 5; k++) {
        const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(1.7 + (k % 3) * 0.3, 0), k % 2 ? rock : moss);
        boulder.position.set((k - 2) * 1.05, 1.2 + (k % 3) * 2.1, 0);
        boulder.scale.set(1.1, 1.35, 0.8);
        boulder.rotation.set(k * 0.4, k * 0.7, k * 0.2);
        cliff.add(boulder);
      }
      const cap = new THREE.Mesh(new THREE.SphereGeometry(2.6, 8, 6), moss);
      cap.scale.set(1.4, 0.38, 0.75);
      cap.position.y = 9.2;
      cliff.add(cap);
      cliff.position.copy(offset(point, side * 12.4, 0));
      cliff.lookAt(point.x, cliff.position.y, point.z);
      const fall = new THREE.Mesh(
        new THREE.PlaneGeometry(3.6, 11.2),
        new THREE.MeshBasicMaterial({ map: this.falls, color: 0xffffff, transparent: true, opacity: 0.96, side: THREE.DoubleSide }),
      );
      fall.position.copy(offset(point, side * 9.1, 5.6));
      fall.lookAt(point.x, fall.position.y, point.z);
      const spray = new THREE.Mesh(
        new THREE.PlaneGeometry(1.3, 10.8),
        new THREE.MeshBasicMaterial({ color: 0xb9e7f4, transparent: true, opacity: 0.85, side: THREE.DoubleSide }),
      );
      spray.position.copy(offset(point, side * 8.95, 5.4));
      spray.lookAt(point.x, spray.position.y, point.z);
      const pool = new THREE.Mesh(
        new THREE.CircleGeometry(2.2, 14),
        new THREE.MeshBasicMaterial({ color: 0x7ec8de }),
      );
      pool.rotation.x = -Math.PI / 2;
      pool.position.copy(offset(point, side * 8.6, 0.14));
      this.scene.add(cliff, fall, spray, pool);
    }
  }

  private bagaNeon() {
    const labels = ["PITSTOP", "BAGA", "TITOS"];
    for (let i = 0; i < 8; i++) {
      const point = sampleMeters(this.circuit, 22 + i * 36);
      const neon = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.45, 0.16),
        new THREE.MeshStandardMaterial({
          color: i % 2 ? 0xff4fd8 : 0x4fd2ff,
          emissive: i % 2 ? 0xff4fd8 : 0x4fd2ff,
          emissiveIntensity: 1.6,
        }),
      );
      neon.position.copy(offset(point, i % 2 === 0 ? 8.2 : -8.2, 3.1));
      neon.lookAt(point.x, neon.position.y, point.z);
      this.scene.add(neon);
      if (i < labels.length) {
        const sign = makeBillboard([labels[i], "OPEN LATE"]);
        sign.position.copy(offset(point, -7.4));
        sign.lookAt(point.x, 1.2, point.z);
        this.scene.add(sign);
      }
    }
    const lengthM = this.circuit.length / 1000;
    for (let metre = 12; metre < lengthM; metre += 4.5) {
      const point = sampleMeters(this.circuit, metre);
      const sag = Math.sin((metre / 4.5) * 0.7) * 0.18;
      for (const side of [-1, 1]) {
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 8, 6),
          new THREE.MeshBasicMaterial({ color: 0xffe1a0 }),
        );
        bulb.position.copy(offset(point, side * 5.5, 3.35 + sag));
        this.scene.add(bulb);
      }
    }
  }

  sync(zMm: number, laneMilli: number, jumpY: number, obstacles: Obstacle[], speed = 0, boost = 0) {
    const point = sampleMeters(this.circuit, zMm / 1000);
    const lane = (laneMilli / 1000) * LANE_M;
    const hop = jumpY / JUMP_SCALE;
    this.horizon.position.copy(offset(point, 0, 0));
    this.horizon.rotation.y = Math.atan2(point.tx, point.tz);
    this.scooter.position.copy(offset(point, lane, 0.04 + hop));
    this.scooter.rotation.y = Math.atan2(point.tx, point.tz);
    const rider = this.scooter.userData.rider as THREE.Group;
    const lean = THREE.MathUtils.clamp((laneMilli - this.lastLane) * 0.012, -0.32, 0.32);
    const bank = lean + (laneMilli / 1000) * 0.1;
    this.scooter.rotation.z = THREE.MathUtils.lerp(this.scooter.rotation.z, bank, 0.22);
    rider.rotation.z = THREE.MathUtils.lerp(rider.rotation.z, bank * 0.55, 0.22);
    this.lastLane = laneMilli;

    const portrait = this.camera.aspect < 0.8;
    const camBack = offset(point, lane * 0.18, (portrait ? 2.35 : 2.5) + hop * 0.04);
    camBack.x -= point.tx * (portrait ? 5.9 : 5.5);
    camBack.z -= point.tz * (portrait ? 5.9 : 5.5);
    if (this.camera.position.lengthSq() < 0.01) this.camera.position.copy(camBack);
    else this.camera.position.lerp(camBack, 0.32);
    const look = offset(point, lane * 0.1, 1.12 + hop * 0.02);
    look.x += point.tx * 11;
    look.z += point.tz * 11;
    this.camera.lookAt(look);
    const portraitFov = portrait ? 60 : 54;
    const rush = Math.min(1, Math.max(0, (speed - 430) / 200)) + (boost > 0 ? 0.35 : 0);
    this.camera.fov = portraitFov + rush * 8;
    this.camera.updateProjectionMatrix();
    if (boost > 70) this.shake = 0.08;
    if (this.shake > 0.002) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake;
      this.camera.position.y += (Math.random() - 0.5) * this.shake * 0.6;
      this.shake *= 0.82;
    }
    const flames = this.scooter.userData.flame as THREE.Object3D[] | undefined;
    if (flames) {
      const lit = boost > 0 || speed > 540;
      for (const flame of flames) {
        flame.visible = lit;
        flame.scale.setScalar(boost > 0 ? 1.35 : 1);
      }
    }
    const sparking = boost > 0 || speed > 575;
    this.sparks.forEach((spark, index) => {
      spark.visible = sparking;
      if (!sparking) return;
      const back = 0.85 + (index % 6) * 0.22;
      const side = ((index % 5) - 2) * 0.07;
      spark.position.copy(offset(point, lane + side, 0.06 + (index % 3) * 0.03));
      spark.position.x -= point.tx * back;
      spark.position.z -= point.tz * back;
    });
    const wheels = this.scooter.userData.spin as THREE.Object3D[] | undefined;
    if (wheels) for (const wheel of wheels) wheel.rotation.x += 0.25 + speed * 0.0004;
    const here = zMm / 1000;
    for (const item of this.scenery) {
      item.node.visible = item.z > here - 28 && item.z < here + 92;
    }

    const seen = new Set<number>();
    for (const item of obstacles) {
      if (item.z < zMm - 8000 || item.z > zMm + 70000) continue;
      seen.add(item.id);
      let mesh = this.obstacles.get(item.id);
      if (!mesh) {
        mesh = makeObstacle(item.kind, `${this.circuit.rto} ${item.id}`);
        mesh.traverse((node) => {
          if (node instanceof THREE.Mesh) node.castShadow = true;
        });
        this.obstacles.set(item.id, mesh);
        this.scene.add(mesh);
      }
      const op = sampleMeters(this.circuit, item.z / 1000);
      mesh.position.copy(offset(op, item.lane * LANE_M, item.kind === "pothole" ? 0.02 : 0.04));
      mesh.rotation.y = Math.atan2(op.tx, op.tz);
      const tail = item.z + ((item.depth ?? 2200) >> 1);
      mesh.visible = tail > zMm - 400 && item.z > zMm - 2200;
      const wheels = mesh.userData.spin as THREE.Object3D[] | undefined;
      if (wheels) {
        for (const wheel of wheels) wheel.rotation.x += 0.18;
      }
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
    this.camera.fov = this.camera.aspect < 0.8 ? 60 : 54;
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
    const toScreen = (point: THREE.Vector3) => ({
      x: (point.x * 0.5 + 0.5) * width,
      y: (-point.y * 0.5 + 0.5) * height,
    });
    return { body: toScreen(body), helmet: toScreen(helmet), feet: toScreen(feet), width, height };
  }

  render(time = 0) {
    if (this.water) {
      this.water.offset.x = (time * 0.00004) % 1;
      this.water.offset.y = (time * 0.00002) % 1;
    }
    if (this.falls) this.falls.offset.y = (time * 0.00035) % 1;
    const sway = Math.sin(time * 0.0014) * 0.05;
    for (const palm of this.palms) {
      const crown = palm.userData.crown as THREE.Group | undefined;
      if (crown) crown.rotation.z = sway;
    }
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
    this.obstacles.clear();
    this.palms = [];
  }
}
