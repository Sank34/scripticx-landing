import assert from "node:assert/strict";
import { test } from "node:test";
import { parseGraphInput } from "./platform/graph-parser.ts";
import { gradeLessonQuiz, randomizeLessonQuiz } from "./platform/lesson-quiz.ts";

test("switching to directed edges preserves both directions", () => {
  const graph = { nodeCount: 3, indexMode: "zero", edgeList: "0 2\n2 0" };
  const undirected = parseGraphInput({ ...graph, directed: false });
  assert.equal(undirected.edges.length, 1);
  assert.equal(undirected.warnings[0].code, "duplicate-edge");
  const directed = parseGraphInput({ ...graph, directed: true });
  assert.equal(directed.edges.length, 2);
  assert.ok(directed.isValid);
});

test("graph edits flag nodes outside the specified range", () => {
  const graph = parseGraphInput({ nodeCount: 2, indexMode: "zero", edgeList: "0 1\n1 2", directed: true });
  assert.equal(graph.isValid, false);
  assert.deepEqual(graph.errors, [{ code: "invalid-node-reference", line: 2, value: "2" }]);
});

test("a shuffled quiz retry still grades the same answers in both languages", () => {
  const options = [{ en: "Last", ro: "Ultima" }, { en: "First", ro: "Prima" }];
  const original = [{ question: { en: "N % 10?", ro: "N % 10?" }, options, answerIndex: 0 }];
  const retry = randomizeLessonQuiz(original, () => 0);
  assert.deepEqual(retry[0].options[1], options[0]);
  assert.equal(gradeLessonQuiz(retry, {}).passed, false);
  assert.equal(gradeLessonQuiz(retry, { 0: 0 }).passed, false);
  assert.deepEqual(gradeLessonQuiz(retry, { 0: 1 }), { answered: 1, score: 1, passed: true });
  assert.equal(gradeLessonQuiz(original, { 0: 0 }).passed, true);
});
