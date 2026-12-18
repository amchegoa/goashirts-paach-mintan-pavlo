import { COURSE_MM, LANE_MM, generateScenery, zoneAt } from "/shared/sim.js";

const SCENERY = new Map();
const ADS = ["goashirts.com", "PATRAO", "SUSEGAD", "GOEMKAR", "PAACH MINTAN PAVLO", "BHIVPACHI GARAJ NA"];
const HOUSES = [
  { wall: "#e2b15a", trim: "#f6efe2", roof: "#b55232", tile: "#8d3b24", door: "#3d6f8c" },
  { wall: "#c45c3a", trim: "#f3e6d4", roof: "#8e3d28", tile: "#6e2c1c", door: "#2f4d6d" },
  { wall: "#3d5f8a", trim: "#f4efe6", roof: "#a34830", tile: "#7a3222", door: "#d7c4a4" },
  { wall: "#f3efe4", trim: "#d9c7a4", roof: "#c46238", tile: "#8f4328", door: "#3f6d62" },
  { wall: "#d9844a", trim: "#fff6ea", roof: "#9a4030", tile: "#733022", door: "#2c5870" },
  { wall: "#efe2c4", trim: "#c9844e", roof: "#b14a32", tile: "#823624", door: "#4a3a62" },
];

export function createRenderer() {
  const particles = [];
  let lastT = 0;

  function burst(kind) {
    const count = kind === "spark" ? 16 : 10;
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
        color: kind === "spark" ? (i % 2 ? "#ffe08a" : "#fff") : "#d7c2a0",
        local: true,
      });
    }
  }

  function draw(ctx, w, h, view) {
    if (w < 20 || h < 20) return;
    const dt = Math.min(0.05, Math.max(0, (view.t || 0) - lastT));
    lastT = view.t || 0;
    const kick = Math.min(1, Math.max(0, ((view.speed || 170) - 156) / 190));
    const horizon = h * (0.4 - kick * 0.018);
    const nearRel = 2200;
    const bottom = h - 4;
    const scaleNear = ((1.16 + kick * 0.1) * w) / 3300;
    const playerX = ((view.laneMilli || 0) / 1000) * LANE_MM;
    const lean = ((view.targetLane || 0) * 1000 - (view.laneMilli || 0)) / 1000;
    const zone = zoneAt(view.z || 0);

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
    drawSky(ctx, w, h, horizon, view, zone);
    ctx.save();
    const shake = view.shake || 0;
    ctx.translate(Math.sin(view.t * 71) * shake, Math.cos(view.t * 57) * shake * 0.65);
    ctx.translate(w / 2, horizon + 40);
    ctx.rotate(lean * 0.035);
    ctx.translate(-w / 2, -(horizon + 40));

    drawRoad(ctx, view, project, zone);
    const scenery = sceneryFor(view.seed || 1);
    const obstacles = view.ambient ? ambient(view.z) : view.obstacles || [];
    const sprites = [];
    for (const item of scenery) {
      const rel = item.z - view.z;
      if (rel < 4200 || rel > 86000) continue;
      sprites.push({ z: item.z, draw: (p) => drawScenery(ctx, p, item, view, zone) });
    }
    for (const ob of obstacles) {
      if (ob.taken && ob.kind === "chai") continue;
      const rel = ob.z - view.z;
      if (rel < 3600 || rel > 86000) continue;
      sprites.push({ z: ob.z, flat: ob.kind === "pothole" || ob.kind === "breaker" || ob.kind === "bonus", ob });
    }
    sprites.sort((a, b) => b.z - a.z);
    for (const sprite of sprites) {
      if (sprite.flat) drawDecal(ctx, project, sprite.ob);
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
    if (view.invuln > 0 && Math.floor(view.invuln / 5) % 2 === 0) {
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(0, 0, w, h);
    }
    const vignette = ctx.createRadialGradient(w / 2, h * 0.45, h * 0.2, w / 2, h * 0.5, h * 0.78);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, view.clockRatio < 0.14 ? "rgba(90,16,8,0.38)" : zone.id === 4 ? "rgba(28,12,36,0.34)" : "rgba(42,16,6,0.26)");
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
    items.push({ kind: "cow", z: origin + 8000, lane: -1, variant: n % 2, sign: 0, depth: 2200 });
    items.push({ kind: "bus", z: origin + 19000, lane: 1, variant: n % 3, sign: n % 2, depth: 6800 });
    items.push({ kind: "dog", z: origin + 30000, lane: -1, variant: 2, sign: 0, depth: 1400 });
    items.push({ kind: "breaker", z: origin + 36000, lane: 0, variant: 0, sign: 0, depth: 1100 });
    items.push({ kind: "wedding", z: origin + 43000, lane: -1, variant: 0, sign: 0, depth: 2800 });
  }
  return items;
}

