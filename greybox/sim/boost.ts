import { CONFIG } from "./config.ts";

export type BoostState = {
  charges: number;
  remaining: number;
  active: boolean;
};

export function createBoost(): BoostState {
  return { charges: CONFIG.boostCharges, remaining: 0, active: false };
}

/** Full reset, including an active burst. Used by R and by a fresh start. */
export function resetBoost(boost: BoostState) {
  boost.charges = CONFIG.boostCharges;
  boost.remaining = 0;
  boost.active = false;
}

/** A new lap restores the charge count. An already running burst keeps its timer. */
export function rechargeBoost(boost: BoostState) {
  boost.charges = CONFIG.boostCharges;
}

/**
 * Spend one charge and start the timer. A press while a boost is already active,
 * or with no charges left, spends nothing and does not extend the timer.
 */
export function tryActivateBoost(boost: BoostState): boolean {
  if (boost.active || boost.charges <= 0) return false;
  boost.charges -= 1;
  boost.remaining = CONFIG.boostDuration;
  boost.active = true;
  return true;
}

/** Advance the burst. Braking cancels it immediately and does not refund the charge. */
export function stepBoost(boost: BoostState, dt: number, brake: number) {
  if (!boost.active) return;
  if (brake > 0.15) {
    boost.active = false;
    boost.remaining = 0;
    return;
  }
  boost.remaining -= dt;
  if (boost.remaining <= 1e-9) {
    boost.remaining = 0;
    boost.active = false;
  }
}
