/**
 * Deterministic scooter sim shared by the browser and the server.
 * Integer math only, so a replay of the input log reproduces the score.
 * The daily seed comes from the server (IST date); this module does not read the clock.
 */

export const SIM_VERSION = 1;
export const FPS = 60;
export const COURSE_MM = 680000;
export const BASE_SPEED = 172;
export const CRUISE_SPEED = 252;
export const BOOST_SPEED = 348;
export const BOOST_FRAMES = 156;
export const LANE_SLIDE = 135;
export const PLAYER_HALF = 210;
export const NEAR_GAP = 230;
export const HONK_COOLDOWN = 96;
export const HONK_RANGE = 17000;
export const SUSEGAD_MAX = 200;
export const SUSEGAD_START = 70;
export const TIME_BUDGET = 70 * FPS * 100;
export const MAX_FRAMES = 140 * FPS;
export const LANE_MM = 1100;

const KINDS = {
  dog: { half: 200, depth: 1400, honkable: true, fatal: true },
  ped: { half: 180, depth: 1100, honkable: true, fatal: true },
  traffic: { half: 270, depth: 2000, honkable: true, fatal: true },
  cow: { half: 340, depth: 2300, honkable: false, fatal: true },
  bus: { half: 430, depth: 7000, honkable: false, fatal: true },
  wedding: { half: 900, depth: 3000, honkable: false, fatal: true },
  pothole: { half: 300, depth: 1500, honkable: false, fatal: false, slow: 42, slowMul: 46 },
  breaker: { half: 320, depth: 1100, honkable: false, fatal: false, slow: 26, slowMul: 62 },
  chai: { half: 250, depth: 900, honkable: false, fatal: false, pickup: "chai" },
  post: { half: 420, depth: 1500, honkable: false, fatal: true },
  bonus: { half: 260, depth: 1200, honkable: false, fatal: false, pickup: "gate" },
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
  return makeItem(
    partial.id || 1,
    kind,
    partial.z,
    partial.lane || 0,
    partial.variant || 0,
    partial.sign || 0,
  );
}

function blocksKind(kind, lane, targetLane) {
  if (kind === "wedding" && Math.abs(lane - targetLane) <= 1 && !(lane !== 0 && targetLane !== 0 && lane !== targetLane)) {
    if (lane === targetLane) return true;
    if (targetLane === 0 || lane === 0) return true;
  }
  const half = KINDS[kind].half;
  return Math.abs(lane - targetLane) * 1000 < half + PLAYER_HALF + 80;
}

function blockedAt(items, z, lane) {
  const px = lane * 1000;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (!it.fatal) continue;
    const halfD = it.depth >> 1;
    if (z < it.z - halfD - 1600 || z > it.z + halfD + 1600) continue;
    if (Math.abs(it.lane * 1000 - px) < it.half + PLAYER_HALF + 80) return true;
  }
  return false;
}

function escapeAlong(items, item, prefer) {
  const steps = Math.max(1, Math.ceil(item.depth / 1800));
  let lane = prefer;
  for (let s = 0; s <= steps; s++) {
    const z = item.z - (item.depth >> 1) + Math.floor((item.depth * s) / steps);
    let found = null;
    const order = [lane, lane - 1, lane + 1, -1, 0, 1];
    const seen = new Set();
    for (const candidate of order) {
      if (candidate < -1 || candidate > 1 || seen.has(candidate)) continue;
      seen.add(candidate);
      if (!blockedAt(items, z, candidate)) {
        found = candidate;
        break;
      }
    }
    if (found == null) return null;
    lane = found;
  }
  return lane;
}

