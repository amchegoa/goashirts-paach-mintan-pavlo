# goashirts Gate 2 greybox

Playable circuit test for the clean-slate simulation. The existing Goa Grand Prix in `src/` is the fallback and is not replaced. The Gate 1 handling area stays at `?gate=1`.

## Preview

```bash
npx vite --config greybox/vite.config.js --host 127.0.0.1 --port 4180
```

Open `http://127.0.0.1:4180/` in a landscape viewport for the circuit. Open `http://127.0.0.1:4180/?gate=1` for the Gate 1 handling area.

## Controls

- Keyboard: A/D or arrows steer, S / down / space brake, W / up accelerator, R reset, T toggles throttle assist
- Touch: LEFT sits on the left edge and RIGHT sits on the right edge. ACC and BRAKE sit in the bottom centre. Cruise is automatic. ACC goes faster. BRAKE stops, then reverses.
- Right steer turns toward the right of the screen. A short press is a partial turn. Release straightens the scooter. Hold brake or S after stopping to reverse. Release to drive forward again.
- Throttle assist starts on and holds a slalom cruise near 6 m/s. ACC or W asks for full throttle, and releasing it settles back toward that cruise. BRAKE still stops and then reverses.

## Tests

```bash
node --experimental-strip-types --test greybox/test/gate1.test.ts greybox/test/gate2.test.ts
node --experimental-strip-types greybox/test/measure.ts
node --experimental-strip-types greybox/test/slalom.ts
node --experimental-strip-types greybox/test/lap.ts
```

The debug overlay shows speed, slip angles, yaw rate, grip, contact normal, and frame time.

Steering input maps to turn radius across the input range. A brake-in-turn slide is caught by countersteer, then releasing the steer. Holding the original steer keeps the slide. Catching a slide can use more steering lock than the normal speed-sensitive limit.

This gate lets a held brake reverse the scooter after it stops. That overrides the brief line that braking must not reverse the vehicle.

Do not deploy this folder over `main` or `gh-pages`.
