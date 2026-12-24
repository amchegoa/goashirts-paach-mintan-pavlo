# goashirts Gate 1 greybox

Playable handling test for the clean-slate simulation. The existing Goa Grand Prix in `src/` is the fallback and is not replaced.

## Preview

```bash
npx vite --config greybox/vite.config.js --host 127.0.0.1 --port 4180
```

Open `http://127.0.0.1:4180/` in a landscape viewport.

## Controls

- Keyboard: A/D or arrows steer, S / down / space brake, W / up throttle, R reset, T toggles throttle assist
- Touch: drag the stick to steer. GO accelerates. BRAKE stops, then reverses.
- Right steer turns toward the right of the screen. A partial stick deflection is a partial turn. Hold brake or S after stopping to reverse. Release to drive forward again.
- Throttle assist starts on and holds a slalom cruise near 6 m/s when GO is not held. Release GO to settle back toward that cruise. BRAKE still stops and then reverses. W still asks for full throttle.

## Tests

```bash
node --experimental-strip-types --test greybox/test/gate1.test.ts
node --experimental-strip-types greybox/test/measure.ts
node --experimental-strip-types greybox/test/slalom.ts
```

The debug overlay shows speed, slip angles, yaw rate, grip, contact normal, and frame time.

Steering input maps to turn radius across the input range. A brake-in-turn slide is caught by countersteer, then releasing the steer. Holding the original steer keeps the slide. Catching a slide can use more steering lock than the normal speed-sensitive limit.

This gate lets a held brake reverse the scooter after it stops. That overrides the brief line that braking must not reverse the vehicle.

Do not deploy this folder over `main` or `gh-pages`.
