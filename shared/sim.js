/**
 * Deterministic scooter sim shared by the browser and the server.
 * Integer math only, so a replay of the input log reproduces the score.
 * The daily seed comes from the server (IST date); this module does not read the clock.
 */

export const SIM_VERSION = 2;
export const FPS = 60;
export const COURSE_MM = 680000;
export const BASE_SPEED = 158;
export const CRUISE_SPEED = 268;
export const BOOST_SPEED = 348;
export const BOOST_FRAMES = 156;
export const LANE_SLIDE = 135;
export const PLAYER_HALF = 168;
export const NEAR_GAP = 250;
export const HONK_COOLDOWN = 96;
export const HONK_RANGE = 17000;
export const SUSEGAD_MAX = 200;
export const SUSEGAD_START = 70;
export const TIME_BUDGET = 78 * FPS * 100;
export const MAX_FRAMES = 160 * FPS;
export const LANE_MM = 1100;
export const HEARTS = 3;
export const INVULN_FRAMES = 90;
export const JUMP_VEL = 540;
export const SUPER_VEL = 780;
export const JUMP_GRAV = 30;
export const AIR_CLEAR = 150;
export const JUMP_BUFFER = 10;

const KINDS = {
  dog: { half: 190, depth: 1400, honkable: true, fatal: true, jumpable: true },
  ped: { half: 170, depth: 1100, honkable: true, fatal: true, jumpable: true },
  traffic: { half: 250, depth: 2000, honkable: true, fatal: true },
  cow: { half: 300, depth: 2200, honkable: false, fatal: true },
  bus: { half: 400, depth: 6800, honkable: false, fatal: true },
  wedding: { half: 460, depth: 2800, honkable: false, fatal: true },
  pothole: { half: 280, depth: 1500, honkable: false, fatal: false, jumpable: true, slow: 42, slowMul: 46 },
  breaker: { half: 300, depth: 1100, honkable: false, fatal: false, launch: true },
  chai: { half: 240, depth: 900, honkable: false, fatal: false, pickup: "chai" },
  post: { half: 400, depth: 1500, honkable: false, fatal: true },
  bonus: { half: 250, depth: 1200, honkable: false, fatal: false, pickup: "gate" },
};

export function rngNext(state) {
  let a = (state + 0x6d2b79f5) >>> 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return [a, (t ^ (t >>> 14)) >>> 0];
}

export function seedFromIstDate(isoDate) {
  let h = 2166136261;
  const text = String(isoDate);
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0 || 1;
}

export function multiplier(combo) {
  if (combo >= 12) return 5;
  if (combo >= 7) return 3;
  if (combo >= 3) return 2;
  return 1;
}

export function zoneAt(z) {
  const p = z / COURSE_MM;
  if (p < 0.36) return { id: 1, name: "Village Lane", short: "Village" };
  if (p < 0.58) return { id: 2, name: "Panjim Market", short: "Market" };
  if (p < 0.82) return { id: 3, name: "Zuari Highway", short: "Highway" };
  return { id: 4, name: "Beach Shack", short: "Beach" };
}

function makeItem(id, kind, z, lane, variant, sign) {
  const spec = KINDS[kind];
  return {
    id,
    kind,
    z,
    lane,
    half: spec.half,
    depth: spec.depth,
    honkable: !!spec.honkable,
    fatal: !!spec.fatal,
    jumpable: !!spec.jumpable,
    launch: !!spec.launch,
    pickup: spec.pickup || "",
    slow: spec.slow || 0,
    slowMul: spec.slowMul || 100,
    nudged: false,
    nudgeFrame: 0,
    nudgeDir: 1,
    passed: false,
    taken: false,
    neared: false,
    variant: variant || 0,
    sign: sign || 0,
  };
}

export function obstacle(partial) {
  const kind = partial.kind || "cow";
  return makeItem(partial.id || 1, kind, partial.z, partial.lane || 0, partial.variant || 0, partial.sign || 0);
}

function overlapsLane(item, lane) {
  return Math.abs(item.lane * 1000 - lane * 1000) < item.half + PLAYER_HALF;
}

function bodyCovers(item, z, pad) {
  const halfD = item.depth >> 1;
  return z >= item.z - halfD - pad && z <= item.z + halfD + pad;
}

