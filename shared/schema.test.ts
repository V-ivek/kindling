import test from "node:test";
import assert from "node:assert/strict";
import { insertContentSchema, updateNodeMetricsSchema } from "./schema";

test("insertContentSchema accepts valid coordinates", () => {
  const result = insertContentSchema.safeParse({
    title: "Hello",
    body: "World",
    latitude: 37.7749,
    longitude: -122.4194,
    precision: "local",
    locationProof: null,
  });

  assert.equal(result.success, true);
});

test("insertContentSchema rejects out-of-range latitude", () => {
  const result = insertContentSchema.safeParse({
    title: "Bad",
    body: "Latitude",
    latitude: 100,
    longitude: 45,
    precision: "local",
    locationProof: null,
  });

  assert.equal(result.success, false);
});

test("insertContentSchema rejects out-of-range longitude", () => {
  const result = insertContentSchema.safeParse({
    title: "Bad",
    body: "Longitude",
    latitude: 45,
    longitude: -190,
    precision: "regional",
    locationProof: null,
  });

  assert.equal(result.success, false);
});

test("updateNodeMetricsSchema rejects empty update payload", () => {
  const result = updateNodeMetricsSchema.safeParse({});

  assert.equal(result.success, false);
});

test("updateNodeMetricsSchema accepts partial updates", () => {
  const result = updateNodeMetricsSchema.safeParse({ reputation: 99 });

  assert.equal(result.success, true);
});
