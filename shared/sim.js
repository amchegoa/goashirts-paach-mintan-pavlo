/**
 * Deterministic Goa Grand Prix sim. Integer math, shared by the browser and the server.
 */

import { circuitById } from "./circuits.js";
import { riddleFor } from "./riddles.js";

export const SIM_VERSION = 6;
export const FPS = 60;
export const LANE_MM = 1100;
export const PLAYER_HALF = 148;
export const HEARTS = 3;
export const INVULN_FRAMES = 90;
export const JUMP_VEL = 520;
export const JUMP_GRAV = 30;
export const AIR_CLEAR = 150;
export const JUMP_BUFFER = 10;
export const MAX_FRAMES = 160 * FPS;

const KINDS = {
  cow: { half: 280, depth: 2000, fatal: true },
  bus: { half: 380, depth: 6200, fatal: true, pace: 42 },
  taxi: { half: 240, depth: 2200, fatal: true, pace: 68 },
  hatch: { half: 230, depth: 2000, fatal: true, pace: 74 },
  jeep: { half: 250, depth: 2300, fatal: true, pace: 62 },
  delivery: { half: 200, depth: 1600, fatal: true, pace: 58 },
  barrier: { half: 260, depth: 1400, fatal: true, jumpable: true },
  pothole: { half: 240, depth: 1200, fatal: false, jumpable: true },
  breaker: { half: 280, depth: 1000, fatal: false, jumpable: true },
  boost: { half: 260, depth: 1600, fatal: false },
  ramp: { half: 300, depth: 2200, fatal: false, jumpable: true },
  rival: { half: 190, depth: 1700, fatal: true, pace: 250 },
  coin: { half: 220, depth: 900, fatal: false },
  puddle: { half: 260, depth: 1400, fatal: false, jumpable: true },
};

export function kmhOf(speed) {
  return Math.round(speed * 0.216);
}

export function rngNext(state) {
  let a = (state + 0x6d2b79f5) >>> 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return [a, (t ^ (t >>> 14)) >>> 0];
}

export function seedFor(circuitId, isoDate) {
  let h = 2166136261;
  const text = `${circuitId}|${isoDate}`;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0 || 1;
}

function makeItem(id, kind, z, lane) {
  const spec = KINDS[kind];
  return {
    id,
    kind,
    z,
    lane,
    half: spec.half,
    depth: spec.depth,
    fatal: !!spec.fatal,
    jumpable: !!spec.jumpable,
    pace: spec.pace || 0,
    passed: false,
    taken: false,
  };
}

function overlaps(item, lane) {
  return Math.abs(item.lane * 1000 - lane * 1000) < item.half + PLAYER_HALF;
}

function covers(item, z) {
  const half = item.depth >> 1;
  return z >= item.z - half - 200 && z <= item.z + half + 200;
}

export function laneBlocked(obstacles, z, lane) {
  for (const item of obstacles) {
    if (!item.fatal || item.jumpable) continue;
    if (covers(item, z) && overlaps(item, lane)) return true;
  }
  return false;
}

export function courseSolvable(obstacles, length) {
  let reach = [false, true, false];
  for (let z = 0; z <= length; z += 700) {
    const open = [-1, 0, 1].map((lane) => !laneBlocked(obstacles, z, lane));
    const next = [false, false, false];
    for (let i = 0; i < 3; i++) {
      if (!reach[i]) continue;
      if (open[i]) next[i] = true;
      if (i > 0 && open[i - 1]) next[i - 1] = true;
      if (i < 2 && open[i + 1]) next[i + 1] = true;
    }
    reach = next;
    if (!reach[0] && !reach[1] && !reach[2]) return false;
  }
  return true;
}

