"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Tractor, Sparkles, Package, Pencil, Trash2, ExternalLink } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProduceForm } from "@/components/features/ProduceForm";
import { formatPrice, formatFreshnessLabel } from "@/lib/formatters";

export default function FarmerStudioPage() {
  const { produce, isLoading, createListing, updateListing, deleteListing } =
    useMarketplace();

  const [editingItem, setEditingItem] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const stats = useMemo(() => {
    const totalUnits = produce.reduce((sum, item) => sum + item.stock, 0);
    const aiAssistedCount = produce.filter((item) => item.aiAssisted).length;
    return { totalListings: produce.length, totalUnits, aiAssistedCount };
  }, [produce]);

  const handleEditSave = async (updates) => {
    if (!editingItem) return { ok: false };
    const res = await updateListing(editingItem.id, updates);
    if (res.ok) setEditingItem(null);
    return res;
  };

  const handleDelete = async () => {
    if (!confirmDeleteId) return;
    await deleteListing(confirmDeleteId);
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700">
            <Tractor className="h-4 w-4" aria-hidden="true" />
            Farmer Studio
          </span>
          <h1 className="mt-1 text-2xl font-bold text-soil-900 sm:text-3xl">
            Publish & Price Your Harvest with AI
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Fill in basic crop details, let Gemini AI draft your listing copy & fair
            price range, and manage your active inventory.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-soil-200 bg-white px-4 py-2.5 text-center shadow-xs">
            <span className="block text-[11px] text-stone-500">Listings</span>
            <span className="text-lg font-bold text-soil-900">{stats.totalListings}</span>
          </div>
          <div className="rounded-xl border border-soil-200 bg-white px-4 py-2.5 text-center shadow-xs">
            <span className="block text-[11px] text-stone-500">Stock Units</span>
            <span className="text-lg font-bold text-brand-700">{stats.totalUnits}</span>
          </div>
          <div className="rounded-xl border border-soil-200 bg-white px-4 py-2.5 text-center shadow-xs">
            <span className="block text-[11px] text-stone-500">AI-Assisted</span>
            <span className="text-lg font-bold text-violet-700">
              {stats.aiAssistedCount}
            </span>
          </div>
        </div>
      </div>

      {/* Create Listing Card */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-soil-900">
              New Produce Listing
            </h2>
            <p className="text-xs text-stone-500">
              Fields marked with * are required. Try entering a produce name and clicking
              &ldquo;Generate with AI&rdquo;.
            </p>
          </div>
          <Badge tone="purple">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            AI Assisted
          </Badge>
        </CardHeader>
        <CardContent>
          <ProduceForm onSubmit={createListing} />
        </CardContent>
      </Card>

      {/* Manage Inventory */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-soil-900">
              Active Marketplace Inventory
            </h2>
          </div>
          <span className="text-xs text-stone-500">{produce.length} items</span>
        </CardHeader>

        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center text-sm text-stone-500">
              Loading farm listings...
            </div>
          ) : produce.length === 0 ? (
            <div className="p-8 text-center text-sm text-stone-500">
              No produce listings yet. Add your first harvest above!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-soil-200 bg-soil-50 text-xs uppercase text-stone-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Produce</th>
                    <th className="px-5 py-3 font-medium">Farm & Location</th>
                    <th className="px-5 py-3 font-medium">Price</th>
                    <th className="px-5 py-3 font-medium">Stock</th>
                    <th className="px-5 py-3 font-medium">Freshness</th>
                    <th className="px-5 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-soil-100">
                  {produce.map((item) => (
                    <tr key={item.id} className="hover:bg-soil-50/70">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Image
                            src={item.image || "/images/vegetables.svg"}
                            alt={item.name}
                            width={40}
                            height={40}
                            className="h-10 w-10 rounded-lg object-cover"
                          />
                          <div>
                            <Link
                              href={`/produce/${item.id}`}
                              className="inline-flex items-center gap-1 font-semibold text-soil-900 hover:text-brand-700"
                            >
                              {item.name}
                              <ExternalLink className="h-3 w-3 text-stone-400" />
                            </Link>
                            <div className="mt-0.5 flex gap-1.5">
                              <span className="text-xs text-stone-500">
                                {item.category}
                              </span>
                              {item.aiAssisted && (
                                <Badge tone="purple" className="px-1.5 py-0 text-[10px]">
                                  AI
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-stone-600">
                        <span className="block font-medium text-soil-800">
                          {item.farmName}
                        </span>
                        {item.location}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-soil-900">
                        {formatPrice(item.price)}
                        <span className="text-xs font-normal text-stone-500">
                          /{item.unit}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge tone={item.stock > 0 ? "green" : "red"}>
                          {item.stock} {item.unit}s
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-stone-600">
                        {formatFreshnessLabel(item.harvestDate)}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingItem(item)}
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            aria-label={`Delete ${item.name}`}
                            onClick={() => setConfirmDeleteId(item.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Modal */}
      <Modal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title={editingItem ? `Edit: ${editingItem.name}` : "Edit Listing"}
      >
        {editingItem && (
          <ProduceForm
            initialData={editingItem}
            onSubmit={handleEditSave}
            onCancel={() => setEditingItem(null)}
            submitLabel="Update Listing"
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmDeleteId)}
        onClose={() => setConfirmDeleteId(null)}
        title="Confirm Removal"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm text-soil-700">
            Remove this produce listing from the marketplace? Buyers will no longer be
            able to order it.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setConfirmDeleteId(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete Listing
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
