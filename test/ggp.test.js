import assert from "node:assert/strict";
import test from "node:test";
import { playableCircuits } from "../shared/circuits.js";
import { courseSolvable, drive, generateCourse, replay, seedFor } from "../shared/sim.js";
import { riddleFor } from "../shared/riddles.js";
import { GOA_OUTLINE, projectGoa } from "../shared/goa-map.js";
import { createRider } from "./ggp-rider.js";

test("all five playable circuits stay solvable across many seeds", () => {
  for (const circuit of playableCircuits()) {
    for (let day = 1; day <= 40; day++) {
      const iso = `2026-11-${String(day).padStart(2, "0")}`;
      const seed = seedFor(circuit.id, iso);
      const course = generateCourse(circuit.id, seed);
      assert.equal(courseSolvable(course, circuit.length), true, `${circuit.id} ${iso}`);
      assert.ok(course.length > 4, circuit.id);
    }
  }
});

test("a rider finishes each playable circuit and replay matches", () => {
  for (const circuit of playableCircuits()) {
    const seed = seedFor(circuit.id, "2026-12-19");
    const ridden = drive(circuit.id, seed, createRider());
    assert.equal(ridden.result.finishState, "PAVLO", `${circuit.id} ${ridden.run.reason} z ${ridden.run.z}`);
    assert.ok(ridden.result.finishMs >= 60000 && ridden.result.finishMs <= 85000, `${circuit.id} ${ridden.result.finishMs}`);
    const again = replay(circuit.id, seed, ridden.events, null);
    assert.equal(again.result.score, ridden.result.score);
    assert.equal(again.result.finishMs, ridden.result.finishMs);
    const riddle = riddleFor(circuit.id);
    assert.equal(riddle.options.length, 3);
    assert.ok(riddle.answer >= 0 && riddle.answer <= 2);
  }
});

test("Goa map projection keeps the outline on the canvas", () => {
  assert.ok(GOA_OUTLINE.length > 20);
  for (const [lon, lat] of GOA_OUTLINE) {
    const point = projectGoa(lon, lat, 320, 420);
    assert.ok(point.x >= 0 && point.x <= 320);
    assert.ok(point.y >= 0 && point.y <= 420);
  }
});
