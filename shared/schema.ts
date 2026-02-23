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
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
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

export const insertNodeMetricsSchema = createInsertSchema(nodeMetrics).omit({
  id: true,
  updatedAt: true,
});

export const updateNodeMetricsSchema = insertNodeMetricsSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one node metric field must be provided",
  });

export type InsertNodeMetrics = z.infer<typeof insertNodeMetricsSchema>;
export type NodeMetrics = typeof nodeMetrics.$inferSelect;
