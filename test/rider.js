import { PLAYER_HALF, SUSEGAD_START } from "../shared/sim.js";

function clearAhead(run, lane) {
  const px = lane * 1000;
  const nose = run.z + 1500;
  let nearest = 90000;
  for (const ob of run.obstacles) {
    if (!ob.fatal || ob.nudged || ob.passed) continue;
    const halfD = ob.depth >> 1;
    const o0 = ob.z - halfD;
    const o1 = ob.z + halfD;
    if (o1 < run.z + 120) continue;
    if (Math.abs(px - ob.lane * 1000) < ob.half + PLAYER_HALF + 90) {
      const dist = o0 <= nose ? 0 : o0 - nose;
      if (dist < nearest) nearest = dist;
    }
  }
  return nearest;
}

/** Test rider. Pulses lane changes the same way a tap does. Not shipped to the browser. */
export function createRider() {
  let pulse = false;
  return (run) => {
    let bestLane = run.targetLane;
    let bestDist = clearAhead(run, run.targetLane);
    for (const lane of [-1, 0, 1]) {
      const dist = clearAhead(run, lane);
      const switchCost = Math.abs(lane - run.targetLane) * 2800;
      if (dist - switchCost > bestDist + 400) {
        bestDist = dist - switchCost;
        bestLane = lane;
      }
    }
    let left = false;
    let right = false;
    if (!pulse) {
      if (bestLane < run.targetLane) left = true;
      else if (bestLane > run.targetLane) right = true;
    }
    pulse = left || right;
    let honk = false;
    if (run.honkCd <= 0) {
      for (const ob of run.obstacles) {
        if (!ob.honkable || ob.nudged || ob.passed) continue;
        const dz = ob.z - run.z;
        if (dz < 400 || dz > 9000) continue;
        if (Math.abs(run.laneMilli - ob.lane * 1000) < ob.half + PLAYER_HALF + 120) {
          honk = true;
          break;
        }
      }
    }
    const sus = bestDist < 4500 && run.susMeter > SUSEGAD_START;
    return { left, right, honk, sus };
  };
}