function hardBlock(item) {
  return item.fatal && !item.jumpable && !item.nudged;
}

/** True when this lane is blocked by something a jump cannot clear. */
export function laneHardBlocked(obstacles, z, lane) {
  for (const item of obstacles) {
    if (!hardBlock(item)) continue;
    if (!bodyCovers(item, z, 200)) continue;
    if (overlapsLane(item, lane)) return true;
  }
  return false;
}

function landingSafe(obstacles, item, lane) {
  const land = item.z + (item.depth >> 1) + 1800;
  return !laneHardBlocked(obstacles, land, lane);
}

/**
 * A daily course is solvable when a rider starting in the centre can always
 * reach a lane that is clear, or blocked only by a jumpable obstacle with a safe landing.
 */
export function courseSolvable(obstacles) {
  let reach = [false, true, false]; // lanes -1, 0, 1
  for (let z = 0; z <= COURSE_MM; z += 700) {
    const open = [-1, 0, 1].map((lane) => {
      if (!laneHardBlocked(obstacles, z, lane)) {
        const jumpNeed = obstacles.some((item) => item.jumpable && item.fatal && bodyCovers(item, z, 200) && overlapsLane(item, lane) && !landingSafe(obstacles, item, lane));
        return !jumpNeed;
      }
      return false;
    });
    const next = [false, false, false];
    for (let i = 0; i < 3; i++) {
      if (!reach[i]) continue;
      if (open[i]) next[i] = true;
      if (i > 0 && open[i - 1] && open[i]) next[i - 1] = true;
      if (i < 2 && open[i + 1] && open[i]) next[i + 1] = true;
    }
    // A lane change needs the destination open; allow it even if the slide crosses a jumpable.
    for (let i = 0; i < 3; i++) {
      if (!reach[i]) continue;
      if (i > 0 && open[i - 1]) next[i - 1] = true;
      if (i < 2 && open[i + 1]) next[i + 1] = true;
    }
    reach = next;
    if (!reach[0] && !reach[1] && !reach[2]) return false;
  }
  return true;
}

