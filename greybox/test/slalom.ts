import { assistThrottle, createDigitalSteer, stepDigitalSteer } from "../input/steer.ts";
import { advanceClock, createClock } from "../sim/loop.ts";
import { surfaceAt, testWorld } from "../sim/track.ts";
import { createVehicle, speedOf, type SimWorld } from "../sim/vehicle.ts";

const world: SimWorld = { surfaceAt, colliders: testWorld() };
const cones = world.colliders.circles;

function wrap(angle: number) {
  let value = angle;
  while (value > Math.PI) value -= Math.PI * 2;
  while (value < -Math.PI) value += Math.PI * 2;
  return value;
}

export type SlalomGate = {
  cone: number;
  x: number;
  clear: number;
  side: "left" | "right";
  speed: number;
  clean: boolean;
};

export type SlalomResult = {
  delay: number;
  clean: number;
  gates: number;
  contacts: number;
  stuck: boolean;
  stuckTime: number;
  finished: boolean;
  yawTravel: number;
  minSpeed: number;
  margin: number;
  time: number;
  end: { x: number; z: number; speed: number };
  detail: SlalomGate[];
};

/**
 * Phone driver. It sees the scooter, waits out a reaction delay, then presses the
 * same left and right buttons a touch player has. Steering goes through
 * stepDigitalSteer, and throttle stays on the automatic cruise. Boost is unused.
 */
export function runSlalom({ delay = 0.2 } = {}): SlalomResult {
  const state = createVehicle(-18, 0, 0);
  const clock = createClock(state);
  const digital = createDigitalSteer();
  const queue: Array<{ at: number; left: boolean; right: boolean }> = [];
  let left = false;
  let right = false;
  let t = 0;
  let nextGate = 0;
  let contacts = 0;
  let wasContact = false;
  let stuckTime = 0;
  let yawTravel = 0;
  let prevYaw = 0;
  let minSpeed = 99;
  let margin = 99;
  const gates: SlalomGate[] = [];
  const frame = 1 / 60;
  const lead = 4.4;
  const look = 3.6;
  const gain = 2.3;
  const offset = 2.15;

  while (t < 24) {
    let coneIndex = cones.findIndex((cone) => cone.z > state.z - 0.1);
    if (coneIndex < 0) coneIndex = cones.length - 1;
    if (state.z > 5 && coneIndex < cones.length - 1 && cones[coneIndex].z - state.z < lead) coneIndex += 1;
    const targetX = state.z < 4.5 ? -offset : coneIndex % 2 === 0 ? -offset : offset;
    const err = wrap(Math.atan2(targetX - state.x, look) - state.yaw);
    // Positive demand is screen-right. Hold the matching button, then release to straighten.
    const want = Math.max(-1, Math.min(1, -(gain * err - 0.45 * state.yawRate)));
    // Hold the button while the heading still needs that correction, then release so the line straightens.
    const wantRight = want > 0.12;
    const wantLeft = want < -0.12;
    queue.push({ at: t + delay, left: wantLeft, right: wantRight });
    while (queue.length && queue[0].at <= t + 1e-9) {
      const next = queue.shift()!;
      left = next.left;
      right = next.right;
    }
    const steer = stepDigitalSteer(digital, left, right, frame);
    const throttle = assistThrottle(speedOf(state));
    advanceClock(clock, frame, { steer, throttle, brake: 0 }, world);
    t += frame;
    yawTravel += Math.abs(wrap(state.yaw - prevYaw));
    prevYaw = state.yaw;
    if (state.contact && !wasContact) contacts += 1;
    wasContact = state.contact;
    if (t > 1.2) {
      minSpeed = Math.min(minSpeed, speedOf(state));
      for (const cone of cones) margin = Math.min(margin, Math.hypot(state.x - cone.x, state.z - cone.z));
    }
    if (t > 1.2 && speedOf(state) < 0.55) stuckTime += frame;
    else stuckTime = 0;
    if (nextGate < cones.length && state.z >= cones[nextGate].z) {
      const current = cones[nextGate];
      const clear = Math.abs(state.x - current.x);
      const sideName = state.x < current.x ? "left" : "right";
      const prev = gates[gates.length - 1];
      const wantSide = nextGate % 2 === 0 ? "left" : "right";
      const wide = nextGate === 0 ? 5.2 : 3.6;
      const clean =
        clear >= 0.9 &&
        clear <= wide &&
        sideName === wantSide &&
        !state.contact &&
        (!prev || prev.side !== sideName);
      gates.push({
        cone: nextGate + 1,
        x: +state.x.toFixed(2),
        clear: +clear.toFixed(2),
        side: sideName,
        speed: +speedOf(state).toFixed(1),
        clean,
      });
      nextGate += 1;
    }
    if (stuckTime > 1.4) break;
    if (nextGate >= cones.length && state.z > 46) break;
  }

  return {
    delay,
    clean: gates.filter((gate) => gate.clean).length,
    gates: gates.length,
    contacts,
    stuck: stuckTime > 1.4,
    stuckTime: +stuckTime.toFixed(2),
    finished: nextGate >= cones.length && state.z > 46,
    yawTravel: +yawTravel.toFixed(2),
    minSpeed: +minSpeed.toFixed(2),
    margin: +margin.toFixed(2),
    time: +t.toFixed(2),
    end: { x: +state.x.toFixed(2), z: +state.z.toFixed(2), speed: +speedOf(state).toFixed(2) },
    detail: gates,
  };
}

if (process.argv[1]?.endsWith("slalom.ts")) {
  for (const delay of [0.15, 0.2, 0.25]) console.log(JSON.stringify(runSlalom({ delay })));
}
