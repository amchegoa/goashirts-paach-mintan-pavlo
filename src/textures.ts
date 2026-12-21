import * as THREE from "three";

export type PaintedTextures = {
  asphalt: THREE.Texture;
  asphaltNormal: THREE.Texture;
  asphaltRough: THREE.Texture;
  fontainhas: THREE.Texture;
  ocean: THREE.Texture;
  laterite: THREE.Texture;
  lateriteNormal: THREE.Texture;
  lateriteRough: THREE.Texture;
  bark: THREE.Texture;
  barkNormal: THREE.Texture;
  barkRough: THREE.Texture;
  concrete: THREE.Texture;
  concreteNormal: THREE.Texture;
  concreteRough: THREE.Texture;
  foliage: THREE.Texture;
  foliageNormal: THREE.Texture;
  foliageRough: THREE.Texture;
  sky: THREE.Texture;
};

let loadedSurfaces: PaintedTextures | null = null;

export function setSurfaceMaps(maps: PaintedTextures | null) {
  loadedSurfaces = maps;
}

export function surfaceMaps() {
  return loadedSurfaces;
}

function textureUrl(name: string) {
  const base = import.meta.env.BASE_URL || "./";
  return `${base}textures/${name}`;
}

function prep(texture: THREE.Texture, repeatX = 1, repeatY = 1, color = true) {
  texture.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  texture.repeat.set(repeatX, repeatY);
  texture.needsUpdate = true;
  return texture;
}

function cropAsphalt(texture: THREE.Texture) {
  const image = texture.image as HTMLImageElement;
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  if (!ctx || !image) return prep(texture, 4, 18);
  ctx.drawImage(image, image.width * 0.14, image.height * 0.14, image.width * 0.72, image.height * 0.72, 0, 0, 384, 384);
  const cropped = new THREE.CanvasTexture(canvas);
  return prep(cropped, 3, 16);
}

export function loadPaintedTextures() {
  const loader = new THREE.TextureLoader();
  const load = (name: string) =>
    new Promise<THREE.Texture>((resolve, reject) => {
      loader.load(textureUrl(name), resolve, undefined, reject);
    });
  return Promise.all([
    load("asphalt_diff.jpg"),
    load("asphalt_nor.jpg"),
    load("asphalt_rough.jpg"),
    load("fontainhas.jpg"),
    load("ocean.jpg"),
    load("laterite_diff.jpg"),
    load("laterite_nor.jpg"),
    load("laterite_rough.jpg"),
    load("bark_diff.jpg"),
    load("bark_nor.jpg"),
    load("bark_rough.jpg"),
    load("concrete_diff.jpg"),
    load("concrete_nor.jpg"),
    load("concrete_rough.jpg"),
    load("foliage.jpg"),
    load("sky.jpg"),
  ]).then(([asphalt, asphaltNormal, asphaltRough, fontainhas, ocean, laterite, lateriteNormal, lateriteRough, bark, barkNormal, barkRough, concrete, concreteNormal, concreteRough, foliage, sky]) => {
    const foliageMaps = foliageSurface(foliage);
    sky.colorSpace = THREE.SRGBColorSpace;
    sky.wrapS = THREE.ClampToEdgeWrapping;
    sky.wrapT = THREE.ClampToEdgeWrapping;
    sky.anisotropy = 4;
    return {
      asphalt: prep(asphalt, 3, 18),
      asphaltNormal: prep(asphaltNormal, 3, 18, false),
      asphaltRough: prep(asphaltRough, 3, 18, false),
      fontainhas: prep(fontainhas, 1, 1),
      ocean: prep(ocean, 1, 1),
      laterite: prep(laterite, 4, 4),
      lateriteNormal: prep(lateriteNormal, 4, 4, false),
      lateriteRough: prep(lateriteRough, 4, 4, false),
      bark: prep(bark, 1, 2),
      barkNormal: prep(barkNormal, 1, 2, false),
      barkRough: prep(barkRough, 1, 2, false),
      concrete: prep(concrete, 1, 1),
      concreteNormal: prep(concreteNormal, 1, 1, false),
      concreteRough: prep(concreteRough, 1, 1, false),
      foliage: prep(foliage, 2, 2),
      foliageNormal: prep(foliageMaps.normal, 2, 2, false),
      foliageRough: prep(foliageMaps.rough, 2, 2, false),
      sky,
    } satisfies PaintedTextures;
  });
}

