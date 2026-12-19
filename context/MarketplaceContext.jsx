"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const MarketplaceContext = createContext(null);

export function MarketplaceProvider({ children }) {
  const [produce, setProduce] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [role, setRole] = useState("buyer"); // "buyer" | "farmer"
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  // Auto-dismiss toast after 3.5 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Load initial produce and orders from REST API
  const fetchMarketplaceData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [produceRes, ordersRes] = await Promise.all([
        fetch("/api/produce", { cache: "no-store" }),
        fetch("/api/orders", { cache: "no-store" }),
      ]);

      if (!produceRes.ok) {
        throw new Error("Could not load fresh produce listings.");
      }

      const produceData = await produceRes.json();
      setProduce(produceData.items || []);

      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(ordersData.orders || []);
      }
    } catch (err) {
      setError(err.message || "Network error while loading marketplace.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMarketplaceData();
  }, [fetchMarketplaceData]);

  // Hydrate cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("farmconnect_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("farmconnect_cart", JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  // Immutable cart operations
  const addToCart = useCallback(
    (item, quantity = 1) => {
      if (!item || item.stock <= 0) {
        showToast("This item is currently out of stock.", "error");
        return;
      }

      setCart((prevCart) => {
        const existing = prevCart.find((c) => c.produceId === item.id);
        if (existing) {
          const nextQty = Math.min(item.stock, existing.quantity + quantity);
          return prevCart.map((c) =>
            c.produceId === item.id ? { ...c, quantity: nextQty, stock: item.stock } : c
          );
        }
        return [
          ...prevCart,
          {
            produceId: item.id,
            name: item.name,
            price: item.price,
            unit: item.unit,
            image: item.image,
            farmName: item.farmName,
            stock: item.stock,
            quantity: Math.min(item.stock, quantity),
          },
        ];
      });
      showToast(`Added ${item.name} to your basket.`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((produceId, nextQuantity) => {
    setCart((prevCart) => {
      if (nextQuantity <= 0) {
        return prevCart.filter((c) => c.produceId !== produceId);
      }
      return prevCart.map((c) =>
        c.produceId === produceId
          ? { ...c, quantity: Math.min(c.stock || 999, nextQuantity) }
          : c
      );
    });
  }, []);

  const removeFromCart = useCallback((produceId) => {
    setCart((prevCart) => prevCart.filter((c) => c.produceId !== produceId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // CRUD actions backed by REST API
  const createListing = useCallback(
    async (payload) => {
      const response = await fetch("/api/produce", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        return { ok: false, error: data.error, fieldErrors: data.fieldErrors };
      }

      setProduce((prev) => [data.item, ...prev]);
      showToast(`Listed "${data.item.name}" on the marketplace!`);
      return { ok: true, item: data.item };
    },
    [showToast]
  );

  const updateListing = useCallback(
    async (id, updates) => {
      const response = await fetch(`/api/produce/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = await response.json();
      if (!response.ok) {
        return { ok: false, error: data.error, fieldErrors: data.fieldErrors };
      }

      setProduce((prev) => prev.map((item) => (item.id === id ? data.item : item)));
      showToast(`Updated "${data.item.name}".`);
      return { ok: true, item: data.item };
    },
    [showToast]
  );

  const deleteListing = useCallback(
    async (id) => {
      const response = await fetch(`/api/produce/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) {
        showToast(data.error || "Failed to delete listing.", "error");
        return { ok: false, error: data.error };
      }

      setProduce((prev) => prev.filter((item) => item.id !== id));
      setCart((prev) => prev.filter((c) => c.produceId !== id));
      showToast("Listing deleted.");
      return { ok: true };
    },
    [showToast]
  );

  const placeOrder = useCallback(
    async (checkoutDetails) => {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...checkoutDetails,
          items: cart.map((c) => ({
            produceId: c.produceId,
            name: c.name,
            quantity: c.quantity,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        return { ok: false, error: data.error || "Could not place order." };
      }

      setOrders((prev) => [data.order, ...prev]);
      if (Array.isArray(data.updatedProduce)) {
        setProduce(data.updatedProduce);
      }
      setCart([]);
      showToast("Order confirmed! Farmers have been notified.");
      return { ok: true, order: data.order };
    },
    [cart, showToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => Number(cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)),
    [cart]
  );

  const value = useMemo(
    () => ({
      produce,
      orders,
      cart,
      cartCount,
      cartSubtotal,
      role,
      setRole,
      isLoading,
      error,
      toast,
      dismissToast,
      retryFetch: fetchMarketplaceData,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      createListing,
      updateListing,
      deleteListing,
      placeOrder,
    }),
    [
      produce,
      orders,
      cart,
      cartCount,
      cartSubtotal,
      role,
      isLoading,
      error,
      toast,
      dismissToast,
      fetchMarketplaceData,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      createListing,
      updateListing,
      deleteListing,
      placeOrder,
    ]
  );

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error("useMarketplace must be used inside a MarketplaceProvider.");
  }
  return ctx;
}
