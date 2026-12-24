import type { VehicleInput } from "../sim/vehicle.ts";
import { approachSteer, mapPlayerSteer } from "./steer.ts";

export class GreyboxInput {
  steer = 0;
  brake = 0;
  throttle = 1;
  assist = true;
  private keys = new Set<string>();
  private touchSteer = 0;
  private touchBrake = 0;

  constructor() {
    window.addEventListener("keydown", (event) => {
      this.keys.add(event.code);
      if (event.code === "KeyT") this.assist = !this.assist;
    });
    window.addEventListener("keyup", (event) => this.keys.delete(event.code));
  }

  bindButton(id: string, on: (down: boolean) => void) {
    const el = document.querySelector<HTMLElement>(id);
    if (!el) return;
    const down = (event: PointerEvent) => {
      event.preventDefault();
      el.setPointerCapture(event.pointerId);
      el.classList.add("on");
      on(true);
    };
    const up = (event: PointerEvent) => {
      event.preventDefault();
      if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      el.classList.remove("on");
      on(false);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  }

  bind() {
    this.bindButton("#left", (down) => {
      this.touchSteer = down ? -1 : this.touchSteer === -1 ? 0 : this.touchSteer;
    });
    this.bindButton("#right", (down) => {
      this.touchSteer = down ? 1 : this.touchSteer === 1 ? 0 : this.touchSteer;
    });
    this.bindButton("#brake", (down) => {
      this.touchBrake = down ? 1 : 0;
    });
  }

  sample(dt = 1 / 60): VehicleInput {
    const left = this.keys.has("ArrowLeft") || this.keys.has("KeyA");
    const right = this.keys.has("ArrowRight") || this.keys.has("KeyD");
    const keySteer = mapPlayerSteer(left, right);
    // Touch buttons keep their screen labels: left button is screen-left.
    const touch = this.touchSteer === 0 ? 0 : mapPlayerSteer(this.touchSteer < 0, this.touchSteer > 0);
    const target = keySteer !== 0 ? keySteer : touch;
    this.steer = approachSteer(this.steer, target, dt);
    const keyBrake = this.keys.has("ArrowDown") || this.keys.has("KeyS") || this.keys.has("Space");
    this.brake = keyBrake ? 1 : this.touchBrake;
    const keyThrottle = this.keys.has("ArrowUp") || this.keys.has("KeyW");
    // Brake owns the longitudinal input, including reverse, so throttle assist cannot fight it.
    this.throttle = this.brake > 0 ? 0 : this.assist || keyThrottle ? 1 : 0;
    return { steer: this.steer, throttle: this.throttle, brake: this.brake };
  }

  wantsReset() {
    return this.keys.has("KeyR");
  }
}