export function generateCourse(circuitId, seed) {
  const circuit = circuitById(circuitId);
  let state = seed >>> 0 || 1;
  const rand = (n) => {
    const next = rngNext(state);
    state = next[0];
    return next[1] % n;
  };
  const obstacles = [];
  let id = 1;
  let z = 18000;
  const kinds = circuit.id === "morjim"
    ? ["cow", "taxi", "pothole", "delivery", "breaker"]
    : circuit.id === "baga"
      ? ["delivery", "barrier", "bus", "taxi", "pothole", "hatch"]
      : circuit.id === "valpoi"
        ? ["cow", "bus", "pothole", "jeep", "cow"]
        : ["bus", "cow", "taxi", "pothole", "breaker", "barrier", "hatch"];
  const gap = circuit.id === "morjim" ? 52000 : circuit.id === "valpoi" ? 46000 : 50000;
  while (z < circuit.length - 22000) {
    const sprint = z > circuit.length * 0.75;
    z += (sprint ? Math.floor(gap * 0.62) : gap) + rand(sprint ? 4000 : 7000);
    const kind = kinds[rand(kinds.length)];
    const order = [-1, 0, 1];
    if (rand(2)) order.reverse();
    let placed = false;
    for (const lane of order) {
      const item = makeItem(id, kind, z, lane);
      obstacles.push(item);
      const open = [-1, 0, 1].some((candidate) => !laneBlocked(obstacles, z, candidate));
      if (!open || !courseSolvable(obstacles, circuit.length)) {
        obstacles.pop();
        continue;
      }
      id += 1;
      placed = true;
      break;
    }
    if (!placed) continue;
    if (kind === "bus") z += 2400;
  }
  if (!obstacles.some((item) => item.kind === "cow")) obstacles.push(makeItem(id++, "cow", 42000, -1));
  if (!obstacles.some((item) => item.kind === "bus")) obstacles.push(makeItem(id++, "bus", 78000, 1));
  if (kinds.includes("pothole") && !obstacles.some((item) => item.kind === "pothole")) {
    obstacles.push(makeItem(id++, "pothole", 56000, -1));
  }
  if (kinds.includes("barrier") && !obstacles.some((item) => item.kind === "barrier")) {
    obstacles.push(makeItem(id++, "barrier", 98000, 1));
  }
  const rivalLanes = [1, -1, 0, 1, -1, 1, -1];
  for (let i = 0; i < rivalLanes.length; i++) {
    const rival = makeItem(id++, "rival", 36000 + i * 28000, rivalLanes[i]);
    rival.pace = 220 + (i % 3) * 18;
    obstacles.push(rival);
  }
  for (let zBoost = 70000; zBoost < circuit.length - 40000; zBoost += 160000) {
    obstacles.push(makeItem(id++, "boost", zBoost, zBoost % 320000 === 70000 ? 0 : 1));
  }
  for (let zRamp = 120000; zRamp < circuit.length - 80000; zRamp += 280000) {
    obstacles.push(makeItem(id++, "ramp", zRamp, 0));
  }
  for (let zCoin = 48000; zCoin < circuit.length - 30000; zCoin += 90000) {
    obstacles.push(makeItem(id++, "coin", zCoin, zCoin % 180000 === 48000 ? -1 : 1));
  }
  if (circuit.id === "morjim") {
    obstacles.push(makeItem(id++, "cow", 64000, 1));
    obstacles.push(makeItem(id++, "barrier", 70000, -1));
    obstacles.push(makeItem(id++, "pothole", 76000, 0));
    obstacles.push(makeItem(id++, "puddle", 88000, 0));
    obstacles.push(makeItem(id++, "puddle", 156000, -1));
    obstacles.push(makeItem(id++, "boost", Math.floor(circuit.length * 0.22), 0));
  }
  if (circuit.id === "panjim") {
    obstacles.push(makeItem(id++, "taxi", 102000, -1));
    obstacles.push(makeItem(id++, "delivery", 148000, 1));
  }
  obstacles.sort((a, b) => a.z - b.z || a.lane - b.lane);
  if (!courseSolvable(obstacles, circuit.length)) {
    return obstacles.filter((item) => item.jumpable || item.lane !== 0);
  }
  return obstacles;
}

export function createRun(circuitId, seed, custom) {
  const circuit = circuitById(circuitId);
  const numeric = seed >>> 0 || 1;
  return {
    circuitId: circuit.id,
    seed: numeric,
    frame: 0,
    z: 0,
    speed: circuit.speed,
    laneMilli: 0,
    targetLane: 0,
    score: 0,
    hearts: HEARTS,
    invuln: 0,
    jumpY: 0,
    jumpVel: 0,
    jumpBuffer: 0,
    jumpCount: 0,
    boost: 0,
    heat: 1,
    patrao: 0,
    draft: 0,
    drafting: false,
    honkCd: 0,
    tuckHold: 0,
    tucking: false,
    tuckCharge: 0,
    turbo: 0,
    splash: 0,
    finishFrame: 0,
    sprintCalled: false,
    place: 8,
    state: "run",
    heldHonk: false,
    heldTuck: false,
    reason: "",
    length: circuit.length,
    obstacles: custom || generateCourse(circuit.id, numeric),
    pitstop: false,
    pitstopAsked: false,
    pitstopCorrect: false,
    fx: [],
    heldLeft: false,
    heldRight: false,
    heldJump: false,
  };
}