function foliageSurface(texture: THREE.Texture) {
  const image = texture.image as HTMLImageElement;
  const width = Math.max(2, image?.width || 256);
  const height = Math.max(2, image?.height || 256);
  const src = document.createElement("canvas");
  src.width = width;
  src.height = height;
  const srcCtx = src.getContext("2d");
  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = width;
  normalCanvas.height = height;
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const normalCtx = normalCanvas.getContext("2d");
  const roughCtx = roughCanvas.getContext("2d");
  if (!srcCtx || !normalCtx || !roughCtx || !image) {
    return { normal: texture, rough: texture };
  }
  srcCtx.drawImage(image, 0, 0, width, height);
  const pixels = srcCtx.getImageData(0, 0, width, height).data;
  const normal = normalCtx.createImageData(width, height);
  const rough = roughCtx.createImageData(width, height);
  const lum = (x: number, y: number) => {
    const ix = ((x + width) % width) * 4;
    const iy = ((y + height) % height) * width * 4;
    const i = iy + ix;
    return (pixels[i] * 0.3 + pixels[i + 1] * 0.59 + pixels[i + 2] * 0.11) / 255;
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = lum(x + 1, y) - lum(x - 1, y);
      const dy = lum(x, y + 1) - lum(x, y - 1);
      const i = (y * width + x) * 4;
      normal.data[i] = Math.round((0.5 - dx * 1.8) * 255);
      normal.data[i + 1] = Math.round((0.5 - dy * 1.8) * 255);
      normal.data[i + 2] = 255;
      normal.data[i + 3] = 255;
      const shade = Math.round(150 + lum(x, y) * 80);
      rough.data[i] = shade;
      rough.data[i + 1] = shade;
      rough.data[i + 2] = shade;
      rough.data[i + 3] = 255;
    }
  }
  normalCtx.putImageData(normal, 0, 0);
  roughCtx.putImageData(rough, 0, 0);
  return { normal: new THREE.CanvasTexture(normalCanvas), rough: new THREE.CanvasTexture(roughCanvas) };
}

function canvas(width: number, height: number) {
  const el = document.createElement("canvas");
  el.width = width;
  el.height = height;
  const ctx = el.getContext("2d");
  if (!ctx) throw new Error("canvas");
  return { el, ctx };
}

function finish(el: HTMLCanvasElement, repeatX = 1, repeatY = 1) {
  const texture = new THREE.CanvasTexture(el);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  return texture;
}

export function textTexture(lines: string[], bg: string, fg: string, width = 1024, height = 512) {
  const { el, ctx } = canvas(width, height);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 18;
  ctx.strokeRect(16, 16, width - 32, height - 32);
  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, index) => {
    ctx.font = index === 0 ? "700 92px Poppins, sans-serif" : "600 46px Jost, sans-serif";
    ctx.fillText(line, width / 2, height / 2 + (index - (lines.length - 1) / 2) * 78, width - 80);
  });
  return finish(el);
}

export function plateTexture(code: string) {
  const { el, ctx } = canvas(256, 128);
  ctx.fillStyle = "#f7f3e4";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "#121212";
  ctx.lineWidth = 10;
  ctx.strokeRect(6, 6, 244, 116);
  ctx.fillStyle = "#121212";
  ctx.font = "700 58px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(code, 128, 70);
  return finish(el);
}

export function rentPlateTexture(code: string) {
  const { el, ctx } = canvas(256, 128);
  ctx.fillStyle = "#111111";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "#f0c419";
  ctx.lineWidth = 10;
  ctx.strokeRect(6, 6, 244, 116);
  ctx.fillStyle = "#f0c419";
  ctx.font = "700 52px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(code, 128, 70);
  return finish(el);
}

export function teeTexture(name: string) {
  const { el, ctx } = canvas(1024, 1024);
  ctx.fillStyle = "#121212";
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.fillStyle = "#f6f1e6";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const words = name.split(" ");
  const size = words.length > 2 ? 92 : words.join("").length > 8 ? 118 : 148;
  ctx.font = `700 ${size}px Poppins, sans-serif`;
  words.forEach((word, index) => {
    ctx.fillText(word, 512, 512 + (index - (words.length - 1) / 2) * (size + 18), 920);
  });
  return finish(el);
}

export function signTexture(text: string) {
  return textTexture([text], "#1b7a38", "#ffffff", 1024, 280);
}

