"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { getFlavor, type FlavorId } from "./products";

export interface CartLine {
  id: FlavorId;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (id: FlavorId, qty?: number) => void;
  setQty: (id: FlavorId, qty: number) => void;
  removeItem: (id: FlavorId) => void;
  clearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 40;
const FLAT_SHIPPING = 6;

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((id: FlavorId, qty = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.id === id);
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, qty: Math.min(12, line.qty + qty) } : line,
        );
      }
      return [...current, { id, qty }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((id: FlavorId, qty: number) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) => (line.id === id ? { ...line, qty: Math.min(12, qty) } : line)),
    );
  }, []);

  const removeItem = useCallback((id: FlavorId) => {
    setLines((current) => current.filter((line) => line.id !== id));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = lines.reduce((sum, line) => sum + getFlavor(line.id).price * line.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
    return {
      lines,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      isOpen,
      openCart,
      closeCart,
      addItem,
      setQty,
      removeItem,
      clearCart,
    };
  }, [lines, isOpen, openCart, closeCart, addItem, setQty, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export { FREE_SHIPPING_THRESHOLD };
