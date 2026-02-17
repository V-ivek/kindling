import { precisionSchema } from "@shared/schema";
import { z } from "zod";

const latitudeQuerySchema = z
  .coerce.number()
  .min(-90, "Latitude must be between -90 and 90")
  .max(90, "Latitude must be between -90 and 90");

const longitudeQuerySchema = z
  .coerce.number()
  .min(-180, "Longitude must be between -180 and 180")
  .max(180, "Longitude must be between -180 and 180");

export const contentListQuerySchema = z
  .object({
    precision: precisionSchema.optional(),
    limit: z.coerce.number().int().min(1).max(200).optional(),
    minLat: latitudeQuerySchema.optional(),
    maxLat: latitudeQuerySchema.optional(),
    minLon: longitudeQuerySchema.optional(),
    maxLon: longitudeQuerySchema.optional(),
  })
  .superRefine((query, ctx) => {
    const hasAnyLat = query.minLat !== undefined || query.maxLat !== undefined;
    if (hasAnyLat && (query.minLat === undefined || query.maxLat === undefined)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Both minLat and maxLat are required when filtering by latitude",
      });
    }

    if (
      query.minLat !== undefined &&
      query.maxLat !== undefined &&
      query.minLat > query.maxLat
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "minLat must be less than or equal to maxLat",
      });
    }

    const hasAnyLon = query.minLon !== undefined || query.maxLon !== undefined;
    if (hasAnyLon && (query.minLon === undefined || query.maxLon === undefined)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Both minLon and maxLon are required when filtering by longitude",
      });
    }

    if (
      query.minLon !== undefined &&
      query.maxLon !== undefined &&
      query.minLon > query.maxLon
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "minLon must be less than or equal to maxLon",
      });
    }
  });
