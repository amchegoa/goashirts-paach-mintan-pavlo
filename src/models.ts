import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { cloneFitted, rideModels } from "./assets";
import { facadeTexture, frondTexture, plateTexture, rentPlateTexture, roofTexture, surfaceMaps, teeTexture, textTexture } from "./textures";

let paintedFacade: THREE.Texture | null = null;

export function setPaintedFacade(texture: THREE.Texture | null) {
  paintedFacade = texture;
}

const TOON = (() => {
  const data = new Uint8Array([
    92, 78, 70, 255,
    168, 150, 132, 255,
    226, 214, 196, 255,
    255, 255, 255, 255,
  ]);
  const texture = new THREE.DataTexture(data, 4, 1);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.needsUpdate = true;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
})();

function shadow(radius: number) {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.035;
  return mesh;
}

function mat(color: number, extras: THREE.MeshToonMaterialParameters & { metalness?: number; roughness?: number } = {}) {
  const { metalness: _metal, roughness: _rough, ...rest } = extras;
  return new THREE.MeshToonMaterial({ color, gradientMap: TOON, ...rest });
}

function pbr(color: number, extras: THREE.MeshStandardMaterialParameters = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.04, ...extras });
}

function markShadow(root: THREE.Object3D) {
  root.traverse((node) => {
    if (node instanceof THREE.Mesh) {
      node.castShadow = true;
      node.receiveShadow = true;
    }
  });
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
  const red = mat(0xd0121a, { metalness: 0.42, roughness: 0.22 });
  const teal = mat(0x1aa6a6, { metalness: 0.28, roughness: 0.28 });
  const dark = mat(0x171717, { roughness: 0.62 });
  const chrome = mat(0xd8dee4, { metalness: 0.78, roughness: 0.22 });
  const rubber = mat(0x1a1a1a, { roughness: 0.88 });

  const floor = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.7), mat(0x2a2a2a, { roughness: 0.8 }));
  floor.position.set(0, 0.34, 0.08);
  const tunnel = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.46, 4, 8), red);
  tunnel.rotation.x = Math.PI / 2;
  tunnel.position.set(0, 0.42, 0.02);

  const rearBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.28, 4, 10), red);
  rearBody.rotation.x = Math.PI / 2;
  rearBody.position.set(0, 0.54, -0.34);
  const cowlL = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), red);
  cowlL.scale.set(0.55, 0.85, 1.55);
  cowlL.position.set(-0.2, 0.5, -0.06);
  const cowlR = cowlL.clone();
  cowlR.position.x = 0.2;
  const accent = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.42), teal);
  accent.position.set(0.2, 0.56, -0.18);

  const legShield = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.5, 16, 1, false, 0, Math.PI), red);
  legShield.rotation.y = Math.PI;
  legShield.position.set(0, 0.58, 0.42);
  const shieldLip = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.018, 8, 16, Math.PI), chrome);
  shieldLip.rotation.y = Math.PI;
  shieldLip.position.set(0, 0.82, 0.42);

  const seat = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 10), dark);
  seat.scale.set(1.05, 0.38, 1.45);
  seat.position.set(0, 0.78, -0.18);
  const stitch = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.34), mat(0xc8c2b4));
  stitch.position.set(0, 0.86, -0.18);
  const grab = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.016, 8, 14, Math.PI), chrome);
  grab.rotation.x = Math.PI / 2;
  grab.position.set(0, 0.78, -0.48);

  const fender = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.034, 8, 16, Math.PI * 1.2), red);
  fender.rotation.y = Math.PI / 2;
  fender.position.set(0, 0.3, -0.54);
  const frontFender = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.03, 8, 14, Math.PI), red);
  frontFender.rotation.y = Math.PI / 2;
  frontFender.position.set(0, 0.28, 0.58);

  const front = wheel(0.23, 0.065);
  front.position.set(0, 0.24, 0.58);
  const rear = wheel(0.23, 0.07);
  rear.position.set(0, 0.24, -0.52);

  const bars = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.42, 8), chrome);
  stem.position.set(0, 0.92, 0.38);
  stem.rotation.x = -0.16;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.82, 8), chrome);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, 1.12, 0.34);
  const gripL = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.14, 8), rubber);
  gripL.rotation.z = Math.PI / 2;
  gripL.position.set(-0.38, 1.12, 0.34);
  const gripR = gripL.clone();
  gripR.position.x = 0.38;
  const leverL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.02), chrome);
  leverL.position.set(-0.3, 1.1, 0.4);
  const leverR = leverL.clone();
  leverR.position.x = 0.3;
  const mirrorL = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), chrome);
  mirrorL.scale.set(1, 0.7, 0.32);
  mirrorL.position.set(-0.44, 1.3, 0.34);
  const mirrorR = mirrorL.clone();
  mirrorR.position.x = 0.44;
  bars.add(stem, bar, gripL, gripR, leverL, leverR, mirrorL, mirrorR);

  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 12, 10),
    mat(0xfff6d2, { emissive: 0xffe08a, emissiveIntensity: 1.4, roughness: 0.2 }),
  );
  lamp.scale.set(1, 0.82, 0.65);
  lamp.position.set(0, 0.76, 0.66);
  const tail = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.05, 0.03),
    new THREE.MeshBasicMaterial({ color: 0xff2a2a }),
  );
  tail.position.set(0, 0.6, -0.66);
  const blinkL = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffb000 }));
  blinkL.position.set(-0.16, 0.58, -0.64);
  const blinkR = blinkL.clone();
  blinkR.position.x = 0.16;
  const plateMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.15),
    new THREE.MeshBasicMaterial({ map: rentPlateTexture(plate) }),
  );
  plateMesh.position.set(0, 0.48, -0.68);
  plateMesh.rotation.y = Math.PI;

  const rider = new THREE.Group();
  const skin = mat(0xc68642, { roughness: 0.7 });
  const shirt = mat(0xf4efe4, { roughness: 0.72 });
  const shorts = mat(0x243044, { roughness: 0.82 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.3, 5, 10), shirt);
  torso.position.set(0, 1.16, -0.12);
  torso.rotation.x = 0.28;
  const shoulderL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), shirt);
  shoulderL.position.set(-0.16, 1.28, -0.08);
  const shoulderR = shoulderL.clone();
  shoulderR.position.x = 0.16;
  const print = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.46),
    new THREE.MeshBasicMaterial({ map: teeTexture(tee) }),
  );
  print.position.set(0, 1.16, -0.3);
  print.rotation.y = Math.PI;
  print.rotation.x = -0.28;
  const hip = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), shorts);
  hip.position.set(0, 0.9, -0.14);
  const thighL = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.2, 3, 6), shorts);
  thighL.position.set(-0.1, 0.72, -0.02);
  thighL.rotation.x = 1.05;
  const thighR = thighL.clone();
  thighR.position.x = 0.1;
  const shinL = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.18, 3, 6), skin);
  shinL.position.set(-0.11, 0.5, 0.14);
  const shinR = shinL.clone();
  shinR.position.x = 0.11;
  const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.18), mat(0xf4f1ea));
  shoeL.position.set(-0.11, 0.38, 0.2);
  const shoeR = shoeL.clone();
  shoeR.position.x = 0.11;
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.3, 3, 6), skin);
  armL.position.set(-0.22, 1.1, 0.1);
  armL.rotation.x = 1.05;
  armL.rotation.z = 0.38;
  const armR = armL.clone();
  armR.position.x = 0.22;
  armR.rotation.z = -0.38;
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), skin);
  handL.position.set(-0.36, 1.12, 0.34);
  const handR = handL.clone();
  handR.position.x = 0.36;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.08, 8), skin);
  neck.position.set(0, 1.38, -0.06);
  const helmetColor = helmet === "white" ? 0xf4f4f4 : helmet === "invite" ? 0xd4af37 : 0x1c1c1c;
  const lid = new THREE.Mesh(new THREE.SphereGeometry(0.168, 16, 12), mat(helmetColor, { roughness: 0.22, metalness: 0.18 }));
  lid.scale.set(1, 0.9, 1.08);
  lid.position.set(0, 1.52, -0.04);
  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 14, 10, 0, Math.PI * 2, 0.2, Math.PI * 0.38),
    mat(0x1a2830, { metalness: 0.5, roughness: 0.1, transparent: true, opacity: 0.82 }),
  );
  visor.rotation.x = 1.2;
  visor.position.set(0, 1.5, 0.04);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.014, 6, 16), mat(0xf0c419, { roughness: 0.35 }));
  band.rotation.x = Math.PI / 2;
  band.position.set(0, 1.5, -0.02);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.008, 6, 12, Math.PI), mat(0x222222));
  strap.rotation.x = 0.4;
  strap.position.set(0, 1.46, -0.08);
  const scarf = new THREE.Mesh(
    new THREE.PlaneGeometry(0.055, 0.26),
    new THREE.MeshStandardMaterial({ color: 0xd0121a, side: THREE.DoubleSide, roughness: 0.65 }),
  );
  scarf.position.set(0.13, 1.22, -0.2);
  scarf.rotation.x = -1.05;
  scarf.rotation.z = 0.16;
  const scarfTip = new THREE.Mesh(
    new THREE.PlaneGeometry(0.045, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xf0c419, side: THREE.DoubleSide, roughness: 0.65 }),
  );
  scarfTip.position.set(0, -0.15, 0);
  scarf.add(scarfTip);
  rider.add(torso, shoulderL, shoulderR, print, hip, thighL, thighR, shinL, shinR, shoeL, shoeR, armL, armR, handL, handR, neck, lid, visor, band, strap, scarf);
  group.userData.scarf = scarf;
  group.userData.rider = rider;

  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.28, 8), chrome);
  pipe.rotation.x = Math.PI / 2;
  pipe.position.set(0.2, 0.34, -0.58);
  const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.16, 8), chrome);
  muffler.rotation.x = Math.PI / 2;
  muffler.position.set(0.2, 0.34, -0.72);
  const flames: THREE.Object3D[] = [];
  for (const x of [-0.2, 0.2]) {
    const pipeSide = pipe.clone();
    pipeSide.position.x = x;
    const mufflerSide = muffler.clone();
    mufflerSide.position.x = x;
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 1.7, 8),
      new THREE.MeshBasicMaterial({ color: 0xff7a18, transparent: true, opacity: 0.92 }),
    );
    flame.rotation.x = -Math.PI / 2;
    flame.position.set(x, 0.3, -1.55);
    const flameCore = new THREE.Mesh(
      new THREE.ConeGeometry(0.05, 0.62, 7),
      new THREE.MeshBasicMaterial({ color: 0xfff1a8, transparent: true, opacity: 0.95 }),
    );
    flameCore.rotation.x = -Math.PI / 2;
    flameCore.position.set(x, 0.32, -1.12);
    const flameTail = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 6, 5),
      new THREE.MeshBasicMaterial({ color: 0xffb000, transparent: true, opacity: 0.7 }),
    );
    flameTail.scale.set(0.8, 0.8, 1.8);
    flameTail.position.set(x, 0.32, -1.62);
    flame.visible = false;
    flameCore.visible = false;
    flameTail.visible = false;
    flames.push(flame, flameCore, flameTail);
    group.add(pipeSide, mufflerSide, flame, flameCore, flameTail);
  }

  group.add(
    floor, tunnel, rearBody, cowlL, cowlR, accent, legShield, shieldLip, seat, stitch, grab,
    fender, frontFender, front, rear, bars, lamp, tail, blinkL, blinkR, plateMesh,
    rider,
  );
  group.userData.torso = print;
  group.userData.spin = [front, rear];
  group.userData.flame = flames;
  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(0.55, 3.2, 12, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfff1c2, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }),
  );
  beam.rotation.x = Math.PI / 2;
  beam.position.set(0, 0.55, 2.1);
  return group;
}

