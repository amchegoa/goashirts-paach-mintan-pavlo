import assert from "node:assert/strict";
import test from "node:test";
import { istDateString, istWeekStart } from "../shared/time.js";
import { cleanEmail, cleanName, cleanTown, cleanUsername } from "../shared/names.js";
import {
  COURSE_MM,
  courseSolvable,
  createRun,
  drive,
  generateCourse,
  obstacle,
  replay,
  resultOf,
  seedFromIstDate,
  step,
  zoneAt,
} from "../shared/sim.js";
import { createRider } from "./rider.js";

test("IST date rolls at midnight Kolkata", () => {
  const before = Date.parse("2026-12-18T18:29:00Z");
  const after = Date.parse("2026-12-18T18:30:00Z");
  assert.equal(istDateString(before), "2026-12-18");
  assert.equal(istDateString(after), "2026-12-19");
  assert.equal(istWeekStart(before), "2026-12-14");
  assert.equal(istWeekStart(after), "2026-12-14");
  assert.equal(istWeekStart(Date.parse("2026-12-20T18:30:00Z")), "2026-12-21");
});

test("daily seed is stable and changes with the date", () => {
  assert.equal(seedFromIstDate("2026-12-18"), seedFromIstDate("2026-12-18"));
  assert.notEqual(seedFromIstDate("2026-12-18"), seedFromIstDate("2026-12-19"));
});

test("names, usernames, towns, and emails are cleaned", () => {
  assert.equal(cleanName("  Ravi  <b>Naik "), "Ravi bNaik");
  assert.equal(cleanName("  "), "");
  assert.equal(cleanUsername("Goa_Rider"), "Goa_Rider");
  assert.equal(cleanUsername("ab"), "");
  assert.equal(cleanUsername("bad name"), "");
  assert.equal(cleanTown("Panjim"), "Panjim");
  assert.equal(cleanTown("Atlantis"), "");
  assert.equal(cleanEmail(" Rider@GoaShirts.com "), "rider@goashirts.com");
  assert.equal(cleanEmail("not-an-email"), "");
});

test("the same seed builds the same course", () => {
  const a = generateCourse(seedFromIstDate("2026-12-18"));
  const b = generateCourse(seedFromIstDate("2026-12-18"));
  assert.equal(JSON.stringify(a), JSON.stringify(b));
  assert.ok(a.length > 30);
  assert.ok(a.some((item) => item.kind === "cow"));
  assert.ok(a.some((item) => item.kind === "bus"));
  assert.ok(a.some((item) => item.kind === "dog"));
  assert.ok(a.some((item) => item.kind === "breaker"));
  assert.ok(a.some((item) => item.kind === "chai"));
  assert.ok(courseSolvable(a));
  assert.ok(a.every((item) => item.z < COURSE_MM));
});

test("365 daily seeds stay solvable with no uncrossable wall", () => {
  const start = Date.parse("2026-01-01T00:00:00Z");
  for (let i = 0; i < 365; i++) {
    const iso = new Date(start + i * 86400000).toISOString().slice(0, 10);
    const course = generateCourse(seedFromIstDate(iso));
    assert.equal(courseSolvable(course), true, iso);
    assert.ok(course.some((item) => item.kind === "dog"), iso);
    assert.ok(course.some((item) => item.kind === "cow"), iso);
    assert.ok(course.some((item) => item.kind === "bus"), iso);
  }
});

test("a side-lane wedding leaves the centre open", () => {
  const wedding = obstacle({ kind: "wedding", z: 8000, lane: -1 });
  const run = createRun(1, [wedding]);
  let guard = 0;
  while (run.state === "run" && run.z < 12000 && guard++ < 300) step(run, {});
  assert.equal(run.state, "run");
  assert.equal(run.hearts, 3);
});

test("one cow costs a heart and the ride continues", () => {
  const run = createRun(1, [obstacle({ kind: "cow", z: 4000, lane: 0 })]);
  let guard = 0;
  while (run.state === "run" && run.z < 9000 && guard++ < 200) step(run, {});
  assert.equal(run.state, "run");
  assert.equal(run.hearts, 2);
  assert.ok(run.invuln > 0 || run.z > 9000);
});

