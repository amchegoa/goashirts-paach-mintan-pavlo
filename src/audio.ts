type Cue = "lane" | "jump" | "boost" | "pickup" | "near" | "bump" | "ramp" | "cutmar" | "honk" | "turbo" | "patrao" | "smash" | "sprint" | "finish" | "clear" | "coin";

export class RideAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private engine: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private grooveTimer = 0;
  private step = 0;
  muted = localStorage.getItem("ggp-mute") === "1";
  private unlocked = false;

  unlock() {
    if (this.unlocked) {
      void this.ctx?.resume();
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.22;
    this.master.connect(this.ctx.destination);
    this.engine = this.ctx.createOscillator();
    this.engine.type = "sawtooth";
    this.engine.frequency.value = 72;
    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = "lowpass";
    this.engineFilter.frequency.value = 420;
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.0001;
    this.engine.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.master);
    this.engine.start();
    this.unlocked = true;
    void this.ctx.resume();
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    localStorage.setItem("ggp-mute", muted ? "1" : "0");
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(muted ? 0 : 0.22, this.ctx.currentTime, 0.03);
  }

  tick(kmh: number, riding: boolean, dt: number) {
    if (!this.ctx || !this.engine || !this.engineGain || !this.engineFilter) return;
    const now = this.ctx.currentTime;
    const pitch = 68 + kmh * 0.72;
    this.engine.frequency.setTargetAtTime(pitch, now, 0.08);
    this.engineFilter.frequency.setTargetAtTime(280 + kmh * 4.2, now, 0.1);
    this.engineGain.gain.setTargetAtTime(riding && !this.muted ? 0.045 : 0.0001, now, 0.08);
    if (!riding || this.muted) return;
    this.grooveTimer += dt;
    const beat = 60 / 104;
    if (this.grooveTimer >= beat) {
      this.grooveTimer -= beat;
      this.drum(this.step % 4 === 0 ? 92 : 180, this.step % 2 === 0 ? 0.05 : 0.028);
      if (this.step % 4 === 2) this.tone(392, 0.08, 0.025, "triangle");
      if (this.step % 8 === 6) this.tone(523, 0.1, 0.02, "sine");
      this.step += 1;
    }
  }

  cue(kind: Cue) {
    if (!this.ctx || this.muted) return;
    if (kind === "lane") this.noise(0.08, 900, 0.05);
    else if (kind === "jump" || kind === "ramp") this.noise(0.16, 500, 0.07);
    else if (kind === "boost") {
      this.noise(0.22, 1400, 0.08);
      this.tone(660, 0.16, 0.05, "sawtooth");
    } else if (kind === "pickup" || kind === "near") {
      this.tone(784, 0.09, 0.05, "sine");
      this.tone(1174, 0.12, 0.035, "triangle");
    } else if (kind === "bump") this.tone(140, 0.12, 0.06, "square");
    else if (kind === "cutmar" || kind === "turbo") {
      this.noise(0.18, 1200, 0.07);
      this.tone(520, 0.12, 0.05, "sawtooth");
    } else if (kind === "honk") {
      this.tone(740, 0.09, 0.06, "square");
      this.tone(980, 0.11, 0.05, "square");
    } else if (kind === "patrao" || kind === "finish" || kind === "sprint") {
      this.tone(523, 0.12, 0.05, "triangle");
      this.tone(784, 0.16, 0.045, "sine");
      this.tone(1046, 0.2, 0.04, "triangle");
    } else if (kind === "smash" || kind === "clear" || kind === "coin") {
      this.tone(880, 0.1, 0.05, "sine");
      this.tone(1320, 0.12, 0.03, "triangle");
    }
  }

  private tone(freq: number, dur: number, gain: number, type: OscillatorType) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.value = gain;
    amp.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + dur);
    osc.connect(amp);
    amp.connect(this.master);
    osc.start();
    osc.stop(this.ctx.currentTime + dur);
  }

  private drum(freq: number, gain: number) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc.frequency.exponentialRampToValueAtTime(48, this.ctx.currentTime + 0.12);
    amp.gain.value = gain;
    amp.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.14);
    osc.connect(amp);
    amp.connect(this.master);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  private noise(dur: number, cutoff: number, gain: number) {
    if (!this.ctx || !this.master) return;
    const length = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = cutoff;
    const amp = this.ctx.createGain();
    amp.gain.value = gain;
    src.connect(filter);
    filter.connect(amp);
    amp.connect(this.master);
    src.start();
  }
}
