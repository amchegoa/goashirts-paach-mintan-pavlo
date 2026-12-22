export class FrameTelemetry {
  samples: number[] = [];
  last = performance.now();
  simSteps = 0;

  mark(steps: number) {
    const now = performance.now();
    const dt = now - this.last;
    this.last = now;
    this.simSteps = steps;
    this.samples.push(dt);
    if (this.samples.length > 240) this.samples.shift();
  }

  summary() {
    if (!this.samples.length) return { median: 0, p95: 0, last: 0, n: 0 };
    const sorted = [...this.samples].sort((a, b) => a - b);
    const at = (p: number) => sorted[Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * p))];
    return {
      median: at(0.5),
      p95: at(0.95),
      last: this.samples[this.samples.length - 1],
      n: this.samples.length,
    };
  }
}