test("three hearts gone ends the run as FALYA YETAM", () => {
  const run = createRun(1, [
    obstacle({ kind: "cow", z: 4000, lane: 0 }),
    obstacle({ kind: "cow", z: 22000, lane: 0 }),
    obstacle({ kind: "cow", z: 40000, lane: 0 }),
  ]);
  let guard = 0;
  while (run.state === "run" && guard++ < 900) step(run, {});
  assert.equal(run.state, "falya");
  assert.equal(run.reason, "crash");
  assert.equal(run.hearts, 0);
  assert.equal(resultOf(run).finishState, "FALYA");
});

test("a lane change misses the cow", () => {
  const run = createRun(1, [obstacle({ kind: "cow", z: 9000, lane: 0 })]);
  step(run, { right: true });
  let guard = 0;
  while (run.state === "run" && run.z < 14000 && guard++ < 200) step(run, {});
  assert.equal(run.state, "run");
  assert.equal(run.hearts, 3);
  assert.equal(run.targetLane, 1);
});

test("jumping clears a street dog and a pothole", () => {
  const dog = createRun(1, [obstacle({ kind: "dog", z: 7000, lane: 0 })]);
  let guard = 0;
  let jumped = false;
  while (dog.state === "run" && dog.z < 11000 && guard++ < 300) {
    const input = !jumped && dog.z > 3600 ? { jump: true } : {};
    if (input.jump) jumped = true;
    step(dog, input);
  }
  assert.equal(dog.hearts, 3, `dog hearts ${dog.hearts} jumps ${dog.jumpCount}`);
  assert.equal(dog.jumpCount, 1);

  const hole = createRun(1, [obstacle({ kind: "pothole", z: 7000, lane: 0 })]);
  guard = 0;
  jumped = false;
  while (hole.state === "run" && hole.z < 11000 && guard++ < 300) {
    const input = !jumped && hole.z > 3600 ? { jump: true } : {};
    if (input.jump) jumped = true;
    step(hole, input);
  }
  assert.equal(hole.slow, 0);
  assert.equal(hole.hearts, 3);
});

test("a speed breaker launches a super jump", () => {
  const run = createRun(1, [obstacle({ kind: "breaker", z: 6000, lane: 0 })]);
  let guard = 0;
  while (run.state === "run" && run.z < 10000 && guard++ < 300) step(run, {});
  assert.equal(run.superCount, 1);
  assert.ok(run.score > 400);
  assert.equal(run.hearts, 3);
});

test("honk nudges a dog out of the lane", () => {
  const dog = obstacle({ kind: "dog", z: 6000, lane: 0 });
  const run = createRun(1, [dog]);
  step(run, { honk: true });
  assert.equal(dog.nudged, true);
  let guard = 0;
  while (run.state === "run" && run.z < 10000 && guard++ < 200) step(run, {});
  assert.equal(run.state, "run");
  assert.equal(run.hearts, 3);
  assert.ok(run.nearCount >= 1);
});

test("a cow ignores the horn and still costs a heart", () => {
  const cow = obstacle({ kind: "cow", z: 5000, lane: 0 });
  const run = createRun(1, [cow]);
  step(run, { honk: true });
  assert.equal(cow.nudged, false);
  let guard = 0;
  while (run.state === "run" && run.z < 9000 && guard++ < 200) step(run, {});
  assert.equal(run.hearts, 2);
  assert.equal(run.state, "run");
});

test("cutting chai boosts and a pothole only rattles", () => {
  const run = createRun(1, [
    obstacle({ kind: "chai", z: 3500, lane: 0 }),
    obstacle({ kind: "pothole", z: 8000, lane: 0 }),
  ]);
  let guard = 0;
  while (run.state === "run" && run.z < 12000 && guard++ < 250) step(run, {});
  assert.equal(run.state, "run");
  assert.equal(run.chaiCount, 1);
  assert.equal(run.hearts, 3);
  assert.ok(run.boost > 0 || run.speed > 200);
});

test("grazing builds a combo", () => {
  const run = createRun(1, [obstacle({ kind: "cow", z: 2500, lane: 0 })]);
  run.laneMilli = 560;
  run.targetLane = 1;
  step(run, {});
  assert.ok(run.nearCount >= 1, `near ${run.nearCount} lane ${run.laneMilli}`);
  assert.ok(run.score > 0);
  assert.equal(run.hearts, 3);
});