export function setTee(scooter: THREE.Group, tee: string) {
  const print = scooter.userData.torso as THREE.Mesh;
  const material = print.material as THREE.MeshBasicMaterial;
  material.map = teeTexture(tee);
  material.needsUpdate = true;
}

const CIRCUIT_COPY: Record<string, { ramp: string; barrier: string; dest: string }> = {
  morjim: { ramp: "MORJIM PWD", barrier: "MORJIM PWD", dest: "ASHWEM" },
  mapusa: { ramp: "MAPUSA MARKET", barrier: "MAPUSA PWD", dest: "MAPUSA" },
  baga: { ramp: "BAGA LANE", barrier: "BAGA PWD", dest: "CALANGUTE" },
  panjim: { ramp: "PANJIM TRAFFIC", barrier: "PANJIM TRAFFIC", dest: "PANJIM" },
  valpoi: { ramp: "VALPOI GHAT", barrier: "VALPOI PWD", dest: "VALPOI" },
};

function circuitCopy(circuitId: string) {
  return CIRCUIT_COPY[circuitId] || CIRCUIT_COPY.morjim;
}

export function makeObstacle(kind: string, plate: string, circuitId = "morjim") {
  const copy = circuitCopy(circuitId);
  const group = new THREE.Group();
  if (kind === "bus") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.98, 1.35, 5.15), mat(0xf7f4ee, { roughness: 0.32 }));
    body.position.y = 1.12;
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.96, 12, 8), mat(0xf4f7fb, { roughness: 0.32 }));
    nose.scale.set(1.02, 0.7, 0.52);
    nose.position.set(0, 1.05, 2.28);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.28, 5.2), mat(0x1d4f91));
    stripe.position.y = 1.28;
    const stripe2 = new THREE.Mesh(new THREE.BoxGeometry(2.03, 0.12, 5.2), mat(0xe36b2c));
    stripe2.position.y = 1.02;
    group.add(stripe2);
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.28, 5.18), mat(0x163e78));
    skirt.position.y = 0.52;
    const roof = new THREE.Mesh(new THREE.SphereGeometry(0.98, 12, 8), mat(0xf7fbff));
    roof.scale.set(1.02, 0.26, 2.45);
    roof.position.y = 1.78;
    group.add(skirt);
    const glass = mat(0x8eb4c8, { metalness: 0.35, roughness: 0.12, transparent: true, opacity: 0.88 });
    const windshield = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.72), glass);
    windshield.position.set(0, 1.46, 2.56);
    const rearGlass = windshield.clone();
    rearGlass.position.z = -2.56;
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
    lampL.position.set(-0.55, 0.72, 2.52);
    const lampR = lampL.clone();
    lampR.position.x = 0.55;
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.04), mat(0xff2a2a, { emissive: 0xaa1010, emissiveIntensity: 0.8 }));
    tailL.position.set(-0.6, 0.85, -2.56);
    const tailR = tailL.clone();
    tailR.position.x = 0.6;
    for (const [x, z] of [[-0.78, 1.5], [0.78, 1.5], [-0.78, -1.35], [0.78, -1.35], [-0.78, -1.7], [0.78, -1.7]] as const) {
      const w = wheel(0.32, 0.1);
      w.position.set(x, 0.34, z);
      group.add(w);
    }
    const label = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.32), new THREE.MeshBasicMaterial({ map: plateTexture("KADAMBA") }));
    label.position.set(0, 1.62, -2.55);
    label.rotation.y = Math.PI;
    const dest = new THREE.Mesh(
      new THREE.PlaneGeometry(1.25, 0.26),
      new THREE.MeshBasicMaterial({ map: textTexture([copy.dest], "#111111", "#f0c419", 512, 128) }),
    );
    dest.position.set(0, 1.82, 2.55);
    group.add(body, nose, stripe, roof, windshield, rearGlass, lampL, lampR, tailL, tailR, label, dest, shadow(1.6));
  } else if (kind === "cow") {
    const hide = mat(0xf4efe2, { roughness: 0.85 });
    const brown = mat(0x7a3e22, { roughness: 0.86 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), hide);
    body.scale.set(0.62, 0.58, 1.95);
    body.position.y = 1.16;
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), mat(0xe8d2b4));
    belly.scale.set(0.9, 0.45, 1.5);
    belly.position.set(0, 0.82, 0.02);
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), hide);
    hump.position.set(0, 1.18, 0.22);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), hide);
    head.scale.set(0.9, 0.82, 1.2);
    head.position.set(0, 0.98, 0.82);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.28, 8), hide);
    neck.position.set(0, 0.92, 0.62);
    neck.rotation.x = 0.7;
    group.add(neck);
    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), hide);
    earL.scale.set(0.45, 1.15, 0.35);
    earL.position.set(-0.2, 1.05, 0.74);
    const earR = earL.clone();
    earR.position.x = 0.2;
    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), mat(0xe7b8a4));
    snout.position.set(0, 0.86, 1.05);
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.28, 6), mat(0xe8d7b0));
    hornL.position.set(-0.12, 1.22, 0.74);
    hornL.rotation.z = 0.7;
    const hornR = hornL.clone();
    hornR.position.x = 0.12;
    hornR.rotation.z = -0.7;
    const spot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), brown);
    spot.scale.set(1.05, 0.62, 1.45);
    spot.position.set(0.24, 0.98, 0.04);
    const spot2 = spot.clone();
    spot2.position.set(-0.2, 0.94, -0.28);
    spot2.scale.set(0.9, 0.55, 1.15);
    const spot3 = spot.clone();
    spot3.position.set(0.08, 1.02, -0.42);
    spot3.scale.set(0.7, 0.45, 0.8);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.02, 0.62, 6), hide);
    tail.position.set(0, 0.78, -0.92);
    tail.rotation.x = 0.35;
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), brown);
    tuft.position.set(0, 0.46, -1.02);
    group.add(spot3, tuft);
    for (const [x, z] of [[-0.3, 0.42], [0.3, 0.42], [-0.3, -0.5], [0.3, -0.5]] as const) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, 0.86, 6), mat(0xc4a882));
      leg.position.set(x, 0.44, z);
      const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.07, 6), mat(0x2a2a2a));
      hoof.position.set(x, 0.04, z);
      group.add(leg, hoof);
    }
    group.add(body, belly, hump, head, earL, earR, snout, hornL, hornR, spot, spot2, tail, shadow(0.95));
    group.scale.setScalar(1.28);
  } else if (kind === "rival") {
    const rival = makeRival(plate);
    group.add(rival, shadow(0.7));
    group.userData.spin = rival.userData.spin;
    group.userData.rider = rival.userData.rider;
  } else if (kind === "boost") {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.07, 8, 22),
      new THREE.MeshBasicMaterial({ color: 0x3dff8a }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.85;
    const gold = new THREE.Mesh(
      new THREE.TorusGeometry(0.52, 0.045, 8, 22),
      new THREE.MeshBasicMaterial({ color: 0xffd24a }),
    );
    gold.rotation.x = Math.PI / 2;
    gold.position.y = 0.85;
    const glow = new THREE.Mesh(
      new THREE.CircleGeometry(0.46, 18),
      new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: 0.28, side: THREE.DoubleSide }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.06;
    group.add(ring, gold, glow, shadow(0.55));
    group.userData.orb = ring;
  } else if (kind === "ramp") {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.18, 3.6), mat(0xf0c419, { roughness: 0.45 }));
    deck.position.set(0, 0.62, 0.1);
    deck.rotation.x = -0.38;
    const lip = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.05, 0.2), mat(0x171717));
    lip.position.set(0, 0.55, 1.7);
    for (let i = 0; i < 7; i++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.05, 0.22), mat(i % 2 ? 0x171717 : 0xffe08a));
      band.position.set(0, 0.74, -1.25 + i * 0.48);
      band.rotation.x = -0.38;
      group.add(band);
    }
    for (const x of [-1.32, 1.32]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 3.3), mat(0xf0c419));
      rail.position.set(x, 0.98, 0.05);
      rail.rotation.x = -0.38;
      group.add(rail);
    }
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 0.62),
      new THREE.MeshBasicMaterial({ map: textTexture([copy.ramp, "WORK IN PROGRESS"], "#111111", "#ffe08a", 768, 220), side: THREE.DoubleSide }),
    );
    sign.position.set(0, 1.45, -1.25);
    sign.rotation.y = Math.PI;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.35, 0.08), mat(0x333333));
    post.position.set(0.85, 0.68, -1.25);
    const postL = post.clone();
    postL.position.x = -0.85;
    group.add(deck, lip, sign, post, postL, shadow(1.2));
  } else if (kind === "taxi" || kind === "hatch" || kind === "jeep" || kind === "delivery") {
    const models = rideModels();
    const source = kind === "taxi" ? models.taxi : kind === "hatch" ? models.sedan : kind === "jeep" ? models.van : null;
    const fitted = cloneFitted(source, kind === "jeep" ? 1.55 : 1.35);
    if (fitted && kind !== "delivery") {
      if (kind === "taxi") {
        fitted.traverse((node) => {
          if (!(node instanceof THREE.Mesh)) return;
          const material = node.material;
          if (material instanceof THREE.MeshStandardMaterial) {
            node.material = material.clone();
            (node.material as THREE.MeshStandardMaterial).color.offsetHSL(0.08, 0.15, 0.02);
          }
        });
      }
      fitted.updateMatrixWorld(true);
      const bounds = new THREE.Box3().setFromObject(fitted);
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.38, 0.12),
        new THREE.MeshBasicMaterial({ map: plateTexture(kind === "taxi" ? "GA 03 T" : "GA 03") }),
      );
      const plateY = bounds.min.y + (bounds.max.y - bounds.min.y) * 0.33;
      plate.position.set((bounds.min.x + bounds.max.x) * 0.5, plateY, bounds.min.z + 0.045);
      plate.rotation.y = Math.PI;
      group.add(fitted, plate, shadow(1.15));
    } else {
      const traffic = makeTraffic(kind);
      group.add(traffic, shadow(kind === "delivery" ? 0.7 : 1.15));
      group.userData.spin = traffic.userData.spin;
    }
  } else if (kind === "barrier") {
    const maps = surfaceMaps();
    const yellow = pbr(0xd6a416, { roughness: 0.48, metalness: 0.18 });
    const black = pbr(0x1a1a1a, { roughness: 0.62 });
    const steel = pbr(0xb7b1a6, {
      map: maps?.concrete,
      normalMap: maps?.concreteNormal,
      roughnessMap: maps?.concreteRough,
      roughness: 0.86,
      metalness: 0.08,
    });
    const jersey = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.72, 0.42), steel);
    jersey.position.set(0, 0.36, -0.28);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.12, 0.44), yellow);
    stripe.position.set(0, 0.52, -0.28);
    group.add(jersey, stripe);
    for (let i = 0; i < 4; i++) {
      const bag = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), pbr(0xc2b089, { roughness: 0.92 }));
      bag.scale.set(1.35, 0.55, 0.85);
      bag.position.set(-0.55 + (i % 2) * 0.28, 0.1 + Math.floor(i / 2) * 0.16, 0.42);
      bag.rotation.y = i * 0.4;
      group.add(bag);
    }
    for (let i = 0; i < 7; i++) {
      const rubble = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.08 + (i % 3) * 0.03, 0),
        pbr(i % 2 ? 0xa24a32 : 0x6e3a28, { map: maps?.laterite, roughness: 0.95 }),
      );
      rubble.position.set(-0.7 + i * 0.22, 0.07, 0.62);
      rubble.rotation.set(i * 0.5, i * 0.3, i * 0.2);
      group.add(rubble);
    }
    for (const x of [-0.7, 0.7]) {
      const legA = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.98, 0.08), yellow);
      legA.position.set(x, 0.5, 0.2);
      legA.rotation.x = 0.32;
      const legB = legA.clone();
      legB.position.z = -0.2;
      legB.rotation.x = -0.32;
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.58), steel);
      foot.position.set(x, 0.05, 0);
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.22), mat(0xc4b48a, { roughness: 0.95 }));
      bag.position.set(x, 0.14, 0.28);
      group.add(legA, legB, foot, bag);
    }
    for (const y of [0.52, 0.86]) {
      for (let i = 0; i < 7; i++) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.07), i % 2 ? black : yellow);
        band.position.set(-0.6 + i * 0.2, y, 0);
        group.add(band);
      }
      const reflect = new THREE.Mesh(
        new THREE.BoxGeometry(1.48, 0.035, 0.08),
        mat(0xfff6d2, { emissive: 0xffe7a0, emissiveIntensity: 0.7, roughness: 0.25 }),
      );
      reflect.position.set(0, y + 0.09, 0.01);
      group.add(reflect);
    }
    for (const x of [-1.02, 1.02]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.42, 10), mat(0xef6a12, { roughness: 0.55 }));
      cone.position.set(x, 0.24, 0.22);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.06, 10), mat(0xf4f1e8));
      band.position.set(x, 0.28, 0.22);
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.045, 0.28), steel);
      base.position.set(x, 0.025, 0.22);
      group.add(cone, band, base);
    }
    const board = new THREE.Mesh(
      new THREE.PlaneGeometry(1.35, 0.32),
      new THREE.MeshBasicMaterial({ map: textTexture([copy.barrier], "#111111", "#ffe08a", 512, 128), side: THREE.DoubleSide }),
    );
    board.position.set(0, 1.18, 0.02);
    board.rotation.y = Math.PI;
    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffb000, emissive: 0xff9a12, emissiveIntensity: 1.4, roughness: 0.3 }),
    );
    beacon.position.set(0, 1.42, 0);
    const glow = new THREE.PointLight(0xffb000, 1.6, 6, 2);
    glow.position.set(0, 1.5, 0);
    glow.castShadow = false;
    group.userData.beacon = beacon;
    group.userData.glow = glow;
    const coneModel = cloneFitted(rideModels().cone, 0.48);
    if (coneModel) {
      coneModel.position.set(1.05, 0, 0.15);
      group.add(coneModel);
    }
    group.add(board, beacon, glow, shadow(1.15));
    markShadow(group);
  } else if (kind === "pothole" || kind === "puddle") {
    const maps = surfaceMaps();
    const profile = [
      new THREE.Vector2(0.02, -0.28),
      new THREE.Vector2(0.42, -0.28),
      new THREE.Vector2(0.58, -0.16),
      new THREE.Vector2(0.74, -0.05),
      new THREE.Vector2(0.9, 0.012),
      new THREE.Vector2(1.08, 0.034),
    ];
    const bowl = new THREE.Mesh(
      new THREE.LatheGeometry(profile, 26),
      pbr(0x1a1c1e, {
        map: maps?.asphalt,
        roughness: 0.96,
        side: THREE.DoubleSide,
      }),
    );
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(0.46, 20),
      pbr(0x0d0e10, { roughness: 0.98 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.272;
    const lip = new THREE.Mesh(
      new THREE.RingGeometry(0.78, 1.16, 26),
      pbr(0x2a2c30, { roughness: 0.9, side: THREE.DoubleSide }),
    );
    lip.rotation.x = -Math.PI / 2;
    lip.position.y = 0.03;
    for (let i = 0; i < 18; i++) {
      const chip = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.045 + (i % 4) * 0.02, 0),
        pbr(i % 2 ? 0xb08968 : 0x4a3a30, { roughness: 0.9 }),
      );
      const angle = i * 0.38;
      const radius = 0.88 + (i % 3) * 0.06;
      chip.position.set(Math.cos(angle) * radius, 0.034, Math.sin(angle) * radius * 0.92);
      chip.rotation.set(i * 0.4, i * 0.7, i * 0.2);
      group.add(chip);
    }
    for (const [x, z, rot, len] of [[0.48, 0.52, 0.7, 1.05], [-0.5, 0.3, -0.9, 0.88], [0.16, -0.58, 0.2, 0.96]] as const) {
      const crack = new THREE.Mesh(new THREE.BoxGeometry(len, 0.012, 0.035), pbr(0x141210, { roughness: 0.95 }));
      crack.position.set(x, 0.022, z);
      crack.rotation.y = rot;
      group.add(crack);
    }
    if (kind === "puddle") {
      const water = new THREE.Mesh(
        new THREE.CircleGeometry(0.5, 22),
        new THREE.MeshPhysicalMaterial({
          color: 0x8eb4c4,
          roughness: 0.06,
          metalness: 0.22,
          transparent: true,
          opacity: 0.82,
          envMapIntensity: 1.8,
        }),
      );
      water.rotation.x = -Math.PI / 2;
      water.position.y = -0.16;
      group.add(water);
    }
    group.userData.holeRadius = 0.86;
    group.add(bowl, floor, lip);
    markShadow(group);
  } else if (kind === "coin") {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe08a }));
    orb.position.y = 0.85;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.42, 20),
      new THREE.MeshBasicMaterial({ color: 0xffc14a, side: THREE.DoubleSide }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    group.userData.orb = orb;
    group.add(orb, ring);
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

export function makePalm(variant = 0) {
  const palms = rideModels().palms;
  if (palms.length) {
    const fitted = cloneFitted(palms[variant % palms.length], 6.4);
    if (fitted) {
      const group = new THREE.Group();
      group.add(fitted);
      group.userData.crown = fitted;
      markShadow(group);
      return group;
    }
  }
  const group = new THREE.Group();
  const maps = surfaceMaps();
  const trunkMat = pbr(0x8a5a32, { map: maps?.bark, normalMap: maps?.barkNormal, roughnessMap: maps?.barkRough, roughness: 0.9 });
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
  const frondMat = pbr(0xffffff, {
    map: frondTexture(),
    roughness: 0.78,
    side: THREE.DoubleSide,
  });
  for (let i = 0; i < 12; i++) {
    const frond = new THREE.Mesh(FROND, frondMat);
    frond.rotation.y = (i / 12) * Math.PI * 2;
    frond.rotation.x = 0.62 + (i % 3) * 0.1;
    frond.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.1;
    frond.scale.setScalar(0.92 + (i % 3) * 0.08);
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

export function foliageClumpGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  const cards: [number, number, number, number, number][] = [
    [0, 0.28, 0, 0.72, 0.5],
    [0.12, 0.24, 0.08, 0.58, 0.42],
    [-0.1, 0.22, -0.06, 0.54, 0.4],
    [0.04, 0.36, -0.04, 0.46, 0.34],
    [-0.06, 0.18, 0.1, 0.4, 0.3],
  ];
  cards.forEach(([x, y, z, w, h], index) => {
    const card = new THREE.PlaneGeometry(w, h);
    card.rotateY((index * Math.PI) / cards.length);
    card.translate(x, y, z);
    parts.push(card);
  });
  const merged = mergeGeometries(parts, false) ?? parts[0];
  merged.computeVertexNormals();
  return merged;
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
  const painted = paintedFacade ? paintedFacade.clone() : facade(wall, shutter);
  if (paintedFacade) {
    painted.wrapS = THREE.RepeatWrapping;
    painted.wrapT = THREE.RepeatWrapping;
    painted.repeat.set(1, tall ? 1.35 : 1);
    painted.needsUpdate = true;
  }
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, h, 3.8),
    new THREE.MeshStandardMaterial({
      map: painted,
      color: paintedFacade ? color : 0xffffff,
      roughness: 0.78,
      metalness: 0.02,
    }),
  );
  body.position.y = h / 2 + 0.12;
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.28, 3.95), mat(0xf3ead8));
  plinth.position.y = 0.14;
  const eaves = new THREE.Mesh(
    new THREE.BoxGeometry(5.5, 0.18, 4.9),
    new THREE.MeshStandardMaterial({ map: roofTexture(), roughness: 0.82 }),
  );
  eaves.position.y = h + 0.2;
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.55, 1.55, 4),
    new THREE.MeshToonMaterial({ map: roofTexture(), color: 0xffd2c4, gradientMap: TOON }),
  );
  roof.position.y = h + 0.9;
  roof.rotation.y = Math.PI / 4;
  for (const x of [-2.15, 2.15]) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, 0.16), mat(0xf7f3ea));
    trim.position.set(x, h / 2 + 0.12, 1.92);
    group.add(trim);
  }
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.14, 3.95), mat(0xf7f3ea));
  cornice.position.y = h + 0.02;
  const balcony = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.72), mat(0xf7f1e6));
  balcony.position.set(0, 2.5, 2.1);
  group.add(cornice);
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
    new THREE.PlaneGeometry(4.4, 2.2),
    new THREE.MeshBasicMaterial({ map: textTexture(lines, "#0d1b2a", "#ffe08a"), side: THREE.DoubleSide }),
  );
  board.position.set(0, 2.7, 0.12);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(4.65, 2.45, 0.12), mat(0xf0c419, { metalness: 0.2 }));
  frame.position.set(0, 2.7, 0);
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(6.2, 3.1),
    new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.12, depthWrite: false }),
  );
  glow.position.set(0, 2.7, 0.16);
  const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 2.6, 8), mat(0x5a5a5a, { metalness: 0.55 }));
  postL.position.set(-1.9, 1.3, -0.08);
  const postR = postL.clone();
  postR.position.x = 1.9;
  const brace = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.06, 0.06), mat(0x4a4a4a, { metalness: 0.5 }));
  brace.position.set(0, 1.5, -0.08);
  group.add(frame, board, glow, postL, postR, brace, shadow(1.4));
  return group;
}

