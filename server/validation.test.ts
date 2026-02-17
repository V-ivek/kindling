import assert from "node:assert/strict";
import test from "node:test";

import { updateNodeMetricsSchema } from "@shared/schema";
import { contentListQuerySchema } from "./validation";

test("content list query leaves filters optional", () => {
  const parsed = contentListQuerySchema.parse({});
  assert.equal(parsed.limit, undefined);
  assert.equal(parsed.precision, undefined);
});

test("content list query parses limit and precision", () => {
  const parsed = contentListQuerySchema.parse({ limit: "25", precision: "local" });
  assert.deepEqual(parsed, { limit: 25, precision: "local" });
});

test("content list query rejects invalid precision", () => {
  assert.throws(() => contentListQuerySchema.parse({ precision: "global" }));
});

test("content list query rejects out-of-range limits", () => {
  assert.throws(() => contentListQuerySchema.parse({ limit: "0" }));
  assert.throws(() => contentListQuerySchema.parse({ limit: "999" }));
});

test("content list query parses valid map bounds", () => {
  const parsed = contentListQuerySchema.parse({
    minLat: "25.1",
    maxLat: "25.5",
    minLon: "55.1",
    maxLon: "55.6",
  });

  assert.deepEqual(parsed, {
    minLat: 25.1,
    maxLat: 25.5,
    minLon: 55.1,
    maxLon: 55.6,
  });
});

test("content list query requires complete latitude and longitude bounds", () => {
  assert.throws(() => contentListQuerySchema.parse({ minLat: "25.1" }));
  assert.throws(() => contentListQuerySchema.parse({ maxLat: "25.5" }));
  assert.throws(() => contentListQuerySchema.parse({ minLon: "55.1" }));
  assert.throws(() => contentListQuerySchema.parse({ maxLon: "55.6" }));
});

test("content list query rejects inverted bounds", () => {
  assert.throws(() =>
    contentListQuerySchema.parse({ minLat: "25.5", maxLat: "25.1" }),
  );
  assert.throws(() =>
    contentListQuerySchema.parse({ minLon: "55.6", maxLon: "55.1" }),
  );
});

test("content list query rejects out-of-range map bounds", () => {
  assert.throws(() => contentListQuerySchema.parse({ minLat: "-91", maxLat: "10" }));
  assert.throws(() => contentListQuerySchema.parse({ minLon: "20", maxLon: "181" }));
});

test("node metrics updates require at least one field", () => {
  assert.throws(() => updateNodeMetricsSchema.parse({}));
});

test("node metrics updates allow partial valid payloads", () => {
  const parsed = updateNodeMetricsSchema.parse({ storage: 140, kindleScore: 2000 });
  assert.deepEqual(parsed, { storage: 140, kindleScore: 2000 });
});

test("node metrics updates reject invalid metric bounds", () => {
  assert.throws(() => updateNodeMetricsSchema.parse({ quality: 151 }));
  assert.throws(() => updateNodeMetricsSchema.parse({ kindleScore: -5 }));
});
