import * as THREE from "three";
import { facadeTexture, frondTexture, plateTexture, roofTexture, teeTexture, textTexture } from "./textures";

function shadow(radius: number) {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.035;
  return mesh;
}

function mat(color: number, extras: THREE.MeshStandardMaterialParameters = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.48, metalness: 0.12, ...extras });
}

function wheel(radius = 0.23, thick = 0.07) {
  const group = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.TorusGeometry(radius, thick, 10, 18), mat(0x141414, { roughness: 0.92 }));
  tire.rotation.y = Math.PI / 2;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.38, radius * 0.38, thick * 1.3, 12), mat(0xd5d8dc, { metalness: 0.65, roughness: 0.28 }));
  hub.rotation.z = Math.PI / 2;
  const spoke = new THREE.Mesh(new THREE.BoxGeometry(thick * 0.4, radius * 1.15, 0.02), mat(0xb0b4b8, { metalness: 0.5 }));
  group.add(tire, hub, spoke);
  return group;
}

export function makeScooter(plate: string, tee: string, helmet: string) {
  const group = new THREE.Group();
  const red = mat(0xd0121a, { metalness: 0.42, roughness: 0.24 });
  const dark = mat(0x171717, { roughness: 0.62 });
  const chrome = mat(0xd8dee4, { metalness: 0.78, roughness: 0.22 });

  const floor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.62), mat(0x2c2c2c, { roughness: 0.8 }));
  floor.position.set(0, 0.33, 0.06);
  const tunnel = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.42, 4, 8), red);
  tunnel.rotation.x = Math.PI / 2;
  tunnel.position.set(0, 0.4, 0.04);

  const rearBody = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 14), red);
  rearBody.scale.set(0.92, 0.78, 1.05);
  rearBody.position.set(0, 0.52, -0.34);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), red);
  belly.scale.set(0.78, 0.55, 1.35);
  belly.position.set(0, 0.46, -0.02);
  const panelL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), red);
  panelL.scale.set(0.42, 0.95, 1.45);
  panelL.position.set(-0.2, 0.48, -0.08);
  const panelR = panelL.clone();
  panelR.position.x = 0.2;

  const shield = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), red);
  shield.rotation.x = Math.PI * 0.92;
  shield.scale.set(0.95, 1.15, 0.72);
  shield.position.set(0, 0.7, 0.4);
  const legShield = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.42, 14, 1, false, 0, Math.PI), red);
  legShield.rotation.y = Math.PI;
  legShield.position.set(0, 0.52, 0.46);

  const seat = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), dark);
  seat.scale.set(0.95, 0.36, 1.25);
  seat.position.set(0, 0.76, -0.2);
  const seatLip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.16), dark);
  seatLip.position.set(0, 0.74, -0.42);

  const fender = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.038, 8, 16, Math.PI * 1.15), red);
  fender.rotation.y = Math.PI / 2;
  fender.rotation.z = 0.15;
  fender.position.set(0, 0.3, -0.52);
  const frontFender = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.032, 8, 14, Math.PI), red);
  frontFender.rotation.y = Math.PI / 2;
  frontFender.position.set(0, 0.28, 0.58);

  const front = wheel();
  front.position.set(0, 0.24, 0.58);
  const rear = wheel();
  rear.position.set(0, 0.24, -0.52);

  const bars = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.46, 8), chrome);
  stem.position.set(0, 0.9, 0.4);
  stem.rotation.x = -0.18;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.78, 8), chrome);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, 1.1, 0.36);
  const gripL = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.13, 8), mat(0x1a1a1a, { roughness: 0.85 }));
  gripL.rotation.z = Math.PI / 2;
  gripL.position.set(-0.36, 1.1, 0.36);
  const gripR = gripL.clone();
  gripR.position.x = 0.36;
  const stalkL = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.16, 6), chrome);
  stalkL.position.set(-0.34, 1.2, 0.36);
  stalkL.rotation.z = 0.45;
  const stalkR = stalkL.clone();
  stalkR.position.x = 0.34;
  stalkR.rotation.z = -0.45;
  const mirrorL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), chrome);
  mirrorL.scale.set(1, 0.72, 0.35);
  mirrorL.position.set(-0.42, 1.28, 0.36);
  const mirrorR = mirrorL.clone();
  mirrorR.position.x = 0.42;
  bars.add(stem, bar, gripL, gripR, stalkL, stalkR, mirrorL, mirrorR);

  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 12, 10),
    mat(0xfff6d2, { emissive: 0xffe08a, emissiveIntensity: 1.35, roughness: 0.2 }),
  );
  lamp.scale.set(1, 0.85, 0.7);
  lamp.position.set(0, 0.74, 0.68);
  const lampRing = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 8, 16), chrome);
  lampRing.position.set(0, 0.74, 0.66);
  const tail = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 10, 8),
    mat(0xff2a2a, { emissive: 0xd41414, emissiveIntensity: 1.4 }),
  );
  tail.scale.set(1.5, 0.55, 0.4);
  tail.position.set(0, 0.58, -0.64);
  const plateMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.16),
    new THREE.MeshBasicMaterial({ map: plateTexture(plate) }),
  );
  plateMesh.position.set(0, 0.64, -0.68);
  plateMesh.rotation.y = Math.PI;
  const plateBracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.04), dark);
  plateBracket.position.set(0, 0.54, -0.64);

  const rider = new THREE.Group();
  const skin = mat(0xc68642, { roughness: 0.7 });
  const cloth = mat(0x1a1a1a, { roughness: 0.78 });
  const jeans = mat(0x243044, { roughness: 0.82 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.32, 5, 10), cloth);
  torso.position.set(0, 1.14, -0.14);
  torso.rotation.x = 0.32;
  const print = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.36),
    new THREE.MeshBasicMaterial({ map: teeTexture(tee) }),
  );
  print.position.set(0, 1.16, -0.32);
  print.rotation.y = Math.PI;
  print.rotation.x = -0.32;
  const hip = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), jeans);
  hip.position.set(0, 0.88, -0.16);
  const thighL = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.22, 3, 6), jeans);
  thighL.position.set(-0.1, 0.7, -0.02);
  thighL.rotation.x = 1.05;
  const thighR = thighL.clone();
  thighR.position.x = 0.1;
  const shinL = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.2, 3, 6), jeans);
  shinL.position.set(-0.11, 0.48, 0.16);
  shinL.rotation.x = 0.15;
  const shinR = shinL.clone();
  shinR.position.x = 0.11;
  const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.16), dark);
  bootL.position.set(-0.11, 0.36, 0.2);
  const bootR = bootL.clone();
  bootR.position.x = 0.11;
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.3, 3, 6), cloth);
  armL.position.set(-0.2, 1.08, 0.1);
  armL.rotation.x = 1.05;
  armL.rotation.z = 0.42;
  const armR = armL.clone();
  armR.position.x = 0.2;
  armR.rotation.z = -0.42;
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), skin);
  handL.position.set(-0.34, 1.1, 0.36);
  const handR = handL.clone();
  handR.position.x = 0.34;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.08, 8), skin);
  neck.position.set(0, 1.36, -0.08);
  const helmetColor = helmet === "white" ? 0xf4f4f4 : helmet === "invite" ? 0xd4af37 : 0x161616;
  const lid = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 12), mat(helmetColor, { roughness: 0.32 }));
  lid.scale.set(1, 0.92, 1.05);
  lid.position.set(0, 1.5, -0.06);
  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 14, 10, 0, Math.PI * 2, 0.15, Math.PI * 0.42),
    mat(0x1a2830, { metalness: 0.45, roughness: 0.12, transparent: true, opacity: 0.78 }),
  );
  visor.rotation.x = 1.15;
  visor.position.set(0, 1.48, 0.02);
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.012, 6, 16, Math.PI), mat(helmetColor, { roughness: 0.35 }));
  brim.rotation.x = Math.PI / 2;
  brim.position.set(0, 1.42, 0.04);
  rider.add(torso, print, hip, thighL, thighR, shinL, shinR, bootL, bootR, armL, armR, handL, handR, neck, lid, visor, brim);

  group.add(
    floor, tunnel, rearBody, belly, panelL, panelR, shield, legShield, seat, seatLip,
    fender, frontFender, front, rear, bars, lamp, lampRing, tail, plateMesh, plateBracket,
    rider, shadow(0.85),
  );
  group.userData.rider = rider;
  group.userData.torso = print;
  return group;
}