function buildCourse(seed) {
  let state = seed >>> 0 || 1;
  const rand = (n) => {
    const next = rngNext(state);
    state = next[0];
    return next[1] % n;
  };
  const obstacles = [];
  let id = 1;
  let safeLane = 0;
  let lastFatalZ = -20000;
  let lastChaiZ = 0;
  let z = 22000;

  const rollKind = (progress) => {
    const roll = rand(100);
    if (progress < 0.36) {
      if (roll < 28) return "pothole";
      if (roll < 50) return "dog";
      if (roll < 68) return "breaker";
      if (roll < 82) return "ped";
      if (roll < 92) return "cow";
      return "traffic";
    }
    if (progress < 0.58) {
      if (roll < 12) return "pothole";
      if (roll < 24) return "dog";
      if (roll < 40) return "bus";
      if (roll < 54) return "traffic";
      if (roll < 68) return "cow";
      if (roll < 80) return "ped";
      if (roll < 90) return "breaker";
      return "wedding";
    }
    if (progress < 0.82) {
      if (roll < 10) return "pothole";
      if (roll < 22) return "breaker";
      if (roll < 36) return "bus";
      if (roll < 48) return "cow";
      if (roll < 60) return "dog";
      if (roll < 72) return "traffic";
      if (roll < 84) return "wedding";
      return "ped";
    }
    if (roll < 18) return "breaker";
    if (roll < 34) return "dog";
    if (roll < 48) return "pothole";
    if (roll < 64) return "cow";
    if (roll < 78) return "bus";
    if (roll < 90) return "traffic";
    return "ped";
  };

  const tryPlace = (kind, at) => {
    const order = [-1, 0, 1].sort((a, b) => Math.abs(a - safeLane) - Math.abs(b - safeLane));
    if (rand(3) === 0) order.reverse();
    for (const lane of order) {
      const item = makeItem(id, kind, at, lane, rand(4), rand(2));
      obstacles.push(item);
      const blocksSafe = item.fatal && !item.jumpable && overlapsLane(item, safeLane);
      const tooSoon = blocksSafe && at - lastFatalZ < (zoneAt(at).id === 1 ? 22000 : 14000);
      const stillOpen = [-1, 0, 1].some((candidate) => !laneHardBlocked(obstacles, at, candidate));
      if (tooSoon || !stillOpen || !courseSolvable(obstacles)) {
        obstacles.pop();
        continue;
      }
      id += 1;
      if (item.fatal && !item.jumpable) {
        const open = [-1, 0, 1].find((candidate) => !laneHardBlocked(obstacles, at, candidate));
        if (open != null) safeLane = open;
        lastFatalZ = at;
      }
      return true;
    }
    return false;
  };

  while (z < COURSE_MM - 28000) {
    const progress = z / COURSE_MM;
    const zone = zoneAt(z).id;
    const gap = zone === 1 ? 17000 + rand(7000) : zone === 2 ? 12000 + rand(5000) : 10000 + rand(4200);
    z += gap;
    const kind = rollKind(progress);
    tryPlace(kind, z);
    if (kind === "bus") z += 2800;
    if (z - lastChaiZ > 90000 + rand(24000)) {
      for (const lane of [safeLane, 0, -1, 1]) {
        if (laneHardBlocked(obstacles, z + 3000, lane)) continue;
        obstacles.push(makeItem(id++, "chai", z + 3000, lane, rand(3), 0));
        lastChaiZ = z;
        break;
      }
    }
  }

  const ensure = (kind, fraction) => {
    if (obstacles.some((item) => item.kind === kind)) return;
    tryPlace(kind, Math.floor(COURSE_MM * fraction));
  };
  ensure("dog", 0.12);
  ensure("cow", 0.24);
  ensure("bus", 0.46);
  ensure("breaker", 0.64);
  ensure("wedding", 0.7);

  for (const fraction of [0.62, 0.74]) {
    const gz = Math.floor(COURSE_MM * fraction);
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const item = obstacles[i];
      const halfD = item.depth >> 1;
      if (item.z + halfD > gz - 12000 && item.z - halfD < gz + 6000 && (item.fatal || item.pickup)) obstacles.splice(i, 1);
    }
    const open = rand(3) - 1;
    for (const lane of [-1, 0, 1]) {
      if (lane === open) obstacles.push(makeItem(id++, "bonus", gz, lane, 0, 0));
      else obstacles.push(makeItem(id++, "post", gz, lane, lane + 1, 0));
    }
    if (!courseSolvable(obstacles)) {
      for (let i = obstacles.length - 1; i >= 0; i--) {
        if (obstacles[i].z === gz) obstacles.splice(i, 1);
      }
    } else {
      safeLane = open;
      lastFatalZ = gz;
    }
  }

  obstacles.sort((a, b) => a.z - b.z || a.lane - b.lane);
  return obstacles;
}

export function generateCourse(seed) {
  const base = seed >>> 0 || 1;
  for (let attempt = 0; attempt < 16; attempt++) {
    const course = buildCourse((base + attempt * 9973) >>> 0 || 1);
    if (courseSolvable(course) && course.some((item) => item.kind === "dog") && course.some((item) => item.kind === "cow") && course.some((item) => item.kind === "bus")) {
      return course;
    }
  }
  return buildCourse(base).filter((item) => item.jumpable || item.pickup || item.launch || item.kind === "chai");
}

export function generateScenery(seed) {
  let state = (seed ^ 0x51ed0a0a) >>> 0 || 1;
  const rand = (n) => {
    const next = rngNext(state);
    state = next[0];
    return next[1] % n;
  };
  const items = [];
  const cycle = ["house", "palm", "billboard", "house", "palm", "wall", "house", "palm", "chapel", "house", "billboard", "palm"];
  let z = 1800;
  let index = 0;
  while (z < COURSE_MM + 5000) {
    z += 5400 + rand(3600);
    const kind = cycle[index % cycle.length];
    index += 1;
    const side = rand(2) === 0 ? -1 : 1;
    items.push(sceneryPiece(kind, z, side, rand(6)));
    if (rand(2) === 0) items.push(sceneryPiece("palm", z + 1400, -side, rand(5)));
  }
  items.push({ kind: "gantry", z: COURSE_MM, x: 0, v: 0 });
  items.push({ kind: "shack", z: COURSE_MM + 2600, x: 180, v: 0 });
  items.push({ kind: "friend", z: COURSE_MM + 2300, x: -620, v: 0 });
  items.push({ kind: "umbrella", z: COURSE_MM + 1600, x: -2300, v: 0 });
  items.push({ kind: "umbrella", z: COURSE_MM + 3900, x: 2500, v: 1 });
  return items;
}