export function makeAdGantry(lines: string[]) {
  const group = new THREE.Group();
  const steel = mat(0x2c3338, { metalness: 0.45, roughness: 0.4 });
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.22, 6.4, 0.22), steel);
  left.position.set(-4.4, 3.2, 0);
  const right = left.clone();
  right.position.x = 4.4;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(9.1, 0.16, 0.2), steel);
  beam.position.y = 6.3;
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.55),
    new THREE.MeshBasicMaterial({ map: textTexture(lines, "#0d1b2a", "#ffe08a"), side: THREE.DoubleSide }),
  );
  board.position.set(0, 5.35, 0.12);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(7.45, 1.75, 0.08), mat(0xf0c419));
  frame.position.set(0, 5.35, 0.02);
  group.add(left, right, beam, frame, board);
  return group;
}

export function makeChapel() {
  const group = new THREE.Group();
  const white = mat(0xf7f4ee, { roughness: 0.7 });
  const nave = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 3.2), white);
  nave.position.y = 1.1;
  const gable = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.3, 4), white);
  gable.position.y = 2.7;
  gable.rotation.y = Math.PI / 4;
  const step = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.35, 0.3), white);
  step.position.set(0, 2.15, 1.55);
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), white);
  crossV.position.set(0, 3.5, 0);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.08), white);
  crossH.position.set(0, 3.62, 0);
  const niche = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffe1a0 }),
  );
  niche.position.set(0, 1.3, 1.62);
  group.add(nave, gable, step, crossV, crossH, niche);
  return group;
}

