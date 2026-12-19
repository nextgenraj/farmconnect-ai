export function formatPrice(amount) {
  const num = Number(amount);
  if (Number.isNaN(num)) return "$0.00";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(num);
}

export function formatFreshnessLabel(harvestDate) {
  if (!harvestDate) return "Fresh Harvest";
  const harvested = new Date(harvestDate);
  if (Number.isNaN(harvested.getTime())) return "Fresh Harvest";

  const now = new Date();
  const diffDays = Math.floor((now - harvested) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return "Picked Today";
  if (diffDays === 1) return "Picked Yesterday";
  if (diffDays <= 4) return `Picked ${diffDays}d ago`;
  return `Harvested ${harvested.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })}`;
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

export function validateProduceForm(values) {
  const errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Produce name must be at least 2 characters.";
  }

  if (!values.category) {
    errors.category = "Please select a produce category.";
  }

  const priceNum = Number(values.price);
  if (!values.price || Number.isNaN(priceNum) || priceNum <= 0 || priceNum > 10000) {
    errors.price = "Enter a valid positive price between $0.01 and $10,000.";
  }

  if (!values.unit) {
    errors.unit = "Select a selling unit.";
  }

  const stockNum = Number(values.stock);
  if (values.stock === "" || values.stock === null || Number.isNaN(stockNum) || stockNum < 0 || !Number.isInteger(stockNum)) {
    errors.stock = "Stock must be a whole number (0 or greater).";
  }

  if (!values.farmerName || values.farmerName.trim().length < 2) {
    errors.farmerName = "Farmer name is required.";
  }

  if (!values.farmName || values.farmName.trim().length < 2) {
    errors.farmName = "Farm name is required.";
  }

  if (!values.location || values.location.trim().length < 2) {
    errors.location = "Location (city/region) is required.";
  }

  if (!values.harvestDate || !/^\d{4}-\d{2}-\d{2}$/.test(values.harvestDate)) {
    errors.harvestDate = "Enter a valid harvest date (YYYY-MM-DD).";
  }

  if (!values.description || values.description.trim().length < 15) {
    errors.description = "Description should be at least 15 characters (or use AI Assist).";
  }

  return errors;
}