function sceneryPiece(kind, z, side, v) {
  const dist = kind === "house" || kind === "chapel" ? 3000 : kind === "billboard" ? 2700 : kind === "wall" ? 2400 : 2100;
  return { kind, z, x: side * dist, v };
}

export function createRun(seed, customObstacles) {
  const numeric = seed >>> 0 || 1;
  return {
    seed: numeric,
    frame: 0,
    z: 0,
    speed: BASE_SPEED,
    laneMilli: 0,
    targetLane: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    comboLeft: 0,
    boost: 0,
    honkCd: 0,
    honkCount: 0,
    susMeter: SUSEGAD_MAX,
    susOn: false,
    slow: 0,
    slowMul: 100,
    clock: TIME_BUDGET,
    state: "run",
    reason: "",
    nearCount: 0,
    chaiCount: 0,
    gateCount: 0,
    hearts: HEARTS,
    invuln: 0,
    jumpY: 0,
    jumpVel: 0,
    jumpBuffer: 0,
    jumpCount: 0,
    superCount: 0,
    obstacles: customObstacles || generateCourse(numeric),
    fx: [],
    heldLeft: false,
    heldRight: false,
    heldHonk: false,
    heldJump: false,
    courseLength: COURSE_MM,
  };
}

function pushFx(run, entry) {
  run.fx.push(entry);
  if (run.fx.length > 16) run.fx.splice(0, run.fx.length - 16);
}

function awardNear(run, ob, shielded) {
  if (ob.neared) return;
  ob.neared = true;
  run.nearCount += 1;
  run.combo += 1;
  if (run.combo > run.maxCombo) run.maxCombo = run.combo;
  run.comboLeft = 96;
  const mult = multiplier(run.combo);
  let pts = 120 * mult;
  if (run.susOn) pts = Math.floor((pts * 70) / 100);
  if (shielded) pts = Math.floor((pts * 80) / 100);
  run.score += pts;
  const text = mult >= 5 ? "ZHOOOOOP!" : mult >= 3 ? "x3" : mult >= 2 ? "x2" : "BARE RE!";
  pushFx(run, { k: "near", text, sub: mult >= 5 ? "x5" : "" });
}

function bumpCombo(run) {
  run.combo += 1;
  if (run.combo > run.maxCombo) run.maxCombo = run.combo;
  run.comboLeft = 96;
}

function finishPavlo(run) {
  const bonus = Math.floor(run.clock / 100) * 6;
  run.score += bonus;
  run.state = "pavlo";
  run.reason = "clear";
  pushFx(run, { k: "pavlo", text: "PAVLO!" });
}

function finishLate(run) {
  run.score = Math.max(0, run.score - 700);
  run.state = "falya";
  run.reason = "late";
  pushFx(run, { k: "late", text: "FALYA YETAM" });
}

function loseHeart(run, ob) {
  if (run.invuln > 0) {
    ob.passed = true;
    return false;
  }
  run.hearts -= 1;
  run.invuln = INVULN_FRAMES;
  run.slow = Math.max(run.slow, 16);
  run.slowMul = Math.min(run.slowMul, 62);
  ob.passed = true;
  const text = run.hearts === 2 ? "ARRE!" : "EASY GHE!";
  pushFx(run, { k: "bump", text, sub: run.hearts > 0 ? `${run.hearts} left` : "" });
  if (run.hearts <= 0) {
    run.hearts = 0;
    run.state = "falya";
    run.reason = "crash";
    pushFx(run, { k: "crash", text: "FALYA YETAM" });
    return true;
  }
  return false;
}

function zoneSpeed(z) {
  const zone = zoneAt(z).id;
  const p = Math.floor((z * 1000) / COURSE_MM);
  if (zone === 1) return 156 + Math.floor((p * 28) / 360);
  if (zone === 2) return 196 + Math.floor(((p - 360) * 28) / 220);
  if (zone === 3) return 228 + Math.floor(((p - 580) * 26) / 240);
  return 246 + Math.floor(((p - 820) * 22) / 180);
}

