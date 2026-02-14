import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const precisionLevels = ["exact", "precise", "local", "regional"] as const;
export const precisionSchema = z.enum(precisionLevels);
export type Precision = z.infer<typeof precisionSchema>;

export const content = pgTable("content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  body: text("body").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  precision: text("precision").notNull().default("local"),
  locationProof: text("location_proof"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertContentSchema = createInsertSchema(content)
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(120, "Title must be at most 120 characters"),
    body: z
      .string()
      .trim()
      .min(10, "Body must be at least 10 characters")
      .max(5000, "Body must be at most 5000 characters"),
    latitude: z
      .number()
      .min(-90, "Latitude must be between -90 and 90")
      .max(90, "Latitude must be between -90 and 90"),
    longitude: z
      .number()
      .min(-180, "Longitude must be between -180 and 180")
      .max(180, "Longitude must be between -180 and 180"),
    precision: precisionSchema,
    locationProof: z.string().trim().min(1).max(512).optional().nullable(),
  });

export type InsertContent = z.infer<typeof insertContentSchema>;
export type Content = typeof content.$inferSelect;

export const nodeMetrics = pgTable("node_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  storage: integer("storage").notNull().default(120),
  compute: integer("compute").notNull().default(98),
  bandwidth: integer("bandwidth").notNull().default(86),
  uptime: integer("uptime").notNull().default(99),
  reputation: integer("reputation").notNull().default(85),
  quality: integer("quality").notNull().default(65),
  kindleScore: integer("kindle_score").notNull().default(1250),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

const metricValueSchema = z
  .number()
  .int()
  .min(0, "Metric values must be between 0 and 150")
  .max(150, "Metric values must be between 0 and 150");

const kindleScoreSchema = z
  .number()
  .int()
  .min(0, "Kindle score must be zero or greater")
  .max(1000000, "Kindle score is unrealistically high");

export const insertNodeMetricsSchema = createInsertSchema(nodeMetrics)
  .omit({
    id: true,
    updatedAt: true,
  })
  .extend({
    storage: metricValueSchema,
    compute: metricValueSchema,
    bandwidth: metricValueSchema,
    uptime: metricValueSchema,
    reputation: metricValueSchema,
    quality: metricValueSchema,
    kindleScore: kindleScoreSchema,
  });

export const updateNodeMetricsSchema = insertNodeMetricsSchema
  .partial()
  .refine((metrics) => Object.keys(metrics).length > 0, {
    message: "Provide at least one metric field to update",
  });

export type InsertNodeMetrics = z.infer<typeof insertNodeMetricsSchema>;
export type UpdateNodeMetrics = z.infer<typeof updateNodeMetricsSchema>;
export type NodeMetrics = typeof nodeMetrics.$inferSelect;
