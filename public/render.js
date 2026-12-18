import { COURSE_MM, LANE_MM, generateScenery } from "/shared/sim.js";

const SCENERY = new Map();

export function createRenderer() {
  const particles = [];
  let lastT = 0;

  function burst(kind) {
    const count = kind === "spark" ? 16 : 8;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 40 + Math.random() * 160;
      particles.push({
        x: 0,
        y: 0,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 40,
        life: 0.35 + Math.random() * 0.25,
        max: 0.6,
        size: 2 + Math.random() * 3,
        color: kind === "spark" ? (i % 2 ? "#ffe08a" : "#fff") : "#e7d3b0",
        local: true,
      });
    }
  }

  function draw(ctx, w, h, view) {
    if (w < 20 || h < 20) return;
    const dt = Math.min(0.05, Math.max(0, (view.t || 0) - lastT));
    lastT = view.t || 0;
    const kick = Math.min(1, Math.max(0, ((view.speed || 170) - 172) / 176));
    const horizon = h * (0.4 - kick * 0.018);
    const nearRel = 2200;
    const bottom = h - 4;
    const scaleNear = ((1.16 + kick * 0.1) * w) / 3300;
    const playerX = ((view.laneMilli || 0) / 1000) * LANE_MM;
    const lean = ((view.targetLane || 0) * 1000 - (view.laneMilli || 0)) / 1000;

    function project(z, xMm) {
      const rel = z - view.z;
      if (rel < 1450) return null;
      const t = nearRel / rel;
      const scale = scaleNear * t;
      return {
        x: w / 2 + (xMm - playerX) * scale,
        y: horizon + (bottom - horizon) * t,
        scale,
        rel,
      };
    }

    ctx.clearRect(0, 0, w, h);
    drawSky(ctx, w, h, horizon, view);
    ctx.save();
    const shake = view.shake || 0;
    ctx.translate(Math.sin(view.t * 71) * shake, Math.cos(view.t * 57) * shake * 0.65);
    ctx.translate(w / 2, horizon + 40);
    ctx.rotate(lean * 0.03);
    ctx.translate(-w / 2, -(horizon + 40));

    drawRoad(ctx, view, project, w);
    const scenery = sceneryFor(view.seed || 1);
    const obstacles = view.ambient ? ambient(view.z) : view.obstacles || [];
    const sprites = [];
    for (const item of scenery) {
      const rel = item.z - view.z;
      if (rel < 4200 || rel > 82000) continue;
      sprites.push({ z: item.z, draw: (p) => drawScenery(ctx, p, item, view) });
    }
    for (const ob of obstacles) {
      if (ob.taken && ob.kind === "chai") continue;
      const rel = ob.z - view.z;
      if (rel < 3600 || rel > 82000) continue;
      sprites.push({ z: ob.z, flat: ob.kind === "pothole" || ob.kind === "breaker" || ob.kind === "bonus", ob });
    }
    sprites.sort((a, b) => b.z - a.z);
    for (const sprite of sprites) {
      if (sprite.flat) drawDecal(ctx, project, sprite.ob, view);
      else if (sprite.draw) {
        const p = project(sprite.z, 0);
        if (p) sprite.draw(p);
      } else drawObstacle(ctx, project, sprite.ob, view);
    }

    puff(particles, w, h, view, dt);
    drawParticles(ctx, particles, dt, w, h, false);
    drawScooter(ctx, w, h, view, lean);
    drawParticles(ctx, particles, 0, w, h, true);
    ctx.restore();

    drawSpeedLines(ctx, w, h, view);
    drawCallouts(ctx, w, h, view.callouts || []);
    if (view.flash > 0.02) {
      ctx.fillStyle = `rgba(255,244,220,${view.flash})`;
      ctx.fillRect(0, 0, w, h);
    }
    const vignette = ctx.createRadialGradient(w / 2, h * 0.45, h * 0.2, w / 2, h * 0.5, h * 0.78);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, view.clockRatio < 0.14 ? "rgba(90,16,8,0.38)" : "rgba(42,16,6,0.28)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, w, h);
    if (view.susOn) {
      ctx.fillStyle = "rgba(255, 214, 150, 0.08)";
      ctx.fillRect(0, 0, w, h);
    }
  }

  return { draw, burst };
}

function sceneryFor(seed) {
  let list = SCENERY.get(seed);
  if (!list) {
    list = generateScenery(seed);
    SCENERY.set(seed, list);
  }
  return list;
}

function ambient(z) {
  const span = 52000;
  const start = Math.floor((z - 6000) / span) * span;
  const items = [];
  for (let n = 0; n < 4; n++) {
    const origin = start + n * span;
    items.push({ kind: "cow", z: origin + 8000, lane: -1, variant: 0, sign: 0 });
    items.push({ kind: "bus", z: origin + 19000, lane: 1, variant: n % 3, sign: n % 2 });
    items.push({ kind: "dog", z: origin + 30000, lane: -1, variant: 2, sign: 0 });
    items.push({ kind: "ped", z: origin + 34000, lane: 1, variant: 1, sign: 0 });
    items.push({ kind: "wedding", z: origin + 43000, lane: -1, variant: 0, sign: 0 });
  }
  return items;
}