export function makeKhuris() {
  const group = new THREE.Group();
  const white = mat(0xf7f4ee);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.7), white);
  base.position.y = 0.18;
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.16), white);
  post.position.y = 1.05;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 0.12), white);
  arm.position.y = 1.45;
  group.add(base, post, arm);
  return group;
}

export function makeMilestone(text: string) {
  const group = new THREE.Group();
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 0.7),
    new THREE.MeshBasicMaterial({ map: textTexture([text], "#1b7a38", "#ffffff", 768, 220), side: THREE.DoubleSide }),
  );
  board.position.y = 1.35;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.3, 6), mat(0xd8dee4, { metalness: 0.4 }));
  post.position.y = 0.65;
  group.add(board, post);
  return group;
}

function jaggedPatch(radius: number, color: number, y: number) {
  const shape = new THREE.Shape();
  const steps = 16;
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const wobble = radius * (0.82 + ((i * 13) % 5) * 0.05);
    const x = Math.cos(angle) * wobble;
    const z = Math.sin(angle) * wobble;
    if (i === 0) shape.moveTo(x, z);
    else shape.lineTo(x, z);
  }
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat(color, { roughness: 1 }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = y;
  return mesh;
}

function makeTraffic(kind: string) {
  const group = new THREE.Group();
  const spin: THREE.Object3D[] = [];
  const addWheel = (x: number, z: number, radius = 0.28) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.16, 10), mat(0x171717, { roughness: 0.9 }));
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, radius, z);
    group.add(wheel);
    spin.push(wheel);
  };
  if (kind === "delivery") {
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.72, 4, 10), pbr(0xf0c419, { roughness: 0.32, metalness: 0.18 }));
    body.rotation.x = Math.PI / 2;
    body.position.y = 0.5;
    const shield = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), pbr(0xf7f1dc, { roughness: 0.28, metalness: 0.12 }));
    shield.scale.set(1.05, 0.7, 0.45);
    shield.position.set(0, 0.72, 0.42);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.38), pbr(0x1f6b3a, { roughness: 0.55 }));
    box.position.set(0, 0.78, -0.46);
    const rider = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.32, 4, 8), pbr(0x2c4a7c, { roughness: 0.62 }));
    rider.position.set(0, 0.98, 0.02);
    const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.22, 3, 6), pbr(0xc68642, { roughness: 0.55 }));
    armL.position.set(-0.16, 0.92, 0.22);
    armL.rotation.x = 0.9;
    const armR = armL.clone();
    armR.position.x = 0.16;
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), pbr(0xf4f4f4, { roughness: 0.35 }));
    lid.position.set(0, 1.32, 0.02);
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), pbr(0x1a3040, { roughness: 0.12, metalness: 0.4 }));
    visor.scale.set(1.1, 0.45, 0.55);
    visor.position.set(0, 1.3, 0.1);
    addWheel(0, 0.42, 0.2);
    addWheel(0, -0.42, 0.2);
    group.add(body, shield, box, rider, armL, armR, lid, visor);
  } else {
    const paint = kind === "taxi" ? 0xf7f4ee : kind === "jeep" ? 0x3f4a32 : kind === "hatch" ? 0xd23b3b : 0xc5ced6;
    const roofPaint = kind === "taxi" ? 0x171717 : kind === "jeep" ? 0x3a4038 : 0x2a3036;
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.4, kind === "jeep" ? 2.55 : 2.85), mat(paint, { roughness: 0.3, metalness: 0.22 }));
    body.position.y = 0.5;
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 8), mat(paint, { roughness: 0.28, metalness: 0.25 }));
    hood.scale.set(1.02, 0.28, 0.78);
    hood.position.set(0, 0.6, 0.92);
    const trunk = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), mat(paint));
    trunk.scale.set(1.15, 0.28, 0.55);
    trunk.position.set(0, 0.58, -1.05);
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.32, kind === "jeep" ? 0.08 : 0.46, kind === "jeep" ? 1.05 : 1.28),
      mat(roofPaint, { roughness: 0.3 }),
    );
    cabin.position.set(0, kind === "jeep" ? 1.16 : 0.96, kind === "jeep" ? -0.2 : -0.08);
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.16, 0.36),
      mat(0x6f9eb4, { metalness: 0.45, roughness: 0.08, transparent: true, opacity: 0.78 }),
    );
    glass.position.set(0, 0.94, kind === "jeep" ? 0.38 : 0.56);
    glass.rotation.x = -0.48;
    const rearGlass = glass.clone();
    rearGlass.position.z = -0.68;
    rearGlass.rotation.x = 0.42;
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.12), mat(0x2a2a2a));
    bumper.position.set(0, 0.32, 1.42);
    group.add(hood, trunk, rearGlass, bumper);
    const lampL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat(0xfff2c4, { emissive: 0xffe08a, emissiveIntensity: 0.9 }));
    lampL.position.set(-0.5, 0.52, 1.4);
    const lampR = lampL.clone();
    lampR.position.x = 0.5;
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.05), mat(0xff2a2a, { emissive: 0xaa1010, emissiveIntensity: 0.8 }));
    tailL.position.set(-0.48, 0.52, -1.42);
    const tailR = tailL.clone();
    tailR.position.x = 0.48;
    group.add(tailL, tailR);
    if (kind === "taxi") {
      const sign = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.18, 0.18),
        new THREE.MeshBasicMaterial({ map: textTexture(["TAXI"], "#1d4f91", "#f0c419", 256, 96) }),
      );
      sign.position.set(0, 1.38, 0.08);
      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.04, 0.7), mat(0xf0c419, { metalness: 0.2 }));
      rack.position.set(0, 1.24, -0.15);
      group.add(sign, rack);
    }
    if (kind === "jeep") {
      const bar = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 6, 12, Math.PI), mat(0x1a1a1a, { metalness: 0.4 }));
      bar.rotation.y = Math.PI / 2;
      bar.position.set(0, 1.15, -0.15);
      const spare = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 12), mat(0x171717));
      spare.position.set(0, 0.62, -1.48);
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.5), mat(0xf0c419));
      board.position.set(0.42, 1.28, -0.1);
      board.rotation.x = 0.2;
      group.add(bar, spare, board);
    }
    for (const [x, z] of [[-0.72, 0.85], [0.72, 0.85], [-0.72, -0.85], [0.72, -0.85]] as const) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.04, 6, 10, Math.PI), mat(paint));
      arch.rotation.y = Math.PI / 2;
      arch.position.set(x, 0.32, z);
      group.add(arch);
    }
    for (const [x, z] of [[-0.68, 0.85], [0.68, 0.85], [-0.68, -0.85], [0.68, -0.85]] as const) {
      const tire = wheel(0.28, 0.08);
      tire.position.set(x, 0.28, z);
      group.add(tire);
      spin.push(tire);
    }
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), new THREE.MeshBasicMaterial({ map: plateTexture(kind === "taxi" ? "GA 03 T" : "GA 03") }));
    plate.position.set(0, 0.4, -1.46);
    plate.rotation.y = Math.PI;
    group.add(body, cabin, glass, lampL, lampR, plate);
  }
  group.userData.spin = spin;
  return group;
}

