"use client";

import { useState } from "react";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { AiAssistantPanel } from "@/components/features/AiAssistantPanel";
import { useProduceForm } from "@/hooks/useProduceForm";
import { PRODUCE_CATEGORIES, PRODUCE_UNITS } from "@/lib/seedData";

export function ProduceForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitLabel = "Publish Harvest Listing",
}) {
  const {
    values,
    errors,
    setErrors,
    aiState,
    handleChange,
    resetForm,
    validate,
    requestAiAssist,
    applyAiSuggestion,
  } = useProduceForm(initialData);

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const result = await onSubmit({
        ...values,
        price: Number(values.price),
        stock: Number(values.stock),
      });

      if (!result?.ok) {
        setServerError(result?.error || "Could not save listing.");
        if (result?.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...result.fieldErrors }));
        }
        return;
      }

      if (!initialData) {
        resetForm();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {serverError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="produce-name"
          label="Produce Name"
          required
          placeholder="e.g., Heirloom Sweet Corn"
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
          error={errors.name}
        />

        <Select
          id="produce-category"
          label="Category"
          required
          value={values.category}
          onChange={(e) => handleChange("category", e.target.value)}
          options={PRODUCE_CATEGORIES}
          error={errors.category}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          id="produce-farmer"
          label="Farmer Name"
          required
          placeholder="e.g., Elena Vasquez"
          value={values.farmerName}
          onChange={(e) => handleChange("farmerName", e.target.value)}
          error={errors.farmerName}
        />

        <Input
          id="produce-farm"
          label="Farm Name"
          required
          placeholder="e.g., Sunridge Valley Farm"
          value={values.farmName}
          onChange={(e) => handleChange("farmName", e.target.value)}
          error={errors.farmName}
        />

        <Input
          id="produce-location"
          label="Farm Location"
          required
          placeholder="e.g., Sonoma, CA"
          value={values.location}
          onChange={(e) => handleChange("location", e.target.value)}
          error={errors.location}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Select
          id="produce-unit"
          label="Unit"
          required
          value={values.unit}
          onChange={(e) => handleChange("unit", e.target.value)}
          options={PRODUCE_UNITS}
          error={errors.unit}
        />

        <Input
          id="produce-price"
          label="Price (USD)"
          type="number"
          step="0.05"
          min="0.01"
          required
          placeholder="3.50"
          value={values.price}
          onChange={(e) => handleChange("price", e.target.value)}
          error={errors.price}
        />

        <Input
          id="produce-stock"
          label="Available Stock"
          type="number"
          min="0"
          step="1"
          required
          placeholder="40"
          value={values.stock}
          onChange={(e) => handleChange("stock", e.target.value)}
          error={errors.stock}
        />

        <Input
          id="produce-date"
          label="Harvest Date"
          type="date"
          required
          value={values.harvestDate}
          onChange={(e) => handleChange("harvestDate", e.target.value)}
          error={errors.harvestDate}
        />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-soil-800">
          <input
            type="checkbox"
            checked={values.isOrganic}
            onChange={(e) => handleChange("isOrganic", e.target.checked)}
            className="h-4 w-4 rounded border-soil-300 text-brand-600 focus:ring-brand-500"
          />
          Certified Organic / Chemical-Free
        </label>

        <Input
          id="produce-notes"
          placeholder="Optional harvest notes for AI (e.g., dry-farmed, picked at dawn)..."
          value={values.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          className="min-w-[260px] flex-1"
        />
      </div>

      {/* Meaningful AI Assistant Integration */}
      <AiAssistantPanel
        aiState={aiState}
        unit={values.unit}
        onGenerate={requestAiAssist}
        onApplySuggestion={applyAiSuggestion}
      />

      <Textarea
        id="produce-description"
        label="Product Description"
        required
        rows={3}
        placeholder="Describe taste, harvest freshness, and best culinary uses — or let AI draft it above."
        value={values.description}
        onChange={(e) => handleChange("description", e.target.value)}
        error={errors.description}
      />

      <Input
        id="produce-storage"
        label="Storage & Freshness Tip"
        placeholder="e.g., Keep cool and dry until ripe..."
        value={values.storageTip}
        onChange={(e) => handleChange("storageTip", e.target.value)}
      />

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-soil-100 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" size="lg" isLoading={submitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
