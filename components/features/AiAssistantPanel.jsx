"use client";

import { Sparkles, Check, AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/formatters";

export function AiAssistantPanel({
  aiState,
  unit,
  onGenerate,
  onApplySuggestion,
}) {
  const { loading, error, notice, suggestion } = aiState;

  return (
    <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50/70 via-white to-brand-50/60 p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-xs">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-soil-900">
              FarmConnect AI Pricing & Copy Assistant
            </h3>
            <p className="text-xs text-stone-600">
              Analyzes your crop, organic status, unit, and location to craft a buyer-ready description and fair price range.
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          isLoading={loading}
          onClick={onGenerate}
          className="shrink-0 bg-violet-600 hover:bg-violet-700 focus-visible:ring-violet-500"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {suggestion ? "Regenerate AI" : "Generate with AI"}
        </Button>
      </div>

      {/* Error state */}
      {error && (
        <div
          role="alert"
          className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
        >
          <span className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            {error}
          </span>
          <Button type="button" size="sm" variant="outline" onClick={onGenerate}>
            <RefreshCw className="h-3 w-3" /> Retry
          </Button>
        </div>
      )}

      {/* Fallback Notice */}
      {notice && (
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-800">
          {notice}
        </div>
      )}

      {/* Suggestion Output */}
      {suggestion && (
        <div className="mt-4 space-y-3 rounded-xl border border-soil-200 bg-white p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge tone={suggestion.source === "gemini" ? "purple" : "amber"}>
                {suggestion.source === "gemini"
                  ? `Gemini AI (${suggestion.model || "Live"})`
                  : "Smart Market Estimate"}
              </Badge>
              {suggestion.highlights?.map((tag) => (
                <Badge key={tag} tone="green">
                  {tag}
                </Badge>
              ))}
            </div>
            <Button
              type="button"
              size="sm"
              variant="primary"
              onClick={() => onApplySuggestion(suggestion.suggestedPrice)}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Apply All to Form
            </Button>
          </div>

          {/* Fair Price Range */}
          <div className="grid grid-cols-3 gap-2 rounded-xl bg-soil-50 p-2.5 text-center">
            <button
              type="button"
              onClick={() => onApplySuggestion(suggestion.priceRange?.min)}
              className="rounded-lg p-1.5 transition-colors hover:bg-white"
              title="Click to apply conservative price"
            >
              <span className="block text-[11px] text-stone-500">Quick Sale</span>
              <span className="text-sm font-semibold text-soil-800">
                {formatPrice(suggestion.priceRange?.min)}/{unit}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onApplySuggestion(suggestion.priceRange?.recommended)}
              className="rounded-lg border border-brand-200 bg-brand-50 p-1.5 transition-colors hover:bg-brand-100"
              title="Click to apply recommended fair price"
            >
              <span className="block text-[11px] font-medium text-brand-700">
                Fair Recommended
              </span>
              <span className="text-sm font-bold text-brand-800">
                {formatPrice(suggestion.priceRange?.recommended)}/{unit}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onApplySuggestion(suggestion.priceRange?.max)}
              className="rounded-lg p-1.5 transition-colors hover:bg-white"
              title="Click to apply premium price"
            >
              <span className="block text-[11px] text-stone-500">Boutique Peak</span>
              <span className="text-sm font-semibold text-soil-800">
                {formatPrice(suggestion.priceRange?.max)}/{unit}
              </span>
            </button>
          </div>

          <div className="space-y-1.5 text-xs text-soil-700">
            <p>
              <strong className="text-soil-900">Pricing rationale:</strong>{" "}
              {suggestion.pricingRationale}
            </p>
            <p>
              <strong className="text-soil-900">Draft description:</strong>{" "}
              {suggestion.description}
            </p>
            {suggestion.storageTip && (
              <p>
                <strong className="text-soil-900">Storage tip:</strong>{" "}
                {suggestion.storageTip}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
