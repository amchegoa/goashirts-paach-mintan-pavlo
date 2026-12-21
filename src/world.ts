import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { routePoint } from "../shared/circuits.js";
import { cloneFitted, rideModels } from "./assets";
import { foliageClumpGeometry, makeAdGantry, makeBillboard, makeBloom, makeBunting, makeChapel, makeCheckpointGantry, makeCockpit, makeHouse, makeJungleTree, makeKhuris, makeMilestone, makeObstacle, makePalm, makePitstopBay, makeScooter, makeShack, paintCockpitDash } from "./models";
import { fallTexture, grassTexture, sandTexture, signTexture, tileTexture, type PaintedTextures } from "./textures";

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
  tileMeters = 0,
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
    if (tileMeters > 0) uvs.push(inner / tileMeters, meters / tileMeters, outer / tileMeters, meters / tileMeters);
    else uvs.push(0, meters / 8, 1, meters / 8);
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
  return new THREE.MeshStandardMaterial({
    color,
    map,
    roughness: 0.86,
    metalness: 0.04,
    side: THREE.DoubleSide,
    ...extras,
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
  camera = new THREE.PerspectiveCamera(56, 1, 0.05, 720);
  scooter: THREE.Group;
  cockpit: THREE.Group;
  camMode: "helmet" | "chase" = "helmet";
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
  private painted: PaintedTextures | null;
  private sun = new THREE.DirectionalLight(0xffe0b0, 2.1);
  private composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private motes: THREE.Points | null = null;
  private petals: THREE.Points | null = null;
  private spray: THREE.Points | null = null;
  private bursts: { mesh: THREE.Mesh; life: number }[] = [];
  private wasAir = false;
  private landBounce = 0;
  private lastPlace = 8;
  private skyDome: THREE.Object3D | null = null;
  private roadShader: THREE.WebGLProgramParametersWithUniforms | null = null;
  private holeSlots = Array.from({ length: 16 }, () => new THREE.Vector4());
  private palmSlots: { matrix: THREE.Matrix4; variant: number }[] = [];
  private palmMeshes: THREE.InstancedMesh[] = [];
  private finishGantry: THREE.Object3D | null = null;
  private groundShadow: THREE.Mesh | null = null;
  private draftRing: THREE.Mesh | null = null;
  private confetti: THREE.Points | null = null;
  celebrate = 0;
  private headLean = 0;
  private keyAngle = 0;
  private keyVel = 0;
  private lastHop = 0;

  constructor(canvas: HTMLCanvasElement, circuit: Circuit, tee: string, helmet: string, painted: PaintedTextures | null = null) {
    this.canvas = canvas;
    this.circuit = circuit;
    this.painted = painted;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMappingExposure = 1.08;
    this.scooter = makeScooter(circuit.rto.replace("-", " "), tee, helmet);
    this.cockpit = makeCockpit(0xd0121a);
    this.scene.add(this.camera);
    this.camera.add(this.cockpit);
    this.cockpit.scale.setScalar(0.5);
    this.cockpit.position.set(0, -0.46, -0.74);
    this.cockpit.rotation.x = 0.1;
    this.cockpit.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
    this.build();
    this.setupBloom();
    this.resize();
  }

  private build() {
    const circuit = this.circuit;
    this.scene.fog = new THREE.FogExp2(circuit.id === "baga" ? 0x3a2448 : 0xe2b07a, 0.0054);
    this.scene.background = new THREE.Color(circuit.id === "baga" ? 0x2a1838 : 0xf0a060);
    this.scene.add(this.painted ? this.paintedSky() : skyDome(circuit));
    this.scene.add(new THREE.HemisphereLight(0xffe2c4, 0x6a4a38, 0.46));
    this.sun.color.set(circuit.id === "baga" ? 0xffc8a0 : 0xffc48a);
    this.sun.intensity = 2.35;
    this.sun.castShadow = true;
    const shadowSize = window.innerWidth < 720 ? 1024 : 2048;
    this.sun.shadow.mapSize.set(shadowSize, shadowSize);
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 52;
    this.sun.shadow.camera.left = -18;
    this.sun.shadow.camera.right = 18;
    this.sun.shadow.camera.top = 18;
    this.sun.shadow.camera.bottom = -18;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.03;
    this.buildEnvironment();
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);
    this.sun.shadow.camera.updateProjectionMatrix();

    const groundMap = this.painted?.laterite || (circuit.id === "valpoi" ? grassTexture() : circuit.id === "morjim" ? sandTexture() : tileTexture(circuit.ground, "#00000022"));
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), surface(0xffffff, groundMap, {
      normalMap: this.painted?.lateriteNormal,
      roughnessMap: this.painted?.lateriteRough,
      roughness: 0.94,
    }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = circuit.id === "valpoi" ? -10 : -0.08;
    ground.receiveShadow = true;
    this.scene.add(ground);
    this.scene.add(ribbon(circuit, -42, 42, -0.22, surface(0xffffff, this.painted?.foliage || groundMap, {
      normalMap: this.painted?.foliageNormal,
      roughnessMap: this.painted?.foliageRough,
      roughness: 0.9,
    })));

    if (circuit.sea || circuit.id === "panjim" || circuit.id === "morjim") {
      this.water = this.painted?.ocean || null;
      const sea = new THREE.MeshBasicMaterial({
        map: this.water || undefined,
        color: 0xffffff,
        side: THREE.DoubleSide,
      });
      const inner = circuit.id === "panjim" ? -48 : -78;
      const outer = circuit.id === "panjim" ? -13.2 : -5.6;
      this.scene.add(ribbon(circuit, inner, outer, 0.02, sea, 7));
      this.scene.add(ribbon(circuit, outer - 0.45, outer - 0.05, 0.05, new THREE.MeshBasicMaterial({ color: 0xf7f4ea, side: THREE.DoubleSide })));
    }

    const roadMap = this.painted?.asphalt;
    const roadMat = surface(0xffffff, roadMap, {
      roughness: 0.78,
      metalness: 0.06,
      normalMap: this.painted?.asphaltNormal,
      roughnessMap: this.painted?.asphaltRough,
      normalScale: new THREE.Vector2(0.85, 0.85),
    });
    this.hookRoadHoles(roadMat);
    roadMat.envMapIntensity = 0.35;
    const road = ribbon(circuit, -ROAD_HALF, ROAD_HALF, 0.08, roadMat);
    this.scene.add(road);
    this.layWetPatches();
    const dashL = laneDashes(circuit, -1.15);
    const dashR = laneDashes(circuit, 1.15);
    this.hookRoadHoles(dashL.material as THREE.Material);
    this.hookRoadHoles(dashR.material as THREE.Material);
    this.scene.add(dashL, dashR);
    this.scene.add(kerbMesh(circuit, -1));
    this.scene.add(kerbMesh(circuit, 1));
    const walkMap = this.painted?.laterite || (circuit.id === "morjim" ? sandTexture() : circuit.id === "valpoi" ? grassTexture() : tileTexture("#d9d0c2", "#c8bba8"));
    const walkMat = surface(0xffffff, walkMap, {
      roughness: 0.92,
      normalMap: this.painted?.lateriteNormal,
      roughnessMap: this.painted?.lateriteRough,
    });
    this.scene.add(ribbon(circuit, -WALK_OUT, -KERB_OUT, 0.16, walkMat));
    this.scene.add(ribbon(circuit, KERB_OUT, WALK_OUT, 0.16, walkMat));

    if (!this.painted && (circuit.id === "morjim" || circuit.id === "panjim")) {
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
    if (!this.painted) this.hills();
    if (!this.painted) this.buildHorizon();
    this.buildSparks();
    this.buildMotes();
    this.buildPetals();
    this.buildSpray();
    this.buildBursts();
    this.dress();
    this.setPieces();
    this.plantRoadside();
    this.buildPalmInstances();
    this.scooter.traverse((node) => {
      if (node instanceof THREE.Mesh) node.castShadow = false;
    });
    this.scene.add(this.scooter);
    this.draftRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.035, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.85 }),
    );
    this.draftRing.rotation.x = Math.PI / 2;
    this.draftRing.visible = false;
    this.scene.add(this.draftRing);
    const confettiCount = 80;
    const confettiPos = new Float32Array(confettiCount * 3);
    const confettiGeo = new THREE.BufferGeometry();
    confettiGeo.setAttribute("position", new THREE.BufferAttribute(confettiPos, 3));
    this.confetti = new THREE.Points(confettiGeo, new THREE.PointsMaterial({ color: 0xffe08a, size: 0.16, transparent: true, opacity: 0.95 }));
    this.confetti.visible = false;
    this.scene.add(this.confetti);
  }

  private buildEnvironment() {
    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      if (this.painted?.sky) {
        const sky = this.painted.sky;
        sky.mapping = THREE.EquirectangularReflectionMapping;
        this.scene.environment = pmrem.fromEquirectangular(sky).texture;
        this.scene.environmentIntensity = 1.15;
      }
      pmrem.dispose();
      this.renderer.setRenderTarget(null);
      this.renderer.shadowMap.needsUpdate = true;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    } catch {
      this.scene.environment = null;
    }
  }

  private hookRoadHoles(material: THREE.Material) {
    material.customProgramCacheKey = () => "goa-road-holes";
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uHoles = { value: this.holeSlots };
      shader.vertexShader = `varying vec3 vRoadWorld;\n${shader.vertexShader}`.replace(
        "#include <project_vertex>",
        `#include <project_vertex>
         vRoadWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
      );
      shader.fragmentShader = `uniform vec4 uHoles[16];\nvarying vec3 vRoadWorld;\n${shader.fragmentShader}`.replace(
        "#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
         for (int i = 0; i < 16; i++) {
           vec4 hole = uHoles[i];
           if (hole.w > 0.05 && distance(vRoadWorld.xz, hole.xz) < hole.w) discard;
         }`,
      );
      this.roadShader = shader;
    };
  }

  private updateRoadHoles(obstacles: Obstacle[], zMm: number) {
    const holes = obstacles
      .filter((item) => item.kind === "pothole" || item.kind === "puddle")
      .filter((item) => item.z > zMm - 14000 && item.z < zMm + 78000)
      .sort((a, b) => Math.abs(a.z - zMm) - Math.abs(b.z - zMm))
      .slice(0, 16);
    for (let i = 0; i < 16; i++) {
      const item = holes[i];
      if (!item) {
        this.holeSlots[i].set(0, 0, 0, 0);
        continue;
      }
      const op = sampleMeters(this.circuit, item.z / 1000);
      const pos = offset(op, item.lane * LANE_M, 0.08);
      this.holeSlots[i].set(pos.x, pos.y, pos.z, 0.86);
    }
  }

  private layWetPatches() {
    const lengthM = this.circuit.length / 1000;
    const wet = new THREE.MeshPhysicalMaterial({
      color: 0xc5e4f2,
      roughness: 0.05,
      metalness: 0.28,
      transparent: true,
      opacity: 0.94,
      envMapIntensity: 2.6,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const damp = new THREE.MeshStandardMaterial({
      color: 0x2a2c2e,
      roughness: 0.32,
      metalness: 0.08,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    for (let metre = 18; metre < lengthM - 8; metre += 11) {
      const point = sampleMeters(this.circuit, metre);
      const lane = ((Math.floor(metre / 11) % 3) - 1) * 0.7;
      const puddle = metre % 22 < 11;
      const patch = new THREE.Mesh(new THREE.CircleGeometry(puddle ? 0.62 + (metre % 5) * 0.04 : 0.85, 18), puddle ? wet : damp);
      patch.rotation.set(-Math.PI / 2, Math.atan2(point.tx, point.tz), 0);
      patch.scale.set(1.35, 0.85 + (metre % 3) * 0.08, 1);
      patch.position.copy(offset(point, lane, 0.118));
      patch.receiveShadow = true;
      this.scene.add(patch);
      this.scenery.push({ node: patch, z: metre });
    }
  }

  private plantRoadside() {
    const models = rideModels();
    const lengthM = this.circuit.length / 1000;
    const bushes: THREE.Matrix4[] = [];
    const clumps: THREE.Matrix4[] = [];
    const rocks: THREE.Matrix4[] = [];
    const grass: THREE.Matrix4[] = [];
    const place = (metre: number, side: number, dist: number, scale: number, yaw: number) => {
      const point = sampleMeters(this.circuit, metre);
      const matrix = new THREE.Matrix4();
      const quat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
      matrix.compose(offset(point, side * dist, 0.02), quat, new THREE.Vector3(scale, scale, scale));
      return matrix;
    };
    for (let metre = 10; metre < lengthM - 4; metre += 4.2) {
      for (const side of [-1, 1]) {
        if (this.circuit.sea && side < 0 && metre % 8 < 4) continue;
        const yaw = metre * 0.37 + side;
        clumps.push(place(metre, side, 5.4 + (metre % 3) * 0.18, 0.85 + (metre % 4) * 0.06, yaw));
        clumps.push(place(metre + 1.1, side, 5.95 + (metre % 2) * 0.14, 0.62 + (metre % 3) * 0.04, yaw + 0.9));
        if (models.bushes[2] && Math.floor(metre) % 10 < 2) bushes.push(place(metre + 1.6, side, 5.7, 0.28, yaw + 1.2));
        if (Math.floor(metre) % 8 < 4) rocks.push(place(metre + 1.4, side, 4.85, 0.7 + (metre % 3) * 0.12, yaw + 0.6));
        grass.push(place(metre + 0.8, side, 4.55, 1.1, yaw + 1.1));
      }
    }
    this.instanceFoliage(clumps);
    if (models.bushes[2] && bushes.length) this.instanceProp(models.bushes[2], 0.55, bushes);
    if (models.rocks[0]) this.instanceProp(models.rocks[0], 0.42, rocks.filter((_, i) => i % 2 === 0));
    if (models.rocks[1] || models.rocks[0]) this.instanceProp(models.rocks[1] || models.rocks[0], 0.36, rocks.filter((_, i) => i % 2 === 1));
    if (models.grass) this.instanceProp(models.grass, 0.38, grass);
  }

  private buildPalmInstances() {
    const palms = rideModels().palms;
    if (!palms.length || !this.palmSlots.length) return;
    for (let variant = 0; variant < palms.length; variant++) {
      const slots = this.palmSlots.filter((slot) => slot.variant % palms.length === variant);
      if (slots.length) this.instanceProp(palms[variant], 6.4, slots.map((slot) => slot.matrix), true);
    }
  }

  private instanceFoliage(matrices: THREE.Matrix4[]) {
    if (!matrices.length) return;
    const maps = this.painted?.foliage;
    const material = new THREE.MeshStandardMaterial({
      map: maps || null,
      color: maps ? 0xe7f6d8 : 0x3d8a45,
      roughness: 0.92,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const inst = new THREE.InstancedMesh(foliageClumpGeometry(), material, matrices.length);
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.frustumCulled = false;
    matrices.forEach((matrix, index) => inst.setMatrixAt(index, matrix));
    inst.instanceMatrix.needsUpdate = true;
    this.scene.add(inst);
  }

  private instanceProp(source: THREE.Object3D, height: number, matrices: THREE.Matrix4[], track = false) {
    const fitted = cloneFitted(source, height);
    if (!fitted || !matrices.length) return;
    fitted.updateMatrixWorld(true);
    const meshes: THREE.Mesh[] = [];
    fitted.traverse((node) => {
      if (node instanceof THREE.Mesh) meshes.push(node);
    });
    for (const mesh of meshes) {
      const inst = new THREE.InstancedMesh(mesh.geometry, mesh.material, matrices.length);
      inst.castShadow = true;
      inst.receiveShadow = true;
      inst.frustumCulled = false;
      const local = mesh.matrixWorld.clone();
      matrices.forEach((matrix, index) => {
        inst.setMatrixAt(index, matrix.clone().multiply(local));
      });
      inst.instanceMatrix.needsUpdate = true;
      this.scene.add(inst);
      if (track) this.palmMeshes.push(inst);
    }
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
        const palmSide = circuit.sea ? (houseIndex % 3 === 0 ? 1 : -1) : side;
        const coast = (circuit.id === "morjim" || circuit.id === "panjim") && metre > lengthM * 0.56;
        const palmAt = offset(point, coast && palmSide < 0 ? palmSide * 8.4 : palmSide * (circuit.sea ? 6.6 : 6.1));
        if (rideModels().palms.length) {
          const matrix = new THREE.Matrix4();
          const quat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(point.tx, point.tz) + houseIndex);
          matrix.compose(palmAt, quat, new THREE.Vector3(1.05, 1.05, 1.05));
          this.palmSlots.push({ matrix, variant: houseIndex });
        } else {
          const palm = makePalm(houseIndex);
          palm.scale.setScalar(1.45);
          palm.position.copy(palmAt);
          palm.traverse((node) => {
            if (node instanceof THREE.Mesh) node.castShadow = !coast;
          });
          this.scene.add(palm);
          this.palms.push(palm);
          this.scenery.push({ node: palm, z: metre });
        }
        if (houseIndex % 2 === 0) {
          const bloom = makeBloom();
          bloom.position.copy(offset(point, palmSide * 5.4));
          this.scene.add(bloom);
          this.scenery.push({ node: bloom, z: metre });
        }
      }
      if (circuit.houses !== "ghat") {
        const houseTint = [0xfff1dc, 0xffe0d2, 0xe7f0ff, 0xfff8ee, 0xffe8c8][houseIndex % 5];
        const house = makeHouse(
          this.painted ? houseTint : colors[houseIndex % colors.length],
          circuit.houses === "fontainhas",
          circuit.houses === "fontainhas" ? "#3d4f9a" : circuit.houses === "strip" ? "#1a1a1a" : "#2f6b45",
        );
        houseIndex += 1;
        const houseSide = circuit.sea ? 1 : side;
        const panjimSide = circuit.id === "panjim" && houseSide < 0 ? -9.6 : houseSide * (circuit.id === "panjim" ? 9.2 : 10.2);
        const at = offset(point, circuit.id === "panjim" ? panjimSide : houseSide * 10.2);
        house.position.copy(at);
        house.lookAt(point.x, at.y, point.z);
        house.traverse((node) => {
          if (node instanceof THREE.Mesh) {
            node.castShadow = true;
            node.receiveShadow = true;
          }
        });
        this.scene.add(house);
        this.scenery.push({ node: house, z: metre });
      } else {
        houseIndex += 1;
      }
    }

    const hoardings = [
      ["goashirts.com", "GOA, LIKE NOWHERE ELSE"],
      ["PAACH MINTAN PAVLO", "goashirts"],
      ["Cafe Tato", "PANJIM"],
      ["Healthkey Lab", "GOA"],
      ["Crown Medical", "GOA"],
      ["PATRAO", "goashirts"],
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
      const metre = 36 + index * Math.max(48, lengthM / 7);
      const point = sampleMeters(circuit, metre);
      const board = makeBillboard(lines);
      const side = index % 2 === 0 ? 1 : -1;
      const boardSide = circuit.sea ? 1 : side;
      const at = offset(point, boardSide * 4.6);
      board.position.copy(at);
      board.rotation.y = Math.atan2(point.tx, point.tz) + Math.PI;
      board.rotateY(boardSide * (Math.PI / 15));
      this.scene.add(board);
      this.scenery.push({ node: board, z: metre });
    });

    for (let metre = 28; metre < lengthM - 40; metre += 520) {
      const point = sampleMeters(circuit, metre);
      const lines = hoardings[Math.floor(metre / 520) % hoardings.length];
      const gantry = makeAdGantry(lines);
      gantry.position.copy(offset(point, 0, 0));
      gantry.rotation.y = Math.atan2(point.tx, point.tz) + Math.PI;
      this.scene.add(gantry);
      this.scenery.push({ node: gantry, z: metre });
    }

    const marks = circuit.id === "panjim"
      ? ["← FONTAINHAS", "PANJIM 14 KM ↑", "SUSEGAD ZONE"]
      : circuit.id === "morjim"
        ? ["← MORJIM BEACH", "ASHWEM 2 KM ↑", "PAACH MINTAN PAVLO"]
        : [`← ${circuit.id.toUpperCase()}`, "GOA GRAND PRIX", "SUSEGAD ZONE"];
    marks.forEach((text, index) => {
      const metre = 64 + index * 180;
      const point = sampleMeters(circuit, metre);
      const mark = makeMilestone(text);
      const at = offset(point, circuit.sea ? 5.1 : -5.1);
      mark.position.copy(at);
      mark.rotation.y = Math.atan2(point.tx, point.tz) + Math.PI;
      this.scene.add(mark);
      this.scenery.push({ node: mark, z: metre });
    });

    for (let metre = 90; metre < lengthM - 30; metre += 210) {
      const point = sampleMeters(circuit, metre);
      const chapel = metre % 420 < 210 ? makeChapel() : makeKhuris();
      const side = circuit.sea ? 1 : metre % 420 < 210 ? 1 : -1;
      const at = offset(point, side * 8.4);
      chapel.position.copy(at);
      chapel.rotation.y = Math.atan2(point.tx, point.tz) + Math.PI;
      this.scene.add(chapel);
      this.scenery.push({ node: chapel, z: metre });
    }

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
    if (circuit.id === "morjim" || circuit.id === "panjim") this.roadPacing();
    if (circuit.id === "mapusa") this.mapusaMarket();
    if (circuit.id === "panjim") this.panjimLandmarks();
    if (circuit.id === "valpoi") this.valpoiFalls();
    if (circuit.id === "baga") this.bagaNeon();

    for (const metres of [36, circuit.length / 2000, circuit.length / 1000 - 8]) {
      const pitPoint = sampleMeters(circuit, metres);
      const gantry = makeCheckpointGantry(metres < 40 ? "CHECKPOINT" : metres > circuit.length / 1000 - 20 ? "FINISH" : "PITSTOP", "goashirts");
      gantry.position.copy(offset(pitPoint, 0, 0));
      gantry.rotation.y = Math.atan2(pitPoint.tx, pitPoint.tz) + Math.PI;
      this.scene.add(gantry);
      const bay = makePitstopBay();
      bay.position.copy(offset(pitPoint, 7.6, 0));
      bay.rotation.y = Math.atan2(pitPoint.tx, pitPoint.tz);
      this.scene.add(bay);
    }
    const finishAt = lengthM + 10;
    const finishPoint = sampleMeters(circuit, Math.min(lengthM - 1, finishAt));
    const finish = makeCheckpointGantry("FINISH — GOA GRAND PRIX", "goashirts");
    const finishPos = offset(finishPoint, 0, 0);
    finishPos.x += finishPoint.tx * 12;
    finishPos.z += finishPoint.tz * 12;
    finish.position.copy(finishPos);
    finish.rotation.y = Math.atan2(finishPoint.tx, finishPoint.tz) + Math.PI;
    this.scene.add(finish);
    this.finishGantry = finish;
  }

  private roadPacing() {
    const circuit = this.circuit;
    const lengthM = circuit.length / 1000;
    const laterite = new THREE.MeshStandardMaterial({
      map: this.painted?.laterite,
      color: this.painted?.laterite ? 0xffffff : 0xb85a3a,
      roughness: 0.92,
    });
    const villageEnd = lengthM * 0.26;
    for (let metre = 18; metre < villageEnd; metre += 12) {
      const point = sampleMeters(circuit, metre);
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.7, 10.5), laterite);
      const side = circuit.sea ? 1 : metre % 24 < 12 ? 1 : -1;
      wall.position.copy(offset(point, side * 5.6, 0.85));
      wall.rotation.y = Math.atan2(point.tx, point.tz);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.scene.add(wall);
      this.scenery.push({ node: wall, z: metre });
    }
    for (const metre of [46, 118, 196]) {
      if (metre > villageEnd) continue;
      const point = sampleMeters(circuit, metre);
      const chapel = makeChapel();
      const at = offset(point, circuit.sea ? 7.4 : -7.4);
      chapel.position.copy(at);
      chapel.rotation.y = Math.atan2(point.tx, point.tz) + Math.PI;
      this.scene.add(chapel);
      this.scenery.push({ node: chapel, z: metre });
    }
    const tunnelStart = lengthM * 0.3;
    const tunnelEnd = lengthM * 0.56;
    let tunnelIndex = 0;
    for (let metre = tunnelStart; metre < tunnelEnd; metre += 12) {
      const point = sampleMeters(circuit, metre);
      for (const side of [-1, 1]) {
        if (circuit.sea && side < 0 && metre % 24 < 12) continue;
        const palmAt = offset(point, side * 4.15);
        if (rideModels().palms.length) {
          const matrix = new THREE.Matrix4();
          const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan2(point.tx, point.tz), side * -0.12));
          matrix.compose(palmAt, quat, new THREE.Vector3(1.15, 1.2, 1.15));
          this.palmSlots.push({ matrix, variant: tunnelIndex });
        } else {
          const palm = makePalm(tunnelIndex);
          palm.scale.setScalar(1.95);
          palm.position.copy(palmAt);
          palm.rotation.z = side * -0.22;
          palm.traverse((node) => {
            if (node instanceof THREE.Mesh) node.castShadow = tunnelIndex % 2 === 0;
          });
          this.scene.add(palm);
          this.palms.push(palm);
          this.scenery.push({ node: palm, z: metre });
        }
        tunnelIndex += 1;
      }
    }
  }

  setCamMode(mode: "helmet" | "chase") {
    this.camMode = mode;
    this.cockpit.visible = mode === "helmet";
    if (this.petals) this.petals.visible = mode !== "helmet";
  }

  private beachShacks() {
    const lengthM = this.circuit.length / 1000;
    const labels = ["FISH THALI", "CHILLED BEER", "MORJIM SHACK", "SUSEGAD"];
    for (let metre = 24; metre < lengthM; metre += 36) {
      const point = sampleMeters(this.circuit, metre);
      const shack = makeShack(labels[Math.floor(metre / 36) % labels.length]);
      shack.position.copy(offset(point, this.circuit.sea ? -6.3 : 8.2));
      shack.scale.setScalar(1.15);
      shack.rotation.y = Math.atan2(point.tx, point.tz) + Math.PI;
      this.scene.add(shack);
      this.scenery.push({ node: shack, z: metre });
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
    this.water = this.water || this.painted?.ocean || null;
    const river = ribbon(this.circuit, -48, -13.2, 0.02, new THREE.MeshBasicMaterial({ map: this.painted?.ocean || this.water || undefined, color: 0xffffff, side: THREE.DoubleSide }), 7);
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

  private paintedSky() {
    const image = this.painted!.sky.image as HTMLImageElement;
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(2, image.width * 2);
    canvas.height = Math.max(2, image.height);
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(image, 0, 0);
      ctx.save();
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(image, 0, 0);
      ctx.restore();
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.ClampToEdgeWrapping;
    map.anisotropy = 4;
    const geometry = new THREE.SphereGeometry(380, 48, 24);
    const position = geometry.getAttribute("position");
    const uv = geometry.getAttribute("uv");
    for (let i = 0; i < position.count; i++) {
      const y = position.getY(i) / 380;
      const v = y >= 0 ? 0.27 + Math.min(1, y / 0.62) * 0.73 : 0.27 + y * 0.22;
      uv.setY(i, v);
    }
    uv.needsUpdate = true;
    const sky = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }),
    );
    sky.rotation.y = Math.PI;
    this.skyDome = sky;
    return sky;
  }

  private setupBloom() {
    try {
      const composer = new EffectComposer(this.renderer);
      composer.addPass(new RenderPass(this.scene, this.camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.26, 0.38, 0.9);
      composer.addPass(bloom);
      this.composer = composer;
      this.bloom = bloom;
    } catch {
      this.composer = null;
      this.bloom = null;
    }
  }

  private buildMotes() {
    const count = 80;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = 0.4 + Math.random() * 4;
      positions[i * 3 + 2] = Math.random() * 28;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.motes = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color: 0xffd27a, size: 0.08, transparent: true, opacity: 0.7, depthWrite: false }),
    );
    this.scene.add(this.motes);
  }

  private buildPetals() {
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = 0.6 + Math.random() * 4.2;
      positions[i * 3 + 2] = Math.random() * 26;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.petals = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color: 0xff4f9a, size: 0.14, transparent: true, opacity: 0.85, depthWrite: false }),
    );
    this.scene.add(this.petals);
  }

  private buildSpray() {
    const count = 36;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = -6.2 - Math.random() * 3.4;
      positions[i * 3 + 1] = 0.15 + Math.random() * 1.1;
      positions[i * 3 + 2] = Math.random() * 24;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.spray = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color: 0xf4fbff, size: 0.12, transparent: true, opacity: 0.7, depthWrite: false }),
    );
    this.spray.visible = this.circuit.sea === true || this.circuit.id === "panjim" || this.circuit.id === "morjim";
    this.scene.add(this.spray);
  }

  private buildBursts() {
    for (let i = 0; i < 10; i++) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 8, 6),
        new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.9 }),
      );
      mesh.visible = false;
      this.bursts.push({ mesh, life: 0 });
      this.scene.add(mesh);
    }
  }

  burst(kind: string) {
    const color = kind === "boost" ? 0x7af0ff : 0xffe08a;
    let slot = this.bursts.find((item) => item.life <= 0) || this.bursts[0];
    slot.life = 1;
    slot.mesh.visible = true;
    slot.mesh.position.copy(this.scooter.position);
    slot.mesh.position.y += 0.8;
    (slot.mesh.material as THREE.MeshBasicMaterial).color.set(color);
    slot.mesh.scale.setScalar(0.4);
  }

  private setPieces() {
    const circuit = this.circuit;
    const laterite = this.painted?.laterite;
    const foliage = this.painted?.foliage;
    const stone = new THREE.MeshStandardMaterial({ map: laterite, color: 0xffffff, roughness: 0.9 });
    const leaf = new THREE.MeshStandardMaterial({ map: foliage, color: 0xffffff, roughness: 0.84, side: THREE.DoubleSide });
    const lengthM = circuit.length / 1000;

    const archAt = Math.min(240, lengthM * 0.18);
    const archPoint = sampleMeters(circuit, archAt);
    const arch = new THREE.Group();
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 7.2, 8.4), stone);
    leftWall.position.set(-5.1, 3.6, 0);
    const rightWall = leftWall.clone();
    rightWall.position.x = 5.1;
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(12.6, 1.6, 8.6), stone);
    lintel.position.y = 6.6;
    const crown = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.55, 8, 18, Math.PI), stone);
    crown.position.y = 5.5;
    crown.position.z = 3.6;
    const vine = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 1.4), leaf);
    vine.position.set(0, 5.7, 4.1);
    const rearCrown = crown.clone();
    rearCrown.position.z = -3.6;
    arch.add(leftWall, rightWall, lintel, crown, rearCrown, vine);
    for (const x of [-3.4, 3.4]) {
      const lantern = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 8, 6),
        new THREE.MeshStandardMaterial({ color: 0xffe1a0, emissive: 0xffb000, emissiveIntensity: 1.6 }),
      );
      lantern.position.set(x, 4.6, 1.4);
      arch.add(lantern);
    }
    arch.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
    arch.position.copy(offset(archPoint, 0, 0));
    arch.rotation.y = Math.atan2(archPoint.tx, archPoint.tz);
    this.scene.add(arch);

    const streetStart = lengthM * 0.38;
    for (let metre = streetStart; metre < streetStart + 160; metre += 18) {
      const point = sampleMeters(circuit, metre);
      for (const side of [-1, 1]) {
        const hedge = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.3, 4.2), leaf);
        hedge.position.copy(offset(point, side * 5.5, 0.7));
        hedge.rotation.y = Math.atan2(point.tx, point.tz);
        hedge.castShadow = true;
        this.scene.add(hedge);
        const lamp = new THREE.Mesh(
          new THREE.SphereGeometry(0.12, 8, 6),
          new THREE.MeshStandardMaterial({ color: 0xfff1c2, emissive: 0xffc46a, emissiveIntensity: 1.4 }),
        );
        lamp.position.copy(offset(point, side * 5.2, 3.3));
        this.scene.add(lamp);
      }
    }

    const bridgeAt = lengthM * 0.62;
    const bridgePoint = sampleMeters(circuit, bridgeAt);
    const bridge = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.28, 28), new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: 0.55 }));
    deck.position.y = -0.05;
    bridge.add(deck);
    for (const z of [-8, 8]) {
      for (const side of [-1, 1]) {
        const pylon = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 12, 0.42),
          new THREE.MeshStandardMaterial({ color: 0xf4f7fb, emissive: 0x88c8ff, emissiveIntensity: 0.55 }),
        );
        pylon.position.set(side * 3.7, 6, z);
        bridge.add(pylon);
        const cable = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 9), new THREE.MeshBasicMaterial({ color: 0xf7fbff }));
        cable.position.set(side * 2.4, 7.4, z);
        cable.rotation.z = side * 0.62;
        bridge.add(cable);
      }
    }
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 28), new THREE.MeshStandardMaterial({ color: 0xf7f4ea, roughness: 0.4 }));
      rail.position.set(side * 3.9, 0.4, 0);
      bridge.add(rail);
    }
    bridge.position.copy(offset(bridgePoint, 0, 0));
    bridge.rotation.y = Math.atan2(bridgePoint.tx, bridgePoint.tz);
    this.scene.add(bridge);

    for (let metre = 40; metre < lengthM; metre += 36) {
      const point = sampleMeters(circuit, metre);
      const cliff = new THREE.Mesh(new THREE.BoxGeometry(6, 5 + (metre % 3), 10), stone);
      const side = circuit.sea || circuit.id === "panjim" ? 1 : metre % 72 < 36 ? 1 : -1;
      cliff.position.copy(offset(point, side * 16, 1.6));
      cliff.rotation.y = Math.atan2(point.tx, point.tz);
      cliff.castShadow = true;
      cliff.receiveShadow = true;
      this.scene.add(cliff);
      const canopy = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.2), leaf);
      canopy.position.copy(offset(point, side * 13.2, 4.4));
      canopy.lookAt(point.x, canopy.position.y, point.z);
      this.scene.add(canopy);
    }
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

  sync(zMm: number, laneMilli: number, jumpY: number, obstacles: Obstacle[], speed = 0, boost = 0, ride: { tuck?: boolean; patrao?: boolean; drafting?: boolean; invuln?: number; heat?: number; turbo?: boolean; sprint?: boolean; kmh?: number; smash?: boolean } = {}) {
    const point = sampleMeters(this.circuit, zMm / 1000);
    const lane = (laneMilli / 1000) * LANE_M;
    const hop = jumpY / JUMP_SCALE;
    this.horizon.position.copy(offset(point, 0, 0));
    this.horizon.rotation.y = Math.atan2(point.tx, point.tz);
    if (this.skyDome) this.skyDome.position.copy(offset(point, 0, 0));
    const airborne = hop > 0.02;
    if (this.wasAir && !airborne) this.landBounce = 0.16;
    this.wasAir = airborne;
    this.landBounce *= 0.82;
    this.scooter.position.copy(offset(point, lane, 0.04 + hop + this.landBounce));
    if (this.groundShadow) this.groundShadow.visible = false;
    if (this.draftRing) {
      this.draftRing.visible = !!ride.drafting;
      this.draftRing.position.copy(offset(point, lane, 0.7));
      this.draftRing.position.x += point.tx * 2.4;
      this.draftRing.position.z += point.tz * 2.4;
    }
    this.scooter.visible = this.camMode !== "helmet" && !(ride.invuln && ride.invuln % 6 < 3);
    this.cockpit.visible = this.camMode === "helmet";
    if (this.petals) this.petals.visible = this.camMode !== "helmet";
    this.sun.position.copy(offset(point, -13, 6.4));
    this.sun.position.x -= point.tx * 4;
    this.sun.position.z -= point.tz * 4;
    this.sun.target.position.copy(offset(point, 0, 0));
    this.sun.target.updateMatrixWorld();
    if (this.motes) {
      this.motes.position.copy(offset(point, 0, 0));
      this.motes.rotation.y = Math.atan2(point.tx, point.tz);
    }
    if (this.petals) {
      this.petals.position.copy(offset(point, 0, 0));
      this.petals.rotation.y = Math.atan2(point.tx, point.tz);
    }
    if (this.spray) {
      this.spray.position.copy(offset(point, 0, 0));
      this.spray.rotation.y = Math.atan2(point.tx, point.tz);
    }
    for (const item of this.bursts) {
      if (item.life <= 0) continue;
      item.life -= 0.045;
      item.mesh.scale.setScalar(0.4 + (1 - Math.max(0, item.life)) * 2.4);
      (item.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, item.life);
      if (item.life <= 0) item.mesh.visible = false;
    }
    const scarf = this.scooter.userData.scarf as THREE.Object3D | undefined;
    if (scarf) {
      scarf.rotation.x = -1.05 + Math.sin(performance.now() * 0.012) * 0.08;
      scarf.rotation.z = 0.16;
    }
    this.scooter.rotation.y = Math.atan2(point.tx, point.tz);
    const rider = this.scooter.userData.rider as THREE.Group;
    const lean = THREE.MathUtils.clamp((laneMilli - this.lastLane) * 0.012, -0.32, 0.32);
    const bank = lean + (laneMilli / 1000) * 0.1;
    this.scooter.rotation.z = THREE.MathUtils.lerp(this.scooter.rotation.z, bank, 0.38);
    rider.rotation.z = THREE.MathUtils.lerp(rider.rotation.z, bank * 0.55, 0.32);
    const wheelie = boost > 40 || hop > 0.08 ? -0.16 : 0;
    this.scooter.rotation.x = THREE.MathUtils.lerp(this.scooter.rotation.x, wheelie, 0.2);
    rider.rotation.x = THREE.MathUtils.lerp(rider.rotation.x, ride.tuck ? 0.42 : 0, 0.25);
    this.lastLane = laneMilli;

    const portrait = this.camera.aspect < 0.8;
    const ahead = sampleMeters(this.circuit, zMm / 1000 + 16);
    const turn = Math.atan2(ahead.tx, ahead.tz) - Math.atan2(point.tx, point.tz);
    const wrapped = Math.atan2(Math.sin(turn), Math.cos(turn));
    const kmh = ride.kmh ?? Math.round(speed * 0.216);
    if (this.camMode === "helmet") {
      const eye = offset(point, lane, 1.42 + hop * 0.85 + this.landBounce * 0.4);
      eye.x += point.tx * 0.22;
      eye.z += point.tz * 0.22;
      this.camera.position.copy(eye);
      const look = offset(point, lane * 0.15, 1.18 + hop * 0.2);
      look.x += point.tx * 16;
      look.z += point.tz * 16;
      this.camera.lookAt(look);
      const targetLean = THREE.MathUtils.clamp(-bank * 0.85 - wrapped * 0.55, -0.16, 0.16);
      this.headLean = THREE.MathUtils.lerp(this.headLean, targetLean, 0.08);
      this.camera.rotateZ(this.headLean);
      const rush = THREE.MathUtils.clamp((kmh - 88) / 67, 0, 1);
      const burst = ride.patrao || ride.drafting || boost > 40 ? 0.35 : 0;
      this.camera.fov = Math.min(88, 74 + rush * 12 + burst * 4);
      const buzz = kmh < 90 ? 0.004 : 0.004 + ((kmh - 90) / 70) * 0.018;
      const t = performance.now();
      this.camera.position.x += Math.sin(t * 0.047) * buzz;
      this.camera.position.y += Math.cos(t * 0.061) * buzz * 0.7;
      if (this.wasAir === false && hop < this.lastHop - 0.04) this.shake = 0.05;
      if (ride.smash) this.shake = 0.09;
      this.lastHop = hop;
      const bars = this.cockpit.userData.bars as THREE.Group;
      bars.rotation.z = THREE.MathUtils.lerp(bars.rotation.z, -bank * 1.6, 0.28);
      bars.rotation.y = THREE.MathUtils.lerp(bars.rotation.y, -lean * 0.8, 0.28);
      const handL = this.cockpit.userData.handL as THREE.Group;
      const handR = this.cockpit.userData.handR as THREE.Group;
      const tuck = ride.tuck ? 0.07 : 0;
      const twist = boost > 20 || ride.sprint || ride.patrao ? 0.42 : 0.06;
      handL.position.set(-0.46, 0.16 - tuck, 0.03 + tuck * 0.4);
      handR.position.set(0.46, 0.16 - tuck, 0.03 + tuck * 0.4);
      handR.rotation.x = twist;
      const gripR = this.cockpit.userData.gripR as THREE.Object3D;
      gripR.rotation.x = twist;
      const key = this.cockpit.userData.key as THREE.Group;
      this.keyVel += (-this.keyAngle * 14 - this.keyVel * 3.2 + bank * 8 + (boost > 40 ? 2.4 : 0)) * 0.016;
      if (hop > 0.08) this.keyVel += 0.04;
      this.keyAngle = THREE.MathUtils.clamp(this.keyAngle + this.keyVel, -0.7, 0.7);
      key.rotation.z = this.keyAngle;
      key.rotation.x = Math.sin(t * 0.01) * 0.08 + (boost > 40 ? 0.25 : 0);
      paintCockpitDash(this.cockpit, {
        kmh,
        heat: ride.heat ?? 1,
        patrao: !!ride.patrao,
        sprint: !!ride.sprint,
        cutmar: !!ride.drafting || boost > 40,
        turbo: !!ride.turbo,
      }, t);
      this.cockpit.position.y = -0.38 - (ride.tuck ? 0.025 : 0) + Math.sin(t * 0.05) * buzz;
    } else {
      const camBack = offset(point, lane * 0.18, (portrait ? 2.35 : 2.5) + hop * 0.04);
      camBack.x -= point.tx * (portrait ? 5.9 : 5.5);
      camBack.z -= point.tz * (portrait ? 5.9 : 5.5);
      if (this.camera.position.lengthSq() < 0.01) this.camera.position.copy(camBack);
      else this.camera.position.lerp(camBack, 0.32);
      const look = offset(point, lane * 0.1, 1.12 + hop * 0.02);
      look.x += point.tx * 11;
      look.z += point.tz * 11;
      this.camera.lookAt(look);
      this.camera.rotateZ(THREE.MathUtils.clamp(-wrapped * 0.45, -0.08, 0.08));
      const portraitFov = portrait ? 60 : 54;
      const rush = Math.min(1, Math.max(0, (speed - 430) / 200)) + (boost > 0 ? 0.35 : 0);
      this.camera.fov = portraitFov + rush * 8;
    }
    this.camera.updateProjectionMatrix();
    if (boost > 70) this.shake = 0.08;
    if (this.shake > 0.002) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake;
      this.camera.position.y += (Math.random() - 0.5) * this.shake * 0.6;
      this.shake *= 0.82;
    }
    const flames = this.scooter.userData.flame as THREE.Object3D[] | undefined;
    if (flames) {
      const lit = boost > 0;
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
    this.updateRoadHoles(obstacles, zMm);
    for (const item of obstacles) {
      if (item.z < zMm - 8000 || item.z > zMm + 70000) continue;
      seen.add(item.id);
      let mesh = this.obstacles.get(item.id);
      if (!mesh) {
        mesh = makeObstacle(item.kind, `${this.circuit.rto} ${item.id}`, this.circuit.id);
        mesh.traverse((node) => {
          if (node instanceof THREE.Mesh) node.castShadow = true;
        });
        this.obstacles.set(item.id, mesh);
        this.scene.add(mesh);
      }
      const op = sampleMeters(this.circuit, item.z / 1000);
      mesh.position.copy(offset(op, item.lane * LANE_M, item.kind === "pothole" || item.kind === "puddle" ? 0.08 : 0.04));
      mesh.rotation.y = Math.atan2(op.tx, op.tz);
      if (item.kind === "rival") {
        const prev = (mesh.userData.lastLane as number | undefined) ?? item.lane;
        const shift = THREE.MathUtils.clamp((item.lane - prev) * 0.55, -0.38, 0.38);
        const curve = THREE.MathUtils.clamp(-wrapped * 1.4, -0.22, 0.22);
        mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, shift + curve, 0.18);
        const rivalRider = mesh.userData.rider as THREE.Object3D | undefined;
        if (rivalRider) rivalRider.rotation.z = THREE.MathUtils.lerp(rivalRider.rotation.z, (shift + curve) * 0.85, 0.2);
        mesh.userData.lastLane = item.lane;
      }
      const tail = item.z + ((item.depth ?? 2200) >> 1);
      mesh.visible = tail > zMm - 400 && item.z > zMm - 2200;
      const wheels = mesh.userData.spin as THREE.Object3D[] | undefined;
      if (wheels) {
        for (const wheel of wheels) wheel.rotation.x += 0.18;
      }
      const beacon = mesh.userData.beacon as THREE.Mesh | undefined;
      if (beacon) beacon.visible = Math.floor(performance.now() / 180) % 2 === 0;
      const glow = mesh.userData.glow as THREE.PointLight | undefined;
      if (glow) {
        glow.visible = !!beacon?.visible;
        glow.intensity = beacon?.visible ? 1.8 : 0;
      }
      const orb = mesh.userData.orb as THREE.Object3D | undefined;
      if (orb) orb.rotation.y += 0.08;
      if (item.kind === "boost") mesh.position.y += Math.sin(performance.now() * 0.008) * 0.01;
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
    this.camera.fov = this.camMode === "helmet" ? 74 : this.camera.aspect < 0.8 ? 60 : 54;
    this.camera.updateProjectionMatrix();
    this.composer?.setSize(width, height);
    this.bloom?.setSize(width, height);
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
      this.water.offset.x = (time * 0.00008) % 1;
      this.water.offset.y = (time * 0.00005) % 1;
    }
    if (this.painted?.ocean && this.painted.ocean !== this.water) {
      this.painted.ocean.offset.x = (time * 0.00008) % 1;
      this.painted.ocean.offset.y = (time * 0.00005) % 1;
    }
    if (this.falls) this.falls.offset.y = (time * 0.00035) % 1;
    if (this.petals) {
      const attr = this.petals.geometry.getAttribute("position");
      for (let i = 0; i < attr.count; i++) {
        let y = attr.getY(i) - 0.012;
        let x = attr.getX(i) + Math.sin(time * 0.002 + i) * 0.01;
        if (y < 0.2) y = 4.4;
        attr.setY(i, y);
        attr.setX(i, x);
      }
      attr.needsUpdate = true;
    }
    if (this.spray?.visible) {
      const attr = this.spray.geometry.getAttribute("position");
      for (let i = 0; i < attr.count; i++) {
        let y = attr.getY(i) + 0.01;
        if (y > 1.4) y = 0.12;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
    }
    const sway = Math.sin(time * 0.0014) * 0.05;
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
      if (this.camMode === "helmet") {
        this.confetti.position.copy(this.camera.position);
        const forward = new THREE.Vector3();
        this.camera.getWorldDirection(forward);
        this.confetti.position.addScaledVector(forward, 3.2);
      } else this.confetti.position.copy(this.scooter.position);
      this.celebrate -= 0.016;
    } else if (this.confetti) this.confetti.visible = false;
    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.composer?.dispose();
    this.renderer.dispose();
    this.obstacles.clear();
    this.palms = [];
  }
}
