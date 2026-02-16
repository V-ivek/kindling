import { type InsertContent, type Precision } from "@shared/schema";

const precisionDecimalPlaces: Record<Precision, number> = {
  exact: 6,
  precise: 3,
  local: 2,
  regional: 1,
};

function roundCoordinate(value: number, decimalPlaces: number): number {
  const factor = 10 ** decimalPlaces;
  return Math.round(value * factor) / factor;
}

export function applyPrecisionMask(content: InsertContent): InsertContent {
  const decimalPlaces = precisionDecimalPlaces[content.precision];

  return {
    ...content,
    latitude: roundCoordinate(content.latitude, decimalPlaces),
    longitude: roundCoordinate(content.longitude, decimalPlaces),
  };
}
