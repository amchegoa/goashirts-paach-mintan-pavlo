import * as THREE from "three";

function canvas(width: number, height: number) {
  const el = document.createElement("canvas");
  el.width = width;
  el.height = height;
  const ctx = el.getContext("2d");
  if (!ctx) throw new Error("canvas");
  return { el, ctx };
}

export function textTexture(lines: string[], bg: string, fg: string, width = 1024, height = 512) {
  const { el, ctx } = canvas(width, height);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, index) => {
    ctx.font = index === 0 ? "700 92px Poppins, sans-serif" : "600 48px Jost, sans-serif";
    ctx.fillText(line, width / 2, height / 2 + (index - (lines.length - 1) / 2) * 78);
  });
  const texture = new THREE.CanvasTexture(el);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function plateTexture(code: string) {
  const { el, ctx } = canvas(256, 128);
  ctx.fillStyle = "#f4f1e4";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "#121212";
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 116);
  ctx.fillStyle = "#121212";
  ctx.font = "700 54px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(code, 128, 68);
  const texture = new THREE.CanvasTexture(el);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function teeTexture(name: string) {
  const { el, ctx } = canvas(512, 512);
  ctx.fillStyle = "#141414";
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = "#f4f1e8";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const words = name.split(" ");
  ctx.font = words.length > 2 ? "700 54px Poppins, sans-serif" : "700 78px Poppins, sans-serif";
  words.forEach((word, index) => {
    ctx.fillText(word, 256, 256 + (index - (words.length - 1) / 2) * 70);
  });
  const texture = new THREE.CanvasTexture(el);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function signTexture(text: string) {
  return textTexture([text], "#1f7a3a", "#ffffff", 1024, 256);
}
