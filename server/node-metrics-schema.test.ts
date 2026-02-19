import assert from "node:assert/strict";
import test from "node:test";
import { ZodError } from "zod";

import { updateNodeMetricsSchema } from "@shared/schema";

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

test("updateNodeMetricsSchema accepts partial payloads", () => {
  const parsed = updateNodeMetricsSchema.parse({ compute: 77 });
  assert.equal(parsed.compute, 77);
});
