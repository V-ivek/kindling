import {
  users,
  content,
  nodeMetrics,
  type User,
  type InsertUser,
  type Content,
  type InsertContent,
  type NodeMetrics,
  type InsertNodeMetrics,
  type Precision,
} from "@shared/schema";
import { db } from "./db";
import { and, eq, gte, lte, sql } from "drizzle-orm";

type ContentQueryOptions = {
  precision?: Precision;
  limit?: number;
  minLat?: number;
  maxLat?: number;
  minLon?: number;
  maxLon?: number;
};

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Content methods
  getContent(id: string): Promise<Content | undefined>;
  getAllContent(options?: ContentQueryOptions): Promise<Content[]>;
  createContent(content: InsertContent): Promise<Content>;

  // Node metrics methods
  getNodeMetrics(): Promise<NodeMetrics | undefined>;
  upsertNodeMetrics(metrics: Partial<InsertNodeMetrics>): Promise<NodeMetrics>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Content methods
  async getContent(id: string): Promise<Content | undefined> {
    const [item] = await db.select().from(content).where(eq(content.id, id));
    return item || undefined;
  }

  async getAllContent(options: ContentQueryOptions = {}): Promise<Content[]> {
    const { precision, limit, minLat, maxLat, minLon, maxLon } = options;

    const filters = [];

    if (precision) {
      filters.push(eq(content.precision, precision));
    }

    if (typeof minLat === "number" && typeof maxLat === "number") {
      filters.push(gte(content.latitude, minLat), lte(content.latitude, maxLat));
    }

    if (typeof minLon === "number" && typeof maxLon === "number") {
      filters.push(gte(content.longitude, minLon), lte(content.longitude, maxLon));
    }

    const whereClause = filters.length > 0 ? and(...filters) : undefined;
    const orderedQuery = whereClause
      ? db.select().from(content).where(whereClause).orderBy(sql`${content.createdAt} DESC`)
      : db.select().from(content).orderBy(sql`${content.createdAt} DESC`);

    if (typeof limit === "number") {
      return orderedQuery.limit(limit);
    }

    return orderedQuery;
  }

  async createContent(insertContent: InsertContent): Promise<Content> {
    const [item] = await db
      .insert(content)
      .values(insertContent)
      .returning();
    return item;
  }

  // Node metrics methods
  async getNodeMetrics(): Promise<NodeMetrics | undefined> {
    const [metrics] = await db.select().from(nodeMetrics).limit(1);
    return metrics || undefined;
  }

  async upsertNodeMetrics(metrics: Partial<InsertNodeMetrics>): Promise<NodeMetrics> {
    const existing = await this.getNodeMetrics();
    
    if (existing) {
      const [updated] = await db
        .update(nodeMetrics)
        .set({ ...metrics, updatedAt: new Date() })
        .where(eq(nodeMetrics.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(nodeMetrics)
        .values(metrics as InsertNodeMetrics)
        .returning();
      return created;
    }
  }
}

export const storage = new DatabaseStorage();