function drawSky(ctx, w, h, horizon, view, zone) {
  const sky = ctx.createLinearGradient(0, 0, 0, horizon + 20);
  if (zone.id === 4) {
    sky.addColorStop(0, "#1b1433");
    sky.addColorStop(0.4, "#6a3158");
    sky.addColorStop(0.72, "#e06a48");
    sky.addColorStop(1, "#ffc48a");
  } else if (zone.id === 3) {
    sky.addColorStop(0, "#243056");
    sky.addColorStop(0.38, "#c45a3a");
    sky.addColorStop(0.7, "#ff9a4a");
    sky.addColorStop(1, "#ffe0a8");
  } else {
    sky.addColorStop(0, "#1a2744");
    sky.addColorStop(0.32, "#5a3a68");
    sky.addColorStop(0.62, "#e36b3a");
    sky.addColorStop(0.84, "#ffb15a");
    sky.addColorStop(1, "#ffe3ae");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const sunX = w * 0.73 + Math.sin(view.t * 0.05) * 6;
  const sunY = horizon - Math.min(70, h * 0.08) + (zone.id === 4 ? 10 : 0);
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

  ctx.fillStyle = "rgba(255,255,255,0.16)";
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 280 + view.t * 8) % (w + 200)) - 100;
    const cy = horizon * (0.18 + (i % 3) * 0.12);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 70 + i * 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const parallax = (view.laneMilli || 0) * -0.02;
  ctx.fillStyle = "#3d4a3a";
  ctx.beginPath();
  ctx.moveTo(0, horizon + 8);
  for (let x = 0; x <= w; x += 28) {
    const hill = Math.sin((x + parallax) * 0.008) * 26 + Math.sin((x + parallax) * 0.021) * 14 + Math.sin((x + parallax) * 0.05) * 5;
    ctx.lineTo(x, horizon - 48 - hill);
  }
  ctx.lineTo(w, horizon + 8);
  ctx.fill();
  ctx.fillStyle = "#5c4038";
  ctx.beginPath();
  ctx.moveTo(0, horizon + 12);
  for (let x = 0; x <= w; x += 24) {
    const hill = Math.sin((x + parallax * 1.4) * 0.016) * 16 + Math.sin((x + parallax) * 0.04) * 6;
    ctx.lineTo(x, horizon - 10 - hill);
  }
  ctx.lineTo(w, horizon + 12);
  ctx.fill();

  const sea = ctx.createLinearGradient(0, horizon - 8, 0, horizon + 18);
  sea.addColorStop(0, "#2a8a92");
  sea.addColorStop(0.45, "#1e6f7c");
  sea.addColorStop(1, "#c9844a");
  ctx.fillStyle = sea;
  ctx.fillRect(0, horizon - 6, w, 22);
  ctx.fillStyle = "rgba(255, 214, 140, 0.55)";
  const glint = (view.t * 36) % (w + 90);
  ctx.fillRect(glint - 50, horizon + 2, 48, 3);
  ctx.fillRect(glint + 30, horizon + 6, 22, 2);
  ctx.fillStyle = "rgba(255, 236, 190, 0.28)";
  ctx.fillRect(sunX - 18, horizon - 2, 36, 14);

  ctx.strokeStyle = "rgba(40,20,20,0.55)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i++) {
    const bx = ((i * 190 + 40 + view.t * 14) % (w + 40)) - 20;
    const by = horizon * 0.22 + i * 14;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + 7, by - 6, bx + 14, by);
    ctx.stroke();
  }
}

