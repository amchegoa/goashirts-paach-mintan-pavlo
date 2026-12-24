import { CONFIG } from "../sim/config.ts";
import type { FrameTelemetry } from "../telemetry/performance.ts";
import type { RaceState } from "../sim/race.ts";
import type { VehicleState } from "../sim/vehicle.ts";

export function formatLapTime(seconds: number | null) {
  if (seconds == null) return "--:--.---";
  const clamped = Math.max(0, seconds);
  const minutes = Math.floor(clamped / 60);
  const rest = clamped - minutes * 60;
  return `${minutes}:${rest.toFixed(3).padStart(6, "0")}`;
}

export function renderTiming(race: RaceState, checkpointCount: number, ghost: boolean) {
  const el = document.querySelector("#timing");
  if (!el) return;
  el.textContent = [
    `lap ${race.lap + (race.running ? 1 : 0)}`,
    `time ${formatLapTime(race.running ? race.time : 0)}`,
    `last ${formatLapTime(race.lastLap)}`,
    `best ${formatLapTime(race.bestLap)}`,
    race.running ? `checkpoint ${race.next}/${checkpointCount}` : "checkpoint start",
    ghost ? "ghost on" : "ghost --",
  ].join("\n");
}

export function renderBoost(charges: number, total: number, remaining: number, active: boolean) {
  const button = document.querySelector<HTMLElement>("#boost");
  if (button) {
    button.textContent = active ? `BOOST ${remaining.toFixed(1)}` : `BOOST ${charges}`;
    button.classList.toggle("active", active);
    button.classList.toggle("empty", !active && charges <= 0);
    button.style.setProperty("--boost-left", active ? String(Math.max(0, remaining) / CONFIG.boostDuration) : "0");
  }
  return `BOOST ${charges}/${total}${active ? `  ${remaining.toFixed(1)}s` : ""}`;
}

export function renderHud(state: VehicleState, telemetry: FrameTelemetry, assist: boolean, boostLine = "") {
  const frame = telemetry.summary();
  const el = document.querySelector("#debug");
  if (!el) return;
  const deg = (r: number) => ((r * 180) / Math.PI).toFixed(1);
  el.textContent = [
    `speed ${Math.hypot(state.vx, state.vz).toFixed(2)} m/s`,
    `u ${state.u.toFixed(2)}  v ${state.v.toFixed(2)}`,
    `slip F ${deg(state.alphaF)}°  R ${deg(state.alphaR)}°`,
    `yaw rate ${state.yawRate.toFixed(2)} rad/s`,
    `steer ${deg(state.steer)}°`,
    `grip F ${state.gripF.toFixed(2)}  R ${state.gripR.toFixed(2)}  mu ${state.mu.toFixed(2)}`,
    `surface ${state.surface}`,
    state.contact
      ? `contact n ${state.contactNx.toFixed(2)}, ${state.contactNz.toFixed(2)}`
      : "contact none",
    `frame ${frame.last.toFixed(1)} ms  med ${frame.median.toFixed(1)}  p95 ${frame.p95.toFixed(1)}`,
    `sim steps ${telemetry.simSteps}  auto speed ${assist ? "on" : "off"}`,
    boostLine,
  ].filter(Boolean).join("\n");
}
