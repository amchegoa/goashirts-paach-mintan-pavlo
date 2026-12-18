import { PLAYER_HALF, SUSEGAD_START } from "../shared/sim.js";

function blocksLane(ob, lane) {
  if (!ob.fatal || ob.nudged || ob.passed) return false;
  return Math.abs(lane * 1000 - ob.lane * 1000) < ob.half + PLAYER_HALF + 40;
}

function clearAhead(run, lane) {
  const nose = run.z + 1100;
  let nearest = 90000;
  for (const ob of run.obstacles) {
    if (!blocksLane(ob, lane)) continue;
    if (ob.jumpable) continue;
    const halfD = ob.depth >> 1;
    const o0 = ob.z - halfD;
    const o1 = ob.z + halfD;
    if (o1 < run.z + 120) continue;
    const dist = o0 <= nose ? 0 : o0 - nose;
    if (dist < nearest) nearest = dist;
  }
  return nearest;
}

function jumpableSoon(run) {
  if (run.jumpY > 0) return false;
  for (const ob of run.obstacles) {
    if (!ob.jumpable || ob.nudged || ob.passed || ob.taken) continue;
    if (!blocksLane({ ...ob, fatal: true }, run.targetLane) && Math.abs(run.laneMilli - ob.lane * 1000) >= ob.half + PLAYER_HALF) continue;
    const front = ob.z - (ob.depth >> 1);
    const gap = front - (run.z + 1500);
    if (gap > -200 && gap < 2800) return true;
  }
  return false;
}

/** Test rider. Pulses lane changes and jumps the same way a tap does. Not shipped to the browser. */
export function createRider() {
  let pulse = false;
  let jumpPulse = false;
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

    let jump = false;
    if (!jumpPulse && jumpableSoon(run) && bestLane === run.targetLane) jump = true;
    jumpPulse = jump;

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
    return { left, right, honk, sus, jump };
  };
}
