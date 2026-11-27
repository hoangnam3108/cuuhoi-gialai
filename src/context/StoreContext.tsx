"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ProvinceKey } from "@/config/agency";
import { getProductById, Product } from "@/data/products";

export type PurchaseMode = "pack" | "unit";

export interface CartItem {
  key: string;
  productId: string;
  purchaseMode: PurchaseMode;
  quantity: number;
  tradeIn: boolean;
}

export interface HydratedCartItem extends CartItem {
  product: Product;
  unitDisplayPrice: number;
  unitOriginalPrice: number;
  tradeInAmountPerItem: number;
  lineSubtotal: number;
  lineTradeIn: number;
  lineTotal: number;
}

export interface SavedOrder {
  orderCode: string;
  createdAt: string;
  customerType: "retail" | "wholesale";
  province: ProvinceKey;
  fullName: string;
  phone: string;
  address: string;
  vehicleModel: string;
  paymentMethod: "cod" | "vietqr";
  subtotal: number;
  tradeInTotal: number;
  grandTotal: number;
  status: string;
  items: {
    name: string;
    modelCode: string;
    purchaseMode: PurchaseMode;
    quantity: number;
    tradeIn: boolean;
    lineTotal: number;
  }[];
}

interface StoreContextValue {
  province: ProvinceKey;
  setProvince: (p: ProvinceKey) => void;
  cart: HydratedCartItem[];
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    productId: string,
    purchaseMode?: PurchaseMode,
    quantity?: number,
    tradeIn?: boolean
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  toggleItemTradeIn: (key: string) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  totals: {
    itemCount: number;
    subtotal: number;
    tradeInTotal: number;
    grandTotal: number;
  };
  savedOrders: SavedOrder[];
  saveOrder: (order: SavedOrder) => void;
  hydrated: boolean;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_PROVINCE = "cuuhoi_province_v1";
const STORAGE_CART = "cuuhoi_cart_v1";
const STORAGE_ORDERS = "cuuhoi_orders_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [province, setProvinceState] = useState<ProvinceKey>("gia-lai");
  const [rawCart, setRawCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [savedOrders, setSavedOrders] = useState<SavedOrder[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedProv = window.localStorage.getItem(STORAGE_PROVINCE);
      if (
        savedProv === "gia-lai" ||
        savedProv === "kon-tum" ||
        savedProv === "phu-yen"
      ) {
        setProvinceState(savedProv);
      }

      const savedCartStr = window.localStorage.getItem(STORAGE_CART);
      if (savedCartStr) {
        const parsed = JSON.parse(savedCartStr);
        if (Array.isArray(parsed)) {
          setRawCart(parsed);
        }
      }

      const savedOrdersStr = window.localStorage.getItem(STORAGE_ORDERS);
      if (savedOrdersStr) {
        const parsed = JSON.parse(savedOrdersStr);
        if (Array.isArray(parsed)) {
          setSavedOrders(parsed);
        }
      }
    } catch {
      // Ignore corrupted storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_PROVINCE, province);
    } catch {
      // Ignore storage quota errors
    }
  }, [province, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_CART, JSON.stringify(rawCart));
    } catch {
      // Ignore storage quota errors
    }
  }, [rawCart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_ORDERS, JSON.stringify(savedOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedOrders, hydrated]);

  const setProvince = (p: ProvinceKey) => {
    setProvinceState(p);
  };

  const addToCart = (
    productId: string,
    purchaseMode: PurchaseMode = "pack",
    quantity = 1,
    tradeIn = false
  ) => {
    const product = getProductById(productId);
    if (!product) return;
    const effectiveMode: PurchaseMode =
      product.categoryType === "lithium" ? "pack" : purchaseMode;
    const key = `${productId}:${effectiveMode}`;

    setRawCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key
            ? {
                ...i,
                quantity: i.quantity + quantity,
                tradeIn: tradeIn || i.tradeIn,
              }
            : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId,
          purchaseMode: effectiveMode,
          quantity,
          tradeIn,
        },
      ];
    });
    setCartOpen(true);
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setRawCart((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setRawCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity } : i))
    );
  };

  const toggleItemTradeIn = (key: string) => {
    setRawCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, tradeIn: !i.tradeIn } : i))
    );
  };

  const removeFromCart = (key: string) => {
    setRawCart((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => {
    setRawCart([]);
  };

  const saveOrder = (order: SavedOrder) => {
    setSavedOrders((prev) => [order, ...prev].slice(0, 30));
  };

  const cart = useMemo<HydratedCartItem[]>(() => {
    const list: HydratedCartItem[] = [];
    for (const item of rawCart) {
      const product = getProductById(item.productId);
      if (!product) continue;
      const isPack = item.purchaseMode === "pack";
      const unitDisplayPrice = isPack ? product.packPrice : product.unitPrice;
      const unitOriginalPrice = isPack
        ? product.packOriginalPrice
        : product.unitOriginalPrice;
      const tradeInAmountPerItem = isPack
        ? product.tradeInPerPack
        : product.tradeInPerUnit;
      const lineSubtotal = unitDisplayPrice * item.quantity;
      const lineTradeIn = item.tradeIn
        ? tradeInAmountPerItem * item.quantity
        : 0;
      const lineTotal = Math.max(0, lineSubtotal - lineTradeIn);

      list.push({
        ...item,
        product,
        unitDisplayPrice,
        unitOriginalPrice,
        tradeInAmountPerItem,
        lineSubtotal,
        lineTradeIn,
        lineTotal,
      });
    }
    return list;
  }, [rawCart]);

  const totals = useMemo(() => {
    return cart.reduce(
      (acc, item) => {
        acc.itemCount += item.quantity;
        acc.subtotal += item.lineSubtotal;
        acc.tradeInTotal += item.lineTradeIn;
        acc.grandTotal += item.lineTotal;
        return acc;
      },
      { itemCount: 0, subtotal: 0, tradeInTotal: 0, grandTotal: 0 }
    );
  }, [cart]);

  return (
    <StoreContext.Provider
      value={{
        province,
        setProvince,
        cart,
        cartOpen,
        openCart: () => setCartOpen(true),
        closeCart: () => setCartOpen(false),
        addToCart,
        updateQuantity,
        toggleItemTradeIn,
        removeFromCart,
        clearCart,
        totals,
        savedOrders,
        saveOrder,
        hydrated,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
