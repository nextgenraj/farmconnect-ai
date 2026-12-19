"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Sparkles, Tractor, AlertCircle, RefreshCw, Sprout } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { ProduceFilters } from "@/components/features/ProduceFilters";
import { ProduceCard } from "@/components/features/ProduceCard";
import { ProduceForm } from "@/components/features/ProduceForm";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function MarketplaceHomePage() {
  const {
    produce,
    role,
    isLoading,
    error,
    retryFetch,
    addToCart,
    updateListing,
    deleteListing,
  } = useMarketplace();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [organicOnly, setOrganicOnly] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const filteredProduce = useMemo(() => {
    const q = search.trim().toLowerCase();
    return produce.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (organicOnly && !item.isOrganic) {
        return false;
      }
      if (q) {
        const text = `${item.name} ${item.farmName} ${item.farmerName} ${item.location} ${item.description}`.toLowerCase();
        return text.includes(q);
      }
      return true;
    });
  }, [produce, search, selectedCategory, organicOnly]);

  const organicCount = useMemo(
    () => produce.filter((p) => p.isOrganic).length,
    [produce]
  );

  const handleResetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setOrganicOnly(false);
  };

  const handleEditSubmit = async (updates) => {
    if (!editingItem) return { ok: false };
    const res = await updateListing(editingItem.id, updates);
    if (res.ok) setEditingItem(null);
    return res;
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 px-6 py-8 text-white shadow-md sm:px-10 sm:py-11">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-brand-100 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Powered by FarmConnect AI Fair Pricing
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Fresh Harvests Straight from Local Growers
            </h1>
            <p className="text-sm leading-relaxed text-brand-100 sm:text-base">
              Buy traceable seasonal produce directly from regional farms with zero
              middleman markups. Are you a grower? Let our AI assistant write your
              listing and suggest fair market prices in seconds.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/farmer">
                <Button variant="secondary" size="md">
                  <Tractor className="h-4 w-4" aria-hidden="true" />
                  List Produce with AI
                </Button>
              </Link>
              <Link href="/orders">
                <Button
                  variant="outline"
                  size="md"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  View Basket & Orders
                </Button>
              </Link>
            </div>
          </div>

          {/* Live Summary Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:w-80 lg:grid-cols-1">
            <div className="rounded-2xl bg-white/10 p-3.5 backdrop-blur-xs">
              <p className="text-xs text-brand-200">Active Harvests</p>
              <p className="mt-0.5 text-2xl font-bold">{produce.length}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 backdrop-blur-xs">
              <p className="text-xs text-brand-200">Organic Listings</p>
              <p className="mt-0.5 text-2xl font-bold">{organicCount}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 backdrop-blur-xs">
              <p className="text-xs text-brand-200">Active Mode</p>
              <p className="mt-0.5 text-lg font-semibold capitalize">{role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <ProduceFilters
        search={search}
        onSearchChange={setSearch}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        organicOnly={organicOnly}
        onOrganicChange={setOrganicOnly}
        totalCount={filteredProduce.length}
      />

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3 text-red-900">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold">Unable to load marketplace data</p>
              <p className="text-xs text-red-700">{error}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={retryFetch}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Retry
          </Button>
        </div>
      )}

      {/* Loading Skeletons */}
      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : filteredProduce.length === 0 ? (
        /* Empty State */
        <div className="rounded-2xl border border-dashed border-soil-300 bg-white px-6 py-14 text-center">
          <Sprout className="mx-auto h-10 w-10 text-brand-500" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-soil-900">
            No harvests match your current filters
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Try clearing your search term or switching to another produce category.
          </p>
          <div className="mt-5">
            <Button variant="outline" onClick={handleResetFilters}>
              Reset All Filters
            </Button>
          </div>
        </div>
      ) : (
        /* Produce Grid */
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProduce.map((item) => (
            <ProduceCard
              key={item.id}
              item={item}
              role={role}
              onAddToCart={addToCart}
              onEdit={setEditingItem}
              onDelete={deleteListing}
            />
          ))}
        </div>
      )}

      {/* Quick Edit Modal for Farmer Mode */}
      <Modal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title={editingItem ? `Edit Listing: ${editingItem.name}` : "Edit Listing"}
      >
        {editingItem && (
          <ProduceForm
            initialData={editingItem}
            onSubmit={handleEditSubmit}
            onCancel={() => setEditingItem(null)}
            submitLabel="Save Changes"
          />
        )}
      </Modal>
    </div>
  );
}