export function setTee(scooter: THREE.Group, tee: string) {
  const print = scooter.userData.torso as THREE.Mesh;
  const material = print.material as THREE.MeshBasicMaterial;
  material.map = teeTexture(tee);
  material.needsUpdate = true;
}

export function makeObstacle(kind: string, plate: string) {
  const group = new THREE.Group();
  if (kind === "bus") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.45, 4.8), mat(0xf4f7fb, { roughness: 0.38 }));
    body.position.y = 1.2;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.34, 4.82), mat(0x1d4f91));
    stripe.position.y = 0.78;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 4.5), mat(0xe8edf2));
    roof.position.y = 1.98;
    const glass = mat(0x8eb4c8, { metalness: 0.35, roughness: 0.12, transparent: true, opacity: 0.88 });
    const windshield = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.72), glass);
    windshield.position.set(0, 1.42, 2.41);
    const rearGlass = windshield.clone();
    rearGlass.position.z = -2.41;
    rearGlass.rotation.y = Math.PI;
    for (const z of [-1.4, -0.4, 0.6, 1.5]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.46), glass);
      win.position.set(0.94, 1.32, z);
      win.rotation.y = Math.PI / 2;
      const winL = win.clone();
      winL.position.x = -0.94;
      winL.rotation.y = -Math.PI / 2;
      group.add(win, winL);
    }
    const lampL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mat(0xfff2c4, { emissive: 0xffe08a, emissiveIntensity: 0.9 }));
    lampL.position.set(-0.55, 0.72, 2.38);
    const lampR = lampL.clone();
    lampR.position.x = 0.55;
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.04), mat(0xff2a2a, { emissive: 0xaa1010, emissiveIntensity: 0.8 }));
    tailL.position.set(-0.6, 0.85, -2.42);
    const tailR = tailL.clone();
    tailR.position.x = 0.6;
    for (const [x, z] of [[-0.78, 1.5], [0.78, 1.5], [-0.78, -1.5], [0.78, -1.5]] as const) {
      const w = wheel(0.32, 0.1);
      w.position.set(x, 0.34, z);
      group.add(w);
    }
    const label = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), new THREE.MeshBasicMaterial({ map: plateTexture("GOA BUS") }));
    label.position.set(0, 1.62, -2.42);
    label.rotation.y = Math.PI;
    const dest = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 0.22),
      new THREE.MeshBasicMaterial({ map: textTexture(["GOA"], "#121212", "#f4f1e6", 512, 128) }),
    );
    dest.position.set(0, 1.78, 2.42);
    group.add(body, stripe, roof, windshield, rearGlass, lampL, lampR, tailL, tailR, label, dest, shadow(1.6));
  } else if (kind === "cow") {
    const hide = mat(0xf4f0e6, { roughness: 0.85 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 0.9, 5, 10), hide);
    body.rotation.z = Math.PI / 2;
    body.position.y = 0.74;
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), hide);
    hump.position.set(0, 0.98, 0.18);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), hide);
    head.scale.set(0.85, 0.8, 1.15);
    head.position.set(0, 0.8, 0.66);
    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), hide);
    earL.scale.set(0.5, 1, 0.4);
    earL.position.set(-0.16, 0.86, 0.6);
    const earR = earL.clone();
    earR.position.x = 0.16;
    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat(0xe7c2b0));
    snout.position.set(0, 0.7, 0.86);
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.2, 6), mat(0xe8d7b0));
    hornL.position.set(-0.1, 0.98, 0.6);
    hornL.rotation.z = 0.55;
    const hornR = hornL.clone();
    hornR.position.x = 0.1;
    hornR.rotation.z = -0.55;
    const spot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mat(0x2c2c2c));
    spot.scale.set(1, 0.55, 1.3);
    spot.position.set(0.2, 0.84, 0.02);
    const spot2 = spot.clone();
    spot2.position.set(-0.16, 0.8, -0.22);
    spot2.scale.set(0.8, 0.5, 1);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.015, 0.42, 6), hide);
    tail.position.set(0, 0.7, -0.62);
    tail.rotation.x = 0.6;
    for (const [x, z] of [[-0.16, 0.3], [0.16, 0.3], [-0.16, -0.34], [0.16, -0.34]] as const) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.44, 6), hide);
      leg.position.set(x, 0.22, z);
      const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 6), mat(0x2a2a2a));
      hoof.position.set(x, 0.03, z);
      group.add(leg, hoof);
    }
    group.add(body, hump, head, earL, earR, snout, hornL, hornR, spot, spot2, tail, shadow(0.85));
  } else if (kind === "scooter") {
    const mini = makeScooter(plate, "GOA", "black");
    mini.scale.setScalar(0.92);
    group.add(mini, shadow(0.8));
  } else if (kind === "barrier") {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 0.1), mat(0xf2f2f2));
    rail.position.y = 0.82;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 0.11), mat(0xd23b2f));
    stripe.position.y = 0.64;
    const rail2 = rail.clone();
    rail2.position.y = 0.46;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), mat(0xf4f4f4));
    legL.position.set(-0.62, 0.45, 0);
    const legR = legL.clone();
    legR.position.x = 0.62;
    const footL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.42), mat(0x333333));
    footL.position.set(-0.62, 0.03, 0);
    const footR = footL.clone();
    footR.position.x = 0.62;
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(0xffb000, { emissive: 0xff8a00, emissiveIntensity: 1.1 }));
    lamp.position.set(0, 0.96, 0);
    group.add(rail, stripe, rail2, legL, legR, footL, footR, lamp, shadow(0.85));
  } else if (kind === "pothole") {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.46, 18), mat(0x1c1916, { roughness: 1 }));
    hole.rotation.x = -Math.PI / 2;
    hole.position.y = 0.12;
    const rim = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.52, 18), mat(0x3a342c));
    rim.rotation.x = -Math.PI / 2;
    rim.position.y = 0.125;
    group.add(hole, rim, shadow(0.55));
  } else {
    const bump = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 0.46), mat(0xe0b423));
    bump.position.y = 0.14;
    for (let i = -3; i <= 3; i++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.47), mat(i % 2 === 0 ? 0x1a1a1a : 0xe0b423));
      band.position.set(i * 0.22, 0.15, 0);
      group.add(band);
    }
    group.add(bump, shadow(0.9));
  }
  return group;
}

