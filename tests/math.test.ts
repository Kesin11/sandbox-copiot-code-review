import { test } from "node:test";
import assert from "node:assert/strict";
import { add, sum } from "../src/math.ts";

test("add: adds two positive numbers", () => {
  assert.equal(add(1, 2), 3);
});

test("add: adds negative numbers", () => {
  assert.equal(add(-1, -2), -3);
});

test("add: adds zero", () => {
  assert.equal(add(5, 0), 5);
});

test("sum: sums an array of numbers", () => {
  assert.equal(sum([1, 2, 3, 4]), 10);
});

test("sum: returns 0 for an empty array", () => {
  assert.equal(sum([]), 0);
});

test("sum: handles negative numbers", () => {
  assert.equal(sum([-1, -2, 3]), 0);
});
