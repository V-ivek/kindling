import assert from "node:assert/strict";
import test from "node:test";
import express from "express";
import { createServer } from "http";

import { registerRoutes } from "./routes";

type RouteStorage = NonNullable<Parameters<typeof registerRoutes>[2]>["storage"] extends infer T
  ? NonNullable<T>
  : never;

function createMockStorage(overrides: Partial<RouteStorage> = {}): RouteStorage {
  return {
    getAllContent: async () => [],
    getContent: async () => undefined,
    createContent: async () => {
      throw new Error("createContent should not be called in node metrics tests");
    },
    getNodeMetrics: async () => undefined,
    upsertNodeMetrics: async (metrics) => ({
      id: "metrics-1",
      storage: metrics.storage ?? 120,
      compute: metrics.compute ?? 98,
      bandwidth: metrics.bandwidth ?? 86,
      uptime: metrics.uptime ?? 99,
      reputation: metrics.reputation ?? 85,
      quality: metrics.quality ?? 65,
      kindleScore: metrics.kindleScore ?? 1250,
      updatedAt: new Date("2026-02-21T09:00:00.000Z"),
    }),
    ...overrides,
  };
}

async function startApiServer(storage: RouteStorage) {
  const app = express();
  const httpServer = createServer(app);

  app.use(express.json());
  await registerRoutes(httpServer, app, { storage });

  await new Promise<void>((resolve) => {
    httpServer.listen(0, "127.0.0.1", () => resolve());
  });

  const address = httpServer.address();
  if (!address || typeof address === "string") {
    throw new Error("Failed to resolve test server address");
  }

  return {
    baseUrl: `http://127.0.0.1:${address.port}`,
    close: () =>
      new Promise<void>((resolve, reject) => {
        httpServer.close((error) => {
          if (error) {
            reject(error);
            return;
          }
          resolve();
        });
      }),
  };
}

test("POST /api/node/metrics rejects empty payloads", async (t) => {
  let upsertCallCount = 0;

  const storage = createMockStorage({
    upsertNodeMetrics: async () => {
      upsertCallCount += 1;
      throw new Error("upsertNodeMetrics should not be called for invalid payloads");
    },
  });

  const api = await startApiServer(storage);
  t.after(async () => {
    await api.close();
  });

  const response = await fetch(`${api.baseUrl}/api/node/metrics`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  });

  assert.equal(response.status, 400);

  const payload = await response.json();
  assert.ok(Array.isArray(payload.error));
  assert.match(payload.error[0]?.message ?? "", /At least one metric must be provided/);
  assert.equal(upsertCallCount, 0);
});

test("POST /api/node/metrics accepts valid partial payloads", async (t) => {
  let parsedUpdatePayload: unknown;

  const storage = createMockStorage({
    upsertNodeMetrics: async (metrics) => {
      parsedUpdatePayload = metrics;
      return {
        id: "metrics-1",
        storage: 120,
        compute: metrics.compute ?? 98,
        bandwidth: 86,
        uptime: 99,
        reputation: 85,
        quality: 65,
        kindleScore: metrics.kindleScore ?? 1250,
        updatedAt: new Date("2026-02-21T09:00:00.000Z"),
      };
    },
  });

  const api = await startApiServer(storage);
  t.after(async () => {
    await api.close();
  });

  const response = await fetch(`${api.baseUrl}/api/node/metrics`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ compute: 111, kindleScore: 4096 }),
  });

  assert.equal(response.status, 200);

  const payload = await response.json();
  assert.equal(payload.compute, 111);
  assert.equal(payload.kindleScore, 4096);
  assert.deepEqual(parsedUpdatePayload, {
    compute: 111,
    kindleScore: 4096,
  });
});