function frondGeometry() {
  const segments = 8;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const push = (x: number, y: number, z: number, u: number, v: number) => {
    positions.push(x, y, z);
    uvs.push(u, v);
    return positions.length / 3 - 1;
  };
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = t * 2.15;
    const y = Math.sin(t * Math.PI) * 0.28 - t * t * 0.95;
    const half = 0.07 + Math.sin(t * Math.PI) * 0.16;
    push(-half, y, z, 0, t);
    push(half, y, z, 1, t);
    if (i < segments) {
      const k = i * 2;
      indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const z = t * 2.15;
    const y = Math.sin(t * Math.PI) * 0.28 - t * t * 0.95;
    const reach = 0.28 * Math.sin(t * Math.PI);
    for (const side of [-1, 1]) {
      const a = push(side * 0.04, y, z, 0.5, t);
      const b = push(side * reach, y - 0.04, z + 0.16, side < 0 ? 0 : 1, t);
      const c = push(side * 0.05, y - 0.02, z + 0.28, 0.5, t + 0.08);
      indices.push(a, b, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const FROND = frondGeometry();

export function makePalm() {
  const group = new THREE.Group();
  const trunkMat = mat(0x8a5a32, { roughness: 0.92 });
  const ringMat = mat(0x6e4526, { roughness: 0.95 });
  let y = 0;
  let x = 0;
  for (let i = 0; i < 9; i++) {
    const radius = 0.13 - i * 0.005;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(radius - 0.008, radius, 0.42, 8), trunkMat);
    x += 0.035;
    y += 0.38;
    seg.position.set(x, y, 0);
    seg.rotation.z = -0.07;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.01, 0.018, 5, 10), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, y + 0.16, 0);
    group.add(seg, ring);
  }
  const crown = new THREE.Group();
  crown.position.set(x, y + 0.12, 0);
  const frondMat = new THREE.MeshStandardMaterial({
    map: frondTexture(),
    color: 0xffffff,
    roughness: 0.7,
    side: THREE.DoubleSide,
  });
  for (let i = 0; i < 8; i++) {
    const frond = new THREE.Mesh(FROND, frondMat);
    frond.rotation.y = (i / 8) * Math.PI * 2;
    frond.rotation.x = 0.72 + (i % 2) * 0.12;
    frond.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.08;
    crown.add(frond);
  }
  for (let i = 0; i < 4; i++) {
    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), mat(0x6b4226, { roughness: 0.8 }));
    nut.position.set(Math.cos(i * 1.7) * 0.14, -0.1, Math.sin(i * 1.7) * 0.14);
    crown.add(nut);
  }
  group.add(crown, shadow(0.7));
  group.userData.crown = crown;
  return group;
}

