"use client";

import { useState, useCallback, useEffect } from "react";
import { validateProduceForm } from "@/lib/formatters";

const DEFAULT_VALUES = {
  name: "",
  category: "Vegetables",
  price: "",
  unit: "kg",
  stock: "",
  farmerName: "",
  farmName: "",
  location: "",
  harvestDate: new Date().toISOString().slice(0, 10),
  isOrganic: true,
  aiAssisted: false,
  description: "",
  storageTip: "",
  notes: "",
};

/**
 * Custom hook encapsulating controlled produce form state,
 * validation, and AI suggestion state.
 */
export function useProduceForm(initialData = null) {
  const [values, setValues] = useState(() =>
    initialData ? { ...DEFAULT_VALUES, ...initialData, notes: "" } : DEFAULT_VALUES
  );
  const [errors, setErrors] = useState({});
  const [aiState, setAiState] = useState({
    loading: false,
    error: null,
    notice: null,
    suggestion: null,
  });

  useEffect(() => {
    if (initialData) {
      setValues({ ...DEFAULT_VALUES, ...initialData, notes: "" });
      setErrors({});
      setAiState({ loading: false, error: null, notice: null, suggestion: null });
    }
  }, [initialData]);

  const handleChange = useCallback((field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  }, []);

  const resetForm = useCallback(() => {
    setValues(DEFAULT_VALUES);
    setErrors({});
    setAiState({ loading: false, error: null, notice: null, suggestion: null });
  }, []);

  const validate = useCallback(() => {
    const validationErrors = validateProduceForm(values);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  }, [values]);

  const requestAiAssist = useCallback(async () => {
    if (!values.name || values.name.trim().length < 2) {
      setErrors((prev) => ({
        ...prev,
        name: "Enter a produce name first so FarmConnect AI can analyze it.",
      }));
      return;
    }

    setAiState({ loading: true, error: null, notice: null, suggestion: null });
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          category: values.category,
          unit: values.unit,
          location: values.location || "Local Valley",
          farmName: values.farmName || "Local Farm",
          harvestDate: values.harvestDate,
          isOrganic: values.isOrganic,
          notes: values.notes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "AI assistant request failed.");
      }

      setAiState({
        loading: false,
        error: null,
        notice: data.notice || null,
        suggestion: data.suggestion,
      });
    } catch (err) {
      setAiState({
        loading: false,
        error: err.message || "Unable to reach AI assistant.",
        notice: null,
        suggestion: null,
      });
    }
  }, [values]);

  const applyAiSuggestion = useCallback(
    (selectedPrice) => {
      if (!aiState.suggestion) return;
      const { description, storageTip, suggestedPrice } = aiState.suggestion;
      const priceToUse = selectedPrice ?? suggestedPrice;

      setValues((prev) => ({
        ...prev,
        description: description || prev.description,
        storageTip: storageTip || prev.storageTip,
        price: String(priceToUse),
        aiAssisted: true,
      }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.description;
        delete next.price;
        return next;
      });
    },
    [aiState.suggestion]
  );

  return {
    values,
    errors,
    setErrors,
    aiState,
    handleChange,
    resetForm,
    validate,
    requestAiAssist,
    applyAiSuggestion,
  };
}