export function generateCourse(seed) {
  let state = seed >>> 0 || 1;
  const rand = (n) => {
    const next = rngNext(state);
    state = next[0];
    return next[1] % n;
  };
  const obstacles = [];
  let id = 1;
  let safeLane = 0;
  let lastFatalZ = 0;
  let lastChaiZ = 0;
  let z = 28000;

  const rollKind = (progress) => {
    const roll = rand(100);
    if (progress < 0.22) {
      if (roll < 26) return "pothole";
      if (roll < 46) return "dog";
      if (roll < 60) return "ped";
      if (roll < 72) return "breaker";
      if (roll < 86) return "traffic";
      return "cow";
    }
    if (progress < 0.68) {
      if (roll < 12) return "pothole";
      if (roll < 26) return "dog";
      if (roll < 38) return "cow";
      if (roll < 52) return "bus";
      if (roll < 64) return "traffic";
      if (roll < 74) return "ped";
      if (roll < 84) return "breaker";
      return "wedding";
    }
    if (roll < 8) return "pothole";
    if (roll < 20) return "dog";
    if (roll < 34) return "cow";
    if (roll < 50) return "bus";
    if (roll < 66) return "wedding";
    if (roll < 78) return "traffic";
    if (roll < 88) return "ped";
    return "breaker";
  };

  const tryPlace = (kind, at) => {
    const ranked = [-1, 0, 1].sort((a, b) => {
      const score = (lane) => (blocksKind(kind, lane, safeLane) ? 3 : 0) + Math.abs(lane - safeLane);
      return score(a) - score(b);
    });
    if (rand(4) === 0) {
      const swap = ranked[0];
      ranked[0] = ranked[1];
      ranked[1] = swap;
    }
    for (const lane of ranked) {
      if (kind === "wedding" && lane === 0) continue;
      if (blocksKind(kind, lane, safeLane) && at - lastFatalZ < 15000) continue;
      const item = makeItem(id, kind, at, lane, rand(4), rand(2));
      obstacles.push(item);
      const nextSafe = escapeAlong(obstacles, item, safeLane);
      if (nextSafe == null) {
        obstacles.pop();
        continue;
      }
      id += 1;
      if (item.fatal) {
        safeLane = nextSafe;
        lastFatalZ = at;
      }
      return true;
    }
    return false;
  };

  while (z < COURSE_MM - 24000) {
    const progress = z / COURSE_MM;
    const gap = 11500 + rand(6200) - Math.floor(progress * 2800);
    z += Math.max(9800, gap);
    const kind = rollKind(progress);
    if (tryPlace(kind, z) && kind === "bus") z += 3500;
    if (z - lastChaiZ > 105000 + rand(28000)) {
      const laneOrder = [safeLane, rand(3) - 1, 0, -1, 1];
      for (const lane of laneOrder) {
        if (lane < -1 || lane > 1) continue;
        if (blockedAt(obstacles, z + 3500, lane)) continue;
        obstacles.push(makeItem(id, "chai", z + 3500, lane, rand(3), 0));
        id += 1;
        lastChaiZ = z;
        break;
      }
    }
  }

  const ensure = (kind, fraction) => {
    if (obstacles.some((item) => item.kind === kind)) return;
    tryPlace(kind, Math.floor(COURSE_MM * fraction));
  };
  ensure("dog", 0.16);
  ensure("cow", 0.28);
  ensure("bus", 0.48);
  ensure("wedding", 0.66);

  for (const fraction of [0.3, 0.55, 0.78]) {
    const gz = Math.floor(COURSE_MM * fraction);
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const item = obstacles[i];
      const halfD = item.depth >> 1;
      if (item.z + halfD > gz - 14000 && item.z - halfD < gz + 7000) {
        if (item.fatal || item.pickup) obstacles.splice(i, 1);
      }
    }
    const open = rand(3) - 1;
    for (const lane of [-1, 0, 1]) {
      if (lane === open) obstacles.push(makeItem(id++, "bonus", gz, lane, 0, 0));
      else obstacles.push(makeItem(id++, "post", gz, lane, lane + 1, 0));
    }
    safeLane = open;
    lastFatalZ = gz;
  }

  obstacles.sort((a, b) => a.z - b.z || a.lane - b.lane);
  return obstacles;
}

