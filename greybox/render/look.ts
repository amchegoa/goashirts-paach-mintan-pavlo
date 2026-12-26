import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

const HORIZON = new THREE.Color(0xc5d5dc);
const HAZE = new THREE.Color(0xb7c8cf);

function hash(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function wrap(value: number, period: number) {
  return ((value % period) + period) % period;
}

function noise(x: number, y: number, period: number) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const xa = wrap(x0, period);
  const ya = wrap(y0, period);
  const xb = wrap(x0 + 1, period);
  const yb = wrap(y0 + 1, period);
  const a = hash(xa, ya);
  const b = hash(xb, ya);
  const c = hash(xa, yb);
  const d = hash(xb, yb);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(x: number, y: number, period: number) {
  return noise(x, y, period) * 0.55 + noise(x * 2, y * 2, period * 2) * 0.3 + noise(x * 4, y * 4, period * 4) * 0.15;
}

/** Seamless noise in texture pixels. `cells` is how many lattice cells span the tile. */
function tile(x: number, y: number, size: number, cells: number) {
  return fbm((x / size) * cells, (y / size) * cells, cells);
}

function canvasTexture(size: number, paint: (ctx: CanvasRenderingContext2D, size: number) => void, repeat: number, srgb: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  paint(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = 4;
  texture.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function paintNoise(
  ctx: CanvasRenderingContext2D,
  size: number,
  colorAt: (n: number, x: number, y: number) => [number, number, number],
) {
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = tile(x, y, size, 18);
      const [r, g, b] = colorAt(n, x, y);
      const i = (y * size + x) * 4;
      image.data[i] = r;
      image.data[i + 1] = g;
      image.data[i + 2] = b;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
}

function normalMap(size: number, heightAt: (x: number, y: number) => number, strength: number) {
  return canvasTexture(size, (ctx, n) => {
    const image = ctx.createImageData(n, n);
    const height = (x: number, y: number) => heightAt((x + n) % n, (y + n) % n);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const dx = height(x + 1, y) - height(x - 1, y);
        const dy = height(x, y + 1) - height(x, y - 1);
        const nx = -dx * strength;
        const ny = -dy * strength;
        const nz = 1;
        const len = Math.hypot(nx, ny, nz) || 1;
        const i = (y * n + x) * 4;
        image.data[i] = Math.round((nx / len) * 127 + 128);
        image.data[i + 1] = Math.round((ny / len) * 127 + 128);
        image.data[i + 2] = Math.round((nz / len) * 127 + 128);
        image.data[i + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  }, 1, false);
}

function roughMap(size: number, valueAt: (n: number) => number) {
  return canvasTexture(size, (ctx, n) => {
    paintNoise(ctx, n, (_n, x, y) => {
      const v = Math.round(THREE.MathUtils.clamp(valueAt(tile(x, y, n, 16)), 0, 1) * 255);
      return [v, v, v];
    });
  }, 1, false);
}

export type SurfaceMaps = {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
};

function surfaceMaps(
  albedo: (n: number, x: number, y: number) => [number, number, number],
  heightAt: (x: number, y: number) => number,
  roughAt: (n: number) => number,
  bump: number,
): SurfaceMaps {
  return {
    map: canvasTexture(256, (ctx, size) => paintNoise(ctx, size, albedo), 1, true),
    normalMap: normalMap(256, heightAt, bump),
    roughnessMap: roughMap(256, roughAt),
  };
}

export const MAPS = {
  asphalt: surfaceMaps(
    (n, x, y) => {
      const speck = hash(x, y) > 0.82 ? 9 : hash(x, y) < 0.08 ? -6 : 0;
      const grain = 68 + n * 12 + speck;
      return [grain, grain + 1, grain + 3];
    },
    (x, y) => tile(x, y, 256, 42) * 0.35 + hash(x, y) * 0.08,
    (n) => 0.88 + n * 0.06,
    0.7,
  ),
  grass: surfaceMaps(
    (n, x, y) => {
      const fine = tile(x, y, 256, 36);
      return [54 + n * 16 + fine * 8, 112 + n * 20 + fine * 12, 46 + n * 10];
    },
    (x, y) => tile(x, y, 256, 28) * 0.45,
    (n) => 0.88 + n * 0.08,
    0.9,
  ),
  sand: surfaceMaps(
    (n, x, y) => {
      const grain = hash(x, y) * 7;
      return [198 + n * 14 + grain, 176 + n * 12 + grain * 0.6, 128 + n * 8];
    },
    (x, y) => tile(x, y, 256, 40) * 0.28 + hash(x, y) * 0.05,
    (n) => 0.9 + n * 0.06,
    0.6,
  ),
  laterite: surfaceMaps(
    (n, x, y) => {
      const pit = hash(x, y) > 0.94 ? -16 : 0;
      return [156 + n * 22 + pit, 82 + n * 14 + pit, 50 + n * 10];
    },
    (x, y) => tile(x, y, 256, 22) * 0.7 + (hash(x, y) > 0.94 ? -0.25 : 0),
    (n) => 0.74 + n * 0.14,
    1.6,
  ),
  concrete: surfaceMaps(
    (n, x, y) => {
      const speck = hash(x, y) * 10;
      return [138 + n * 14 + speck, 134 + n * 12 + speck, 126 + n * 10];
    },
    (x, y) => tile(x, y, 256, 24) * 0.4,
    (n) => 0.72 + n * 0.12,
    0.9,
  ),
  paint: surfaceMaps(
    (n) => [232 + n * 8, 226 + n * 7, 210 + n * 6],
    (x, y) => tile(x, y, 256, 20) * 0.2,
    (n) => 0.34 + n * 0.1,
    0.45,
  ),
};

export function standardMaterial(
  maps: SurfaceMaps,
  extras: THREE.MeshStandardMaterialParameters = {},
  repeat: [number, number] = [1, 1],
) {
  const clone = (texture: THREE.CanvasTexture) => {
    const copy = texture.clone();
    copy.repeat.set(repeat[0], repeat[1]);
    copy.needsUpdate = true;
    return copy;
  };
  const material = new THREE.MeshStandardMaterial({
    map: clone(maps.map),
    normalMap: clone(maps.normalMap),
    roughnessMap: clone(maps.roughnessMap),
    roughness: 1,
    metalness: 0.02,
    envMapIntensity: 0.45,
    ...extras,
  });
  material.normalScale = new THREE.Vector2(0.85, 0.85);
  return material;
}

function skyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      top: { value: new THREE.Color(0x6ea0c4) },
      horizon: { value: HORIZON.clone() },
      sunDir: { value: new THREE.Vector3(0.35, 0.62, 0.22).normalize() },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 top;
      uniform vec3 horizon;
      uniform vec3 sunDir;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 color = mix(horizon, top, pow(h, 0.72));
        float sun = pow(max(dot(normalize(vDir), sunDir), 0.0), 180.0);
        float glow = pow(max(dot(normalize(vDir), sunDir), 0.0), 8.0);
        color += vec3(1.0, 0.86, 0.62) * sun * 1.4;
        color += vec3(1.0, 0.78, 0.52) * glow * 0.18;
        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
}

export function createSkyDome() {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(780, 24, 16), skyMaterial());
  sky.frustumCulled = false;
  return sky;
}

/** Coastal sky, PMREM image lighting, and warm haze. */
export function installCoastalLook(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  const sky = createSkyDome();
  scene.add(sky);
  scene.background = HORIZON.clone();
  scene.fog = new THREE.FogExp2(HAZE.getHex(), 0.0042);

  const envScene = new THREE.Scene();
  envScene.add(createSkyDome());
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(envScene, 0.04);
  scene.environment = env.texture;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xe7f2f6, 0x8a7a58, 0.55);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1d2, 2.15);
  sun.position.set(36, 48, 18);
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 120;
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 28;
  sun.shadow.camera.bottom = -28;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  scene.add(sun.target);
  return { sun, sky };
}

export function followSun(sun: THREE.DirectionalLight, x: number, z: number) {
  sun.position.set(x + 28, 46, z + 16);
  sun.target.position.set(x, 0, z);
  sun.target.updateMatrixWorld();
}

export function configureRenderer(renderer: THREE.WebGLRenderer) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
}

export function createLookComposer(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(Math.max(1, window.innerWidth / 2), Math.max(1, window.innerHeight / 2)), 0.18, 0.34, 0.86);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  return composer;
}

export function createContactShadow() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  const gradient = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  gradient.addColorStop(0, "rgba(18, 16, 12, 0.62)");
  gradient.addColorStop(0.55, "rgba(18, 16, 12, 0.28)");
  gradient.addColorStop(1, "rgba(18, 16, 12, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 2.3),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, opacity: 0.9 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  shadow.name = "contact-shadow";
  shadow.renderOrder = 1;
  return shadow;
}
