import { RawRestaurant, Restaurant, ApiResponse } from "./types";

/**
 * Transforms a raw API restaurant item into the clean Restaurant structure.
 * All missing fields fall back to null.
 */
export function transformRestaurant(raw: RawRestaurant, index: number): Restaurant {
  const addressParts = [raw.Address, raw.District, raw.City].filter(Boolean);
  const fullAddress = addressParts.length > 0 ? addressParts.join(", ") : null;

  // Description: prefer SpecialDesc, fallback to Cuisines
  let description: string | null = raw.SpecialDesc ?? null;
  if (!description && raw.Cuisines && raw.Cuisines.length > 0) {
    description = raw.Cuisines.map((c) => c.Name).join(", ");
  }

  // Rating: API uses 0–10 scale → convert to 0–5
  const rating =
    raw.AvgRatingOriginal != null
      ? Math.round((raw.AvgRatingOriginal / 2) * 100) / 100
      : null;

  const category =
    raw.Categories && raw.Categories.length > 0
      ? raw.Categories.map((c) => c.Name).join(", ")
      : null;

  const id = `${(raw.Name ?? "unknown").replace(/\s+/g, "-").toLowerCase()}-${index}`;

  return {
    id,
    name: raw.Name ?? null,
    description,
    totalReview: raw.TotalReview ?? null,
    rating,
    longitude: raw.Longitude ?? null,
    latitude: raw.Latitude ?? null,
    address: fullAddress,
    category,
    lastUpdated: null,
    picturePath: raw.PicturePath ?? null,
    isOpening: raw.IsOpening ?? null,
    detailUrl: raw.DetailUrl ?? null,
  };
}

/**
 * Correctly flattens an API response into individual restaurant locations:
 *
 * The API groups chains: the parent item holds brand-level info and
 * SubItems are the actual branches shown on the website.
 *
 * Rules (matching foody.vn behaviour):
 *   - If a parent has SubItems → show SubItems as individual restaurants.
 *     Also include the parent itself only if ShowInSearchResult === true.
 *   - If a parent has no SubItems → show it directly.
 */
export function processApiResponse(
  data: ApiResponse,
  startIndex = 0
): Restaurant[] {
  const results: Restaurant[] = [];
  let counter = startIndex;

  for (const item of data.searchItems) {
    const subs = item.SubItems ?? [];

    if (subs.length > 0) {
      // Add each branch
      for (const sub of subs) {
        results.push(transformRestaurant(sub, counter++));
      }
      // Also add the parent if it surfaces as a standalone result
      if (item.ShowInSearchResult) {
        results.push(transformRestaurant(item, counter++));
      }
    } else {
      // Single-location restaurant — show directly
      results.push(transformRestaurant(item, counter++));
    }
  }

  return results;
}
