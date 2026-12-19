"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Leaf,
  Sparkles,
  MapPin,
  Calendar,
  ShoppingBasket,
  Pencil,
  Trash2,
  AlertCircle,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProduceForm } from "@/components/features/ProduceForm";
import { formatPrice, formatFreshnessLabel } from "@/lib/formatters";

export default function ProduceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const { addToCart, updateListing, deleteListing } = useMarketplace();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadItem = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/produce/${id}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Produce listing could not be found.");
      }
      setItem(data.item);
    } catch (err) {
      setError(err.message || "Error loading produce details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  const handleEditSubmit = async (updates) => {
    const res = await updateListing(item.id, updates);
    if (res.ok) {
      setItem(res.item);
      setEditOpen(false);
    }
    return res;
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    const res = await deleteListing(item.id);
    setDeleting(false);
    if (res.ok) {
      router.push("/");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl animate-pulse space-y-6">
        <div className="h-6 w-40 rounded bg-soil-200" />
        <div className="grid gap-8 rounded-3xl border border-soil-200 bg-white p-6 md:grid-cols-2">
          <div className="h-80 rounded-2xl bg-soil-100" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 rounded bg-soil-100" />
            <div className="h-5 w-1/2 rounded bg-soil-100" />
            <div className="h-24 w-full rounded bg-soil-100" />
            <div className="h-12 w-full rounded bg-soil-100" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <AlertCircle className="mx-auto h-10 w-10 text-red-500" aria-hidden="true" />
        <h1 className="mt-3 text-xl font-bold text-soil-900">Harvest Not Found</h1>
        <p className="mt-1 text-sm text-stone-600">
          {error || "This produce listing may have been removed by the grower."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="outline" onClick={loadItem}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Retry
          </Button>
          <Link href="/">
            <Button variant="primary">Back to Marketplace</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isOutOfStock = item.stock <= 0;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-soil-700 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Marketplace
        </Link>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            Edit Listing
          </Button>
          <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Delete
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="grid gap-8 p-6 sm:p-8 md:grid-cols-2">
          {/* Artwork */}
          <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-soil-100 bg-soil-50">
            <Image
              src={item.image || "/images/vegetables.svg"}
              alt={`${item.name} grown by ${item.farmName}`}
              fill
              className="object-cover"
            />
          </div>

          {/* Info & Order Controls */}
          <div className="flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="stone">{item.category}</Badge>
                {item.isOrganic && (
                  <Badge tone="green">
                    <Leaf className="h-3 w-3" aria-hidden="true" />
                    Certified Organic
                  </Badge>
                )}
                {item.aiAssisted && (
                  <Badge tone="purple">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    AI Fair-Priced
                  </Badge>
                )}
              </div>

              <h1 className="text-2xl font-bold text-soil-900 sm:text-3xl">
                {item.name}
              </h1>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-brand-700">
                  {formatPrice(item.price)}
                </span>
                <span className="text-sm text-stone-500">per {item.unit}</span>
              </div>

              <p className="text-sm leading-relaxed text-soil-700">
                {item.description}
              </p>

              {item.storageTip && (
                <div className="rounded-xl border border-brand-100 bg-brand-50/70 p-3.5 text-xs text-brand-900">
                  <strong className="font-semibold">Freshness & Storage Tip:</strong>{" "}
                  {item.storageTip}
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5 rounded-xl bg-soil-50 p-4 text-xs text-soil-700 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span>
                    Grower: <strong className="text-soil-900">{item.farmerName}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span>
                    {item.farmName} ({item.location})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span>{formatFreshnessLabel(item.harvestDate)}</span>
                </div>
                <div>
                  Stock:{" "}
                  <strong className={isOutOfStock ? "text-red-600" : "text-soil-900"}>
                    {isOutOfStock ? "Sold Out" : `${item.stock} ${item.unit}s available`}
                  </strong>
                </div>
              </div>
            </div>

            {/* Quantity + Add to Basket */}
            <div className="flex flex-wrap items-center gap-3 border-t border-soil-100 pt-4">
              <div className="flex items-center rounded-xl border border-soil-200 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={isOutOfStock}
                  aria-label="Decrease quantity"
                  className="px-3 py-2 text-sm font-semibold text-soil-700 hover:bg-soil-100 disabled:opacity-50"
                >
                  −
                </button>
                <span className="min-w-10 text-center text-sm font-semibold text-soil-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(item.stock, q + 1))}
                  disabled={isOutOfStock || quantity >= item.stock}
                  aria-label="Increase quantity"
                  className="px-3 py-2 text-sm font-semibold text-soil-700 hover:bg-soil-100 disabled:opacity-50"
                >
                  +
                </button>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                disabled={isOutOfStock}
                onClick={() => addToCart(item, quantity)}
              >
                <ShoppingBasket className="h-5 w-5" aria-hidden="true" />
                {isOutOfStock
                  ? "Currently Sold Out"
                  : `Add to Basket · ${formatPrice(item.price * quantity)}`}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit Modal */}
      <Modal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        title={`Edit Listing: ${item.name}`}
      >
        <ProduceForm
          initialData={item}
          onSubmit={handleEditSubmit}
          onCancel={() => setEditOpen(false)}
          submitLabel="Update Listing"
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete Harvest Listing?"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm text-soil-700">
            Are you sure you want to remove <strong>{item.name}</strong> from the
            marketplace? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              isLoading={deleting}
              onClick={handleConfirmDelete}
            >
              Delete Listing
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