export function makeCheckpointGantry(label: string, sponsor = "goashirts") {
  const group = new THREE.Group();
  const steel = mat(0x3a342c, { metalness: 0.4, roughness: 0.42 });
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.22, 5.7, 0.22), steel);
  left.position.set(-4.35, 2.85, 0);
  const right = left.clone();
  right.position.x = 4.35;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.18, 0.22), steel);
  beam.position.y = 5.62;
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 0.7),
    new THREE.MeshBasicMaterial({ map: textTexture([label], "#111111", "#ffd27a", 1024, 256), side: THREE.DoubleSide }),
  );
  sign.position.set(0, 5.18, 0.08);
  const brand = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.32),
    new THREE.MeshBasicMaterial({ map: textTexture([sponsor], "#0d1b2a", "#ffe08a", 768, 128), side: THREE.DoubleSide }),
  );
  brand.position.set(0, 5.62, 0.08);
  group.add(left, right, beam, sign, brand);
  if (label.startsWith("FINISH")) {
    for (let i = 0; i < 8; i++) {
      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(0.42, 0.28),
        new THREE.MeshBasicMaterial({ color: i % 2 ? 0x111111 : 0xf7f4ee, side: THREE.DoubleSide }),
      );
      flag.position.set(-1.6 + i * 0.46, 4.7, 0.1);
      group.add(flag);
    }
    group.userData.flags = true;
  }
  return group;
}