function drawSky(ctx, w, h, horizon, view) {
  const sky = ctx.createLinearGradient(0, 0, 0, horizon + 20);
  sky.addColorStop(0, "#1a2744");
  sky.addColorStop(0.32, "#5a3a68");
  sky.addColorStop(0.62, "#e36b3a");
  sky.addColorStop(0.84, "#ffb15a");
  sky.addColorStop(1, "#ffe3ae");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const sunX = w * 0.73 + Math.sin(view.t * 0.05) * 6;
  const sunY = horizon - Math.min(70, h * 0.08);
  const sunR = Math.max(28, Math.min(w, h) * 0.055);
  const glow = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 3.2);
  glow.addColorStop(0, "rgba(255,236,190,0.95)");
  glow.addColorStop(0.35, "rgba(255,170,70,0.45)");
  glow.addColorStop(1, "rgba(255,120,40,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR * 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff4d2";
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.18)";
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 280 + view.t * 8) % (w + 200)) - 100;
    const cy = horizon * (0.18 + (i % 3) * 0.12);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 70 + i * 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const parallax = (view.laneMilli || 0) * -0.02;
  ctx.fillStyle = "#4d3948";
  ctx.beginPath();
  ctx.moveTo(0, horizon + 8);
  for (let x = 0; x <= w; x += 40) {
    const hill = Math.sin((x + parallax) * 0.01) * 18 + Math.sin((x + parallax) * 0.023) * 10;
    ctx.lineTo(x, horizon - 36 - hill);
  }
  ctx.lineTo(w, horizon + 8);
  ctx.fill();
  ctx.fillStyle = "#6a4038";
  ctx.beginPath();
  ctx.moveTo(0, horizon + 12);
  for (let x = 0; x <= w; x += 30) {
    const hill = Math.sin((x + parallax * 1.4) * 0.018) * 12;
    ctx.lineTo(x, horizon - 8 - hill);
  }
  ctx.lineTo(w, horizon + 12);
  ctx.fill();

  ctx.fillStyle = "#1e7480";
  ctx.fillRect(0, horizon - 4, w, 16);
  ctx.fillStyle = "rgba(255,236,190,0.45)";
  const glint = (view.t * 40) % (w + 80);
  ctx.fillRect(glint - 40, horizon + 1, 36, 3);

  ctx.strokeStyle = "rgba(40,20,20,0.55)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i++) {
    const bx = ((i * 190 + 40 + view.t * 14) % (w + 40)) - 20;
    const by = horizon * 0.22 + i * 14;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + 7, by - 5);
    ctx.lineTo(bx + 14, by);
    ctx.stroke();
  }
}

function drawRoad(ctx, view, project, w) {
  let rel = 78000;
  while (rel > 1600) {
    const step = rel > 26000 ? 1900 : rel > 9000 ? 880 : 440;
    const far = rel;
    const near = Math.max(1600, rel - step);
    const zFar = view.z + far;
    const zNear = view.z + near;
    const sand = zNear > COURSE_MM - 30000;
    const stripe = Math.floor(zNear / 3000) % 2 === 0;
    paintQuad(ctx, project, zFar, zNear, -6200, 6200, sand ? (stripe ? "#e4d2a0" : "#dcc89a") : stripe ? "#7f9a4e" : "#749348");
    paintQuad(ctx, project, zFar, zNear, -2500, 2500, sand ? (stripe ? "#efd7a4" : "#e6cc96") : stripe ? "#c45c2c" : "#b65228");
    paintQuad(ctx, project, zFar, zNear, -1650, 1650, sand ? (stripe ? "#f0ddb0" : "#e6d09a") : stripe ? "#3d3d3d" : "#333333");
    if (!sand && stripe) {
      paintQuad(ctx, project, zFar, zNear - step * 0.45, -590, -500, "#f4f4f4");
      paintQuad(ctx, project, zFar, zNear - step * 0.45, 500, 590, "#f4f4f4");
    }
    paintQuad(ctx, project, zFar, zNear, -1680, -1600, sand ? "#fff6df" : "#f2f2f2");
    paintQuad(ctx, project, zFar, zNear, 1600, 1680, sand ? "#fff6df" : "#f2f2f2");
    rel = near;
  }
  if (w < 0) return;
}

function paintQuad(ctx, project, zFar, zNear, x0, x1, color) {
  const a = project(zFar, x0);
  const b = project(zFar, x1);
  const c = project(zNear, x1);
  const d = project(zNear, x0);
  if (!a || !b || !c || !d) return;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.lineTo(c.x, c.y);
  ctx.lineTo(d.x, d.y);
  ctx.closePath();
  ctx.fill();
}

