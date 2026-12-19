import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { generateFallbackSuggestion } from "@/lib/aiFallback";

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    description: {
      type: "string",
      description:
        "A warm, accurate 2-3 sentence farm-to-table product description highlighting freshness, flavor, and ideal culinary uses.",
    },
    storageTip: {
      type: "string",
      description: "A practical 1-sentence storage tip to keep this produce fresh longer.",
    },
    suggestedPrice: {
      type: "number",
      description: "Recommended fair direct-to-consumer USD price per selling unit.",
    },
    priceRange: {
      type: "object",
      properties: {
        min: { type: "number" },
        recommended: { type: "number" },
        max: { type: "number" },
      },
      required: ["min", "recommended", "max"],
    },
    pricingRationale: {
      type: "string",
      description:
        "1-2 sentence explanation of why this price is fair for both the farmer and local buyer.",
    },
    highlights: {
      type: "array",
      items: { type: "string" },
      description: "3 concise selling badges or highlights (max 4 words each).",
    },
  },
  required: [
    "description",
    "storageTip",
    "suggestedPrice",
    "priceRange",
    "pricingRationale",
    "highlights",
  ],
};

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const {
    name,
    category = "Vegetables",
    unit = "kg",
    location = "Local Valley",
    farmName = "Local Farm",
    harvestDate = "",
    isOrganic = false,
    notes = "",
  } = payload || {};

  if (!name || String(name).trim().length < 2) {
    return NextResponse.json(
      { error: "Enter a produce name (at least 2 characters) before requesting AI assistance." },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    const fallback = generateFallbackSuggestion({
      name,
      category,
      unit,
      location,
      isOrganic,
      harvestDate,
    });
    return NextResponse.json(
      {
        suggestion: fallback,
        fallbackUsed: true,
        notice:
          "GEMINI_API_KEY is not configured in .env.local — returned smart local pricing & copy estimate.",
      },
      { status: 200 }
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_MODEL || "gemini-4-hydrogen";

    const systemInstruction =
      "You are FarmConnect AI, an agricultural marketplace advisor helping small-scale farmers write honest, appetizing produce listings and set fair direct-to-consumer USD prices without middleman markups. Keep prices realistic for local farmers markets in the specified unit.";

    const prompt = [
      `Produce Name: ${String(name).trim()}`,
      `Category: ${category}`,
      `Selling Unit: per ${unit}`,
      `Farm & Location: ${farmName} (${location})`,
      `Cultivation: ${isOrganic ? "Certified Organic / Chemical-free" : "Conventional / Low-input local"}`,
      harvestDate ? `Harvest Date: ${harvestDate}` : null,
      notes ? `Farmer Notes: ${String(notes).trim()}` : null,
      "",
      "Generate a trustworthy listing description, a practical storage tip, a fair direct-to-consumer price range (min, recommended, max in USD per unit), a concise pricing rationale, and 3 short highlights.",
    ]
      .filter(Boolean)
      .join("\n");

    const interaction = await ai.interactions.create({
      model,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: RESPONSE_SCHEMA,
      },
    });

    const rawText = interaction.output_text;
    if (!rawText) {
      throw new Error("Empty response from Gemini API.");
    }

    const parsed = JSON.parse(rawText);
    const recommended = Number(Number(parsed.suggestedPrice || parsed.priceRange?.recommended || 3.5).toFixed(2));
    const min = Number(Number(parsed.priceRange?.min || recommended * 0.85).toFixed(2));
    const max = Number(Number(parsed.priceRange?.max || recommended * 1.18).toFixed(2));

    return NextResponse.json(
      {
        suggestion: {
          description: parsed.description,
          storageTip: parsed.storageTip,
          suggestedPrice: recommended,
          priceRange: { min, recommended, max },
          pricingRationale: parsed.pricingRationale,
          highlights: Array.isArray(parsed.highlights) ? parsed.highlights.slice(0, 3) : [],
          source: "gemini",
          model,
        },
        fallbackUsed: false,
      },
      { status: 200 }
    );
  } catch (error) {
    const fallback = generateFallbackSuggestion({
      name,
      category,
      unit,
      location,
      isOrganic,
      harvestDate,
    });
    return NextResponse.json(
      {
        suggestion: fallback,
        fallbackUsed: true,
        notice: `Live Gemini AI request could not be completed (${error.message}). Showing smart market fallback instead.`,
      },
      { status: 200 }
    );
  }
}