export function step(run, input) {
  if (run.state !== "run") return run;
  const left = !!input?.left;
  const right = !!input?.right;
  const honk = !!input?.honk;
  const sus = !!input?.sus;
  const jump = !!input?.jump;
  const leftEdge = left && !run.heldLeft;
  const rightEdge = right && !run.heldRight;
  const honkEdge = honk && !run.heldHonk;
  const jumpEdge = jump && !run.heldJump;
  run.heldLeft = left;
  run.heldRight = right;
  run.heldHonk = honk;
  run.heldJump = jump;

  if (leftEdge && !rightEdge) run.targetLane = Math.max(-1, run.targetLane - 1);
  else if (rightEdge && !leftEdge) run.targetLane = Math.min(1, run.targetLane + 1);

  const target = run.targetLane * 1000;
  const delta = target - run.laneMilli;
  if (Math.abs(delta) <= LANE_SLIDE) run.laneMilli = target;
  else run.laneMilli += delta > 0 ? LANE_SLIDE : -LANE_SLIDE;

  if (sus && run.susMeter > 0 && (run.susOn || run.susMeter >= SUSEGAD_START)) {
    run.susOn = true;
    run.susMeter -= 2;
    if (run.susMeter < 0) run.susMeter = 0;
  } else {
    run.susOn = false;
    if (run.susMeter < SUSEGAD_MAX) run.susMeter += 1;
  }

  if (honkEdge && run.honkCd <= 0) {
    run.honkCd = HONK_COOLDOWN;
    run.honkCount += 1;
    pushFx(run, { k: "honk", text: "PASS DI RE!" });
    for (const ob of run.obstacles) {
      if (!ob.honkable || ob.nudged || ob.passed) continue;
      const dz = ob.z - run.z;
      if (dz < -900 || dz > HONK_RANGE) continue;
      if (Math.abs(run.laneMilli - ob.lane * 1000) > 1450) continue;
      ob.nudged = true;
      ob.nudgeFrame = run.frame;
      ob.nudgeDir = ob.lane * 1000 >= run.laneMilli ? 1 : -1;
    }
  }
  if (run.honkCd > 0) run.honkCd -= 1;

  if (jumpEdge) run.jumpBuffer = JUMP_BUFFER;
  else if (run.jumpBuffer > 0) run.jumpBuffer -= 1;
  const grounded = run.jumpY <= 0 && run.jumpVel <= 0;
  if (run.jumpBuffer > 0 && grounded) {
    run.jumpVel = JUMP_VEL;
    run.jumpY = 1;
    run.jumpBuffer = 0;
    run.jumpCount += 1;
    pushFx(run, { k: "jump", text: "" });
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

  let speedTarget = zoneSpeed(run.z);
  if (run.boost > 0) {
    run.boost -= 1;
    speedTarget = BOOST_SPEED;
  }
  if (run.susOn) speedTarget = Math.floor((speedTarget * 44) / 100);
  if (run.speed < speedTarget) run.speed = Math.min(speedTarget, run.speed + 5);
  else if (run.speed > speedTarget) run.speed = Math.max(speedTarget, run.speed - 8);

  let vz = run.speed;
  if (run.slow > 0) {
    vz = Math.floor((vz * run.slowMul) / 100);
    run.slow -= 1;
    if (run.slow <= 0) run.slowMul = 100;
  }
  const scoreMul = run.susOn ? 58 : 100;
  run.score += Math.floor((vz * scoreMul) / 4200);
  run.z += vz;
  run.clock -= run.susOn ? 42 : 100;
  if (run.clock < 0) run.clock = 0;
  if (run.invuln > 0) run.invuln -= 1;

  const front = run.z + 1500;
  const back = run.z + 120;
  let ended = false;
  for (let pass = 0; pass < 2 && !ended; pass++) {
    for (const ob of run.obstacles) {
      const halfD = ob.depth >> 1;
      const o0 = ob.z - halfD;
      const o1 = ob.z + halfD;
      if (back > o1) {
        ob.passed = true;
        continue;
      }
      if (front < o0 || ob.passed) continue;
      const lateral = Math.abs(run.laneMilli - ob.lane * 1000);
      const hitLat = ob.half + PLAYER_HALF;
      const overlapping = lateral < hitLat;
      const isPickup = pass === 1;
      if (isPickup) {
        if (!ob.pickup || ob.taken || !overlapping) continue;
        if (airborne && ob.pickup === "gate") continue;
        ob.taken = true;
        if (ob.pickup === "chai") {
          run.boost = BOOST_FRAMES;
          run.chaiCount += 1;
          run.score += 220;
          pushFx(run, { k: "chai", text: "BARE RE!" });
        } else if (ob.pickup === "gate") {
          run.gateCount += 1;
          bumpCombo(run);
          const mult = multiplier(run.combo);
          run.score += 900 * mult;
          pushFx(run, { k: "gate", text: "TAK D PHAKING RIKS", sub: `x${mult}` });
        }
        continue;
      }
      if (ob.pickup) continue;
      if (overlapping) {
        if (ob.launch && !ob.taken) {
          ob.taken = true;
          run.jumpY = Math.max(run.jumpY, 1);
          run.jumpVel = SUPER_VEL;
          run.superCount += 1;
          bumpCombo(run);
          run.score += 500 * multiplier(run.combo);
          pushFx(run, { k: "super", text: "SUPER JUMP!", sub: `x${multiplier(run.combo)}` });
          continue;
        }
        if (airborne && (ob.jumpable || ob.launch)) {
          if (ob.fatal) awardNear(run, ob, false);
          ob.passed = true;
          continue;
        }
        if (ob.nudged || (run.boost > 0 && ob.fatal)) {
          awardNear(run, ob, run.boost > 0);
          ob.passed = true;
        } else if (ob.fatal) {
          ended = loseHeart(run, ob);
          if (ended) break;
        } else if (!ob.taken && !ob.launch) {
          ob.taken = true;
          run.slow = Math.max(run.slow, ob.slow);
          run.slowMul = Math.min(run.slowMul, ob.slowMul);
          run.score = Math.max(0, run.score - 30);
          pushFx(run, { k: "rattle", text: "" });
        }
      } else if (ob.fatal && !ob.neared) {
        const gap = lateral - hitLat;
        if (gap >= 0 && gap < NEAR_GAP) awardNear(run, ob, false);
      }
    }
  }

  if (run.state === "run" && run.z >= COURSE_MM) finishPavlo(run);
  else if (run.state === "run" && run.clock <= 0) finishLate(run);

  if (run.comboLeft > 0 && run.state === "run") {
    run.comboLeft -= 1;
    if (run.comboLeft <= 0) run.combo = 0;
  }
  if (run.score < 0) run.score = 0;
  run.frame += 1;
  if (run.state === "run" && run.frame >= MAX_FRAMES) finishLate(run);
  return run;
}

export function resultOf(run) {
  let finishState = "FALYA";
  if (run.state === "pavlo") finishState = "PAVLO";
  return {
    score: run.score | 0,
    finishMs: Math.round((run.frame * 1000) / FPS),
    distance: run.z | 0,
    maxCombo: run.maxCombo | 0,
    finishState,
    reason: run.reason || (finishState === "PAVLO" ? "clear" : "late"),
    frame: run.frame | 0,
    nearCount: run.nearCount | 0,
    chaiCount: run.chaiCount | 0,
    gateCount: run.gateCount | 0,
    hearts: run.hearts | 0,
    jumpCount: run.jumpCount | 0,
    superCount: run.superCount | 0,
  };
}

export function bitsOf(input) {
  return (input.left ? 1 : 0) | (input.right ? 2 : 0) | (input.honk ? 4 : 0) | (input.sus ? 8 : 0) | (input.jump ? 16 : 0);
}

export function inputOf(bits) {
  return {
    left: (bits & 1) !== 0,
    right: (bits & 2) !== 0,
    honk: (bits & 4) !== 0,
    sus: (bits & 8) !== 0,
    jump: (bits & 16) !== 0,
  };
}

export function replay(seed, events) {
  const run = createRun(seed);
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
  return { run, result: resultOf(run) };
}

export function drive(seed, inputAtFrame, customObstacles) {
  const run = createRun(seed, customObstacles);
  const events = [];
  let lastV = 0;
  let guard = 0;
  while (run.state === "run" && guard++ < MAX_FRAMES + 2) {
    const input = inputAtFrame(run) || inputOf(0);
    const bits = bitsOf(input);
    if (bits !== lastV) {
      events.push({ f: run.frame, v: bits });
      lastV = bits;
    }
    step(run, input);
  }
  return { run, events, result: resultOf(run) };
}
