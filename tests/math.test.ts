import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, sum } from "../src/math.ts";

describe("add", () => {
  it("adds two positive numbers", () => {
    assert.equal(add(1, 2), 3);
  });

  it("adds negative numbers", () => {
    assert.equal(add(-1, -2), -3);
  });

  it("adds zero", () => {
    assert.equal(add(5, 0), 5);
  });
});

describe("sum", () => {
  it("sums an array of numbers", () => {
    assert.equal(sum([1, 2, 3, 4]), 10);
  });

  it("returns 0 for an empty array", () => {
    assert.equal(sum([]), 0);
  });

  it("handles negative numbers", () => {
    assert.equal(sum([-1, -2, 3]), 0);
  });
});