export function makeJungleTree() {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 2.4, 7), mat(0x5a3a22, { roughness: 0.9 }));
  trunk.position.y = 1.2;
  const canopy = mat(0x1d6430, { roughness: 0.88 });
  const leaf = mat(0x2f8440, { roughness: 0.82 });
  const blobs: [number, number, number, number, boolean][] = [
    [0, 2.35, 0, 1.25, false],
    [0.85, 2.15, 0.25, 0.9, true],
    [-0.8, 2.2, -0.2, 0.95, true],
    [0.2, 2.95, -0.25, 0.78, false],
    [-0.25, 1.9, 0.7, 0.72, true],
    [0.45, 2.55, 0.55, 0.6, false],
    [-0.5, 2.7, -0.45, 0.58, true],
  ];
  group.add(trunk);
  for (const [x, y, z, r, alt] of blobs) {
    const blob = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), alt ? leaf : canopy);
    blob.scale.set(1.15, 0.78, 1.05);
    blob.position.set(x, y, z);
    group.add(blob);
  }
  group.add(shadow(1.1));
  return group;
}

const facadeCache = new Map<string, THREE.CanvasTexture>();

function facade(wall: string, shutter: string) {
  const key = `${wall}|${shutter}`;
  const hit = facadeCache.get(key);
  if (hit) return hit;
  const texture = facadeTexture(wall, shutter);
  facadeCache.set(key, texture);
  return texture;
}