export function generateScenery(seed) {
  let state = (seed ^ 0x51ed0a0a) >>> 0 || 1;
  const rand = (n) => {
    const next = rngNext(state);
    state = next[0];
    return next[1] % n;
  };
  const items = [];
  const cycle = ["palm", "wall", "palm", "house", "palm", "bush", "wall", "palm", "house", "palm", "chapel", "palm"];
  let z = 1800;
  let index = 0;
  while (z < COURSE_MM + 5000) {
    z += 6200 + rand(4800);
    const kind = cycle[index % cycle.length];
    index += 1;
    const side = rand(2) === 0 ? -1 : 1;
    items.push(sceneryPiece(kind, z, side, rand(5)));
    if (rand(3) === 0) items.push(sceneryPiece("palm", z + 1600, -side, rand(5)));
  }
  items.push({ kind: "gantry", z: COURSE_MM, x: 0, v: 0 });
  items.push({ kind: "shack", z: COURSE_MM + 2600, x: 180, v: 0 });
  items.push({ kind: "friend", z: COURSE_MM + 2300, x: -620, v: 0 });
  items.push({ kind: "umbrella", z: COURSE_MM + 1600, x: -2300, v: 0 });
  items.push({ kind: "umbrella", z: COURSE_MM + 3900, x: 2500, v: 1 });
  return items;
}

function sceneryPiece(kind, z, side, v) {
  const dist = kind === "house" || kind === "chapel" ? 3400 : kind === "wall" ? 2500 : kind === "bush" ? 2100 : 2300;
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
    obstacles: customObstacles || generateCourse(numeric),
    fx: [],
    heldLeft: false,
    heldRight: false,
    heldHonk: false,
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

function crash(run) {
  run.state = "falya";
  run.reason = "crash";
  pushFx(run, { k: "crash", text: "WATT LAGLI!" });
}

export function step(run, input) {
  if (run.state !== "run") return run;
  const left = !!input?.left;
  const right = !!input?.right;
  const honk = !!input?.honk;
  const sus = !!input?.sus;
  const leftEdge = left && !run.heldLeft;
  const rightEdge = right && !run.heldRight;
  const honkEdge = honk && !run.heldHonk;
  run.heldLeft = left;
  run.heldRight = right;
  run.heldHonk = honk;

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

  const progress = run.z >= COURSE_MM ? 1000 : Math.floor((run.z * 1000) / COURSE_MM);
  let speedTarget = BASE_SPEED + Math.floor(((CRUISE_SPEED - BASE_SPEED) * progress) / 1000);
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

  const front = run.z + 1500;
  const back = run.z + 120;
  let crashed = false;
  for (let pass = 0; pass < 2 && !crashed; pass++) {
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
        ob.taken = true;
        if (ob.pickup === "chai") {
          run.boost = BOOST_FRAMES;
          run.chaiCount += 1;
          run.score += 220;
          pushFx(run, { k: "chai", text: "BARE RE!" });
        } else if (ob.pickup === "gate") {
          run.gateCount += 1;
          run.combo += 1;
          if (run.combo > run.maxCombo) run.maxCombo = run.combo;
          run.comboLeft = 96;
          const mult = multiplier(run.combo);
          run.score += 900 * mult;
          pushFx(run, { k: "gate", text: "TAK D PHAKING RIKS", sub: `x${mult}` });
        }
        continue;
      }
      if (ob.pickup) continue;
      if (overlapping) {
        if (ob.nudged || (run.boost > 0 && ob.fatal)) {
          awardNear(run, ob, run.boost > 0);
          ob.passed = true;
        } else if (ob.fatal) {
          crash(run);
          crashed = true;
          break;
        } else if (!ob.taken) {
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
  };
}

export function bitsOf(input) {
  return (input.left ? 1 : 0) | (input.right ? 2 : 0) | (input.honk ? 4 : 0) | (input.sus ? 8 : 0);
}

export function inputOf(bits) {
  return {
    left: (bits & 1) !== 0,
    right: (bits & 2) !== 0,
    honk: (bits & 4) !== 0,
    sus: (bits & 8) !== 0,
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

