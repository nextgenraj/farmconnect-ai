"use client";

import { Search, Leaf } from "lucide-react";
import { PRODUCE_CATEGORIES } from "@/lib/seedData";

export function ProduceFilters({
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  organicOnly,
  onOrganicChange,
  totalCount,
}) {
  const categories = ["All", ...PRODUCE_CATEGORIES];

  return (
    <section
      aria-label="Filter produce listings"
      className="rounded-2xl border border-soil-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tomatoes, honey, Sonoma, farm name..."
            aria-label="Search produce by name, farm, or location"
            className="w-full rounded-xl border border-soil-200 bg-soil-50/50 py-2.5 pl-10 pr-4 text-sm text-soil-900 placeholder:text-stone-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>

        {/* Organic toggle & count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-soil-200 bg-soil-50 px-3.5 py-2 text-sm font-medium text-soil-800 hover:bg-brand-50">
            <input
              type="checkbox"
              checked={organicOnly}
              onChange={(e) => onOrganicChange(e.target.checked)}
              className="h-4 w-4 rounded border-soil-300 text-brand-600 focus:ring-brand-500"
            />
            <Leaf className="h-4 w-4 text-brand-600" aria-hidden="true" />
            Organic Only
          </label>
          <span className="text-xs font-medium text-stone-500">
            Showing {totalCount} {totalCount === 1 ? "harvest" : "harvests"}
          </span>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Produce categories">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onCategoryChange(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                active
                  ? "bg-brand-600 text-white shadow-xs"
                  : "bg-soil-100 text-soil-700 hover:bg-soil-200"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </section>
  );
}