function addHeat(run) {
  if (run.patrao > 0) return;
  run.heat = Math.min(5, (run.heat || 1) + 1);
  if (run.heat >= 5) {
    run.patrao = 300;
    run.fx.push({ k: "patrao", text: "PATRAO MODE" });
  }
}

function loseHeart(run, ob) {
  if (run.invuln > 0) {
    ob.passed = true;
    return false;
  }
  run.hearts -= 1;
  run.invuln = INVULN_FRAMES;
  ob.passed = true;
  run.fx.push({ k: "bump", text: run.hearts === 2 ? "ARRE!" : "EASY GHE!" });
  if (run.hearts <= 0) {
    run.hearts = 0;
    run.state = "falya";
    run.reason = "crash";
    run.fx.push({ k: "crash", text: "FALYA YETAM" });
    return true;
  }
  return false;
}

export function step(run, input) {
  if (run.state !== "run") return run;
  const left = !!input?.left;
  const right = !!input?.right;
  const jump = !!input?.jump;
  const honk = !!input?.honk;
  const tuck = !!input?.tuck;
  const leftEdge = left && !run.heldLeft;
  const rightEdge = right && !run.heldRight;
  const jumpEdge = jump && !run.heldJump;
  const honkEdge = honk && !run.heldHonk;
  run.heldLeft = left;
  run.heldRight = right;
  run.heldJump = jump;
  run.heldHonk = honk;
  run.heldTuck = tuck;

  const cut = run.drafting && ((leftEdge && !rightEdge) || (rightEdge && !leftEdge));
  if (leftEdge && !rightEdge) run.targetLane = Math.max(-1, run.targetLane - 1);
  else if (rightEdge && !leftEdge) run.targetLane = Math.min(1, run.targetLane + 1);
  if (cut) {
    run.speed += 162;
    run.boost = Math.max(run.boost, 48);
    run.draft = 0;
    run.drafting = false;
    run.score += 120;
    run.fx.push({ k: "cutmar", text: "CUT-MAR! +35 KM/H" });
    addHeat(run);
  }

  const target = run.targetLane * 1000;
  const delta = target - run.laneMilli;
  if (Math.abs(delta) <= 36) run.laneMilli = target;
  else run.laneMilli += Math.sign(delta) * Math.min(Math.abs(delta), Math.max(64, Math.round(Math.abs(delta) * 0.28)));

  if (jumpEdge) run.jumpBuffer = JUMP_BUFFER;
  else if (run.jumpBuffer > 0) run.jumpBuffer -= 1;
  const grounded = run.jumpY <= 0 && run.jumpVel <= 0;
  if (run.jumpBuffer > 0 && grounded) {
    run.jumpVel = JUMP_VEL;
    run.jumpY = 1;
    run.jumpBuffer = 0;
    run.jumpCount += 1;
    run.fx.push({ k: "jump", text: "" });
  }
  if (run.jumpY > 0 || run.jumpVel > 0) {
    run.jumpY += run.jumpVel;
    run.jumpVel -= JUMP_GRAV;
    if (run.jumpY <= 0) {
      run.jumpY = 0;
      run.jumpVel = 0;
    }
  }
  const airborne = run.jumpY >= AIR_CLEAR;

  const circuit = circuitById(run.circuitId);
  const phase = run.z / circuit.length;
  let kmh = phase < 0.3 ? 90 + (phase / 0.3) * 14 : phase < 0.75 ? 115 + ((phase - 0.3) / 0.45) * 17 : 145 + ((phase - 0.75) / 0.25) * 10;
  if (run.patrao > 0) kmh = Math.max(kmh, 152);
  let targetSpeed = Math.round(kmh / 0.216);
  if (run.boost > 0) targetSpeed += 36;
  if (run.turbo > 0) targetSpeed += 93;
  if (run.splash > 0) targetSpeed -= 70;
  if (run.speed < targetSpeed) run.speed += 8;
  else if (run.speed > targetSpeed) run.speed -= 6;
  if (run.patrao <= 0 && run.turbo <= 0 && run.speed > 725) run.speed = 725;
  if (run.speed > 760) run.speed = 760;
  if (run.boost > 0) run.boost -= 1;
  if (run.turbo > 0) run.turbo -= 1;
  if (run.splash > 0) run.splash -= 1;
  if (run.honkCd > 0) run.honkCd -= 1;
  if (run.patrao > 0) {
    run.patrao -= 1;
    if (run.patrao === 0) run.heat = 1;
  }
  if (phase >= 0.75 && !run.sprintCalled) {
    run.sprintCalled = true;
    run.fx.push({ k: "sprint", text: "FINAL SPRINT!" });
  }

  if (tuck) {
    run.tuckHold += 1;
    if (run.tuckHold >= 11) {
      run.tucking = true;
      run.tuckCharge += 1;
    }
  } else {
    if (run.tucking && run.tuckCharge >= 42) {
      run.turbo = 108;
      run.score += 60;
      run.fx.push({ k: "turbo", text: "TURBO EXIT!" });
      addHeat(run);
    }
    run.tuckHold = 0;
    run.tucking = false;
    run.tuckCharge = 0;
  }

  if (honkEdge && run.honkCd <= 0) {
    run.honkCd = 240;
    run.fx.push({ k: "honk", text: "PIP-PIP!" });
    for (const ob of run.obstacles) {
      if (ob.kind !== "cow" && ob.kind !== "delivery") continue;
      if (ob.passed || ob.cleared) continue;
      const dz = ob.z - run.z;
      if (dz < 400 || dz > 28000) continue;
      if (Math.abs(run.laneMilli - ob.lane * 1000) > 700) continue;
      ob.lane = ob.lane >= 0 ? -1 : 1;
      ob.cleared = true;
      ob.pace = 0;
      run.score += 75;
      run.fx.push({ k: "clear", text: "CLEAR! +75" });
      addHeat(run);
    }
  }

  let draftingNow = false;
  for (const ob of run.obstacles) {
    if (ob.kind !== "taxi" && ob.kind !== "bus" && ob.kind !== "jeep" && ob.kind !== "hatch") continue;
    const dz = ob.z - run.z;
    if (dz > 1600 && dz < 9800 && Math.abs(run.laneMilli - ob.lane * 1000) < 460) draftingNow = true;
  }
  if (draftingNow) run.draft = Math.min(80, run.draft + 1);
  else if (!cut) run.draft = 0;
  run.drafting = run.draft >= 33;

  run.z += run.speed;
  run.score += Math.floor(run.speed / 40);
  if (run.invuln > 0) run.invuln -= 1;

  const pitStart = Math.floor(circuit.length * 0.5);
  const pitEnd = pitStart + 48000;
  if (!run.pitstopAsked && run.z >= pitStart && run.z <= pitEnd && run.targetLane === 1) {
    run.pitstopAsked = true;
    run.pitstop = true;
    run.fx.push({ k: "pitstop", text: "PITSTOP" });
  }

  for (const ob of run.obstacles) {
    if (ob.pace && !ob.passed) ob.z += ob.pace;
  }
  const front = run.z + 1400;
  const back = run.z + 80;
  let ended = false;
  for (const ob of run.obstacles) {
    const half = ob.depth >> 1;
    if (back > ob.z + half) {
      ob.passed = true;
      continue;
    }
    if (front < ob.z - half || ob.passed) continue;
    const lateral = Math.abs(run.laneMilli - ob.lane * 1000);
    const magnet = run.patrao > 0 && ob.kind === "coin" ? 900 : 0;
    if (lateral >= ob.half + PLAYER_HALF + magnet) {
      if (!ob.taken && lateral < ob.half + PLAYER_HALF + 260 && ob.kind !== "boost" && ob.kind !== "ramp" && ob.kind !== "coin") {
        ob.taken = true;
        run.boost = Math.max(run.boost, 36);
        run.score += 50;
        run.fx.push({ k: "near", text: "NEAR MISS! +50" });
        addHeat(run);
      }
      continue;
    }
    if (ob.kind === "ramp" && grounded) {
      run.jumpVel = JUMP_VEL;
      run.jumpY = 1;
      run.jumpCount += 1;
      ob.passed = true;
      run.score += 140;
      run.fx.push({ k: "ramp", text: "RAMP" });
      continue;
    }
    if (ob.kind === "boost" && !ob.taken) {
      ob.taken = true;
      ob.passed = true;
      run.boost = 90;
      run.score += 80;
      run.fx.push({ k: "boost", text: "BOOST" });
      continue;
    }
    if (ob.kind === "coin" && !ob.taken) {
      ob.taken = true;
      ob.passed = true;
      run.score += 40;
      run.fx.push({ k: "coin", text: "PICKUP" });
      continue;
    }
    if (airborne && ob.jumpable) {
      ob.passed = true;
      run.score += 80;
      if (ob.kind === "pothole" || ob.kind === "puddle") addHeat(run);
      continue;
    }
    if (run.patrao > 0 && ob.kind === "barrier") {
      ob.passed = true;
      run.score += 150;
      run.fx.push({ k: "smash", text: "SMASH! +150" });
      continue;
    }
    if (ob.fatal) {
      ended = loseHeart(run, ob);
      if (ended) break;
    } else if (!ob.taken) {
      ob.taken = true;
      if (ob.kind === "puddle" || ob.kind === "pothole") {
        run.splash = 48;
        run.fx.push({ k: "splash", text: "SPLASH" });
      } else {
        run.score = Math.max(0, run.score - 20);
        run.fx.push({ k: "rattle", text: "" });
      }
    }
  }

  let ahead = 0;
  for (const ob of run.obstacles) {
    if (ob.kind === "rival" && ob.z > run.z + 600) ahead += 1;
  }
  run.place = 1 + ahead;

  if (run.state === "run" && run.z >= circuit.length) {
    run.state = "pavlo";
    run.reason = "clear";
    run.score += 2500;
    run.finishFrame = run.frame + 1;
    run.fx.push({ k: "pavlo", text: "PAVLO!" });
  }
  if (run.score < 0) run.score = 0;
  run.frame += 1;
  if (run.state === "run" && run.frame >= MAX_FRAMES) {
    run.state = "falya";
    run.reason = "late";
  }
  return run;
}

