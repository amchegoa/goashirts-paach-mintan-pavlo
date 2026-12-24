import { CONFIG } from "../sim/config.ts";

/**
 * Player steer is screen-relative. The chase camera sits behind the scooter and
 * looks along its heading, so Three.js screen-right is the opposite of the
 * simulation's +X "right" when yaw is 0. Right input therefore commands a
 * negative simulation steer, which turns the scooter toward the right of the screen.
 */

export function mapPlayerSteer(left: boolean, right: boolean): number {
  return (left ? 1 : 0) - (right ? 1 : 0);
}

/** Unit screen-right of the chase camera looking along yaw. Yaw 0 faces +Z, screen-right is -X. */
export function chaseScreenRight(yaw: number): { x: number; z: number } {
  return { x: -Math.cos(yaw), z: Math.sin(yaw) };
}

export function screenOffset(dx: number, dz: number, yaw: number): number {
  const right = chaseScreenRight(yaw);
  return dx * right.x + dz * right.z;
}

/** Rise toward the requested lock and return to centre without a digital snap. */
export function approachSteer(current: number, target: number, dt: number, rise = 4.4, fall = 16): number {
  const rate = Math.abs(target) > Math.abs(current) + 1e-4 ? rise : fall;
  const maxStep = rate * Math.max(dt, 0);
  const delta = target - current;
  if (Math.abs(delta) <= maxStep) return target;
  return current + Math.sign(delta) * maxStep;
}

/**
 * Digital buttons stay usable for small corrections. A short hold asks for partial
 * lock, and holding longer opens more lock. The ceiling stays below full snap so
 * a held button does not whip the scooter. Release recentres quickly.
 */
export function steerFromHold(hold: number, direction: number): number {
  if (direction === 0 || hold <= 0) return 0;
  const t = Math.max(0, Math.min(1, hold / 0.42));
  const eased = t * t * (3 - 2 * t);
  const magnitude = 0.18 + 0.74 * eased;
  return Math.sign(direction) * magnitude;
}

export type DigitalSteer = {
  hold: number;
  direction: number;
  command: number;
};

export function createDigitalSteer(): DigitalSteer {
  return { hold: 0, direction: 0, command: 0 };
}

/** Same steer path the phone buttons and keys use. */
export function stepDigitalSteer(state: DigitalSteer, left: boolean, right: boolean, dt: number): number {
  const direction = mapPlayerSteer(left, right);
  if (direction === 0) {
    state.hold = 0;
    state.direction = 0;
  } else if (direction !== state.direction) {
    state.direction = direction;
    state.hold = dt;
  } else {
    state.hold += dt;
  }
  const target = steerFromHold(state.hold, state.direction);
  state.command = approachSteer(state.command, target, dt);
  return state.command;
}

/** Throttle assist holds a controllable cruise. Brake still owns reverse. */
export function assistThrottle(speed: number, cruise = CONFIG.assistCruise): number {
  if (speed < cruise - 0.35) return 1;
  if (speed < cruise + 0.45) return 0.22;
  return 0;
}

/** Phone and keyboard throttle. Brake wins, then a held accelerator, then cruise assist. */
export function driveThrottle(brake: number, accelerate: boolean, assist: boolean, speed: number): number {
  if (brake > 0) return 0;
  if (accelerate) return 1;
  if (assist) return assistThrottle(speed);
  return 0;
}

/**
 * After the accelerator is released, a light brake brings speed back toward cruise.
 * It stays off at cruise, and a real brake press still owns stopping and reverse.
 */
export function coastBrake(speed: number, cruise = CONFIG.assistCruise): number {
  const excess = speed - cruise;
  if (excess <= 0.45) return 0;
  return Math.min(0.32, 0.12 + excess * 0.02);
}