function drawDecal(ctx, project, ob, view) {
  const depth = ob.kind === "breaker" ? 900 : ob.kind === "bonus" ? 700 : 1300;
  const width = ob.kind === "breaker" ? 3000 : ob.kind === "bonus" ? 780 : 760;
  const x = ob.kind === "breaker" ? 0 : ob.lane * LANE_MM;
  const far = project(ob.z + depth / 2, x);
  const near = project(ob.z - depth / 2, x);
  if (!far || !near) return;
  const rw = width * far.scale;
  const y = (far.y + near.y) / 2;
  const h = Math.max(3, near.y - far.y);
  ctx.save();
  if (ob.kind === "pothole") {
    ctx.fillStyle = "#1a1a1a";
    ctx.beginPath();
    ctx.ellipse(far.x, y, rw / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#6d645c";
    ctx.lineWidth = Math.max(1, far.scale * 80);
    ctx.stroke();
  } else if (ob.kind === "breaker") {
    const bands = 5;
    for (let i = 0; i < bands; i++) {
      ctx.fillStyle = i % 2 ? "#111" : "#f2c200";
      ctx.fillRect(far.x - rw / 2, far.y + (h * i) / bands, rw, h / bands + 0.5);
    }
  } else {
    ctx.strokeStyle = "#ff8a1e";
    ctx.lineWidth = Math.max(2, far.scale * 120);
    ctx.beginPath();
    ctx.ellipse(far.x, y, rw / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 186, 70, 0.35)";
    ctx.fill();
  }
  ctx.restore();
  if (view) return;
}

function drawObstacle(ctx, project, ob, view) {
  let xMm = ob.lane * LANE_MM;
  if (ob.nudged) {
    const k = Math.min(1, ((view.frame || 0) - (ob.nudgeFrame || 0)) / 14);
    xMm += (ob.nudgeDir || 1) * 980 * Math.max(0.2, k);
  }
  const p = project(ob.z, xMm);
  if (!p || p.scale < 0.007) return;
  const sway = Math.sin(view.t * 2 + ob.z * 0.0002);
  if (ob.kind === "cow") drawCow(ctx, p, ob.variant || 0, sway);
  else if (ob.kind === "dog") drawDog(ctx, p, ob.variant || 0, sway);
  else if (ob.kind === "ped") drawPed(ctx, p, ob.variant || 0, view.t);
  else if (ob.kind === "traffic") drawTraffic(ctx, p, ob.variant || 0);
  else if (ob.kind === "bus") drawBus(ctx, p, ob);
  else if (ob.kind === "wedding") drawWedding(ctx, p, view.t);
  else if (ob.kind === "chai") drawChai(ctx, p, view.t, ob.z);
  else if (ob.kind === "post") drawPost(ctx, p);
}

function drawScenery(ctx, foot, item, view) {
  const p = { ...foot, x: foot.x + item.x * foot.scale, scale: foot.scale };
  if (p.scale < 0.006) return;
  const sway = Math.sin(view.t * 1.35 + item.z * 0.00015);
  if (item.kind === "palm") drawPalm(ctx, p.x, p.y, p.scale, sway);
  else if (item.kind === "wall") drawWall(ctx, p, item.v, sway);
  else if (item.kind === "house") drawHouse(ctx, p, item.v);
  else if (item.kind === "chapel") drawChapel(ctx, p);
  else if (item.kind === "bush") drawBush(ctx, p, sway);
  else if (item.kind === "shack") drawShack(ctx, p, view.t);
  else if (item.kind === "friend") drawFriend(ctx, p, view.t);
  else if (item.kind === "umbrella") drawUmbrella(ctx, p, item.v);
  else if (item.kind === "gantry") drawGantry(ctx, p);
}

function fitText(ctx, text, maxWidth, size, color) {
  let next = Math.max(8, size);
  ctx.textAlign = "center";
  ctx.fillStyle = color;
  ctx.font = `700 ${next}px Poppins, sans-serif`;
  while (next > 8 && ctx.measureText(text).width > maxWidth) {
    next -= 1;
    ctx.font = `700 ${next}px Poppins, sans-serif`;
  }
}

function shadow(ctx, x, y, rx, ry) {
  ctx.fillStyle = "rgba(40, 20, 10, 0.22)";
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPalm(ctx, x, y, s, sway) {
  const h = 8200 * s;
  if (h < 12) return;
  shadow(ctx, x, y, 420 * s, 110 * s);
  const tx = x + sway * 700 * s;
  const ty = y - h;
  ctx.strokeStyle = "#5c3a22";
  ctx.lineWidth = Math.max(2, 220 * s);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + sway * 180 * s, y - h * 0.55, tx, ty);
  ctx.stroke();
  ctx.strokeStyle = "#8a5a32";
  ctx.lineWidth = Math.max(1, 70 * s);
  ctx.beginPath();
  ctx.moveTo(x + 40 * s, y - h * 0.15);
  ctx.quadraticCurveTo(x + sway * 200 * s, y - h * 0.5, tx, ty + 20 * s);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI + 0.15 + i * ((Math.PI - 0.3) / 8);
    const droop = 0.55 + (i % 3) * 0.08;
    const len = h * (0.42 + (i % 2) * 0.06);
    const tipX = tx + Math.cos(a) * len;
    const tipY = ty + Math.sin(a) * len * 0.35 + len * droop * 0.55;
    const midX = tx + Math.cos(a) * len * 0.45;
    const midY = ty - h * 0.04 + Math.sin(a) * len * 0.05;
    ctx.fillStyle = i % 2 ? "#1f7a3a" : "#39a35a";
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(midX, midY, tipX, tipY);
    ctx.quadraticCurveTo(midX + Math.sin(a) * 80 * s, midY + 40 * s, tx, ty + 30 * s);
    ctx.fill();
  }
  ctx.fillStyle = "#6a4324";
  for (const [ox, oy] of [[-90, 40], [10, 70], [100, 30]]) {
    ctx.beginPath();
    ctx.ellipse(tx + ox * s, ty + oy * s, 70 * s, 90 * s, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWall(ctx, p, variant, sway) {
  const s = p.scale;
  const width = 2600 * s;
  const height = 1500 * s;
  shadow(ctx, p.x, p.y, width * 0.45, 80 * s);
  ctx.fillStyle = variant % 2 ? "#b85028" : "#c4622d";
  ctx.fillRect(p.x - width / 2, p.y - height, width, height);
  ctx.strokeStyle = "rgba(80, 24, 10, 0.35)";
  ctx.lineWidth = Math.max(1, 18 * s);
  for (let row = 0; row < 4; row++) {
    const y = p.y - height + (row * height) / 4;
    ctx.beginPath();
    ctx.moveTo(p.x - width / 2, y);
    ctx.lineTo(p.x + width / 2, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#8d3e22";
  ctx.fillRect(p.x - width / 2, p.y - height - 40 * s, width, 40 * s);
  if (variant % 2 === 0) {
    ctx.fillStyle = "#d43d78";
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(p.x - width * 0.3 + i * width * 0.15, p.y - height - 10 * s + Math.sin(sway + i) * 8 * s, 70 * s, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (height > 22) {
    const label = variant % 4 === 1 ? "SUSEGAD" : "GOEMKAR";
    fitText(ctx, label, width * 0.82, Math.floor(height * 0.2), "#f6f1e7");
    ctx.fillText(label, p.x, p.y - height * 0.42);
  }
}

function drawHouse(ctx, p, variant) {
  const s = p.scale;
  const width = 2800 * s;
  const height = 2200 * s;
  shadow(ctx, p.x, p.y, width * 0.42, 90 * s);
  ctx.fillStyle = "#f7f3ea";
  ctx.fillRect(p.x - width / 2, p.y - height, width, height);
  ctx.fillStyle = variant % 2 ? "#a33b24" : "#c4552e";
  ctx.beginPath();
  ctx.moveTo(p.x - width * 0.62, p.y - height);
  ctx.lineTo(p.x, p.y - height - height * 0.42);
  ctx.lineTo(p.x + width * 0.62, p.y - height);
  ctx.fill();
  ctx.fillStyle = "#9fd0d8";
  ctx.fillRect(p.x - width * 0.28, p.y - height * 0.72, width * 0.22, height * 0.28);
  ctx.fillStyle = "#6b3a24";
  ctx.fillRect(p.x + width * 0.08, p.y - height * 0.42, width * 0.18, height * 0.42);
  ctx.fillStyle = variant % 3 === 0 ? "#f0c24a" : "#f7f3ea";
  ctx.fillRect(p.x - width * 0.55, p.y - height * 0.28, width * 0.18, height * 0.1);
}

function drawChapel(ctx, p) {
  const s = p.scale;
  const width = 1800 * s;
  const height = 2800 * s;
  shadow(ctx, p.x, p.y, width * 0.4, 80 * s);
  ctx.fillStyle = "#f7f4ee";
  ctx.beginPath();
  ctx.moveTo(p.x - width / 2, p.y);
  ctx.lineTo(p.x - width / 2, p.y - height * 0.72);
  ctx.quadraticCurveTo(p.x, p.y - height * 1.05, p.x + width / 2, p.y - height * 0.72);
  ctx.lineTo(p.x + width / 2, p.y);
  ctx.fill();
  ctx.fillStyle = "#121212";
  ctx.fillRect(p.x - Math.max(1, 18 * s), p.y - height * 1.12, Math.max(2, 36 * s), height * 0.16);
  ctx.fillRect(p.x - width * 0.12, p.y - height * 1.08, width * 0.24, Math.max(2, 28 * s));
  ctx.fillStyle = "#7eb8c4";
  ctx.beginPath();
  ctx.arc(p.x, p.y - height * 0.62, width * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6b3a24";
  ctx.fillRect(p.x - width * 0.12, p.y - height * 0.28, width * 0.24, height * 0.28);
}

function drawBush(ctx, p, sway) {
  const s = p.scale;
  shadow(ctx, p.x, p.y, 700 * s, 80 * s);
  ctx.fillStyle = "#2f7a3e";
  ctx.beginPath();
  ctx.arc(p.x, p.y - 500 * s, 700 * s, 0, Math.PI * 2);
  ctx.arc(p.x + 400 * s, p.y - 360 * s, 480 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d43d78";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(p.x - 300 * s + i * 220 * s, p.y - 700 * s + Math.sin(sway + i) * 40 * s, 90 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawShack(ctx, p, t) {
  const s = p.scale;
  const w = 3600 * s;
  const h = 2400 * s;
  shadow(ctx, p.x, p.y, w * 0.4, 100 * s);
  ctx.fillStyle = "#c4552e";
  ctx.beginPath();
  ctx.moveTo(p.x - w * 0.7, p.y - h * 0.55);
  ctx.lineTo(p.x, p.y - h * 1.15);
  ctx.lineTo(p.x + w * 0.7, p.y - h * 0.55);
  ctx.fill();
  ctx.strokeStyle = "#6b4324";
  ctx.lineWidth = Math.max(2, 70 * s);
  ctx.beginPath();
  ctx.moveTo(p.x - w * 0.42, p.y);
  ctx.lineTo(p.x - w * 0.42, p.y - h * 0.7);
  ctx.moveTo(p.x + w * 0.42, p.y);
  ctx.lineTo(p.x + w * 0.42, p.y - h * 0.7);
  ctx.stroke();
  ctx.fillStyle = "#f4e2b0";
  ctx.fillRect(p.x - w * 0.36, p.y - h * 0.48, w * 0.72, h * 0.16);
  if (h > 30) {
    ctx.fillStyle = "#121212";
    ctx.font = `700 ${Math.floor(h * 0.16)}px Poppins, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("PAVLO", p.x, p.y - h * 0.78);
  }
  for (let i = 0; i < 8; i++) {
    const lx = p.x - w * 0.48 + i * w * 0.14;
    const ly = p.y - h * 0.62 + Math.sin(i + t * 3) * 10 * s;
    ctx.fillStyle = i % 2 ? "#ffd36a" : "#fff";
    ctx.beginPath();
    ctx.arc(lx, ly, Math.max(1.5, 40 * s), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFriend(ctx, p, t) {
  const s = p.scale;
  const h = 1700 * s;
  shadow(ctx, p.x, p.y, 280 * s, 70 * s);
  ctx.fillStyle = "#f0c9a0";
  ctx.fillRect(p.x - 180 * s, p.y - h, 360 * s, h * 0.62);
  ctx.fillStyle = "#121212";
  ctx.fillRect(p.x - 200 * s, p.y - h * 0.72, 400 * s, h * 0.34);
  ctx.fillStyle = "#fff";
  if (h > 36) {
    ctx.font = `700 ${Math.floor(h * 0.1)}px Poppins, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("PATRAO", p.x, p.y - h * 0.5);
  }
  ctx.strokeStyle = "#f0c9a0";
  ctx.lineWidth = Math.max(2, 70 * s);
  ctx.beginPath();
  const wave = Math.sin(t * 7) * 0.6;
  ctx.moveTo(p.x + 180 * s, p.y - h * 0.62);
  ctx.lineTo(p.x + 420 * s, p.y - h * (0.9 + wave * 0.08));
  ctx.stroke();
  ctx.fillStyle = "#2a211c";
  ctx.beginPath();
  ctx.arc(p.x, p.y - h * 0.86, 170 * s, 0, Math.PI * 2);
  ctx.fill();
}

function drawUmbrella(ctx, p, variant) {
  const s = p.scale;
  shadow(ctx, p.x, p.y, 500 * s, 70 * s);
  ctx.strokeStyle = "#6b4324";
  ctx.lineWidth = Math.max(1.5, 40 * s);
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x, p.y - 1500 * s);
  ctx.stroke();
  ctx.fillStyle = variant ? "#d23b4a" : "#1f6f86";
  ctx.beginPath();
  ctx.arc(p.x, p.y - 1500 * s, 700 * s, Math.PI, 0);
  ctx.fill();
}

function drawGantry(ctx, p) {
  const s = p.scale;
  const half = 1800 * s;
  ctx.strokeStyle = "#f4f1ea";
  ctx.lineWidth = Math.max(2, 80 * s);
  ctx.beginPath();
  ctx.moveTo(p.x - half, p.y);
  ctx.lineTo(p.x - half, p.y - 2200 * s);
  ctx.lineTo(p.x + half, p.y - 2200 * s);
  ctx.lineTo(p.x + half, p.y);
  ctx.stroke();
  if (2200 * s > 24) {
    ctx.fillStyle = "#121212";
    ctx.fillRect(p.x - half, p.y - 2500 * s, half * 2, 420 * s);
    ctx.fillStyle = "#fff";
    ctx.font = `700 ${Math.floor(260 * s)}px Poppins, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("PAVLO", p.x, p.y - 2200 * s);
  }
}

function drawCow(ctx, p, variant, sway) {
  const s = p.scale;
  const body = 1500 * s;
  shadow(ctx, p.x, p.y, 780 * s, 90 * s);
  ctx.fillStyle = "#3a2a22";
  for (const ox of [-420, -140, 180, 420]) {
    ctx.fillRect(p.x + ox * s, p.y - body * 0.34, 70 * s, body * 0.34);
  }
  ctx.fillStyle = variant % 2 ? "#f3ecdf" : "#e7dcc8";
  ctx.strokeStyle = "#5c4636";
  ctx.lineWidth = Math.max(1.5, 28 * s);
  ctx.beginPath();
  ctx.ellipse(p.x + 40 * s, p.y - body * 0.62, 700 * s, body * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = variant % 2 ? "#d9d0c2" : "#c9bba6";
  ctx.beginPath();
  ctx.ellipse(p.x + 180 * s, p.y - body * 0.95, 280 * s, 160 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = variant % 2 ? "#f7f3ea" : "#efe4d2";
  ctx.beginPath();
  ctx.ellipse(p.x - 520 * s, p.y - body * 0.78, 250 * s, 180 * s, sway * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2a211c";
  ctx.beginPath();
  ctx.arc(p.x - 680 * s, p.y - body * 0.82, 22 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#5c4636";
  ctx.lineWidth = Math.max(1.5, 22 * s);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(p.x - 640 * s, p.y - body * 0.95);
  ctx.quadraticCurveTo(p.x - 760 * s, p.y - body * 1.25, p.x - 600 * s, p.y - body * 1.05);
  ctx.moveTo(p.x - 500 * s, p.y - body * 0.98);
  ctx.quadraticCurveTo(p.x - 420 * s, p.y - body * 1.28, p.x - 520 * s, p.y - body * 1.02);
  ctx.stroke();
  ctx.strokeStyle = "#2a211c";
  ctx.beginPath();
  ctx.moveTo(p.x + 640 * s, p.y - body * 0.7);
  ctx.quadraticCurveTo(p.x + 860 * s, p.y - body * (0.95 + sway * 0.08), p.x + 720 * s, p.y - body * 0.4);
  ctx.stroke();
  ctx.fillStyle = "#6b5344";
  ctx.beginPath();
  ctx.ellipse(p.x + 80 * s, p.y - body * 0.72, 90 * s, 50 * s, 0.4, 0, Math.PI * 2);
  ctx.ellipse(p.x + 260 * s, p.y - body * 0.5, 70 * s, 40 * s, -0.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawDog(ctx, p, variant, sway) {
  const s = p.scale;
  const h = 700 * s;
  const colors = ["#c4894a", "#6b4a2e", "#1d1a17", "#e6d3b0"];
  shadow(ctx, p.x, p.y, 360 * s, 50 * s);
  ctx.fillStyle = colors[variant % colors.length];
  ctx.beginPath();
  ctx.ellipse(p.x, p.y - h * 0.45, 280 * s, h * 0.38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(p.x - 220 * s, p.y - h * 0.7, 120 * s, 100 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ctx.fillStyle;
  ctx.lineWidth = Math.max(2, 40 * s);
  ctx.beginPath();
  ctx.moveTo(p.x + 220 * s, p.y - h * 0.55);
  ctx.quadraticCurveTo(p.x + 420 * s, p.y - h * (0.9 + sway * 0.1), p.x + 300 * s, p.y - h * 0.3);
  ctx.stroke();
}

function drawPed(ctx, p, variant, t) {
  const s = p.scale;
  const h = 1700 * s;
  const step = Math.sin(t * 8 + p.rel) * 40 * s;
  shadow(ctx, p.x, p.y, 220 * s, 50 * s);
  ctx.fillStyle = variant % 2 ? "#f4f1ea" : "#d23b4a";
  ctx.fillRect(p.x - 160 * s, p.y - h * 0.62, 320 * s, h * 0.4);
  ctx.fillStyle = "#2a211c";
  ctx.fillRect(p.x - 150 * s, p.y - h * 0.28, 90 * s, h * 0.28 + step);
  ctx.fillRect(p.x + 50 * s, p.y - h * 0.28, 90 * s, h * 0.28 - step);
  ctx.fillStyle = "#e0b48a";
  ctx.beginPath();
  ctx.arc(p.x, p.y - h * 0.78, 130 * s, 0, Math.PI * 2);
  ctx.fill();
}

function drawTraffic(ctx, p, variant) {
  const s = p.scale;
  const colors = ["#c23b2e", "#1d1a17", "#f2c14b", "#1f6f86"];
  shadow(ctx, p.x, p.y, 420 * s, 60 * s);
  ctx.fillStyle = "#222";
  ctx.beginPath();
  ctx.ellipse(p.x - 180 * s, p.y - 80 * s, 110 * s, 70 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(p.x + 200 * s, p.y - 80 * s, 110 * s, 70 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = colors[variant % colors.length];
  ctx.fillRect(p.x - 250 * s, p.y - 520 * s, 500 * s, 360 * s);
  ctx.fillStyle = "#d9dde2";
  ctx.fillRect(p.x - 180 * s, p.y - 700 * s, 360 * s, 180 * s);
}

function drawBus(ctx, p, ob) {
  const s = p.scale;
  const w = 2100 * s;
  const h = 2800 * s;
  const palettes = [
    ["#f2c14b", "#c23b2e"],
    ["#f7f4ee", "#1f6f86"],
    ["#d23b4a", "#f2c14b"],
  ];
  const [body, stripe] = palettes[(ob.variant || 0) % palettes.length];
  shadow(ctx, p.x, p.y, w * 0.42, 90 * s);
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.ellipse(p.x - w * 0.28, p.y - 40 * s, 180 * s, 110 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(p.x + w * 0.28, p.y - 40 * s, 180 * s, 110 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = body;
  ctx.fillRect(p.x - w / 2, p.y - h, w, h * 0.92);
  ctx.fillStyle = stripe;
  ctx.fillRect(p.x - w / 2, p.y - h * 0.58, w, h * 0.12);
  ctx.fillStyle = "#d7e4ea";
  ctx.fillRect(p.x - w * 0.36, p.y - h * 0.9, w * 0.72, h * 0.22);
  if (h > 28) {
    ctx.fillStyle = "#111";
    ctx.fillRect(p.x - w * 0.46, p.y - h * 0.48, w * 0.92, h * 0.14);
    const label = ob.sign ? "100% CONSPERENCY" : "DIRECT PONJE";
    fitText(ctx, label, w * 0.84, Math.floor(h * 0.08), "#f6f1e7");
    ctx.fillText(label, p.x, p.y - h * 0.38);
  }
  ctx.fillStyle = "#c23b2e";
  ctx.fillRect(p.x - w * 0.42, p.y - h * 0.18, w * 0.12, h * 0.08);
  ctx.fillRect(p.x + w * 0.3, p.y - h * 0.18, w * 0.12, h * 0.08);
}

function drawWedding(ctx, p, t) {
  const s = p.scale;
  const shirts = ["#d23b4a", "#f2c14b", "#f7f4ee", "#1f6f86", "#c45c2c"];
  shadow(ctx, p.x, p.y, 1100 * s, 80 * s);
  ctx.strokeStyle = "#e36b3a";
  ctx.lineWidth = Math.max(2, 28 * s);
  ctx.beginPath();
  ctx.moveTo(p.x - 860 * s, p.y - 1500 * s);
  ctx.quadraticCurveTo(p.x, p.y - 1760 * s, p.x + 860 * s, p.y - 1500 * s);
  ctx.stroke();
  for (let i = -2; i <= 2; i++) {
    const ox = i * 380 * s;
    const bob = Math.sin(t * 6 + i) * 24 * s;
    const ground = p.y + bob;
    ctx.fillStyle = "#2a211c";
    ctx.fillRect(p.x + ox - 70 * s, ground - 280 * s, 46 * s, 280 * s);
    ctx.fillRect(p.x + ox + 24 * s, ground - 280 * s, 46 * s, 280 * s);
    ctx.fillStyle = shirts[i + 2];
    ctx.beginPath();
    ctx.roundRect(p.x + ox - 110 * s, ground - 760 * s, 220 * s, 460 * s, 40 * s);
    ctx.fill();
    ctx.strokeStyle = "#e0b48a";
    ctx.lineWidth = Math.max(2, 36 * s);
    ctx.beginPath();
    ctx.moveTo(p.x + ox - 90 * s, ground - 700 * s);
    ctx.lineTo(p.x + ox - 180 * s, ground - 520 * s);
    ctx.moveTo(p.x + ox + 90 * s, ground - 700 * s);
    ctx.lineTo(p.x + ox + 190 * s, ground - 980 * s);
    ctx.stroke();
    ctx.fillStyle = "#f2c14b";
    ctx.beginPath();
    ctx.moveTo(p.x + ox + 170 * s, ground - 980 * s);
    ctx.lineTo(p.x + ox + 250 * s, ground - 1040 * s);
    ctx.lineTo(p.x + ox + 150 * s, ground - 900 * s);
    ctx.fill();
    ctx.fillStyle = "#e0b48a";
    ctx.beginPath();
    ctx.arc(p.x + ox, ground - 860 * s, 78 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2a211c";
    ctx.beginPath();
    ctx.arc(p.x + ox, ground - 900 * s, 80 * s, Math.PI, 0);
    ctx.fill();
  }
}

function drawChai(ctx, p, t, z) {
  const s = p.scale;
  const bob = Math.sin(t * 5 + z * 0.001) * 180 * s;
  const y = p.y - 900 * s + bob;
  shadow(ctx, p.x, p.y, 180 * s, 40 * s);
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  roundCup(ctx, p.x, y, 220 * s, 280 * s);
  ctx.fillStyle = "#c47a32";
  ctx.fillRect(p.x - 150 * s, y - 40 * s, 300 * s, 90 * s);
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = Math.max(1, 16 * s);
  ctx.beginPath();
  ctx.moveTo(p.x - 40 * s, y - 160 * s);
  ctx.quadraticCurveTo(p.x, y - 280 * s, p.x + 30 * s, y - 180 * s);
  ctx.stroke();
}

function roundCup(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y - h);
  ctx.lineTo(x + w / 2, y - h);
  ctx.lineTo(x + w * 0.38, y);
  ctx.lineTo(x - w * 0.38, y);
  ctx.closePath();
  ctx.fill();
}

function drawPost(ctx, p) {
  const s = p.scale;
  const h = 2600 * s;
  shadow(ctx, p.x, p.y, 120 * s, 40 * s);
  const bands = 8;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = i % 2 ? "#f2c14b" : "#121212";
    ctx.fillRect(p.x - 70 * s, p.y - h + (h * i) / bands, 140 * s, h / bands + 1);
  }
}

function drawScooter(ctx, w, h, view, lean) {
  const s = Math.max(112, Math.min(210, h * 0.22));
  const crash = view.state === "falya" && view.reason === "crash" ? Math.min(1, view.crashAge || 0) : 0;
  const lift = Math.min(108, Math.max(72, h * 0.13));
  ctx.save();
  ctx.translate(w / 2 + lean * 16, h - lift);
  ctx.rotate(lean * 0.22 + crash * 0.7);
  ctx.translate(crash * s * 0.2, -crash * s * 0.05);
  ctx.fillStyle = "rgba(20,10,6,0.28)";
  ctx.beginPath();
  ctx.ellipse(0, -8, s * 0.42, s * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.ellipse(-s * 0.22, -s * 0.12, s * 0.13, s * 0.09, 0, 0, Math.PI * 2);
  ctx.ellipse(s * 0.24, -s * 0.12, s * 0.13, s * 0.09, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c23b2e";
  ctx.beginPath();
  ctx.moveTo(-s * 0.28, -s * 0.18);
  ctx.lineTo(s * 0.3, -s * 0.18);
  ctx.lineTo(s * 0.22, -s * 0.55);
  ctx.lineTo(-s * 0.2, -s * 0.55);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#f4f1ea";
  ctx.fillRect(-s * 0.12, -s * 0.34, s * 0.22, s * 0.08);
  ctx.fillStyle = "#111";
  ctx.font = `700 ${Math.floor(s * 0.06)}px Poppins, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("GA 01", -s * 0.01, -s * 0.285);
  ctx.fillStyle = view.boost > 0 ? "#ffd36a" : "#8d1d16";
  ctx.fillRect(-s * 0.24, -s * 0.3, s * 0.06, s * 0.05);
  ctx.fillRect(s * 0.18, -s * 0.3, s * 0.06, s * 0.05);
  ctx.strokeStyle = "#cfd4d8";
  ctx.lineWidth = Math.max(2, s * 0.025);
  ctx.beginPath();
  ctx.moveTo(-s * 0.18, -s * 0.5);
  ctx.lineTo(-s * 0.34, -s * 0.62);
  ctx.moveTo(s * 0.18, -s * 0.5);
  ctx.lineTo(s * 0.34, -s * 0.62);
  ctx.stroke();
  ctx.fillStyle = "#e7b892";
  ctx.fillRect(-s * 0.16, -s * 0.78, s * 0.32, s * 0.18);
  ctx.fillStyle = "#121212";
  ctx.fillRect(-s * 0.2, -s * 0.7, s * 0.4, s * 0.2);
  if (s > 130) {
    ctx.fillStyle = "#fff";
    ctx.font = `700 ${Math.floor(s * 0.055)}px Poppins, sans-serif`;
    ctx.fillText("PATRAO", 0, -s * 0.575);
  }
  ctx.fillStyle = "#2a211c";
  ctx.beginPath();
  ctx.arc(0, -s * 0.9, s * 0.11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function puff(particles, w, h, view, dt) {
  if (dt <= 0 || view.state === "falya") return;
  const speed = view.speed || 0;
  if (speed < 30) return;
  const lift = Math.min(108, Math.max(72, h * 0.13));
  particles.push({
    x: w / 2 - 18,
    y: h - lift - 16,
    vx: -20 - Math.random() * 30,
    vy: -10 - Math.random() * 20,
    life: 0.35,
    max: 0.35,
    size: 4 + Math.random() * 4,
    color: view.boost > 0 ? "rgba(255,210,120,0.8)" : "rgba(90,80,70,0.45)",
    local: false,
  });
  if (particles.length > 180) particles.splice(0, particles.length - 180);
}

function drawParticles(ctx, particles, dt, w, h, localOnly) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const particle = particles[i];
    if (Boolean(particle.local) !== localOnly && dt === 0) continue;
    if (dt > 0) {
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 20 * dt;
      if (particle.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
    }
    if (Boolean(particle.local) !== localOnly) continue;
    const x = particle.local ? w / 2 + particle.x : particle.x;
    const y = particle.local ? h * 0.62 + particle.y : particle.y;
    ctx.globalAlpha = Math.max(0, particle.life / particle.max);
    ctx.fillStyle = particle.color;
    ctx.fillRect(x, y, particle.size, particle.size);
    ctx.globalAlpha = 1;
  }
}

function drawSpeedLines(ctx, w, h, view) {
  const kick = view.boost > 0 ? 1 : Math.max(0, ((view.speed || 0) - 240) / 140);
  if (kick < 0.15 || view.state === "falya") return;
  ctx.save();
  ctx.strokeStyle = view.boost > 0 ? "rgba(255, 220, 140, 0.55)" : "rgba(255,255,255,0.28)";
  ctx.lineWidth = 2;
  const count = view.boost > 0 ? 10 : 6;
  for (let i = 0; i < count; i++) {
    const side = i % 2 ? 1 : -1;
    const x = w * (0.5 + side * (0.18 + (i % 5) * 0.06));
    const y = h * (0.42 + ((i * 47 + Math.floor(view.t * 18)) % 40) / 100);
    const len = (18 + (i % 4) * 10) * kick;
    ctx.globalAlpha = 0.35 + kick * 0.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + side * 4, y + len);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCallouts(ctx, w, h, callouts) {
  let y = h * 0.3;
  const list = callouts.slice(-3);
  for (const callout of list) {
    const life = callout.life / callout.max;
    ctx.save();
    ctx.translate(w / 2, y);
    ctx.globalAlpha = Math.max(0, Math.min(1, life * 1.6));
    ctx.scale(1 + (1 - life) * 0.18, 1 + (1 - life) * 0.18);
    const size = callout.text.length > 14 ? Math.min(28, w * 0.055) : Math.min(46, w * 0.09);
    ctx.font = `700 ${size}px Poppins, sans-serif`;
    ctx.textAlign = "center";
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#121212";
    ctx.fillStyle = callout.k === "near" && callout.text.startsWith("Z") ? "#ffb15a" : "#ffffff";
    ctx.strokeText(callout.text, 0, 0);
    ctx.fillText(callout.text, 0, 0);
    if (callout.sub) {
      ctx.font = `700 ${Math.floor(size * 0.55)}px Poppins, sans-serif`;
      ctx.strokeText(callout.sub, 0, size * 0.8);
      ctx.fillText(callout.sub, 0, size * 0.8);
    }
    ctx.restore();
    y += size + 18;
  }
}
