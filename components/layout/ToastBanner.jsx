"use client";

import { CheckCircle2, AlertCircle, X } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";

export function ToastBanner() {
  const { toast, dismissToast } = useMarketplace();

  if (!toast) return null;

  const isError = toast.type === "error";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 shadow-lg ${
        isError
          ? "border-red-200 bg-red-50 text-red-900"
          : "border-brand-200 bg-brand-50 text-brand-900"
      }`}
    >
      {isError ? (
        <AlertCircle className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
      ) : (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
      )}
      <p className="text-sm font-medium">{toast.message}</p>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="ml-auto rounded p-1 hover:bg-black/5"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
