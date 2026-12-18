export function createAudio() {
  let ctx = null;
  let master = null;
  let engine = null;
  let muted = false;
  const buffers = { noise: null };

  function ensure() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.9;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 10;
      comp.ratio.value = 4;
      comp.attack.value = 0.003;
      comp.release.value = 0.18;
      master.connect(comp);
      comp.connect(ctx.destination);
      const length = ctx.sampleRate * 1;
      const noise = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
      buffers.noise = noise;
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function envGain(duration, peak, attack = 0.01) {
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    gain.connect(master);
    return gain;
  }

  function tone(freq, type, duration, peak, delay = 0) {
    if (!ensure() || muted) return;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    const gain = envGain(duration, peak, 0.012);
    const now = ctx.currentTime + delay;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function noiseBurst(duration, peak, from, to) {
    if (!ensure() || muted || !buffers.noise) return;
    const src = ctx.createBufferSource();
    src.buffer = buffers.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(from, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(to, ctx.currentTime + duration);
    filter.Q.value = 0.7;
    const gain = envGain(duration, peak, 0.005);
    src.connect(filter);
    filter.connect(gain);
    src.start();
    src.stop(ctx.currentTime + duration + 0.02);
  }

  function startEngine() {
    if (!ensure() || engine) return;
    const osc = ctx.createOscillator();
    const over = ctx.createOscillator();
    osc.type = "sawtooth";
    over.type = "triangle";
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 280;
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    osc.connect(filter);
    over.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    osc.start();
    over.start();
    engine = { osc, over, filter, gain };
  }

  return {
    unlock() {
      ensure();
      startEngine();
    },
    setMuted(next) {
      muted = !!next;
      if (engine && ctx) engine.gain.gain.setTargetAtTime(muted ? 0.0001 : engine.gain.gain.value, ctx.currentTime, 0.03);
    },
    get muted() {
      return muted;
    },
    setSpeed(speed, active, sus, boost) {
      if (!engine || !ctx) return;
      const run = active && !muted;
      const base = 48 + Math.max(0, speed) * 0.22 + (boost ? 18 : 0);
      engine.osc.frequency.setTargetAtTime(sus ? base * 0.72 : base, ctx.currentTime, 0.08);
      engine.over.frequency.setTargetAtTime((sus ? base * 0.72 : base) * 2, ctx.currentTime, 0.08);
      engine.filter.frequency.setTargetAtTime(220 + speed * 1.4, ctx.currentTime, 0.1);
      const wobble = 1 + Math.sin(ctx.currentTime * (18 + speed * 0.05)) * 0.12;
      const level = run ? (0.028 + Math.min(0.03, speed / 9000)) * wobble : 0.0001;
      engine.gain.gain.setTargetAtTime(level, ctx.currentTime, 0.05);
    },
    honk() {
      if (!ensure() || muted) return;
      for (const delay of [0, 0.16]) {
        tone(486, "square", 0.14, 0.07, delay);
        tone(362, "square", 0.14, 0.05, delay);
      }
    },
    whoosh() {
      noiseBurst(0.22, 0.08, 420, 2200);
    },
    chime() {
      tone(880, "sine", 0.18, 0.06);
      tone(1320, "sine", 0.22, 0.045, 0.07);
    },
    thud() {
      if (!ensure() || muted) return;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(42, ctx.currentTime + 0.28);
      const gain = envGain(0.34, 0.16, 0.005);
      osc.connect(gain);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
      noiseBurst(0.2, 0.1, 180, 70);
    },
    rattle() {
      noiseBurst(0.12, 0.05, 240, 140);
    },
    jump() {
      tone(420, "triangle", 0.12, 0.05);
      tone(640, "sine", 0.16, 0.04, 0.05);
    },
    bump() {
      tone(180, "square", 0.1, 0.05);
      noiseBurst(0.14, 0.07, 300, 90);
    },
    superJump() {
      tone(520, "sine", 0.12, 0.06);
      tone(780, "sine", 0.16, 0.05, 0.06);
      tone(1040, "triangle", 0.18, 0.04, 0.12);
    },
    jingle() {
      [523, 659, 784, 1046].forEach((freq, index) => tone(freq, "sine", 0.2, 0.06, index * 0.11));
    },
    fail() {
      tone(392, "triangle", 0.22, 0.05);
      tone(311, "triangle", 0.28, 0.05, 0.12);
    },
  };
}
