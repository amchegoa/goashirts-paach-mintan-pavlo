import type { FrameTelemetry } from "../telemetry/performance.ts";
import type { VehicleState } from "../sim/vehicle.ts";

export function renderHud(state: VehicleState, telemetry: FrameTelemetry, assist: boolean) {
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
    `sim steps ${telemetry.simSteps}  throttle assist ${assist ? "on" : "off"}`,
  ].join("\n");
}