export function makePitstopBay() {
  const group = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 4.4), mat(0x2a2418, { emissive: 0x3a2a10, emissiveIntensity: 0.2 }));
  pad.position.y = 0.03;
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.4, 0.12), mat(0x3a342c));
  postL.position.set(-1.3, 1.2, -1.6);
  const postR = postL.clone();
  postR.position.x = 1.3;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.1, 2.2), mat(0x5a3a18, { emissive: 0xffb000, emissiveIntensity: 0.25 }));
  roof.position.set(0, 2.4, -1.4);
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.46),
    new THREE.MeshBasicMaterial({ map: textTexture(["PITSTOP"], "#111111", "#ffd27a", 1024, 256), side: THREE.DoubleSide }),
  );
  sign.position.set(0, 2.05, -0.4);
  sign.rotation.y = Math.PI;
  group.add(pad, postL, postR, roof, sign);
  return group;
}

const RIVAL_PAINT = [0x1f6feb, 0x2f9e44, 0xf0c419, 0xf4f1ea, 0xe36b2c, 0x7b4dff, 0x1aa6a6];

function makeRival(seed: string) {
  const group = new THREE.Group();
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash + seed.charCodeAt(i) * (i + 3)) % RIVAL_PAINT.length;
  const paint = RIVAL_PAINT[hash];
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), mat(paint, { metalness: 0.35, roughness: 0.28 }));
  body.scale.set(0.9, 0.72, 1.4);
  body.position.set(0, 0.5, -0.08);
  const shield = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), mat(paint, { metalness: 0.3, roughness: 0.3 }));
  shield.scale.set(0.95, 1.1, 0.72);
  shield.position.set(0, 0.66, 0.4);
  const seat = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mat(0x171717));
  seat.scale.set(1, 0.4, 1.3);
  seat.position.set(0, 0.74, -0.18);
  const rider = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.3, 3, 6), mat(hash % 2 ? 0x1d2a44 : 0x1a1a1a));
  rider.position.set(0, 1.08, -0.1);
  rider.rotation.x = 0.25;
  const lid = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), mat(hash % 3 === 0 ? 0xf4f4f4 : 0x202020));
  lid.position.set(0, 1.42, -0.04);
  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0xff2a2a, { emissive: 0xd41414, emissiveIntensity: 1.1 }));
  tail.position.set(0, 0.52, -0.52);
  group.add(seat, tail);
  const spin: THREE.Object3D[] = [];
  for (const z of [0.5, -0.46]) {
    const tire = wheel(0.22, 0.06);
    tire.position.set(0, 0.22, z);
    group.add(tire);
    spin.push(tire);
  }
  const bars = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.62, 6), mat(0xd8dee4, { metalness: 0.6 }));
  bars.rotation.z = Math.PI / 2;
  bars.position.set(0, 1.02, 0.34);
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.16),
    new THREE.MeshBasicMaterial({ map: textTexture(["03 PATRAO"], "#111111", "#ffe08a", 512, 160) }),
  );
  plate.position.set(0, 0.62, -0.58);
  plate.rotation.y = Math.PI;
  group.add(body, shield, rider, lid, bars, plate);
  group.scale.setScalar(1.18);
  group.userData.spin = spin;
  group.userData.rider = rider;
  return group;
}

