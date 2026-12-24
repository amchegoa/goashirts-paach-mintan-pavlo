import type { VehicleInput } from "../sim/vehicle.ts";
import { createDigitalSteer, driveThrottle, stepDigitalSteer } from "./steer.ts";

export type TouchControl = "left" | "right" | "brake" | "boost";

/**
 * One entry per finger. Releasing or cancelling one pointer must not clear a
 * different pointer that is still holding a button.
 */
export class HeldPointers {
  private held = new Map<number, TouchControl>();

  down(pointerId: number, control: TouchControl) {
    this.held.set(pointerId, control);
  }

  up(pointerId: number) {
    this.held.delete(pointerId);
  }

  isDown(control: TouchControl) {
    for (const held of this.held.values()) {
      if (held === control) return true;
    }
    return false;
  }
}

export class GreyboxInput {
  steer = 0;
  brake = 0;
  throttle = 1;
  assist = true;
  private keys = new Set<string>();
  private pointers = new HeldPointers();
  private resetQueued = false;
  private boostQueued = false;
  private digital = createDigitalSteer();
  private buttons = new Map<TouchControl, HTMLElement>();

  constructor() {
    window.addEventListener("keydown", (event) => {
      this.keys.add(event.code);
      if (event.code === "KeyR" && !event.repeat) this.resetQueued = true;
      if (event.code === "KeyT") this.assist = !this.assist;
      if ((event.code === "ShiftLeft" || event.code === "ShiftRight" || event.code === "KeyB") && !event.repeat) {
        this.boostQueued = true;
      }
    });
    window.addEventListener("keyup", (event) => this.keys.delete(event.code));
    const release = (event: PointerEvent) => this.releasePointer(event.pointerId);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  }

  private paint() {
    for (const [control, el] of this.buttons) {
      el.classList.toggle("on", this.pointers.isDown(control));
    }
  }

  private releasePointer(pointerId: number) {
    this.pointers.up(pointerId);
    this.paint();
  }

  bindButton(id: string, control: TouchControl) {
    const el = document.querySelector<HTMLElement>(id);
    if (!el) return;
    this.buttons.set(control, el);
    el.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      try {
        el.setPointerCapture(event.pointerId);
      } catch {
        // Some browsers refuse capture. The window pointerup still releases this finger.
      }
      this.pointers.down(event.pointerId, control);
      if (control === "boost") this.boostQueued = true;
      this.paint();
    });
    const release = (event: PointerEvent) => {
      event.preventDefault();
      this.releasePointer(event.pointerId);
    };
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    // Do not release on lostpointercapture. A second finger can drop capture on some
    // phones while the first finger is still holding the button.
  }

  bind() {
    this.bindButton("#left", "left");
    this.bindButton("#right", "right");
    this.bindButton("#brake", "brake");
    this.bindButton("#boost", "boost");
  }

  touchState() {
    return {
      left: this.pointers.isDown("left"),
      right: this.pointers.isDown("right"),
      brake: this.pointers.isDown("brake"),
      boost: this.pointers.isDown("boost"),
    };
  }

  takeBoostPress() {
    const queued = this.boostQueued;
    this.boostQueued = false;
    return queued;
  }

  sample(dt = 1 / 60, _speed = 0): VehicleInput {
    const left = this.pointers.isDown("left") || this.keys.has("ArrowLeft") || this.keys.has("KeyA");
    const right = this.pointers.isDown("right") || this.keys.has("ArrowRight") || this.keys.has("KeyD");
    this.steer = stepDigitalSteer(this.digital, left, right, dt);
    const keyBrake = this.keys.has("ArrowDown") || this.keys.has("KeyS") || this.keys.has("Space");
    this.brake = keyBrake || this.pointers.isDown("brake") ? 1 : 0;
    const keyAcc = this.keys.has("ArrowUp") || this.keys.has("KeyW");
    // Brake owns the longitudinal input, including reverse. Otherwise speed holds by itself.
    // A steering finger never changes throttle or brake.
    this.throttle = driveThrottle(this.brake, keyAcc, this.assist);
    return { steer: this.steer, throttle: this.throttle, brake: this.brake };
  }

  wantsReset() {
    const queued = this.resetQueued;
    this.resetQueued = false;
    return queued;
  }
}
