import { PLAYER_HALF } from "./sim.js";

function blocked(run, lane) {
  for (const ob of run.obstacles) {
    if (!ob.fatal || ob.passed) continue;
    if (Math.abs(lane * 1000 - ob.lane * 1000) >= ob.half + PLAYER_HALF) continue;
    const front = ob.z - (ob.depth >> 1);
    if (ob.z + (ob.depth >> 1) < run.z) continue;
    if (front - run.z < 16000) return true;
  }
  return false;
}

export function createAutopilot() {
  let pulse = false;
  let jumpPulse = false;
  return (run) => {
    let lane = run.targetLane;
    if (blocked(run, lane)) {
      for (const candidate of [-1, 0, 1]) {
        if (!blocked(run, candidate)) {
          lane = candidate;
          break;
        }
      }
    }
    let left = false;
    let right = false;
    if (!pulse) {
      if (lane < run.targetLane) left = true;
      else if (lane > run.targetLane) right = true;
    }
    pulse = left || right;
    let jump = false;
    if (!jumpPulse) {
      for (const ob of run.obstacles) {
        if (!ob.jumpable || ob.passed || ob.taken) continue;
        if (Math.abs(run.laneMilli - ob.lane * 1000) >= ob.half + PLAYER_HALF) continue;
        const gap = ob.z - (ob.depth >> 1) - (run.z + 1400);
        if (gap > -200 && gap < Math.max(2600, run.speed * 9)) jump = true;
      }
    }
    jumpPulse = jump;
    return { left, right, jump };
  };
}
