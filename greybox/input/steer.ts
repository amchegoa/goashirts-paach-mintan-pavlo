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

/** Rise toward full lock and return to centre without a digital snap. */
export function approachSteer(current: number, target: number, dt: number, rise = 7.5, fall = 9): number {
  const rate = Math.abs(target) > Math.abs(current) + 1e-4 ? rise : fall;
  const maxStep = rate * Math.max(dt, 0);
  const delta = target - current;
  if (Math.abs(delta) <= maxStep) return target;
  return current + Math.sign(delta) * maxStep;
}
