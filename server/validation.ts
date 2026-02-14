import { precisionSchema } from "@shared/schema";
import { z } from "zod";

export const contentListQuerySchema = z.object({
  precision: precisionSchema.optional(),
  limit: z.coerce.number().int().min(1).max(200).optional(),
});