function gloss(color: number, extras: THREE.MeshPhysicalMaterialParameters = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.35,
    roughness: 0.28,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
    ...extras,
  });
}

function mirrorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const sky = ctx.createLinearGradient(0, 0, 0, 64);
  sky.addColorStop(0, "#9ec8e8");
  sky.addColorStop(0.45, "#f0c48a");
  sky.addColorStop(1, "#3a2a22");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 128, 64);
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(8, 8, 46, 10);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function glassTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 256, 128);
  ctx.fillStyle = "rgba(255, 236, 196, 0.16)";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(18, 96);
  ctx.quadraticCurveTo(128, 18, 238, 88);
  ctx.stroke();
  for (let i = 0; i < 28; i++) {
    ctx.fillStyle = `rgba(90, 62, 36, ${0.08 + (i % 5) * 0.03})`;
    ctx.fillRect((i * 47) % 250, (i * 29) % 120, 2, 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function cable(points: THREE.Vector3[], material: THREE.Material) {
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.006, 5, false), material);
}

function glovedHand(glove: THREE.Material, skin: THREE.Material) {
  const hand = new THREE.Group();
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), glove);
  palm.scale.set(1.2, 0.58, 1.35);
  const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), glove);
  knuckle.position.set(-0.01, 0.018, -0.03);
  for (let i = 0; i < 4; i++) {
    const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.034, 3, 6), glove);
    finger.rotation.x = 1.15;
    finger.position.set(-0.028 + i * 0.018, -0.01, -0.055);
    hand.add(finger);
  }
  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.03, 3, 6), skin);
  thumb.rotation.z = 0.9;
  thumb.position.set(0.04, -0.005, 0.01);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.046, 0.08, 10), glove);
  cuff.rotation.z = Math.PI / 2;
  cuff.position.set(0.08, -0.01, 0.04);
  hand.add(palm, knuckle, thumb, cuff);
  return hand;
}

export function makeCockpit(color = 0xd0121a) {
  const group = new THREE.Group();
  const paint = gloss(color);
  paint.envMapIntensity = 1.15;
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xe7eef2, metalness: 1, roughness: 0.12, clearcoat: 0.7, envMapIntensity: 1.3 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.86 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xc68642, roughness: 0.55 });
  const glove = new THREE.MeshStandardMaterial({ color: 0x1c1c1c, roughness: 0.62, metalness: 0.08 });
  const sleeve = new THREE.MeshStandardMaterial({ color: 0xf3eee4, roughness: 0.7 });
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.7 });

  const cowl = new THREE.Mesh(new THREE.SphereGeometry(0.4, 28, 18), paint);
  cowl.scale.set(1.58, 0.46, 0.82);
  cowl.position.set(0, -0.08, 0.04);
  const fender = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 12), paint);
  fender.scale.set(1.15, 0.42, 1.35);
  fender.position.set(0, -0.16, -0.28);
  const cowlLip = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.016, 8, 28, Math.PI), chrome);
  cowlLip.rotation.set(Math.PI / 2, 0, Math.PI);
  cowlLip.scale.set(1.55, 0.62, 1);
  cowlLip.position.set(0, 0.06, 0.1);

  const housing = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), paint);
  housing.scale.set(1.2, 0.62, 0.72);
  housing.position.set(0, 0.08, -0.24);
  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.078, 16, 12),
    new THREE.MeshPhysicalMaterial({ color: 0xfff6d4, emissive: 0xffe08a, emissiveIntensity: 0.95, roughness: 0.08, metalness: 0.08, clearcoat: 1 }),
  );
  lamp.scale.set(1.2, 0.72, 0.42);
  lamp.position.set(0, 0.08, -0.3);
  const lampRing = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.012, 8, 18), chrome);
  lampRing.position.set(0, 0.08, -0.292);
  const riderLamp = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 8, 18), chrome);
  riderLamp.position.set(0, 0.12, -0.16);
  riderLamp.rotation.x = 0.7;

  const bars = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.08, 14), chrome);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, 0.15, 0.02);
  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.06), chrome);
  clamp.position.set(0, 0.13, 0.02);
  const gripL = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.03, 0.18, 14), rubber);
  gripL.rotation.z = Math.PI / 2;
  gripL.position.set(-0.46, 0.15, 0.02);
  const gripR = gripL.clone();
  gripR.position.x = 0.46;
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const ridge = new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.0035, 5, 10), rubber);
      ridge.rotation.y = Math.PI / 2;
      ridge.position.set(side * (0.4 + i * 0.028), 0.15, 0.02);
      bars.add(ridge);
    }
  }
  const leverL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.02), chrome);
  leverL.position.set(-0.3, 0.125, -0.06);
  leverL.rotation.y = 0.22;
  const leverR = leverL.clone();
  leverR.position.x = 0.3;
  leverR.rotation.y = -0.22;
  const pivotL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 8), chrome);
  pivotL.rotation.x = Math.PI / 2;
  pivotL.position.set(-0.22, 0.14, -0.02);
  const pivotR = pivotL.clone();
  pivotR.position.x = 0.22;
  bars.add(bar, clamp, gripL, gripR, leverL, leverR, pivotL, pivotR);
  bars.add(
    cable([new THREE.Vector3(-0.22, 0.14, -0.02), new THREE.Vector3(-0.12, 0.08, 0.08), new THREE.Vector3(-0.04, 0.02, 0.16)], cableMat),
    cable([new THREE.Vector3(0.22, 0.14, -0.02), new THREE.Vector3(0.12, 0.08, 0.08), new THREE.Vector3(0.05, 0.02, 0.16)], cableMat),
  );

  const handL = glovedHand(glove, skin);
  handL.position.set(-0.46, 0.16, 0.03);
  const handR = glovedHand(glove, skin);
  handR.position.x = 0.46;
  handR.scale.x = -1;
  bars.add(handL, handR);

  const armL = new THREE.Group();
  const forearmL = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.28, 4, 8), sleeve);
  forearmL.rotation.z = 1.15;
  forearmL.position.set(0.16, -0.08, 0.12);
  const cuffArmL = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, 0.06, 8), glove);
  cuffArmL.rotation.z = 1.15;
  cuffArmL.position.set(0.04, -0.02, 0.06);
  armL.add(forearmL, cuffArmL);
  armL.position.set(-0.52, 0.08, 0.16);
  const armR = armL.clone();
  armR.position.x = 0.52;
  armR.scale.x = -1;
  group.add(armL, armR);

  const stalkL = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 6), chrome);
  stalkL.position.set(-0.4, 0.3, 0.06);
  stalkL.rotation.z = 0.28;
  const stalkR = stalkL.clone();
  stalkR.position.x = 0.4;
  stalkR.rotation.z = -0.28;
  const mirrorL = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 14, 10),
    new THREE.MeshPhysicalMaterial({
      map: mirrorTexture(),
      color: 0xffffff,
      metalness: 0.72,
      roughness: 0.08,
      envMapIntensity: 1.35,
      clearcoat: 1,
    }),
  );
  const rimL = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.008, 6, 16), chrome);
  rimL.scale.set(1.55, 1.05, 1);
  rimL.position.copy(mirrorL.position);
  rimL.position.z += 0.01;
  mirrorL.scale.set(1.55, 1.05, 0.34);
  mirrorL.position.set(-0.42, 0.48, 0.08);
  rimL.position.set(-0.42, 0.48, 0.09);
  const mirrorR = mirrorL.clone();
  mirrorR.position.x = 0.42;
  const rimR = rimL.clone();
  rimR.position.x = 0.42;

  const screen = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.66, 0.16, 20, 1, true, Math.PI * 1.15, Math.PI * 0.7),
    new THREE.MeshPhysicalMaterial({
      map: glassTexture(),
      color: 0xfff6e4,
      transparent: true,
      opacity: 0.12,
      roughness: 0.04,
      metalness: 0.02,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  screen.rotation.x = Math.PI / 2;
  screen.position.set(0, 0.38, -0.02);
  const glare = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.0032, 6, 28, Math.PI * 0.72),
    new THREE.MeshBasicMaterial({ color: 0xfff4d2, transparent: true, opacity: 0.05, depthWrite: false }),
  );
  glare.rotation.x = Math.PI / 2;
  glare.rotation.z = Math.PI * 0.14;
  glare.position.set(0, 0.5, 0.02);

  const dashCanvas = document.createElement("canvas");
  dashCanvas.width = 512;
  dashCanvas.height = 256;
  const dashTexture = new THREE.CanvasTexture(dashCanvas);
  dashTexture.colorSpace = THREE.SRGBColorSpace;
  const dash = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.18),
    new THREE.MeshBasicMaterial({ map: dashTexture, toneMapped: false }),
  );
  dash.position.set(0, 0.24, 0.3);
  dash.rotation.x = 0.22;
  dash.renderOrder = 4;
  const dashBezel = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.21, 0.018), chrome);
  dashBezel.position.set(0, 0.235, 0.286);
  dashBezel.rotation.x = 0.22;

  const key = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.0045, 6, 12), chrome);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), chrome);
  cord.position.y = -0.03;
  const tag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.16, 0.09),
    new THREE.MeshBasicMaterial({ map: textTexture(["goashirts"], "#111111", "#ffe08a", 256, 128), side: THREE.DoubleSide }),
  );
  tag.position.y = -0.09;
  key.add(ring, cord, tag);
  key.position.set(-0.1, 0.12, 0.34);

  group.add(cowl, fender, cowlLip, housing, lamp, lampRing, riderLamp, bars, stalkL, stalkR, mirrorL, mirrorR, rimL, rimR, screen, glare, dashBezel, dash, key);
  markShadow(group);
  group.userData.bars = bars;
  group.userData.handL = handL;
  group.userData.handR = handR;
  group.userData.gripR = gripR;
  group.userData.key = key;
  group.userData.dashCanvas = dashCanvas;
  group.userData.dashTexture = dashTexture;
  group.userData.dashAt = 0;
  return group;
}

