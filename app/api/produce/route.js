import { NextResponse } from "next/server";
import { listProduce, createProduce } from "@/lib/store";
import { validateProduceForm } from "@/lib/formatters";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "All";
    const organicOnly = searchParams.get("organicOnly") === "true";

    const items = listProduce({ search, category, organicOnly });
    return NextResponse.json({ items, total: items.length }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load produce listings.", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const errors = validateProduceForm(body);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: "Validation failed. Please check the highlighted fields.", fieldErrors: errors },
        { status: 400 }
      );
    }

    const created = createProduce(body);
    return NextResponse.json({ item: created, message: "Produce listing created." }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Unable to create produce listing.", details: error.message },
      { status: 500 }
    );
  }
}
