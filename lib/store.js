import fs from "fs";
import path from "path";
import os from "os";
import { INITIAL_PRODUCE, INITIAL_ORDERS, CATEGORY_IMAGES } from "./seedData";

const STORE_FILE = path.join(os.tmpdir(), "farmconnect-ai-store.json");

function getMemoryStore() {
  if (!globalThis.__farmConnectStore) {
    globalThis.__farmConnectStore = loadInitialStore();
  }
  return globalThis.__farmConnectStore;
}

function loadInitialStore() {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.produce) && Array.isArray(parsed.orders)) {
        return parsed;
      }
    }
  } catch {
    // Ignore disk read errors and fall back to seed data
  }

  return {
    produce: structuredClone(INITIAL_PRODUCE),
    orders: structuredClone(INITIAL_ORDERS),
  };
}

function persistStore(store) {
  globalThis.__farmConnectStore = store;
  try {
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch {
    // Non-fatal in read-only serverless environments
  }
}

export function listProduce({ search = "", category = "All", organicOnly = false } = {}) {
  const store = getMemoryStore();
  const q = search.trim().toLowerCase();

  return store.produce
    .filter((item) => {
      if (category && category !== "All" && item.category !== category) {
        return false;
      }
      if (organicOnly && !item.isOrganic) {
        return false;
      }
      if (q) {
        const haystack = `${item.name} ${item.farmName} ${item.farmerName} ${item.location} ${item.description}`.toLowerCase();
        return haystack.includes(q);
      }
      return true;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function getProduceById(id) {
  const store = getMemoryStore();
  return store.produce.find((item) => item.id === id) || null;
}

export function createProduce(payload) {
  const store = getMemoryStore();
  const slug = String(payload.name || "produce")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 24);

  const newItem = {
    id: `prod-${slug || "item"}-${Date.now().toString(36)}`,
    name: String(payload.name).trim(),
    category: payload.category,
    price: Number(Number(payload.price).toFixed(2)),
    unit: payload.unit,
    stock: Math.max(0, Math.round(Number(payload.stock))),
    farmerName: String(payload.farmerName).trim(),
    farmName: String(payload.farmName).trim(),
    location: String(payload.location).trim(),
    harvestDate: payload.harvestDate,
    isOrganic: Boolean(payload.isOrganic),
    aiAssisted: Boolean(payload.aiAssisted),
    description: String(payload.description).trim(),
    storageTip: String(payload.storageTip || "Store in a cool, dry place away from direct sunlight.").trim(),
    image: payload.image || CATEGORY_IMAGES[payload.category] || "/images/vegetables.svg",
    createdAt: new Date().toISOString(),
  };

  const nextStore = {
    ...store,
    produce: [newItem, ...store.produce],
  };
  persistStore(nextStore);
  return newItem;
}

export function updateProduce(id, updates) {
  const store = getMemoryStore();
  const index = store.produce.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const current = store.produce[index];
  const updated = {
    ...current,
    ...(updates.name !== undefined ? { name: String(updates.name).trim() } : {}),
    ...(updates.category !== undefined ? { category: updates.category } : {}),
    ...(updates.price !== undefined ? { price: Number(Number(updates.price).toFixed(2)) } : {}),
    ...(updates.unit !== undefined ? { unit: updates.unit } : {}),
    ...(updates.stock !== undefined ? { stock: Math.max(0, Math.round(Number(updates.stock))) } : {}),
    ...(updates.farmerName !== undefined ? { farmerName: String(updates.farmerName).trim() } : {}),
    ...(updates.farmName !== undefined ? { farmName: String(updates.farmName).trim() } : {}),
    ...(updates.location !== undefined ? { location: String(updates.location).trim() } : {}),
    ...(updates.harvestDate !== undefined ? { harvestDate: updates.harvestDate } : {}),
    ...(updates.isOrganic !== undefined ? { isOrganic: Boolean(updates.isOrganic) } : {}),
    ...(updates.aiAssisted !== undefined ? { aiAssisted: Boolean(updates.aiAssisted) } : {}),
    ...(updates.description !== undefined ? { description: String(updates.description).trim() } : {}),
    ...(updates.storageTip !== undefined ? { storageTip: String(updates.storageTip).trim() } : {}),
    image:
      updates.image ||
      (updates.category && updates.category !== current.category
        ? CATEGORY_IMAGES[updates.category] || current.image
        : current.image),
  };

  const nextProduce = store.produce.map((item) => (item.id === id ? updated : item));
  persistStore({ ...store, produce: nextProduce });
  return updated;
}

export function deleteProduce(id) {
  const store = getMemoryStore();
  const exists = store.produce.some((item) => item.id === id);
  if (!exists) return false;

  const nextProduce = store.produce.filter((item) => item.id !== id);
  persistStore({ ...store, produce: nextProduce });
  return true;
}

export function listOrders() {
  const store = getMemoryStore();
  return [...store.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function createOrder({ buyerName, buyerEmail, deliveryAddress, deliveryWindow, items }) {
  const store = getMemoryStore();

  // Validate stock and build snapshot items
  const verifiedItems = [];
  for (const cartItem of items) {
    const product = store.produce.find((p) => p.id === cartItem.produceId);
    if (!product) {
      return { error: `Produce item "${cartItem.name || cartItem.produceId}" is no longer available.` };
    }
    const qty = Math.max(1, Math.round(Number(cartItem.quantity)));
    if (product.stock < qty) {
      return {
        error: `Only ${product.stock} ${product.unit}(s) of ${product.name} remain in stock.`,
      };
    }
    verifiedItems.push({
      produceId: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      quantity: qty,
    });
  }

  const totalAmount = Number(
    verifiedItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );

  // Decrement stock immutably
  const nextProduce = store.produce.map((product) => {
    const ordered = verifiedItems.find((i) => i.produceId === product.id);
    if (!ordered) return product;
    return {
      ...product,
      stock: Math.max(0, product.stock - ordered.quantity),
    };
  });

  const newOrder = {
    id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
    buyerName: buyerName.trim(),
    buyerEmail: buyerEmail.trim(),
    deliveryAddress: deliveryAddress.trim(),
    deliveryWindow: deliveryWindow || "Morning Farm Run (8 AM - 12 PM)",
    items: verifiedItems,
    totalAmount,
    status: "Confirmed",
    createdAt: new Date().toISOString(),
  };

  persistStore({
    produce: nextProduce,
    orders: [newOrder, ...store.orders],
  });

  return { order: newOrder, updatedProduce: nextProduce };
}