export function paintCockpitDash(
  cockpit: THREE.Group,
  dash: { kmh: number; heat: number; patrao: boolean; sprint: boolean; cutmar: boolean; turbo: boolean },
  now: number,
) {
  if (now - (cockpit.userData.dashAt as number) < 40) return;
  cockpit.userData.dashAt = now;
  const canvas = cockpit.userData.dashCanvas as HTMLCanvasElement;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const hot = dash.patrao || dash.sprint;
  ctx.fillStyle = "#101418";
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = hot ? "#f0c419" : "#3d4a44";
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 240);
  ctx.fillStyle = hot ? "#ffe08a" : "#f4f7f2";
  ctx.font = "700 92px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(dash.kmh), 168, 118);
  ctx.font = "600 28px Poppins, sans-serif";
  ctx.fillText("KM/H", 168, 188);
  ctx.beginPath();
  ctx.strokeStyle = "#2a3330";
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.arc(372, 118, 58, Math.PI * 0.85, Math.PI * 2.15);
  ctx.stroke();
  ctx.beginPath();
  ctx.strokeStyle = dash.patrao ? "#ffb000" : "#ffe08a";
  ctx.arc(372, 118, 58, Math.PI * 0.85, Math.PI * 0.85 + Math.min(1, Math.max(0.12, dash.heat / 5)) * Math.PI * 1.3);
  ctx.stroke();
  ctx.fillStyle = "#ffe08a";
  ctx.font = "700 26px Poppins, sans-serif";
  ctx.fillText(dash.patrao ? "PATRAO" : `x${dash.heat}`, 372, 112);
  ctx.font = "600 14px Poppins, sans-serif";
  ctx.fillStyle = "#9aa49e";
  ctx.fillText("HEAT", 372, 138);
  ctx.fillStyle = dash.cutmar ? "#7af0ff" : "#33403c";
  ctx.fillRect(292, 196, 86, 28);
  ctx.fillStyle = dash.turbo ? "#ff7a18" : "#33403c";
  ctx.fillRect(386, 196, 78, 28);
  ctx.fillStyle = dash.cutmar || dash.turbo ? "#111111" : "#9aa49e";
  ctx.font = "700 14px Poppins, sans-serif";
  ctx.fillText("CUT-MAR", 335, 211);
  ctx.fillStyle = dash.turbo ? "#111111" : "#9aa49e";
  ctx.fillText("TURBO", 425, 211);
  (cockpit.userData.dashTexture as THREE.CanvasTexture).needsUpdate = true;
}

export function makeBunting() {
  const group = new THREE.Group();
  const colors = [0xe23b3b, 0xf0c419, 0x2f9e44, 0x2f6fdb, 0xf4f1ea];
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 8.4, 5), mat(0x3a2a1c));
  rope.rotation.z = Math.PI / 2;
  rope.position.y = 5.58;
  group.add(rope);
  for (const x of [-4.15, 4.15]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 5.5, 6), mat(0x5a4634));
    pole.position.set(x, 2.75, 0);
    group.add(pole);
  }
  for (let i = 0; i < 9; i++) {
    const flag = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 3), mat(colors[i % colors.length], { roughness: 0.7 }));
    flag.rotation.x = Math.PI;
    flag.position.set(-3.4 + i * 0.85, 5.28, 0);
    group.add(flag);
  }
  return group;
}

export function makeBloom() {
  const group = new THREE.Group();
  const leaf = mat(0x2f7a38, { roughness: 0.8 });
  const flower = mat(0xe23b9a, { roughness: 0.55 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.7, 6), mat(0x6a4228));
  trunk.position.y = 0.35;
  group.add(trunk);
  for (let i = 0; i < 7; i++) {
    const blob = new THREE.Mesh(new THREE.SphereGeometry(0.32 + (i % 2) * 0.1, 8, 6), i % 2 ? flower : leaf);
    blob.position.set((i - 3) * 0.2, 0.7 + (i % 3) * 0.14, (i % 2) * 0.14);
    group.add(blob);
  }
  return group;
}

export function makeShack(label = "FISH THALI") {
  const group = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.1, 2.5), mat(0xc4a06a));
  wall.position.y = 1.05;
  for (const x of [-1.5, 1.5]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 2.2, 6), mat(0x8a6238));
    post.position.set(x, 1.1, 1.15);
    group.add(post);
  }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.05, 4), mat(0x6b8f3a, { roughness: 0.9 }));
  roof.position.y = 2.7;
  roof.rotation.y = Math.PI / 4;
  const awning = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 1.1), mat(0xd23b2f));
  awning.position.set(0, 1.85, 1.5);
  awning.rotation.x = 0.25;
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.8, 0.42),
    new THREE.MeshBasicMaterial({ map: textTexture([label], "#1b4d3e", "#f6e7b2", 512, 160) }),
  );
  sign.position.set(0, 1.55, 1.28);
  const boardA = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.3, 0.28), mat(0x2f6fdb));
  boardA.position.set(-1.7, 0.7, 1.3);
  boardA.rotation.z = 0.25;
  const boardB = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.2, 0.26), mat(0xe23b3b));
  boardB.position.set(-1.45, 0.65, 1.35);
  boardB.rotation.z = -0.15;
  const umbrella = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.28, 8), mat(0xf0c419));
  umbrella.position.set(1.6, 1.7, 1.2);
  for (let i = 0; i < 6; i++) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffe1a0 }));
    bulb.position.set(-1.2 + i * 0.48, 2.05, 1.35);
    group.add(bulb);
  }
  group.add(wall, roof, awning, sign, boardA, boardB, umbrella);
  return group;
}