export function makeHouse(color: number, tall = false, shutter = "#2f6b45") {
  const group = new THREE.Group();
  const h = tall ? 5.8 : 4.5;
  const wall = `#${color.toString(16).padStart(6, "0")}`;
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, h, 3.8),
    new THREE.MeshLambertMaterial({ map: facade(wall, shutter) }),
  );
  body.position.y = h / 2 + 0.12;
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.28, 3.95), new THREE.MeshLambertMaterial({ color: 0xe8dcc8 }));
  plinth.position.y = 0.14;
  const eaves = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.12, 4.5), new THREE.MeshLambertMaterial({ map: roofTexture() }));
  eaves.position.y = h + 0.18;
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.55, 1.45, 4),
    new THREE.MeshLambertMaterial({ map: roofTexture() }),
  );
  roof.position.y = h + 0.85;
  roof.rotation.y = Math.PI / 4;
  const balcony = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.72), mat(0xf7f1e6));
  balcony.position.set(0, 2.5, 2.1);
  const rail = new THREE.Group();
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 0.04), mat(0x2a2a2a, { metalness: 0.55 }));
  railBar.position.set(0, 2.92, 2.42);
  rail.add(railBar);
  for (let i = -4; i <= 4; i++) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.4, 0.03), mat(0x2a2a2a, { metalness: 0.5 }));
    post.position.set(i * 0.3, 2.72, 2.42);
    rail.add(post);
  }
  const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), mat(0xc43b6a, { roughness: 0.8 }));
  bloom.scale.set(1.4, 0.7, 0.8);
  bloom.position.set(-1.6, 1.1, 1.95);
  group.add(body, plinth, eaves, roof, balcony, rail, bloom);
  return group;
}

