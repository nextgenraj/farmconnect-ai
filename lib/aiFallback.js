const BASE_PRICE_BY_CATEGORY = {
  Vegetables: 3.2,
  Fruits: 4.1,
  Grains: 4.8,
  "Dairy & Honey": 9.5,
  Herbs: 2.5,
};

const UNIT_MULTIPLIER = {
  kg: 1.0,
  lb: 0.55,
  bunch: 0.78,
  dozen: 1.35,
  jar: 1.25,
  crate: 3.8,
};

/**
 * Deterministic market fallback used when GEMINI_API_KEY is unset
 * or when the upstream AI request fails/times out.
 */
export function generateFallbackSuggestion({
  name,
  category = "Vegetables",
  unit = "kg",
  location = "Local Valley",
  isOrganic = false,
  harvestDate,
}) {
  const base = BASE_PRICE_BY_CATEGORY[category] ?? 3.5;
  const unitFactor = UNIT_MULTIPLIER[unit] ?? 1.0;
  const organicFactor = isOrganic ? 1.22 : 1.0;

  const recommended = Number((base * unitFactor * organicFactor).toFixed(2));
  const minPrice = Number((recommended * 0.85).toFixed(2));
  const maxPrice = Number((recommended * 1.18).toFixed(2));

  const cleanName = String(name || "Farm Produce").trim();
  const organicLabel = isOrganic ? "certified-organic, chemical-free " : "farm-fresh, sustainably grown ";
  const freshnessNote = harvestDate ? `harvested on ${harvestDate}` : "harvested at peak ripeness";

  const description = `Freshly ${freshnessNote} in ${location}, our ${organicLabel}${cleanName} delivers vibrant flavor and crisp texture straight from the field to your kitchen. Hand-sorted by our growers to minimize transit time and preserve natural nutrients.`;

  const storageTip =
    category === "Herbs"
      ? "Keep stems trimmed in a shallow glass of cool water at room temperature or wrap lightly in a damp towel."
      : category === "Grains" || category === "Dairy & Honey"
      ? "Store sealed in a cool, dry pantry away from direct heat or sunlight."
      : "Keep in a breathable container inside your refrigerator crisper drawer and rinse just before preparing.";

  const pricingRationale = `Estimated using direct-to-consumer farm benchmarks for ${category.toLowerCase()} sold per ${unit}${
    isOrganic ? " with a +22% organic cultivation premium" : ""
  }, eliminating wholesale distributor markups.`;

  return {
    description,
    storageTip,
    suggestedPrice: recommended,
    priceRange: {
      min: minPrice,
      recommended,
      max: maxPrice,
    },
    pricingRationale,
    highlights: [
      isOrganic ? "Organic & chemical-free" : "Locally grown",
      `Direct from ${location}`,
      "Zero middleman markup",
    ],
    source: "smart-fallback",
  };
}