export function applyPitstop(run, choice) {
  if (!run.pitstopAsked || run.pitstopCorrect) return false;
  const riddle = riddleFor(run.circuitId);
  if (choice === riddle.answer) {
    run.pitstopCorrect = true;
    run.score += 1500;
    return true;
  }
  return false;
}

export function resultOf(run) {
  return {
    score: run.score | 0,
    finishMs: Math.round(((run.finishFrame || run.frame) * 1000) / FPS),
    distance: run.z | 0,
    finishState: run.state === "pavlo" ? "PAVLO" : "FALYA",
    reason: run.reason || "",
    hearts: run.hearts | 0,
    jumpCount: run.jumpCount | 0,
    pitstopCorrect: !!run.pitstopCorrect,
    circuitId: run.circuitId,
  };
}

export function bitsOf(input) {
  return (input.left ? 1 : 0) | (input.right ? 2 : 0) | (input.jump ? 4 : 0) | (input.honk ? 8 : 0) | (input.tuck ? 16 : 0);
}

export function inputOf(bits) {
  return { left: (bits & 1) !== 0, right: (bits & 2) !== 0, jump: (bits & 4) !== 0, honk: (bits & 8) !== 0, tuck: (bits & 16) !== 0 };
}

export function replay(circuitId, seed, events, pitstopChoice) {
  const run = createRun(circuitId, seed);
  let index = 0;
  let buttons = 0;
  let guard = 0;
  while (run.state === "run" && guard++ < MAX_FRAMES + 2) {
    while (index < events.length && events[index].f <= run.frame) {
      buttons = events[index].v | 0;
      index += 1;
    }
    step(run, inputOf(buttons));
  }
  if (pitstopChoice === 0 || pitstopChoice === 1 || pitstopChoice === 2) applyPitstop(run, pitstopChoice);
  return { run, result: resultOf(run) };
}

export function drive(circuitId, seed, inputAtFrame) {
  const run = createRun(circuitId, seed);
  const events = [];
  let last = 0;
  let guard = 0;
  while (run.state === "run" && guard++ < MAX_FRAMES + 2) {
    const input = inputAtFrame(run) || {};
    const bits = bitsOf(input);
    if (bits !== last) {
      events.push({ f: run.frame, v: bits });
      last = bits;
    }
    step(run, input);
  }
  return { run, events, result: resultOf(run) };
}
