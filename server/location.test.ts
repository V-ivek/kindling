import assert from "node:assert/strict";
import test from "node:test";

import { type InsertContent } from "@shared/schema";
import { applyPrecisionMask } from "./location";

function makeContent(overrides: Partial<InsertContent> = {}): InsertContent {
  return {
    title: "Dubai relay",
    body: "Encrypted payload to validate coordinate masking.",
    latitude: 25.204849,
    longitude: 55.270783,
    precision: "local",
    locationProof: null,
    ...overrides,
  };
}

test("applyPrecisionMask keeps exact precision unchanged", () => {
  const input = makeContent({ precision: "exact" });

  const masked = applyPrecisionMask(input);

  assert.equal(masked.latitude, 25.204849);
  assert.equal(masked.longitude, 55.270783);
});

test("applyPrecisionMask rounds coordinates for coarse precision levels", () => {
  const precise = applyPrecisionMask(makeContent({ precision: "precise" }));
  const local = applyPrecisionMask(makeContent({ precision: "local" }));
  const regional = applyPrecisionMask(makeContent({ precision: "regional" }));

  assert.deepEqual(
    { latitude: precise.latitude, longitude: precise.longitude },
    { latitude: 25.205, longitude: 55.271 },
  );

  assert.deepEqual(
    { latitude: local.latitude, longitude: local.longitude },
    { latitude: 25.2, longitude: 55.27 },
  );

  assert.deepEqual(
    { latitude: regional.latitude, longitude: regional.longitude },
    { latitude: 25.2, longitude: 55.3 },
  );
});

test("applyPrecisionMask handles negative coordinates consistently", () => {
  const masked = applyPrecisionMask(
    makeContent({ latitude: -33.86882, longitude: 151.20929, precision: "local" }),
  );

  assert.equal(masked.latitude, -33.87);
  assert.equal(masked.longitude, 151.21);
});

test("applyPrecisionMask returns a new object", () => {
  const input = makeContent({ precision: "precise" });
  const masked = applyPrecisionMask(input);

  assert.notEqual(masked, input);
  assert.equal(input.latitude, 25.204849);
  assert.equal(input.longitude, 55.270783);
});
