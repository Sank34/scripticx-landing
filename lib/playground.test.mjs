import { test } from "node:test";
import assert from "node:assert/strict";
import { start, goal, columns, rows, shortestPath, sortFrames } from "./playground.ts";

test("robot uses a shortest route, detours and cannot wrap at the edges", () => {
  const path = shortestPath(new Set());
  assert.equal(path.length, 9);
  assert.equal(path[0], start);
  assert.equal(path.at(-1), goal);
  const detour = shortestPath(new Set([start + 1]));
  assert.equal(detour.length, 11);
  assert(!detour.includes(start + 1));
  assert.deepEqual(shortestPath(new Set(Array.from({ length: rows }, (_, i) => i * columns + 4))), []);
});

test("race counts comparisons and swaps without changing the starting line", () => {
  const input = [3, 2, 1];
  for (const method of ["bubble", "selection"]) {
    const frames = sortFrames(input, method);
    assert.deepEqual(frames.at(-1).bars, [1, 2, 3]);
    assert.equal(frames.length - 1, 3);
    assert.equal(frames.at(-1).swaps, method === "bubble" ? 3 : 1);
    assert.deepEqual(input, [3, 2, 1]);
  }
  assert.equal(sortFrames([1, 2, 3], "bubble").length, 3);
});