export function asphaltTexture() {
  const { el, ctx } = canvas(256, 256);
  ctx.fillStyle = "#242426";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2800; i++) {
    const shade = 22 + Math.floor(Math.random() * 48);
    ctx.fillStyle = `rgb(${shade},${shade},${shade + 4})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1.4 + Math.random(), 1.4);
  }
  ctx.strokeStyle = "rgba(12,12,12,0.42)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * 256, Math.random() * 256);
    ctx.lineTo(Math.random() * 256, Math.random() * 256);
    ctx.stroke();
  }
  const sheen = ctx.createLinearGradient(0, 0, 256, 0);
  sheen.addColorStop(0, "rgba(255,255,255,0)");
  sheen.addColorStop(0.5, "rgba(255,236,200,0.07)");
  sheen.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 256, 256);
  return finish(el, 7, 42);
}

export function sandTexture() {
  const { el, ctx } = canvas(256, 256);
  ctx.fillStyle = "#e0c48a";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "#f0d7a4" : "#c9a066";
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  ctx.fillStyle = "rgba(168, 92, 52, 0.18)";
  for (let i = 0; i < 12; i++) ctx.fillRect(Math.random() * 256, Math.random() * 256, 28, 10);
  return finish(el, 18, 18);
}

export function grassTexture() {
  const { el, ctx } = canvas(256, 256);
  ctx.fillStyle = "#3d6d38";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "#4d8444" : "#2f5a2c";
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 3);
  }
  return finish(el, 16, 16);
}

export function lateriteTexture() {
  const { el, ctx } = canvas(256, 256);
  ctx.fillStyle = "#c9845a";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "#d9a06e" : "#a86442";
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 2);
  }
  ctx.fillStyle = "rgba(90, 120, 62, 0.28)";
  for (let i = 0; i < 16; i++) ctx.fillRect(Math.random() * 256, Math.random() * 256, 22, 8);
  return finish(el, 14, 14);
}

export function facadeTexture(wall: string, shutter: string) {
  const { el, ctx } = canvas(512, 512);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = "#f7f2e8";
  ctx.fillRect(0, 0, 36, 512);
  ctx.fillRect(476, 0, 36, 512);
  ctx.fillRect(0, 0, 512, 28);
  ctx.fillRect(0, 248, 512, 16);
  const drawWindow = (x: number, y: number) => {
    ctx.fillStyle = "#f4efe4";
    ctx.beginPath();
    ctx.moveTo(x, y + 78);
    ctx.lineTo(x, y + 28);
    ctx.quadraticCurveTo(x + 36, y - 8, x + 72, y + 28);
    ctx.lineTo(x + 72, y + 78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = shutter;
    ctx.fillRect(x - 10, y + 24, 12, 56);
    ctx.fillRect(x + 70, y + 24, 12, 56);
    ctx.fillStyle = "#3d6f88";
    ctx.fillRect(x + 16, y + 34, 40, 36);
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(x + 18, y + 36, 12, 14);
  };
  drawWindow(78, 70);
  drawWindow(250, 70);
  drawWindow(78, 230);
  drawWindow(250, 230);
  ctx.fillStyle = "#5a3424";
  ctx.fillRect(206, 390, 100, 122);
  ctx.fillStyle = "#d8c7a4";
  ctx.fillRect(214, 400, 84, 18);
  ctx.fillStyle = "#c43b6a";
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.arc(40 + (i % 6) * 18, 470 - Math.floor(i / 6) * 10, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(el);
}

export function roofTexture() {
  const { el, ctx } = canvas(256, 256);
  ctx.fillStyle = "#8d3d2c";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#6e2c20";
  ctx.lineWidth = 3;
  for (let y = 0; y < 256; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    for (let x = (y / 16) % 2 === 0 ? 0 : 12; x < 256; x += 24) {
      ctx.strokeRect(x, y, 24, 16);
    }
  }
  return finish(el, 2, 2);
}

export function frondTexture() {
  const { el, ctx } = canvas(128, 256);
  const gradient = ctx.createLinearGradient(0, 0, 128, 0);
  gradient.addColorStop(0, "#1f6b32");
  gradient.addColorStop(0.5, "#3d9a45");
  gradient.addColorStop(1, "#1f6b32");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 256);
  ctx.strokeStyle = "#d7e7a4";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(64, 0);
  ctx.lineTo(64, 256);
  ctx.stroke();
  ctx.strokeStyle = "rgba(20, 70, 28, 0.45)";
  ctx.lineWidth = 1.5;
  for (let y = 8; y < 256; y += 10) {
    ctx.beginPath();
    ctx.moveTo(64, y);
    ctx.lineTo(8, y + 16);
    ctx.moveTo(64, y);
    ctx.lineTo(120, y + 16);
    ctx.stroke();
  }
  return finish(el);
}

export function fallTexture() {
  const { el, ctx } = canvas(128, 256);
  const gradient = ctx.createLinearGradient(0, 0, 128, 0);
  gradient.addColorStop(0, "rgba(180, 220, 235, 0.15)");
  gradient.addColorStop(0.5, "rgba(245, 252, 255, 0.95)");
  gradient.addColorStop(1, "rgba(180, 220, 235, 0.15)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 18; i++) {
    ctx.strokeStyle = i % 2 ? "rgba(255,255,255,0.85)" : "rgba(150, 205, 225, 0.7)";
    ctx.lineWidth = 2 + (i % 3);
    const x = 8 + i * 6.5;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 4, 80, x - 3, 160, x + 2, 256);
    ctx.stroke();
  }
  const texture = finish(el);
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function waterTexture() {
  const { el, ctx } = canvas(256, 256);
  const gradient = ctx.createLinearGradient(0, 0, 256, 256);
  gradient.addColorStop(0, "#12b7c4");
  gradient.addColorStop(0.45, "#3ad4cf");
  gradient.addColorStop(1, "#0e8eae");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 2.4;
  for (let y = 8; y < 256; y += 12) {
    ctx.beginPath();
    for (let x = 0; x <= 256; x += 8) ctx.lineTo(x, y + Math.sin(x * 0.11 + y) * 5);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  for (let i = 0; i < 28; i++) ctx.fillRect((i * 37) % 256, (i * 53) % 256, 14, 3);
  return finish(el, 6, 10);
}

export function tileTexture(base: string, fleck: string) {
  const { el, ctx } = canvas(128, 128);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = fleck;
  for (let i = 0; i < 80; i++) ctx.fillRect(Math.random() * 128, Math.random() * 128, 3, 2);
  return finish(el, 10, 10);
}