test("susegad is slower than riding flat out", () => {
  const open = () => createRun(2, []);
  const a = open();
  const b = open();
  for (let i = 0; i < 90; i++) {
    step(a, {});
    step(b, { sus: true });
  }
  assert.ok(b.z < a.z);
  assert.ok(b.score < a.score);
  assert.equal(b.susOn, true);
});

test("village lane stays welcoming for the opening stretch", () => {
  const run = createRun(3, []);
  let guard = 0;
  let leftVillage = 0;
  while (run.state === "run" && guard++ < 8000) {
    step(run, {});
    if (!leftVillage && zoneAt(run.z).id !== 1) leftVillage = run.frame;
  }
  assert.ok(leftVillage / 60 >= 20, `village ended at ${leftVillage / 60}s`);
  assert.ok(leftVillage / 60 <= 28, `village ended at ${leftVillage / 60}s`);
  assert.equal(run.state, "pavlo");
});

test("an empty road finishes PAVLO with a time bonus", () => {
  const run = createRun(3, []);
  let guard = 0;
  while (run.state === "run" && guard++ < 12000) step(run, {});
  assert.equal(run.state, "pavlo");
  assert.equal(resultOf(run).finishState, "PAVLO");
  assert.ok(run.z >= COURSE_MM);
});

test("the clock running out is FALYA YETAM", () => {
  const run = createRun(3, []);
  run.clock = 80;
  step(run, {});
  assert.equal(run.state, "falya");
  assert.equal(run.reason, "late");
});

test("replay matches the live drive including jump and hearts", () => {
  const seed = seedFromIstDate("2026-12-18");
  const first = drive(seed, createRider());
  const second = replay(seed, first.events);
  assert.deepEqual(second.result, first.result);
  assert.equal(first.result.finishState, "PAVLO");

  const course = [
    obstacle({ kind: "dog", z: 7000, lane: 0 }),
    obstacle({ kind: "cow", z: 24000, lane: 0 }),
  ];
  const jumped = drive(7, (run) => (run.z > 3600 && run.jumpCount === 0 ? { jump: true } : {}), course);
  const live = createRun(7, [
    obstacle({ kind: "dog", z: 7000, lane: 0 }),
    obstacle({ kind: "cow", z: 24000, lane: 0 }),
  ]);
  let index = 0;
  let buttons = 0;
  let guard = 0;
  while (live.state === "run" && guard++ < 12000) {
    while (index < jumped.events.length && jumped.events[index].f <= live.frame) {
      buttons = jumped.events[index].v;
      index += 1;
    }
    step(live, {
      left: (buttons & 1) !== 0,
      right: (buttons & 2) !== 0,
      honk: (buttons & 4) !== 0,
      sus: (buttons & 8) !== 0,
      jump: (buttons & 16) !== 0,
    });
  }
  assert.equal(jumped.result.jumpCount, 1);
  assert.equal(live.jumpCount, 1);
  assert.equal(live.hearts, jumped.run.hearts);
  assert.equal(live.score, jumped.run.score);
  assert.ok(jumped.events.some((event) => (event.v & 16) !== 0));
});

test("a rider pavlos the daily lanes inside Goan time", () => {
  for (let day = 1; day <= 21; day++) {
    const iso = `2026-12-${String(day).padStart(2, "0")}`;
    const ridden = drive(seedFromIstDate(iso), createRider());
    assert.equal(ridden.result.finishState, "PAVLO", `${iso} ${ridden.run.reason} z ${ridden.run.z} t ${ridden.result.finishMs}`);
    assert.ok(ridden.result.finishMs >= 40000, `${iso} too fast ${ridden.result.finishMs}`);
    assert.ok(ridden.result.finishMs <= 76000, `${iso} too slow ${ridden.result.finishMs}`);
    assert.ok(ridden.result.score > 14000 && ridden.result.score < 120000, `${iso} score ${ridden.result.score}`);
    assert.ok(zoneAt(ridden.run.z).id === 4);
  }
});

test("holding the centre loses the lane more often than it finishes", () => {
  let crashes = 0;
  for (let day = 1; day <= 14; day++) {
    const seed = seedFromIstDate(`2026-11-${String(day).padStart(2, "0")}`);
    const ridden = drive(seed, () => ({}));
    if (ridden.result.finishState !== "PAVLO") crashes += 1;
  }
  assert.ok(crashes >= 10, `only ${crashes} crashes`);
});
