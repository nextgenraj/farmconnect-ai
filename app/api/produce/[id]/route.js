import { NextResponse } from "next/server";
import { getProduceById, updateProduce, deleteProduce } from "@/lib/store";
import { validateProduceForm } from "@/lib/formatters";

export async function GET(_request, context) {
  try {
    const { id } = await context.params;
    const item = getProduceById(id);

    if (!item) {
      return NextResponse.json({ error: "Produce listing not found." }, { status: 404 });
    }

    return NextResponse.json({ item }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch produce details.", details: error.message },
      { status: 500 }
    );
  }
}

export async function PATCH(request, context) {
  try {
    const { id } = await context.params;
    const existing = getProduceById(id);
    if (!existing) {
      return NextResponse.json({ error: "Produce listing not found." }, { status: 404 });
    }

    const body = await request.json();
    const merged = { ...existing, ...body };
    const errors = validateProduceForm(merged);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: "Validation failed. Please review your updates.", fieldErrors: errors },
        { status: 400 }
      );
    }

    const updated = updateProduce(id, body);
    return NextResponse.json({ item: updated, message: "Produce listing updated." }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update produce listing.", details: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, context) {
  try {
    const { id } = await context.params;
    const deleted = deleteProduce(id);

    if (!deleted) {
      return NextResponse.json({ error: "Produce listing not found." }, { status: 404 });
    }

    return NextResponse.json({ deletedId: id, message: "Produce listing removed." }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete produce listing.", details: error.message },
      { status: 500 }
    );
  }
}