function drawRoad(ctx, view, project, zone) {
  let rel = 78000;
  while (rel > 1600) {
    const step = rel > 26000 ? 1900 : rel > 9000 ? 880 : 440;
    const far = rel;
    const near = Math.max(1600, rel - step);
    const zNear = view.z + near;
    const sand = zNear > COURSE_MM - 30000 || zone.id === 4;
    const stripe = Math.floor(zNear / 3000) % 2 === 0;
    const shoulder = sand ? (stripe ? "#e4d2a0" : "#dcc89a") : zone.id === 2 ? (stripe ? "#8a8f62" : "#7d8458") : stripe ? "#7f9a4e" : "#749348";
    const verge = sand ? (stripe ? "#efd7a4" : "#e6cc96") : stripe ? "#c45c2c" : "#b65228";
    const asphalt = sand ? (stripe ? "#d9c49a" : "#cdb888") : zone.id === 3 ? (stripe ? "#3a3a3c" : "#2f2f32") : stripe ? "#45423e" : "#3a3834";
    paintQuad(ctx, project, view.z + far, zNear, -6200, 6200, shoulder);
    paintQuad(ctx, project, view.z + far, zNear, -2500, 2500, verge);
    paintQuad(ctx, project, view.z + far, zNear, -1650, 1650, asphalt);
    if (!sand && stripe) {
      paintQuad(ctx, project, view.z + far, zNear - step * 0.45, -590, -500, "#f4f4f4");
      paintQuad(ctx, project, view.z + far, zNear - step * 0.45, 500, 590, "#f4f4f4");
    }
    paintQuad(ctx, project, view.z + far, zNear, -1680, -1600, sand ? "#fff6df" : "#f2f2f2");
    paintQuad(ctx, project, view.z + far, zNear, 1600, 1680, sand ? "#fff6df" : "#f2f2f2");
    rel = near;
  }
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

function drawDecal(ctx, project, ob) {
  const depth = ob.kind === "breaker" ? 980 : ob.kind === "bonus" ? 700 : 1400;
  const width = ob.kind === "breaker" ? 3100 : ob.kind === "bonus" ? 780 : 820;
  const x = ob.kind === "breaker" ? 0 : ob.lane * LANE_MM;
  const far = project(ob.z + depth / 2, x);
  const near = project(ob.z - depth / 2, x);
  if (!far || !near) return;
  const rw = width * far.scale;
  const y = (far.y + near.y) / 2;
  const h = Math.max(3, near.y - far.y);
  ctx.save();
  if (ob.kind === "pothole") {
    ctx.fillStyle = "#2a241e";
    ctx.beginPath();
    ctx.ellipse(far.x, y, rw / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#141210";
    ctx.beginPath();
    ctx.ellipse(far.x + rw * 0.04, y + h * 0.04, rw * 0.34, h * 0.32, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#8a7a68";
    ctx.lineWidth = Math.max(1, far.scale * 50);
    ctx.beginPath();
    ctx.moveTo(far.x - rw * 0.42, y - h * 0.1);
    ctx.lineTo(far.x - rw * 0.18, y + h * 0.18);
    ctx.lineTo(far.x + rw * 0.08, y - h * 0.16);
    ctx.lineTo(far.x + rw * 0.36, y + h * 0.12);
    ctx.stroke();
    ctx.strokeStyle = "#5c5348";
    ctx.beginPath();
    ctx.ellipse(far.x, y, rw / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (ob.kind === "breaker") {
    ctx.fillStyle = "rgba(20,12,8,0.28)";
    ctx.fillRect(far.x - rw / 2, far.y + h * 0.15, rw, h);
    const bands = 7;
    for (let i = 0; i < bands; i++) {
      ctx.fillStyle = i % 2 ? "#161616" : "#f0c400";
      ctx.fillRect(far.x - rw / 2, far.y + (h * i) / bands, rw, h / bands + 0.6);
    }
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(far.x - rw / 2, far.y, rw, Math.max(1, h * 0.12));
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

function drawScenery(ctx, foot, item, view, zone) {
  const p = { ...foot, x: foot.x + item.x * foot.scale, scale: foot.scale };
  if (p.scale < 0.006) return;
  const sway = Math.sin(view.t * 1.35 + item.z * 0.00015);
  if (item.kind === "palm") drawPalm(ctx, p.x, p.y, p.scale, sway);
  else if (item.kind === "wall") drawWall(ctx, p, item.v, sway);
  else if (item.kind === "house") drawHouse(ctx, p, item.v);
  else if (item.kind === "billboard") drawBillboard(ctx, p, item.v);
  else if (item.kind === "chapel") drawChapel(ctx, p);
  else if (item.kind === "bush") drawBush(ctx, p, sway);
  else if (item.kind === "shack") drawShack(ctx, p, view.t, zone);
  else if (item.kind === "friend") drawFriend(ctx, p, view.t);
  else if (item.kind === "umbrella") drawUmbrella(ctx, p, item.v);
  else if (item.kind === "gantry") drawGantry(ctx, p);
}

function fitText(ctx, text, maxWidth, size, color) {
  let next = Math.max(7, size);
  ctx.textAlign = "center";
  ctx.fillStyle = color;
  ctx.font = `700 ${next}px Poppins, sans-serif`;
  while (next > 7 && ctx.measureText(text).width > maxWidth) {
    next -= 1;
    ctx.font = `700 ${next}px Poppins, sans-serif`;
  }
  return next;
}

function shadow(ctx, x, y, rx, ry) {
  ctx.fillStyle = "rgba(40, 20, 10, 0.24)";
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPalm(ctx, x, y, s, sway) {
  const h = 8600 * s;
  if (h < 12) return;
  shadow(ctx, x, y, 460 * s, 110 * s);
  const tx = x + sway * 780 * s;
  const ty = y - h;
  ctx.strokeStyle = "#6a4328";
  ctx.lineWidth = Math.max(2, 240 * s);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + sway * 200 * s, y - h * 0.55, tx, ty);
  ctx.stroke();
  ctx.strokeStyle = "#8d5a34";
  ctx.lineWidth = Math.max(1, 80 * s);
  for (let ring = 1; ring < 6; ring++) {
    const ry = y - (h * ring) / 7;
    ctx.beginPath();
    ctx.moveTo(x - 70 * s, ry);
    ctx.lineTo(x + 80 * s, ry - 20 * s);
    ctx.stroke();
  }
  for (let layer = 0; layer < 2; layer++) {
    const count = layer ? 8 : 11;
    for (let i = 0; i < count; i++) {
      const a = -Math.PI + 0.08 + i * ((Math.PI - 0.16) / (count - 1)) + layer * 0.06;
      const droop = 0.42 + (i % 3) * 0.07 + layer * 0.06;
      const len = h * (0.46 + (i % 2) * 0.08 - layer * 0.05);
      const tipX = tx + Math.cos(a) * len + sway * 220 * s;
      const tipY = ty + Math.sin(a) * len * 0.22 + len * droop * 0.7;
      const midX = tx + Math.cos(a) * len * 0.5;
      const midY = ty + Math.sin(a) * len * 0.04;
      const wide = Math.max(2.4, (layer ? 120 : 180) * s);
      ctx.fillStyle = layer ? "#2f8f45" : i % 2 ? "#1d7340" : "#3aa85c";
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(midX, midY - wide * 0.15, tipX, tipY);
      ctx.quadraticCurveTo(midX + Math.sin(a) * wide, midY + wide * 0.8, tx, ty + wide * 0.35);
      ctx.fill();
    }
  }
  ctx.fillStyle = "#247a3c";
  ctx.beginPath();
  ctx.ellipse(tx, ty + Math.max(4, 180 * s), Math.max(10, 980 * s), Math.max(6, 420 * s), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6a4324";
  for (const [ox, oy] of [[-90, 40], [10, 70], [100, 30]]) {
    ctx.beginPath();
    ctx.ellipse(tx + ox * s, ty + oy * s, Math.max(2, 70 * s), Math.max(2, 90 * s), 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWall(ctx, p, variant, sway) {
  const s = p.scale;
  const width = 2800 * s;
  const height = 1200 * s;
  shadow(ctx, p.x, p.y, width * 0.45, 70 * s);
  ctx.fillStyle = variant % 2 ? "#c9845a" : "#d9c4a0";
  ctx.fillRect(p.x - width / 2, p.y - height, width, height);
  ctx.fillStyle = "#8d3e22";
  ctx.fillRect(p.x - width / 2, p.y - height - 50 * s, width, 50 * s);
  ctx.fillStyle = "#d43d78";
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(p.x - width * 0.36 + i * width * 0.14, p.y - height - 8 * s + Math.sin(sway + i) * 10 * s, 78 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHouse(ctx, p, variant) {
  const s = p.scale;
  const style = HOUSES[variant % HOUSES.length];
  const width = 4000 * s;
  const height = 2900 * s;
  if (width < 10) return;
  shadow(ctx, p.x, p.y, width * 0.48, 100 * s);

  ctx.fillStyle = "#cbb89a";
  ctx.fillRect(p.x - width * 0.58, p.y - 280 * s, width * 1.16, 280 * s);
  ctx.fillStyle = style.wall;
  ctx.fillRect(p.x - width / 2, p.y - height, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(p.x - width / 2, p.y - height, width * 0.08, height);

  ctx.fillStyle = style.roof;
  ctx.beginPath();
  ctx.moveTo(p.x - width * 0.62, p.y - height + 40 * s);
  ctx.lineTo(p.x - width * 0.08, p.y - height - height * 0.38);
  ctx.lineTo(p.x + width * 0.62, p.y - height + 20 * s);
  ctx.lineTo(p.x + width * 0.5, p.y - height + 160 * s);
  ctx.lineTo(p.x - width * 0.5, p.y - height + 180 * s);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = style.tile;
  ctx.lineWidth = Math.max(1, 18 * s);
  for (let row = 0; row < 4; row++) {
    const y = p.y - height + 20 * s + row * 42 * s;
    ctx.beginPath();
    ctx.moveTo(p.x - width * 0.5, y);
    ctx.lineTo(p.x + width * 0.48, y - 20 * s);
    ctx.stroke();
  }

  ctx.fillStyle = style.trim;
  ctx.fillRect(p.x - width * 0.42, p.y - height * 0.62, width * 0.84, height * 0.08);
  ctx.strokeStyle = style.trim;
  ctx.lineWidth = Math.max(1.5, 28 * s);
  for (const ox of [-0.28, 0.02, 0.28]) {
    const wx = p.x + width * ox;
    const wy = p.y - height * 0.48;
    ctx.fillStyle = "#9fd0d8";
    ctx.beginPath();
    ctx.moveTo(wx - width * 0.08, wy + height * 0.16);
    ctx.lineTo(wx - width * 0.08, wy);
    ctx.quadraticCurveTo(wx, wy - height * 0.12, wx + width * 0.08, wy);
    ctx.lineTo(wx + width * 0.08, wy + height * 0.16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = style.door;
  ctx.beginPath();
  ctx.moveTo(p.x - width * 0.08, p.y);
  ctx.lineTo(p.x - width * 0.08, p.y - height * 0.28);
  ctx.quadraticCurveTo(p.x, p.y - height * 0.4, p.x + width * 0.08, p.y - height * 0.28);
  ctx.lineTo(p.x + width * 0.08, p.y);
  ctx.fill();

  ctx.fillStyle = "#d43d78";
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(p.x - width * 0.4 + i * width * 0.08, p.y - height * 0.7 - (i % 2) * 40 * s, 55 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  const ad = ADS[variant % ADS.length];
  if (height > 28) {
    ctx.fillStyle = variant % 2 ? "#121212" : "#f7f3ea";
    ctx.fillRect(p.x - width * 0.36, p.y - height * 0.34, width * 0.28, height * 0.12);
    fitText(ctx, ad, width * 0.34, Math.floor(height * 0.09), variant % 2 ? "#ffffff" : "#121212");
    ctx.fillText(ad, p.x - width * 0.18, p.y - height * 0.25);
  }
}

function drawBillboard(ctx, p, variant) {
  const s = p.scale;
  const w = 3200 * s;
  const h = 1700 * s;
  if (w < 12) return;
  shadow(ctx, p.x, p.y, 180 * s, 50 * s);
  ctx.fillStyle = "#5c4636";
  ctx.fillRect(p.x - 40 * s, p.y - 1600 * s, 80 * s, 1600 * s);
  ctx.fillStyle = "#121212";
  ctx.fillRect(p.x - w / 2, p.y - 1600 * s - h, w, h);
  ctx.strokeStyle = "#f4f1ea";
  ctx.lineWidth = Math.max(1, 24 * s);
  ctx.strokeRect(p.x - w / 2 + 30 * s, p.y - 1600 * s - h + 30 * s, w - 60 * s, h - 60 * s);
  const label = ADS[variant % ADS.length];
  fitText(ctx, label, w * 0.86, Math.floor(h * 0.28), "#ffffff");
  ctx.fillText(label, p.x, p.y - 1600 * s - h * 0.4);
}

function drawChapel(ctx, p) {
  const s = p.scale;
  const width = 2000 * s;
  const height = 3000 * s;
  shadow(ctx, p.x, p.y, width * 0.42, 80 * s);
  ctx.fillStyle = "#f7f4ee";
  ctx.beginPath();
  ctx.moveTo(p.x - width / 2, p.y);
  ctx.lineTo(p.x - width / 2, p.y - height * 0.7);
  ctx.lineTo(p.x - width * 0.18, p.y - height * 0.7);
  ctx.lineTo(p.x - width * 0.18, p.y - height * 0.92);
  ctx.lineTo(p.x + width * 0.18, p.y - height * 0.92);
  ctx.lineTo(p.x + width * 0.18, p.y - height * 0.7);
  ctx.lineTo(p.x + width / 2, p.y - height * 0.7);
  ctx.lineTo(p.x + width / 2, p.y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#efe6d6";
  ctx.fillRect(p.x - width * 0.16, p.y - height * 1.08, width * 0.32, height * 0.18);
  ctx.fillStyle = "#121212";
  ctx.fillRect(p.x - Math.max(1, 16 * s), p.y - height * 1.22, Math.max(2, 32 * s), height * 0.16);
  ctx.fillRect(p.x - width * 0.1, p.y - height * 1.18, width * 0.2, Math.max(2, 26 * s));
  ctx.fillStyle = "#7eb8c4";
  ctx.beginPath();
  ctx.arc(p.x, p.y - height * 0.58, width * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6b3a24";
  ctx.beginPath();
  ctx.moveTo(p.x - width * 0.12, p.y);
  ctx.lineTo(p.x - width * 0.12, p.y - height * 0.26);
  ctx.quadraticCurveTo(p.x, p.y - height * 0.38, p.x + width * 0.12, p.y - height * 0.26);
  ctx.lineTo(p.x + width * 0.12, p.y);
  ctx.fill();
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
  ctx.fillStyle = "#f4e2b0";
  ctx.fillRect(p.x - w * 0.36, p.y - h * 0.48, w * 0.72, h * 0.42);
  ctx.strokeStyle = "#6b4324";
  ctx.lineWidth = Math.max(2, 70 * s);
  ctx.beginPath();
  ctx.moveTo(p.x - w * 0.42, p.y);
  ctx.lineTo(p.x - w * 0.42, p.y - h * 0.7);
  ctx.moveTo(p.x + w * 0.42, p.y);
  ctx.lineTo(p.x + w * 0.42, p.y - h * 0.7);
  ctx.stroke();
  if (h > 30) {
    ctx.fillStyle = "#121212";
    ctx.font = `700 ${Math.floor(h * 0.16)}px Poppins, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("PAVLO", p.x, p.y - h * 0.22);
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
  const half = 1900 * s;
  ctx.fillStyle = "#f4f1ea";
  ctx.fillRect(p.x - half - 40 * s, p.y - 2300 * s, 80 * s, 2300 * s);
  ctx.fillRect(p.x + half - 40 * s, p.y - 2300 * s, 80 * s, 2300 * s);
  if (2200 * s > 24) {
    ctx.fillStyle = "#121212";
    ctx.fillRect(p.x - half, p.y - 2680 * s, half * 2, 460 * s);
    ctx.fillStyle = "#fff";
    ctx.font = `700 ${Math.floor(280 * s)}px Poppins, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("PAVLO", p.x, p.y - 2340 * s);
  }
}

function drawCow(ctx, p, variant, sway) {
  const s = p.scale;
  const body = 1580 * s;
  shadow(ctx, p.x, p.y, 820 * s, 100 * s);
  ctx.fillStyle = "#3a2a22";
  const legs = [
    [-460, 0],
    [-180, 20],
    [160, 0],
    [430, 16],
  ];
  for (const [ox, oy] of legs) {
    ctx.fillRect(p.x + ox * s, p.y - body * 0.38 + oy * s, 78 * s, body * 0.38);
    ctx.fillStyle = "#2a211c";
    ctx.fillRect(p.x + ox * s, p.y - 28 * s, 78 * s, 28 * s);
    ctx.fillStyle = "#3a2a22";
  }
  const hide = variant % 2 ? "#f4eee4" : "#efe4d2";
  ctx.fillStyle = hide;
  ctx.beginPath();
  ctx.ellipse(p.x + 30 * s, p.y - body * 0.64, 740 * s, body * 0.38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = variant % 2 ? "#6b5344" : "#3f342c";
  ctx.beginPath();
  ctx.ellipse(p.x - 80 * s, p.y - body * 0.7, 120 * s, 70 * s, 0.3, 0, Math.PI * 2);
  ctx.ellipse(p.x + 220 * s, p.y - body * 0.52, 100 * s, 58 * s, -0.4, 0, Math.PI * 2);
  ctx.ellipse(p.x + 40 * s, p.y - body * 0.48, 70 * s, 40 * s, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hide;
  ctx.beginPath();
  ctx.ellipse(p.x - 560 * s, p.y - body * 0.82, 270 * s, 200 * s, sway * 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e7c2b0";
  ctx.beginPath();
  ctx.ellipse(p.x - 700 * s, p.y - body * 0.74, 90 * s, 60 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2a211c";
  ctx.beginPath();
  ctx.arc(p.x - 640 * s, p.y - body * 0.9, 22 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hide;
  ctx.beginPath();
  ctx.ellipse(p.x - 500 * s, p.y - body * 1.02, 90 * s, 50 * s, -0.6, 0, Math.PI * 2);
  ctx.ellipse(p.x - 620 * s, p.y - body * 1.0, 80 * s, 46 * s, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d8c7a4";
  ctx.lineWidth = Math.max(1.5, 26 * s);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(p.x - 640 * s, p.y - body * 1.02);
  ctx.quadraticCurveTo(p.x - 780 * s, p.y - body * 1.32, p.x - 600 * s, p.y - body * 1.12);
  ctx.moveTo(p.x - 500 * s, p.y - body * 1.04);
  ctx.quadraticCurveTo(p.x - 400 * s, p.y - body * 1.34, p.x - 520 * s, p.y - body * 1.1);
  ctx.stroke();
  ctx.strokeStyle = "#5c4636";
  ctx.lineWidth = Math.max(1.5, 22 * s);
  ctx.beginPath();
  ctx.moveTo(p.x + 680 * s, p.y - body * 0.72);
  ctx.quadraticCurveTo(p.x + 900 * s, p.y - body * (0.98 + sway * 0.08), p.x + 760 * s, p.y - body * 0.38);
  ctx.stroke();
  ctx.fillStyle = "#3a2a22";
  ctx.beginPath();
  ctx.ellipse(p.x + 770 * s, p.y - body * 0.34, 40 * s, 28 * s, 0.4, 0, Math.PI * 2);
  ctx.fill();
}

function drawDog(ctx, p, variant, sway) {
  const s = p.scale;
  const h = 780 * s;
  const colors = ["#c4894a", "#6b4a2e", "#2a2420", "#e6d3b0"];
  const coat = colors[variant % colors.length];
  shadow(ctx, p.x, p.y, 400 * s, 54 * s);
  ctx.fillStyle = "#2a211c";
  ctx.fillRect(p.x - 180 * s, p.y - h * 0.28, 50 * s, h * 0.28);
  ctx.fillRect(p.x + 40 * s, p.y - h * 0.28, 50 * s, h * 0.28);
  ctx.fillRect(p.x - 40 * s, p.y - h * 0.26, 46 * s, h * 0.26);
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.ellipse(p.x, p.y - h * 0.48, 300 * s, h * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(p.x - 250 * s, p.y - h * 0.72, 130 * s, 110 * s, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(p.x - 300 * s, p.y - h * 0.78);
  ctx.lineTo(p.x - 250 * s, p.y - h * 1.05);
  ctx.lineTo(p.x - 200 * s, p.y - h * 0.74);
  ctx.fill();
  ctx.fillStyle = "#1a1410";
  ctx.beginPath();
  ctx.arc(p.x - 300 * s, p.y - h * 0.74, 16 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3a2a22";
  ctx.beginPath();
  ctx.ellipse(p.x - 360 * s, p.y - h * 0.66, 36 * s, 22 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = coat;
  ctx.lineWidth = Math.max(2, 42 * s);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(p.x + 240 * s, p.y - h * 0.55);
  ctx.quadraticCurveTo(p.x + 460 * s, p.y - h * (0.95 + sway * 0.12), p.x + 320 * s, p.y - h * 0.28);
  ctx.stroke();
}

function drawPed(ctx, p, variant, t) {
  const s = p.scale;
  const h = 1760 * s;
  const step = Math.sin(t * 8 + p.rel) * 40 * s;
  shadow(ctx, p.x, p.y, 240 * s, 54 * s);
  ctx.fillStyle = variant % 2 ? "#f4f1ea" : "#d23b4a";
  ctx.beginPath();
  ctx.moveTo(p.x - 170 * s, p.y - h * 0.28);
  ctx.lineTo(p.x - 150 * s, p.y - h * 0.64);
  ctx.lineTo(p.x + 150 * s, p.y - h * 0.64);
  ctx.lineTo(p.x + 170 * s, p.y - h * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#2a211c";
  ctx.fillRect(p.x - 150 * s, p.y - h * 0.28, 90 * s, h * 0.28 + step);
  ctx.fillRect(p.x + 50 * s, p.y - h * 0.28, 90 * s, h * 0.28 - step);
  ctx.fillStyle = "#e0b48a";
  ctx.beginPath();
  ctx.arc(p.x, p.y - h * 0.78, 140 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2a211c";
  ctx.beginPath();
  ctx.arc(p.x, p.y - h * 0.84, 140 * s, Math.PI, 0);
  ctx.fill();
}

function drawTraffic(ctx, p, variant) {
  const s = p.scale;
  const colors = ["#c23b2e", "#1d1a17", "#f2c14b", "#1f6f86"];
  shadow(ctx, p.x, p.y, 460 * s, 64 * s);
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.ellipse(p.x - 190 * s, p.y - 70 * s, 120 * s, 78 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(p.x + 210 * s, p.y - 70 * s, 120 * s, 78 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d0d4d8";
  ctx.beginPath();
  ctx.arc(p.x - 190 * s, p.y - 70 * s, 42 * s, 0, Math.PI * 2);
  ctx.arc(p.x + 210 * s, p.y - 70 * s, 42 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = colors[variant % colors.length];
  ctx.beginPath();
  ctx.moveTo(p.x - 280 * s, p.y - 160 * s);
  ctx.quadraticCurveTo(p.x - 300 * s, p.y - 420 * s, p.x - 160 * s, p.y - 560 * s);
  ctx.lineTo(p.x + 180 * s, p.y - 560 * s);
  ctx.quadraticCurveTo(p.x + 320 * s, p.y - 400 * s, p.x + 280 * s, p.y - 160 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#d7e4ea";
  ctx.beginPath();
  ctx.moveTo(p.x - 150 * s, p.y - 540 * s);
  ctx.lineTo(p.x + 160 * s, p.y - 540 * s);
  ctx.lineTo(p.x + 140 * s, p.y - 700 * s);
  ctx.lineTo(p.x - 120 * s, p.y - 700 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#f2d27a";
  ctx.fillRect(p.x - 250 * s, p.y - 250 * s, 70 * s, 36 * s);
  ctx.fillRect(p.x + 180 * s, p.y - 250 * s, 70 * s, 36 * s);
}

function drawBus(ctx, p, ob) {
  const s = p.scale;
  const w = 2300 * s;
  const h = 3000 * s;
  const palettes = [
    ["#f0c23a", "#c23b2e"],
    ["#f7f4ee", "#1f6f86"],
    ["#d23b4a", "#f2c14b"],
  ];
  const [body, stripe] = palettes[(ob.variant || 0) % palettes.length];
  shadow(ctx, p.x, p.y, w * 0.46, 100 * s);
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.ellipse(p.x - w * 0.28, p.y - 30 * s, 200 * s, 120 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(p.x + w * 0.3, p.y - 30 * s, 200 * s, 120 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#cfd4d8";
  ctx.beginPath();
  ctx.arc(p.x - w * 0.28, p.y - 30 * s, 70 * s, 0, Math.PI * 2);
  ctx.arc(p.x + w * 0.3, p.y - 30 * s, 70 * s, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(p.x - w / 2, p.y - h * 0.12);
  ctx.lineTo(p.x - w / 2, p.y - h * 0.78);
  ctx.quadraticCurveTo(p.x - w * 0.42, p.y - h * 1.02, p.x, p.y - h * 1.04);
  ctx.quadraticCurveTo(p.x + w * 0.42, p.y - h * 1.02, p.x + w / 2, p.y - h * 0.78);
  ctx.lineTo(p.x + w / 2, p.y - h * 0.12);
  ctx.quadraticCurveTo(p.x, p.y + h * 0.02, p.x - w / 2, p.y - h * 0.12);
  ctx.fill();

  ctx.fillStyle = stripe;
  ctx.fillRect(p.x - w / 2, p.y - h * 0.52, w, h * 0.1);
  ctx.fillStyle = "#c5d7e0";
  ctx.beginPath();
  ctx.moveTo(p.x - w * 0.38, p.y - h * 0.62);
  ctx.lineTo(p.x + w * 0.38, p.y - h * 0.62);
  ctx.lineTo(p.x + w * 0.34, p.y - h * 0.9);
  ctx.quadraticCurveTo(p.x, p.y - h * 0.98, p.x - w * 0.34, p.y - h * 0.9);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(p.x - w * 0.28, p.y - h * 0.86, w * 0.16, h * 0.16);

  if (h > 28) {
    ctx.fillStyle = "#111";
    ctx.fillRect(p.x - w * 0.42, p.y - h * 0.48, w * 0.84, h * 0.13);
    const label = ob.sign ? "100% CONSPERENCY" : "DIRECT PONJE";
    fitText(ctx, label, w * 0.78, Math.floor(h * 0.07), "#f6f1e7");
    ctx.fillText(label, p.x, p.y - h * 0.39);
  }
  ctx.fillStyle = "#ffe08a";
  ctx.beginPath();
  ctx.ellipse(p.x - w * 0.32, p.y - h * 0.2, 70 * s, 40 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(p.x + w * 0.32, p.y - h * 0.2, 70 * s, 40 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c23b2e";
  ctx.fillRect(p.x - w * 0.46, p.y - h * 0.16, w * 0.1, h * 0.07);
  ctx.fillRect(p.x + w * 0.36, p.y - h * 0.16, w * 0.1, h * 0.07);
}

function drawWedding(ctx, p, t) {
  const s = p.scale;
  const shirts = ["#d23b4a", "#f2c14b", "#f7f4ee", "#1f6f86", "#c45c2c"];
  shadow(ctx, p.x, p.y, 980 * s, 80 * s);
  ctx.strokeStyle = "#e36b3a";
  ctx.lineWidth = Math.max(2, 28 * s);
  ctx.beginPath();
  ctx.moveTo(p.x - 760 * s, p.y - 1500 * s);
  ctx.quadraticCurveTo(p.x, p.y - 1760 * s, p.x + 760 * s, p.y - 1500 * s);
  ctx.stroke();
  for (let i = -2; i <= 2; i++) {
    const ox = i * 340 * s;
    const bob = Math.sin(t * 6 + i) * 24 * s;
    const ground = p.y + bob;
    ctx.fillStyle = "#2a211c";
    ctx.fillRect(p.x + ox - 70 * s, ground - 280 * s, 46 * s, 280 * s);
    ctx.fillRect(p.x + ox + 24 * s, ground - 280 * s, 46 * s, 280 * s);
    ctx.fillStyle = shirts[i + 2];
    ctx.beginPath();
    ctx.moveTo(p.x + ox - 110 * s, ground - 320 * s);
    ctx.lineTo(p.x + ox - 100 * s, ground - 760 * s);
    ctx.lineTo(p.x + ox + 100 * s, ground - 760 * s);
    ctx.lineTo(p.x + ox + 110 * s, ground - 320 * s);
    ctx.closePath();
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
  ctx.fillStyle = "#f7f4ee";
  ctx.beginPath();
  ctx.moveTo(p.x - 120 * s, y - 280 * s);
  ctx.lineTo(p.x + 120 * s, y - 280 * s);
  ctx.lineTo(p.x + 90 * s, y);
  ctx.lineTo(p.x - 90 * s, y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#d8d2c8";
  ctx.lineWidth = Math.max(1, 16 * s);
  ctx.beginPath();
  ctx.arc(p.x + 130 * s, y - 150 * s, 50 * s, -0.8, 0.9);
  ctx.stroke();
  ctx.fillStyle = "#c47a32";
  ctx.fillRect(p.x - 100 * s, y - 250 * s, 200 * s, 70 * s);
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = Math.max(1, 14 * s);
  for (let i = 0; i < 3; i++) {
    const sx = p.x - 40 * s + i * 36 * s;
    ctx.beginPath();
    ctx.moveTo(sx, y - 280 * s);
    ctx.quadraticCurveTo(sx + 16 * s, y - 360 * s - Math.sin(t * 4 + i) * 20 * s, sx - 8 * s, y - 430 * s);
    ctx.stroke();
  }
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
  const s = Math.max(118, Math.min(220, h * 0.23));
  const crash = view.state === "falya" && view.reason === "crash" ? Math.min(1, view.crashAge || 0) : 0;
  const lift = Math.min(112, Math.max(74, h * 0.135));
  const air = Math.min(92, (view.jumpY || 0) / 58);
  const shadowScale = Math.max(0.45, 1 - air / 140);
  ctx.save();
  ctx.translate(w / 2 + lean * 18, h - lift);
  ctx.fillStyle = `rgba(20,10,6,${0.3 * shadowScale})`;
  ctx.beginPath();
  ctx.ellipse(0, 6, s * 0.46 * shadowScale, s * 0.09 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(0, -air);
  ctx.rotate(lean * 0.28 + crash * 0.7);
  ctx.translate(crash * s * 0.2, -crash * s * 0.05);

  const spin = ((view.z || 0) / 180) % (Math.PI * 2);
  drawWheel(ctx, -s * 0.2, -s * 0.1, s * 0.13, spin);
  drawWheel(ctx, s * 0.24, -s * 0.1, s * 0.145, spin);

  ctx.fillStyle = "#b4332a";
  ctx.beginPath();
  ctx.moveTo(-s * 0.34, -s * 0.16);
  ctx.quadraticCurveTo(-s * 0.4, -s * 0.42, -s * 0.18, -s * 0.58);
  ctx.quadraticCurveTo(s * 0.08, -s * 0.66, s * 0.28, -s * 0.5);
  ctx.quadraticCurveTo(s * 0.4, -s * 0.28, s * 0.3, -s * 0.14);
  ctx.quadraticCurveTo(0, -s * 0.08, -s * 0.34, -s * 0.16);
  ctx.fill();
  ctx.fillStyle = "#8d241e";
  ctx.beginPath();
  ctx.ellipse(s * 0.02, -s * 0.34, s * 0.2, s * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f4f1ea";
  ctx.fillRect(-s * 0.12, -s * 0.3, s * 0.24, s * 0.09);
  ctx.fillStyle = "#111";
  ctx.font = `700 ${Math.floor(s * 0.055)}px Poppins, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("GA 01", 0, -s * 0.235);

  const brake = view.susOn || crash > 0;
  ctx.fillStyle = brake ? "#ff4a3a" : "#8d1d16";
  ctx.beginPath();
  ctx.ellipse(-s * 0.22, -s * 0.26, s * 0.045, s * 0.03, 0, 0, Math.PI * 2);
  ctx.ellipse(s * 0.22, -s * 0.26, s * 0.045, s * 0.03, 0, 0, Math.PI * 2);
  ctx.fill();
  if (view.boost > 0) {
    ctx.fillStyle = "#ffd36a";
    ctx.fillRect(-s * 0.04, -s * 0.2, s * 0.08, s * 0.03);
  }

  ctx.strokeStyle = "#d5dbe0";
  ctx.lineWidth = Math.max(2, s * 0.02);
  ctx.beginPath();
  ctx.moveTo(-s * 0.16, -s * 0.52);
  ctx.lineTo(-s * 0.36, -s * 0.66);
  ctx.moveTo(s * 0.16, -s * 0.52);
  ctx.lineTo(s * 0.36, -s * 0.66);
  ctx.stroke();
  ctx.fillStyle = "#e7eef2";
  ctx.beginPath();
  ctx.ellipse(-s * 0.38, -s * 0.68, s * 0.05, s * 0.035, -0.4, 0, Math.PI * 2);
  ctx.ellipse(s * 0.38, -s * 0.68, s * 0.05, s * 0.035, 0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#e7b892";
  ctx.beginPath();
  ctx.ellipse(0, -s * 0.7, s * 0.16, s * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#121212";
  ctx.beginPath();
  ctx.moveTo(-s * 0.22, -s * 0.5);
  ctx.lineTo(-s * 0.18, -s * 0.74);
  ctx.lineTo(s * 0.18, -s * 0.74);
  ctx.lineTo(s * 0.22, -s * 0.5);
  ctx.closePath();
  ctx.fill();
  if (s > 130) {
    ctx.fillStyle = "#fff";
    ctx.font = `700 ${Math.floor(s * 0.05)}px Poppins, sans-serif`;
    ctx.fillText("PATRAO", 0, -s * 0.58);
  }
  ctx.fillStyle = "#2a211c";
  ctx.beginPath();
  ctx.arc(0, -s * 0.9, s * 0.115, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.ellipse(0, -s * 0.96, s * 0.13, s * 0.05, 0, Math.PI, 0);
  ctx.fill();
  ctx.restore();
}

function drawWheel(ctx, x, y, r, spin) {
  ctx.fillStyle = "#161616";
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#cfd4d8";
  ctx.lineWidth = Math.max(1, r * 0.12);
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.42, r * 0.3, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#8d9398";
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(spin) * r * 0.35, y + Math.sin(spin) * r * 0.22);
  ctx.lineTo(x - Math.cos(spin) * r * 0.35, y - Math.sin(spin) * r * 0.22);
  ctx.stroke();
}

function puff(particles, w, h, view, dt) {
  if (dt <= 0 || view.state === "falya") return;
  const speed = view.speed || 0;
  if (speed < 30) return;
  const lift = Math.min(112, Math.max(74, h * 0.135));
  const air = Math.min(92, (view.jumpY || 0) / 58);
  particles.push({
    x: w / 2 - 16,
    y: h - lift - 14 - air * 0.2,
    vx: -18 - Math.random() * 28,
    vy: -8 - Math.random() * 18,
    life: 0.38,
    max: 0.38,
    size: 4 + Math.random() * 4,
    color: view.boost > 0 || air > 8 ? "rgba(255,210,120,0.8)" : "rgba(120,100,80,0.42)",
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
  const kick = view.boost > 0 ? 1 : Math.max(0, ((view.speed || 0) - 230) / 140);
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
  let y = h * 0.28;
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
    ctx.fillStyle = callout.k === "super" || (callout.k === "near" && callout.text.startsWith("Z")) ? "#ffb15a" : "#ffffff";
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
