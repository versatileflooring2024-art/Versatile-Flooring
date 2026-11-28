"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import {
  getCart,
  saveCart,
  addToCart as addToCartStorage,
  removeFromCart as removeFromCartStorage,
  updateQuantity as updateQuantityStorage,
  clearCart as clearCartStorage,
  cartTotal as computeTotal,
  cartCount as computeCount,
  type CartItem,
} from "@/lib/cart";

interface CartContextType {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (slug: string, variantLabel?: string) => void;
  updateQty: (slug: string, quantity: number, variantLabel?: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setItems(getCart());
  }, []);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => {
      const next = addToCartStorage(item);
      return next;
    });
  }, []);

  const removeItem = useCallback((slug: string, variantLabel?: string) => {
    setItems(removeFromCartStorage(slug, variantLabel));
  }, []);

  const updateQty = useCallback((slug: string, quantity: number, variantLabel?: string) => {
    setItems(updateQuantityStorage(slug, quantity, variantLabel));
  }, []);

  const clear = useCallback(() => {
    clearCartStorage();
    setItems([]);
  }, []);

  const count = computeCount(items);
  const total = computeTotal(items);

  return (
    <CartContext.Provider value={{ items, count, total, addItem, removeItem, updateQty, clear, open, setOpen }}>
      {children}
    </CartContext.Provider>
  );
}
