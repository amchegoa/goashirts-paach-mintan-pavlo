import { CIRCUITS } from "../shared/circuits.js";
import { GOA_OUTLINE, MANDOVI, ZUARI, projectGoa } from "../shared/goa-map.js";

export function drawFallbackMap(canvas: HTMLCanvasElement, selected: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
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
  ctx.stroke();
  for (const line of [MANDOVI, ZUARI]) {
    ctx.beginPath();
    line.forEach(([lon, lat], index) => {
      const point = projectGoa(lon, lat, width, height, 22);
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.strokeStyle = "#7aa0b5";
    ctx.stroke();
  }
  for (const circuit of CIRCUITS) {
    const point = projectGoa(circuit.lon, circuit.lat, width, height, 22);
    ctx.beginPath();
    ctx.arc(point.x, point.y, circuit.id === selected ? 6 : 4, 0, Math.PI * 2);
    ctx.fillStyle = circuit.playable ? "#121212" : "#9a9a9a";
    ctx.fill();
  }
}
