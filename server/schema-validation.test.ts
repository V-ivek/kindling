import assert from "node:assert/strict";
import test from "node:test";
import { ZodError } from "zod";

import {
  insertContentSchema,
  updateNodeMetricsSchema,
} from "@shared/schema";

test("insertContentSchema accepts valid payload and trims text", () => {
  const parsed = insertContentSchema.parse({
    title: "  DATA_DROP_01  ",
    body: "  Encrypted payload for relay mesh node.  ",
    latitude: 25.2048,
    longitude: 55.2708,
    precision: "regional",
    locationProof: null,
  });

  assert.equal(parsed.title, "DATA_DROP_01");
  assert.equal(parsed.body, "Encrypted payload for relay mesh node.");
  assert.equal(parsed.precision, "regional");
});

test("insertContentSchema rejects out-of-range coordinates", () => {
  assert.throws(
    () =>
      insertContentSchema.parse({
        title: "Valid title",
        body: "This body is definitely long enough.",
        latitude: 120,
        longitude: 40,
      }),
    (error) => {
      assert.ok(error instanceof ZodError);
      assert.match(error.issues[0]?.message ?? "", /Latitude must be between -90 and 90/);
      return true;
    },
  );
});

test("insertContentSchema rejects unsupported precision levels", () => {
  assert.throws(
    () =>
      insertContentSchema.parse({
        title: "Valid title",
        body: "This body is definitely long enough.",
        latitude: 10,
        longitude: 20,
        precision: "planetary",
      }),
    (error) => {
      assert.ok(error instanceof ZodError);
      assert.match(error.issues[0]?.message ?? "", /Invalid enum value/);
      return true;
    },
  );
});

test("updateNodeMetricsSchema rejects empty payloads", () => {
  assert.throws(
    () => updateNodeMetricsSchema.parse({}),
    (error) => {
      assert.ok(error instanceof ZodError);
      assert.match(error.issues[0]?.message ?? "", /At least one metric must be provided/);
      return true;
    },
  );
});

test("updateNodeMetricsSchema rejects out-of-range metric values", () => {
  assert.throws(
    () => updateNodeMetricsSchema.parse({ compute: 151 }),
    (error) => {
      assert.ok(error instanceof ZodError);
      assert.match(error.issues[0]?.message ?? "", /Metric values must be at most 150/);
      return true;
    },
  );
});

test("updateNodeMetricsSchema accepts partial valid payloads", () => {
  const parsed = updateNodeMetricsSchema.parse({ compute: 77, kindleScore: 2048 });
  assert.equal(parsed.compute, 77);
  assert.equal(parsed.kindleScore, 2048);
});
