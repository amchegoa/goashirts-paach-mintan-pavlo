import type { VehicleInput } from "../sim/vehicle.ts";
import { coastBrake, createDigitalSteer, driveThrottle, stepDigitalSteer, stickToSteer } from "./steer.ts";

export class GreyboxInput {
  steer = 0;
  brake = 0;
  throttle = 1;
  assist = true;
  stick = 0;
  private keys = new Set<string>();
  private touchBrake = 0;
  private touchThrottle = 0;
  private stickHeld = false;
  private digital = createDigitalSteer();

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

  bindStick() {
    const pad = document.querySelector<HTMLElement>("#stick");
    const knob = document.querySelector<HTMLElement>("#knob");
    if (!pad || !knob) return;
    const setAxis = (event: PointerEvent) => {
      const rect = pad.getBoundingClientRect();
      const travel = Math.max(14, rect.width / 2 - knob.offsetWidth / 2 - 10);
      const dx = event.clientX - (rect.left + rect.width / 2);
      const axis = Math.max(-1, Math.min(1, dx / travel));
      this.stick = axis;
      this.stickHeld = true;
      knob.style.transform = `translate(${axis * travel}px, 0)`;
      pad.classList.add("on");
    };
    const release = (event: PointerEvent) => {
      event.preventDefault();
      if (pad.hasPointerCapture(event.pointerId)) pad.releasePointerCapture(event.pointerId);
      this.stick = 0;
      this.stickHeld = false;
      knob.style.transform = "translate(0, 0)";
      pad.classList.remove("on");
    };
    pad.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      pad.setPointerCapture(event.pointerId);
      setAxis(event);
    });
    pad.addEventListener("pointermove", (event) => {
      if (!this.stickHeld) return;
      event.preventDefault();
      setAxis(event);
    });
    pad.addEventListener("pointerup", release);
    pad.addEventListener("pointercancel", release);
  }

  bind() {
    this.bindStick();
    this.bindButton("#go", (down) => {
      this.touchThrottle = down ? 1 : 0;
    });
    this.bindButton("#brake", (down) => {
      this.touchBrake = down ? 1 : 0;
    });
  }

  sample(dt = 1 / 60, speed = 0): VehicleInput {
    const left = this.keys.has("ArrowLeft") || this.keys.has("KeyA");
    const right = this.keys.has("ArrowRight") || this.keys.has("KeyD");
    if (this.stickHeld) {
      // The stick is the phone steering path. Keys stay available when the stick is idle.
      this.steer = stickToSteer(this.stick);
      this.digital.hold = 0;
      this.digital.direction = 0;
      this.digital.command = this.steer;
    } else {
      this.steer = stepDigitalSteer(this.digital, left, right, dt);
    }
    const keyBrake = this.keys.has("ArrowDown") || this.keys.has("KeyS") || this.keys.has("Space");
    this.brake = keyBrake ? 1 : this.touchBrake;
    const keyThrottle = this.keys.has("ArrowUp") || this.keys.has("KeyW");
    const accelerate = keyThrottle || this.touchThrottle > 0;
    // Brake owns the longitudinal input, including reverse. GO and W ask for full throttle.
    // Releasing them returns to the slalom cruise.
    this.throttle = driveThrottle(this.brake, accelerate, this.assist, speed);
    if (this.brake === 0 && !accelerate && this.assist) this.brake = coastBrake(speed);
    return { steer: this.steer, throttle: this.throttle, brake: this.brake };
  }

  wantsReset() {
    return this.keys.has("KeyR");
  }
}
