import test from "node:test";
import assert from "node:assert/strict";
import { isValidDate, buildProviderPath } from "../lib/provider.js";

test("accepts valid ISO calendar dates", () => {
  assert.equal(isValidDate("2026-12-03"), true);
  assert.equal(isValidDate("2024-02-29"), true);
});
test("rejects invalid dates and malformed input", () => {
  for (const value of ["2026-02-30", "03-12-2026", "2026-1-03", "", "../secret"]) {
    assert.equal(isValidDate(value), false);
  }
});
test("builds only supported provider routes", () => {
  assert.equal(buildProviderPath("football", "2026-12-03"), "/fixtures/date/2026-12-03");
  assert.equal(buildProviderPath("basketball", "2026-12-03"), "/basketball/games/date/2026-12-03?tz=America%2FSanto_Domingo");
  assert.throws(() => buildProviderPath("tennis", "2026-12-03"));
});
