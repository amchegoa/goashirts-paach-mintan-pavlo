import { CONFIG, DT } from "./config.ts";
import { resolveContact, sweepProxyWorld, type Hit, type StaticWorld } from "./collision.ts";
import type { SurfaceQuery } from "./surfaces.ts";

export type VehicleInput = {
  steer: number;
  throttle: number;
  brake: number;
  boost?: boolean;
};

export type VehicleState = {
  x: number;
  z: number;
  vx: number;
  vz: number;
  yaw: number;
  yawRate: number;
  steer: number;
  u: number;
  v: number;
  alphaF: number;
  alphaR: number;
  gripF: number;
  gripR: number;
  mu: number;
  surface: string;
  lean: number;
  rearDrop: number;
  longAccel: number;
  contact: boolean;
  contactNx: number;
  contactNz: number;
};

export type SimWorld = {
  surfaceAt: SurfaceQuery;
  colliders: StaticWorld;
  /** Road bank in radians. Positive means the right edge is higher. */
  bankAt?: (x: number, z: number) => number;
};

export function createVehicle(x = -18, z = 0, yaw = 0): VehicleState {
  return {
    x,
    z,
    vx: 0,
    vz: 0,
    yaw,
    yawRate: 0,
    steer: 0,
    u: 0,
    v: 0,
    alphaF: 0,
    alphaR: 0,
    gripF: 0,
    gripR: 0,
    mu: CONFIG.asphaltMu,
    surface: "asphalt",
    lean: 0,
    rearDrop: 0,
    longAccel: 0,
    contact: false,
    contactNx: 0,
    contactNz: 0,
  };
}

export function cloneVehicle(state: VehicleState): VehicleState {
  return { ...state };
}

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

