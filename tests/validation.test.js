const test = require("node:test");
const assert = require("node:assert/strict");
const { isNonEmptyString } = require("../src/validation");

test("accepts a non-empty string", () => {
  assert.equal(isNonEmptyString("Daniel"), true);
});

test("rejects empty and non-string values", () => {
  assert.equal(isNonEmptyString("   "), false);
  assert.equal(isNonEmptyString(42), false);
});