export function makeBillboard(lines: string[]) {
  const group = new THREE.Group();
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 2.5),
    new THREE.MeshBasicMaterial({ map: textTexture(lines, "#121212", "#ffffff"), side: THREE.DoubleSide }),
  );
  board.position.y = 2.7;
  const frame = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.7, 0.1), mat(0x3a3a3a, { metalness: 0.45 }));
  frame.position.set(0, 2.7, -0.06);
  const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 2.6, 8), mat(0x5a5a5a, { metalness: 0.55 }));
  postL.position.set(-1.9, 1.3, -0.08);
  const postR = postL.clone();
  postR.position.x = 1.9;
  const brace = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.06, 0.06), mat(0x4a4a4a, { metalness: 0.5 }));
  brace.position.set(0, 1.5, -0.08);
  group.add(frame, board, postL, postR, brace, shadow(1.4));
  return group;
}

export function makePitstopArch() {
  const group = new THREE.Group();
  const steel = mat(0x3a342c, { metalness: 0.45, roughness: 0.4 });
  const glow = mat(0x2a1c08, { emissive: 0xffb000, emissiveIntensity: 0.55 });
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.5, 0.18), steel);
  left.position.set(-2.2, 1.75, 0);
  const right = left.clone();
  right.position.x = 2.2;
  const top = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.22, 0.28), glow);
  top.position.y = 3.5;
  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.08, 2.2),
    mat(0x3a2410, { emissive: 0xff9a20, emissiveIntensity: 0.22 }),
  );
  canopy.position.set(0, 3.32, 0.7);
  canopy.rotation.x = -0.12;
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.58),
    new THREE.MeshBasicMaterial({ map: textTexture(["PITSTOP"], "#111111", "#ffd27a", 1024, 256), side: THREE.DoubleSide }),
  );
  sign.position.set(0, 3.52, 0.2);
  const bay = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.06, 5.2),
    mat(0x1a1a1a, { emissive: 0xffb000, emissiveIntensity: 0.28 }),
  );
  group.add(left, right, top, canopy, sign, bay);
  return group;
}

export function makeShack() {
  const group = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.1, 2.5), new THREE.MeshLambertMaterial({ color: 0xc4a06a }));
  wall.position.y = 1.05;
  const plank = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.08, 2.6), new THREE.MeshLambertMaterial({ color: 0x8a6238 }));
  plank.position.y = 2.12;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.5, 0.85, 4), new THREE.MeshLambertMaterial({ map: roofTexture() }));
  roof.position.y = 2.55;
  roof.rotation.y = Math.PI / 4;
  const awning = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 1.1), new THREE.MeshLambertMaterial({ color: 0xd23b2f }));
  awning.position.set(0, 1.85, 1.5);
  awning.rotation.x = 0.25;
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 0.4),
    new THREE.MeshBasicMaterial({ map: textTexture(["SHACK"], "#1b4d3e", "#f6e7b2", 512, 160) }),
  );
  sign.position.set(0, 1.55, 1.28);
  group.add(wall, plank, roof, awning, sign);
  return group;
}