function damp(current: number, target: number, rate: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

function briefMaxSteer(speed: number) {
  const t = clamp(speed / CONFIG.topSpeed, 0, 1);
  return CONFIG.maxSteerLow + (CONFIG.maxSteerHigh - CONFIG.maxSteerLow) * t;
}

/** Full input sits just past the grip-limited bicycle angle, so radius still changes with input. */
export function maxSteer(speed: number, slip = 0) {
  const gripAngle = Math.atan((CONFIG.asphaltMu * CONFIG.gravity * CONFIG.wheelbase) / Math.max(speed * speed, 4));
  const usable = Math.min(briefMaxSteer(speed), gripAngle * CONFIG.steerGripMargin);
  if (Math.abs(slip) > 0.16) {
    return Math.max(usable, Math.min(CONFIG.slideSteerLimit, Math.abs(slip) + 0.12));
  }
  return usable;
}

function limitGrip(fx: number, fy: number, limit: number): [number, number, number] {
  const mag = Math.hypot(fx, fy);
  if (mag <= limit || mag < 1e-8) return [fx, fy, mag / Math.max(limit, 1e-6)];
  const s = limit / mag;
  return [fx * s, fy * s, 1];
}

function forward(yaw: number) {
  return { x: Math.sin(yaw), z: Math.cos(yaw) };
}

function right(yaw: number) {
  return { x: Math.cos(yaw), z: -Math.sin(yaw) };
}

/** Longitudinal speed floor for slip. Absolute value keeps reverse slip angles small. */
function slipSpeed(u: number) {
  return Math.max(Math.abs(u), 1);
}

export function simulate(state: VehicleState, input: VehicleInput, world: SimWorld, dt = DT) {
  const speed = Math.hypot(state.vx, state.vz);
  const steerCmd = clamp(input.steer, -1, 1);
  const slipHint = Math.atan2(state.v, slipSpeed(state.u));
  const counteringNow = Math.abs(slipHint) > 0.1 && steerCmd * slipHint > 0.05;
  // Extra lock is only for catching a slide. Opening it while the player is still
  // steering into a braked turn drove the rear past the angle the wheel could catch.
  const catchSlide = counteringNow && Math.abs(slipHint) > 0.16;
  // Digital and partial countersteer both need enough lock to point along the slide.
  const catchCmd = catchSlide ? Math.sign(steerCmd) * Math.min(1, Math.abs(steerCmd) / 0.55) : steerCmd;
  let steerTarget = catchCmd * maxSteer(speed, catchSlide ? slipHint : 0);

  const surface = world.surfaceAt(state.x, state.z);
  state.surface = surface.name;
  state.mu = surface.mu;

  const f = forward(state.yaw);
  const r = right(state.yaw);
  let u = state.vx * f.x + state.vz * f.z;
  let v = state.vx * r.x + state.vz * r.z;

  const alphaRPreview = Math.atan2(v - CONFIG.lr * state.yawRate, slipSpeed(u));
  const assistFade = clamp((Math.abs(alphaRPreview) - 0.04) / 0.1, 0, 1);
  if (assistFade > 0 && !catchSlide && u > 1) {
    steerTarget += assistFade * clamp(-alphaRPreview * CONFIG.counterAssist * 4, -CONFIG.counterAssist, CONFIG.counterAssist);
  }
  const released = Math.abs(steerCmd) < 0.2;
  const releaseBlend = catchSlide ? 0 : Math.max(0, Math.min(1, 1 - Math.abs(steerCmd) / 0.42));
  const reversing = state.steer * steerTarget < 0 || Math.abs(steerTarget) + 0.02 < Math.abs(state.steer);
  state.steer = damp(state.steer, steerTarget, released || reversing ? CONFIG.steerReleaseDamp : CONFIG.steerDamp, dt);
  if (!catchSlide) {
    const cap = briefMaxSteer(speed);
    state.steer = clamp(state.steer, -cap, cap);
  }

  const brake = clamp(input.brake, 0, 1);
  // Holding brake owns the drivetrain. Throttle assist must not push through a reverse.
  const throttle = brake > 0 ? 0 : clamp(input.throttle, 0, 1);
  const boosting = !!input.boost && brake <= 0;
  const engineForce = boosting ? CONFIG.boostEngineForce : CONFIG.engineForce;
  const taperSpeed = boosting ? CONFIG.boostTaperSpeed : CONFIG.engineTaperSpeed;
  const topSpeed = boosting ? CONFIG.boostTopSpeed : CONFIG.topSpeed;
  let engine = throttle * engineForce * clamp(1 - Math.max(u, 0) / taperSpeed, 0, 1);
  const touch = sweepProxyWorld(state.x, state.z, state.yaw, 0, 0, world.colliders);
  if (touch && speed < 3.2 && engine > 0) {
    const headingInto = f.x * touch.nx + f.z * touch.nz;
    if (headingInto < -0.12) engine *= clamp((headingInto + 0.92) / 0.8, 0, 1);
  }
  const governor = u > topSpeed ? (u - topSpeed) * 900 : 0;
  const drag = CONFIG.drag * surface.dragScale * u * Math.abs(u) + CONFIG.rolling * Math.sign(u || 0);
  let fx: number;
  if (brake > 0 && u <= CONFIG.reverseEngageSpeed) {
    const target = -CONFIG.reverseSpeed * brake;
    fx = clamp((target - u) * CONFIG.reverseForce, -CONFIG.reverseForce, CONFIG.brakeForce) - drag;
  } else {
    const brakeForce = brake * CONFIG.brakeForce;
    fx = engine - drag - brakeForce - governor;
    if (u < 0.4 && brake > 0) fx = Math.min(fx, 0);
  }

  // Braking used to cut rear grip in a turn. That spun the scooter instead of slowing it.
  const slideTarget = 0;
  const countering = Math.abs(slipHint) > 0.1 && steerCmd * slipHint > 0.05;
  state.rearDrop = damp(state.rearDrop, countering ? 0 : slideTarget, 7.5, dt);

  const transfer = (CONFIG.mass * state.longAccel * CONFIG.cgHeight) / CONFIG.wheelbase;
  const loadF = clamp(CONFIG.staticFrontLoad - transfer, CONFIG.minLoad, CONFIG.maxLoad);
  const loadR = clamp(CONFIG.mass * CONFIG.gravity - loadF, CONFIG.minLoad, CONFIG.maxLoad);

  const alphaF = Math.atan2(v + CONFIG.lf * state.yawRate, slipSpeed(u)) - state.steer;
  const alphaR = Math.atan2(v - CONFIG.lr * state.yawRate, slipSpeed(u));
  let fyF = -CONFIG.corneringFront * alphaF;
  let fyR = -CONFIG.corneringRear * alphaR;
  const muF = surface.mu;
  const muR = surface.mu * Math.max(CONFIG.rearLatFloor, 1 - state.rearDrop);
  // Front-biased braking leaves the rear enough grip to keep the steered line.
  const frontShare = brake > 0.05 ? 0.68 : 0.35;
  const limitedF = limitGrip(fx * frontShare, fyF, muF * loadF);
  const limitedR = limitGrip(fx * (1 - frontShare), fyR, muR * loadR);
  const fxF = limitedF[0];
  fyF = limitedF[1];
  const fxR = limitedR[0];
  fyR = limitedR[1];

  const cos = Math.cos(state.steer);
  const sin = Math.sin(state.steer);
  const frontLong = fxF * cos - fyF * sin;
  const frontLat = fxF * sin + fyF * cos;

  const forceLong = frontLong + fxR;
  const forceLat = frontLat + fyR;
  const ax = f.x * forceLong + r.x * forceLat;
  const az = f.z * forceLong + r.z * forceLat;
  state.vx += (ax / CONFIG.mass) * dt;
  state.vz += (az / CONFIG.mass) * dt;
  const bank = world.bankAt ? world.bankAt(state.x, state.z) : 0;
  if (bank !== 0) {
    // A raised right edge pulls the scooter toward the left, into a left-hand bank.
    const pull = CONFIG.gravity * Math.sin(bank);
    state.vx -= r.x * pull * dt;
    state.vz -= r.z * pull * dt;
  }

  let yawRate = state.yawRate + ((CONFIG.lf * frontLat - CONFIG.lr * fyR) / CONFIG.inertia) * dt;
  yawRate *= Math.exp(-CONFIG.yawDamp * dt * (speed < CONFIG.walkSpeed ? 1.6 : 0.35));
  if (countering && Math.abs(slipHint) > 0.16) yawRate *= Math.exp(-4.2 * dt);
  const slideSlip = Math.abs(alphaRPreview);
  if (slideSlip > 0.7 && brake <= 0.15) yawRate *= Math.exp(-(slideSlip - 0.7) * 8 * dt);

  u = state.vx * f.x + state.vz * f.z;
  const kin = (u * Math.tan(state.steer)) / CONFIG.wheelbase;
  const blend = clamp((Math.abs(u) - 1.1) / (CONFIG.walkSpeed - 1.1), 0, 1);
  yawRate = kin * (1 - blend) + yawRate * blend;
  // Braking keeps the steered yaw and kills sideways slip, so the scooter slows without spinning out.
  if (brake > 0.15 && u > 2) {
    const targetYaw = (u * Math.tan(state.steer)) / CONFIG.wheelbase;
    yawRate += (targetYaw - yawRate) * (1 - Math.exp(-22 * dt));
    const yawCap = Math.abs(targetYaw) + 0.28;
    yawRate = clamp(yawRate, -yawCap, yawCap);
    const fBrake = forward(state.yaw);
    const rBrake = right(state.yaw);
    const along = state.vx * fBrake.x + state.vz * fBrake.z;
    let side = state.vx * rBrake.x + state.vz * rBrake.z;
    side *= Math.exp(-16 * dt);
    state.vx = fBrake.x * along + rBrake.x * side;
    state.vz = fBrake.z * along + rBrake.z * side;
  }
  // At a crawl, including against a wall, steering still yaws the scooter so it can turn away.
  // Use ground speed, not forward speed. A sideways slide can have u near 0 while still moving,
  // and pivoting on u spun the scooter through the slalom.
  const crawlSpeed = Math.hypot(state.vx, state.vz);
  const crawl = clamp((1.5 - crawlSpeed) / 1.5, 0, 1);
  if (crawl > 0 && Math.abs(state.steer) > 0.01) {
    const dir = u < -0.25 ? -1 : 1;
    const pivot = dir * state.steer * CONFIG.lowSpeedYaw;
    yawRate = yawRate * (1 - 0.72 * crawl) + pivot * 0.72 * crawl;
  }
  // Released steering should kill leftover yaw so the scooter holds a straight line.
  // A real slide still keeps its yaw until the player countersteers.
  const slipNow = Math.atan2(v, slipSpeed(u));
  if (releaseBlend > 0 && Math.abs(slipNow) < 0.2 && crawlSpeed > 0.45) {
    yawRate *= Math.exp(-CONFIG.releaseYawDamp * releaseBlend * dt);
  }
  if (brake < 0.05 && throttle < 0.05 && Math.abs(u) < 0.12 && Math.abs(v) < 0.12 && !touch) {
    state.vx *= 0.82;
    state.vz *= 0.82;
    yawRate *= 0.82;
  }
  state.yawRate = yawRate;
  state.yaw += state.yawRate * dt;
  if (releaseBlend > 0 && Math.abs(slipNow) < 0.2 && crawlSpeed > 0.45) {
    const fHold = forward(state.yaw);
    const rHold = right(state.yaw);
    const along = state.vx * fHold.x + state.vz * fHold.z;
    let side = state.vx * rHold.x + state.vz * rHold.z;
    side *= Math.exp(-CONFIG.releaseSlipDamp * releaseBlend * dt);
    state.vx = fHold.x * along + rHold.x * side;
    state.vz = fHold.z * along + rHold.z * side;
  }

  const f2 = forward(state.yaw);
  const r2 = right(state.yaw);
  u = state.vx * f2.x + state.vz * f2.z;
  v = state.vx * r2.x + state.vz * r2.z;
  if (u < -CONFIG.reverseSpeed) {
    const extra = u + CONFIG.reverseSpeed;
    state.vx -= f2.x * extra;
    state.vz -= f2.z * extra;
    u = -CONFIG.reverseSpeed;
  }

  state.longAccel = forceLong / CONFIG.mass;
  const latAccel = forceLat / CONFIG.mass;
  const leanTarget = clamp(Math.atan2(latAccel, CONFIG.gravity), -0.65, 0.65);
  state.lean = damp(state.lean, leanTarget, 9, dt);

  state.contact = false;
  state.contactNx = 0;
  state.contactNz = 0;
  sweepAndResolve(state, world.colliders, dt);

  state.u = state.vx * Math.sin(state.yaw) + state.vz * Math.cos(state.yaw);
  state.v = state.vx * Math.cos(state.yaw) + state.vz * -Math.sin(state.yaw);
  state.alphaF = alphaF;
  state.alphaR = alphaR;
  state.gripF = limitedF[2];
  state.gripR = limitedR[2];

  if (!Number.isFinite(state.x + state.z + state.vx + state.vz + state.yaw + state.yawRate + state.steer)) {
    throw new Error("non-finite vehicle state");
  }
}

function sweepAndResolve(state: VehicleState, colliders: StaticWorld, dt: number) {
  let remaining = dt;
  for (let iter = 0; iter < 4 && remaining > 1e-5; iter++) {
    const dx = state.vx * remaining;
    const dz = state.vz * remaining;
    const hit = sweepProxyWorld(state.x, state.z, state.yaw, dx, dz, colliders);
    if (!hit) {
      state.x += dx;
      state.z += dz;
      return;
    }
    const t = clamp(hit.t, 0, 1);
    state.x += dx * t + hit.nx * CONFIG.separation;
    state.z += dz * t + hit.nz * CONFIG.separation;
    const resolved = resolveContact(state.vx, state.vz, hit, state.yawRate, state.x, state.z);
    state.vx = resolved.vx;
    state.vz = resolved.vz;
    state.yawRate = resolved.yawRate;
    state.contact = true;
    state.contactNx = hit.nx;
    state.contactNz = hit.nz;
    remaining *= 1 - t;
    if (t <= 1e-4) {
      // Already touching. Separate and spend the rest of the step sliding.
      state.x += hit.nx * CONFIG.separation;
      state.z += hit.nz * CONFIG.separation;
      const vn = state.vx * hit.nx + state.vz * hit.nz;
      if (vn < 0) {
        state.vx -= vn * hit.nx;
        state.vz -= vn * hit.nz;
      }
      state.x += state.vx * remaining;
      state.z += state.vz * remaining;
      return;
    }
  }
}

export function speedOf(state: VehicleState) {
  return Math.hypot(state.vx, state.vz);
}

export type { Hit };
