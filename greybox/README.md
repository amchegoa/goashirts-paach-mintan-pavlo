# goashirts Gate 2 greybox

Playable circuit test for the clean-slate simulation. The existing Goa Grand Prix in `src/` is the fallback and is not replaced. The Gate 1 handling area stays at `?gate=1`.

## Preview

```bash
npx vite --config greybox/vite.config.js --host 127.0.0.1 --port 4180
```

Open `http://127.0.0.1:4180/` in a landscape viewport for the circuit. Open `http://127.0.0.1:4180/?gate=1` for the Gate 1 handling area.

## Controls

- Keyboard: A/D or arrows steer, S / down / space brake, Shift or B boost, W / up still asks for throttle if automatic speed is off, R reset, T toggles automatic speed
- Touch: LEFT sits on the left edge and RIGHT sits on the right edge. BRAKE and BOOST sit together in the bottom centre. There is no accelerator button.
- Boost is a tap. Each press lasts 1.4 seconds and spends one of 3 charges. A press while boost is already active, or with none left, spends nothing. Brake cancels an active boost. Reset and each new lap restore the 3 charges. The circuit has a long start straight, a long back straight, and a long bridge straight for those three boosts.
- Right steer turns toward the right of the screen. A short press is a partial turn. Release straightens the scooter. Hold brake or S after stopping to reverse. Release to drive forward again.
- Automatic speed starts on and holds the fast pace by itself. The scooter slows only while BRAKE or S is held, and it does not drop back to the old cruise near 6 m/s. Steering does not cut throttle. Reset stays on keyboard R.

## Tests

```bash
node --experimental-strip-types --test greybox/test/gate1.test.ts greybox/test/gate2.test.ts
node --experimental-strip-types greybox/test/measure.ts
node --experimental-strip-types greybox/test/slalom.ts
node --experimental-strip-types greybox/test/lap.ts
```

The debug overlay shows speed, slip angles, yaw rate, grip, contact normal, and frame time.

The circuit preview uses a coastal sky, image-based lighting, dry textured materials, contact shadow, haze, ACES tone mapping, and a light bloom. It does not use temporal anti-aliasing or motion blur.

Steering input maps to turn radius across the input range. A brake-in-turn slide is caught by countersteer, then releasing the steer. Holding the original steer keeps the slide. Catching a slide can use more steering lock than the normal speed-sensitive limit.

This gate lets a held brake reverse the scooter after it stops. That overrides the brief line that braking must not reverse the vehicle.

Do not deploy this folder over `main` or `gh-pages`.
