import { NextResponse } from "next/server";
import { listOrders, createOrder } from "@/lib/store";
import { validateEmail } from "@/lib/formatters";

export async function GET() {
  try {
    const orders = listOrders();
    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch order history.", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { buyerName, buyerEmail, deliveryAddress, deliveryWindow, items } = body || {};

    if (!buyerName || buyerName.trim().length < 2) {
      return NextResponse.json({ error: "Please enter a valid buyer name." }, { status: 400 });
    }
    if (!validateEmail(buyerEmail)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!deliveryAddress || deliveryAddress.trim().length < 8) {
      return NextResponse.json({ error: "Please provide a complete delivery address." }, { status: 400 });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Your basket is empty." }, { status: 400 });
    }

    const result = createOrder({ buyerName, buyerEmail, deliveryAddress, deliveryWindow, items });
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 409 });
    }

    return NextResponse.json(
      {
        order: result.order,
        updatedProduce: result.updatedProduce,
        message: "Order confirmed directly with farm growers!",
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Unable to place order.", details: error.message },
      { status: 500 }
    );
  }
}
