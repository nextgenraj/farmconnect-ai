"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBasket,
  Trash2,
  CheckCircle2,
  PackageCheck,
  ArrowRight,
} from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatPrice, validateEmail } from "@/lib/formatters";

const DELIVERY_WINDOWS = [
  "Morning Farm Run (8 AM - 12 PM)",
  "Afternoon Harvest Drop (1 PM - 5 PM)",
  "Farm Stand Pickup (Next Day)",
];

export default function OrdersPage() {
  const {
    cart,
    cartSubtotal,
    orders,
    updateCartQty,
    removeFromCart,
    clearCart,
    placeOrder,
  } = useMarketplace();

  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryWindow, setDeliveryWindow] = useState(DELIVERY_WINDOWS[0]);
  const [formErrors, setFormErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [placingOrder, setPlacingOrder] = useState(false);

  const validateCheckout = () => {
    const errs = {};
    if (!buyerName || buyerName.trim().length < 2) {
      errs.buyerName = "Please enter your full name.";
    }
    if (!validateEmail(buyerEmail)) {
      errs.buyerEmail = "Enter a valid email address (e.g., alex@example.com).";
    }
    if (!deliveryAddress || deliveryAddress.trim().length < 8) {
      errs.deliveryAddress = "Enter a street address and city for delivery.";
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);
    if (cart.length === 0) return;
    if (!validateCheckout()) return;

    setPlacingOrder(true);
    try {
      const result = await placeOrder({
        buyerName,
        buyerEmail,
        deliveryAddress,
        deliveryWindow,
      });
      if (!result.ok) {
        setServerError(result.error || "Unable to place order.");
        return;
      }
      setBuyerName("");
      setBuyerEmail("");
      setDeliveryAddress("");
      setFormErrors({});
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-soil-900 sm:text-3xl">
          Basket & Farm Orders
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Review your selected produce, complete direct farm checkout, and track
          confirmed orders.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Basket Items */}
        <div className="space-y-4 lg:col-span-7">
          <Card>
            <CardHeader className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBasket className="h-5 w-5 text-brand-600" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-soil-900">Your Basket</h2>
              </div>
              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-stone-500 hover:text-red-600"
                >
                  Clear Basket
                </button>
              )}
            </CardHeader>

            <CardContent>
              {cart.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBasket
                    className="mx-auto h-10 w-10 text-stone-300"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-medium text-soil-800">
                    Your harvest basket is empty
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Explore seasonal produce picked directly by local growers.
                  </p>
                  <div className="mt-4">
                    <Link href="/">
                      <Button variant="primary" size="sm">
                        Browse Marketplace
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-soil-100">
                  {cart.map((item) => (
                    <li
                      key={item.produceId}
                      className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <Image
                          src={item.image || "/images/vegetables.svg"}
                          alt={item.name}
                          width={56}
                          height={56}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                        <div>
                          <Link
                            href={`/produce/${item.produceId}`}
                            className="font-semibold text-soil-900 hover:text-brand-700"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-stone-500">
                            {item.farmName} · {formatPrice(item.price)}/{item.unit}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="flex items-center rounded-lg border border-soil-200">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(item.produceId, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="px-2.5 py-1 text-sm font-semibold hover:bg-soil-100"
                          >
                            −
                          </button>
                          <span className="min-w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(item.produceId, item.quantity + 1)
                            }
                            disabled={item.quantity >= item.stock}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="px-2.5 py-1 text-sm font-semibold hover:bg-soil-100 disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>

                        <span className="w-20 text-right font-semibold text-soil-900">
                          {formatPrice(item.price * item.quantity)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.produceId)}
                          aria-label={`Remove ${item.name} from basket`}
                          className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Controlled Checkout Form */}
        <div className="lg:col-span-5">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-soil-900">
                Direct Farm Checkout
              </h2>
              <p className="text-xs text-stone-500">
                100% of produce value goes straight to the listed farms.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCheckoutSubmit} noValidate className="space-y-4">
                {serverError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                  >
                    {serverError}
                  </div>
                )}

                <Input
                  id="buyer-name"
                  label="Full Name"
                  required
                  placeholder="Alex Rivera"
                  value={buyerName}
                  onChange={(e) => {
                    setBuyerName(e.target.value);
                    setFormErrors((prev) => ({ ...prev, buyerName: undefined }));
                  }}
                  error={formErrors.buyerName}
                />

                <Input
                  id="buyer-email"
                  label="Email Address"
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={buyerEmail}
                  onChange={(e) => {
                    setBuyerEmail(e.target.value);
                    setFormErrors((prev) => ({ ...prev, buyerEmail: undefined }));
                  }}
                  error={formErrors.buyerEmail}
                />

                <Input
                  id="delivery-address"
                  label="Delivery Address"
                  required
                  placeholder="742 Evergreen Way, Petaluma, CA"
                  value={deliveryAddress}
                  onChange={(e) => {
                    setDeliveryAddress(e.target.value);
                    setFormErrors((prev) => ({ ...prev, deliveryAddress: undefined }));
                  }}
                  error={formErrors.deliveryAddress}
                />

                <Select
                  id="delivery-window"
                  label="Preferred Delivery Window"
                  value={deliveryWindow}
                  onChange={(e) => setDeliveryWindow(e.target.value)}
                  options={DELIVERY_WINDOWS}
                />

                <div className="space-y-1.5 border-t border-soil-100 pt-4 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Produce Subtotal</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Local Farm Courier</span>
                    <span className="font-medium text-brand-700">Free</span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-bold text-soil-900">
                    <span>Total Due</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={cart.length === 0}
                  isLoading={placingOrder}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Confirm Direct Order
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Confirmed Order History */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PackageCheck className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-soil-900">
              Recent Confirmed Orders
            </h2>
          </div>
          <span className="text-xs text-stone-500">{orders.length} total</span>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <p className="py-6 text-center text-sm text-stone-500">
              No orders placed yet.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-soil-200 bg-soil-50/50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-soil-900">
                      Order #{order.id}
                    </span>
                    <Badge tone="green">{order.status}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">
                    {order.buyerName} · {order.deliveryWindow}
                  </p>
                  <p className="text-xs text-stone-500">{order.deliveryAddress}</p>

                  <ul className="mt-3 space-y-1 border-t border-soil-200 pt-2.5 text-xs text-soil-800">
                    {order.items.map((line) => (
                      <li
                        key={`${order.id}-${line.produceId}`}
                        className="flex justify-between"
                      >
                        <span>
                          {line.quantity} × {line.name} ({line.unit})
                        </span>
                        <span className="font-medium">
                          {formatPrice(line.price * line.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2.5 flex justify-between border-t border-soil-200 pt-2 text-sm font-bold text-soil-900">
                    <span>Total Paid</span>
                    <span>{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
