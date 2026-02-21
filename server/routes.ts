import type { Express } from "express";
import type { Server } from "http";
import type { IStorage } from "./storage";
import { insertContentSchema, updateNodeMetricsSchema } from "@shared/schema";
import { z } from "zod";

interface RegisterRoutesOptions {
  storage?: Pick<
    IStorage,
    "getAllContent" | "getContent" | "createContent" | "getNodeMetrics" | "upsertNodeMetrics"
  >;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express,
  options: RegisterRoutesOptions = {},
): Promise<Server> {
  const routeStorage = options.storage ?? (await import("./storage")).storage;

  // Content routes
  app.get("/api/content", async (req, res) => {
    try {
      const allContent = await routeStorage.getAllContent();
      res.json(allContent);
    } catch (error) {
      console.error("Error fetching content:", error);
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  app.get("/api/content/:id", async (req, res) => {
    try {
      const content = await routeStorage.getContent(req.params.id);
      if (!content) {
        return res.status(404).json({ error: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      console.error("Error fetching content:", error);
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  app.post("/api/content", async (req, res) => {
    try {
      const parsed = insertContentSchema.parse(req.body);
      const content = await routeStorage.createContent(parsed);
      res.status(201).json(content);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating content:", error);
      res.status(500).json({ error: "Failed to create content" });
    }
  });

  // Node metrics routes
  app.get("/api/node/metrics", async (req, res) => {
    try {
      const metrics = await routeStorage.getNodeMetrics();
      if (!metrics) {
        // Return default metrics if none exist
        const defaultMetrics = await routeStorage.upsertNodeMetrics({
          storage: 120,
          compute: 98,
          bandwidth: 86,
          uptime: 99,
          reputation: 85,
          quality: 65,
          kindleScore: 1250,
        });
        return res.json(defaultMetrics);
      }
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching node metrics:", error);
      res.status(500).json({ error: "Failed to fetch node metrics" });
    }
  });

  app.post("/api/node/metrics", async (req, res) => {
    try {
      const parsed = updateNodeMetricsSchema.parse(req.body);
      const metrics = await routeStorage.upsertNodeMetrics(parsed);
      res.json(metrics);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error updating node metrics:", error);
      res.status(500).json({ error: "Failed to update node metrics" });
    }
  });

  return httpServer;
}
