import assert from "node:assert/strict";
import test from "node:test";
import { istDateString, istWeekStart } from "../shared/time.js";
import { cleanName, cleanTown } from "../shared/names.js";
import {
  COURSE_MM,
  createRun,
  drive,
  generateCourse,
  obstacle,
  replay,
  resultOf,
  seedFromIstDate,
  step,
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

test("names and towns are cleaned", () => {
  assert.equal(cleanName("  Ravi  <b>Naik "), "Ravi bNaik");
  assert.equal(cleanName("  "), "");
  assert.equal(cleanName("a"), "");
  assert.equal(cleanTown("Panjim"), "Panjim");
  assert.equal(cleanTown("Atlantis"), "");
  assert.equal(cleanTown(""), "");
});

test("the same seed builds the same course", () => {
  const a = generateCourse(seedFromIstDate("2026-12-18"));
  const b = generateCourse(seedFromIstDate("2026-12-18"));
  assert.equal(JSON.stringify(a), JSON.stringify(b));
  assert.ok(a.length > 40);
  assert.ok(a.some((item) => item.kind === "cow"));
  assert.ok(a.some((item) => item.kind === "bus"));
  assert.ok(a.some((item) => item.kind === "dog"));
  assert.ok(a.some((item) => item.kind === "wedding"));
  assert.ok(a.some((item) => item.kind === "chai"));
  assert.equal(a.filter((item) => item.kind === "post").length, 6);
  assert.equal(a.filter((item) => item.kind === "bonus").length, 3);
  assert.ok(a.every((item) => item.z < COURSE_MM));
});

test("sitting in a cow ends the run", () => {
  const run = createRun(1, [obstacle({ kind: "cow", z: 4000, lane: 0 })]);
  let guard = 0;
  while (run.state === "run" && guard++ < 120) step(run, {});
  assert.equal(run.state, "falya");
  assert.equal(run.reason, "crash");
});

test("a lane change misses the cow", () => {
  const run = createRun(1, [obstacle({ kind: "cow", z: 9000, lane: 0 })]);
  step(run, { right: true });
  let guard = 0;
  while (run.state === "run" && run.z < 14000 && guard++ < 200) step(run, {});
  assert.equal(run.state, "run");
  assert.equal(run.targetLane, 1);
});

test("honk nudges a dog out of the lane", () => {
  const dog = obstacle({ kind: "dog", z: 6000, lane: 0 });
  const run = createRun(1, [dog]);
  step(run, { honk: true });
  assert.equal(dog.nudged, true);
  let guard = 0;
  while (run.state === "run" && run.z < 10000 && guard++ < 200) step(run, {});
  assert.equal(run.state, "run");
  assert.ok(run.nearCount >= 1);
});

test("a cow ignores the horn", () => {
  const cow = obstacle({ kind: "cow", z: 5000, lane: 0 });
  const run = createRun(1, [cow]);
  step(run, { honk: true });
  assert.equal(cow.nudged, false);
  let guard = 0;
  while (run.state === "run" && guard++ < 120) step(run, {});
  assert.equal(run.reason, "crash");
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
  assert.ok(run.boost > 0 || run.speed > 200);
});

test("grazing builds a combo", () => {
  const run = createRun(1, [obstacle({ kind: "cow", z: 2500, lane: 0 })]);
  run.laneMilli = 620;
  run.targetLane = 1;
  step(run, {});
  assert.ok(run.nearCount >= 1, `near ${run.nearCount} lane ${run.laneMilli}`);
  assert.ok(run.score > 0);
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

test("an empty road finishes PAVLO with a time bonus", () => {
  const run = createRun(3, []);
  let guard = 0;
  while (run.state === "run" && guard++ < 8000) step(run, {});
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

test("replay matches the live drive", () => {
  const seed = seedFromIstDate("2026-12-18");
  const rider = createRider();
  const first = drive(seed, rider);
  const second = replay(seed, first.events);
  assert.deepEqual(second.result, first.result);
  assert.equal(first.result.finishState, "PAVLO");
});

test("a rider pavlos the daily lanes inside Goan time", () => {
  const finishes = [];
  for (let day = 1; day <= 21; day++) {
    const iso = `2026-12-${String(day).padStart(2, "0")}`;
    const seed = seedFromIstDate(iso);
    const ridden = drive(seed, createRider());
    finishes.push({ iso, ...ridden.result, reason: ridden.run.reason });
    assert.equal(ridden.result.finishState, "PAVLO", `${iso} ${ridden.run.reason} z ${ridden.run.z} t ${ridden.result.finishMs}`);
    assert.ok(ridden.result.finishMs >= 40000, `${iso} too fast ${ridden.result.finishMs}`);
    assert.ok(ridden.result.finishMs <= 76000, `${iso} too slow ${ridden.result.finishMs}`);
    assert.ok(ridden.result.score > 14000 && ridden.result.score < 80000, `${iso} score ${ridden.result.score}`);
  }
  const straightCrashes = finishes.length;
  assert.equal(straightCrashes, 21);
});

test("holding the centre crashes more lanes than it finishes", () => {
  let crashes = 0;
  for (let day = 1; day <= 14; day++) {
    const seed = seedFromIstDate(`2026-11-${String(day).padStart(2, "0")}`);
    const ridden = drive(seed, () => ({}));
    if (ridden.result.finishState !== "PAVLO") crashes += 1;
  }
  assert.ok(crashes >= 10, `only ${crashes} crashes`);
});
