import type { VehicleInput } from "../sim/vehicle.ts";
import { coastBrake, createDigitalSteer, driveThrottle, stepDigitalSteer } from "./steer.ts";

export class GreyboxInput {
  steer = 0;
  brake = 0;
  throttle = 1;
  assist = true;
  private keys = new Set<string>();
  private touchBrake = 0;
  private touchAcc = 0;
  private touchLeft = false;
  private touchRight = false;
  private resetQueued = false;
  private digital = createDigitalSteer();

  constructor() {
    window.addEventListener("keydown", (event) => {
      this.keys.add(event.code);
      if (event.code === "KeyR" && !event.repeat) this.resetQueued = true;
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
    el.addEventListener("lostpointercapture", up);
  }

  bind() {
    this.bindButton("#left", (down) => {
      this.touchLeft = down;
    });
    this.bindButton("#right", (down) => {
      this.touchRight = down;
    });
    this.bindButton("#acc", (down) => {
      this.touchAcc = down ? 1 : 0;
    });
    this.bindButton("#brake", (down) => {
      this.touchBrake = down ? 1 : 0;
    });
  }

  sample(dt = 1 / 60, speed = 0): VehicleInput {
    const left = this.touchLeft || this.keys.has("ArrowLeft") || this.keys.has("KeyA");
    const right = this.touchRight || this.keys.has("ArrowRight") || this.keys.has("KeyD");
    this.steer = stepDigitalSteer(this.digital, left, right, dt);
    const keyBrake = this.keys.has("ArrowDown") || this.keys.has("KeyS") || this.keys.has("Space");
    this.brake = keyBrake ? 1 : this.touchBrake;
    const keyAcc = this.keys.has("ArrowUp") || this.keys.has("KeyW");
    const accelerate = keyAcc || this.touchAcc > 0;
    // Brake owns the longitudinal input, including reverse. ACC asks for full throttle.
    // Otherwise the scooter holds the slalom cruise, and releasing ACC settles back to it.
    this.throttle = driveThrottle(this.brake, accelerate, this.assist, speed);
    if (this.brake === 0 && !accelerate && this.assist) this.brake = coastBrake(speed);
    return { steer: this.steer, throttle: this.throttle, brake: this.brake };
  }

  wantsReset() {
    const queued = this.resetQueued;
    this.resetQueued = false;
    return queued;
  }
}
