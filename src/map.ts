import { CIRCUITS } from "../shared/circuits.js";
import { GOA_OUTLINE, MANDOVI, ZUARI, projectGoa } from "../shared/goa-map.js";

type Circuit = (typeof CIRCUITS)[number];

function stroke(ctx: CanvasRenderingContext2D, points: number[][], width: number, height: number, color: string, line: number) {
  ctx.beginPath();
  points.forEach(([lon, lat], index) => {
    const point = projectGoa(lon, lat, width, height, 22);
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = line;
  ctx.stroke();
}

export function drawGoaMap(canvas: HTMLCanvasElement, selected: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#d7e4ea";
  ctx.fillRect(0, 0, width, height);
  ctx.beginPath();
  GOA_OUTLINE.forEach(([lon, lat], index) => {
    const point = projectGoa(lon, lat, width, height, 22);
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.closePath();
  ctx.fillStyle = "#f4f1e8";
  ctx.fill();
  ctx.strokeStyle = "#121212";
  ctx.lineWidth = 2;
  ctx.stroke();
  stroke(ctx, MANDOVI, width, height, "#7aa0b5", 3);
  stroke(ctx, ZUARI, width, height, "#7aa0b5", 3);
  for (const circuit of CIRCUITS as Circuit[]) {
    const point = projectGoa(circuit.lon, circuit.lat, width, height, 22);
    ctx.beginPath();
    ctx.arc(point.x, point.y, circuit.id === selected ? 6 : 4, 0, Math.PI * 2);
    ctx.fillStyle = circuit.playable ? "#121212" : "#9a9a9a";
    ctx.fill();
    if (circuit.playable) {
      ctx.fillStyle = "#121212";
      ctx.font = "600 10px Jost, sans-serif";
      ctx.fillText(String(circuit.n).padStart(2, "0"), point.x + 7, point.y - 6);
    }
  }
}
