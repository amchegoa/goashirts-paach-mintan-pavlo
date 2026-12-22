# goashirts Gate 1 greybox

Playable handling test for the clean-slate simulation. The existing Goa Grand Prix in `src/` is the fallback and is not replaced.

## Preview

```bash
npx vite --config greybox/vite.config.js --host 127.0.0.1 --port 4180
```

Open `http://127.0.0.1:4180/` in a landscape viewport.

## Controls

- Keyboard: A/D or arrows steer, S / down / space brake, W / up throttle, R reset, T toggles throttle assist
- Touch: left and right steer, dedicated brake
- Throttle assist starts on

## Tests

```bash
node --experimental-strip-types --test greybox/test/gate1.test.ts
node --experimental-strip-types greybox/test/measure.ts
```

The debug overlay shows speed, slip angles, yaw rate, grip, contact normal, and frame time.

Steering input maps to turn radius across the input range. A brake-in-turn slide is caught by countersteer, then releasing the steer. Holding the original steer keeps the slide. Catching a slide can use more steering lock than the normal speed-sensitive limit.

Do not deploy this folder over `main` or `gh-pages`.
