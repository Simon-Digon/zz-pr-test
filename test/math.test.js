import { test } from "node:test";
import assert from "node:assert/strict";
import { add, subtract } from "../src/math.js";

test("add sums two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("subtract takes the second number from the first", () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(3, 5), -2);
});

test("multiply multiplies two numbers", async () => {
  const { multiply } = await import("../src/math.js");
  assert.equal(multiply(3, 4), 12);
});
