"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  id: string;
  siteSlug: string;
  siteName: string;
  image: string;
  ticketType: string;
  price: number;
  quantity: number;
  date: string;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateItem: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  subtotal: number;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "daleel_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setItems(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (incoming: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === incoming.id);
      if (existing) {
        return prev.map((item) => (item.id === incoming.id ? { ...item, quantity: item.quantity + incoming.quantity } : item));
      }
      return [...prev, incoming];
    });
  };

  const updateItem = (id: string, quantity: number) => {
    setItems((prev) => (quantity <= 0 ? prev.filter((item) => item.id !== id) : prev.map((item) => (item.id === id ? { ...item, quantity } : item))));
  };

  const removeItem = (id: string) => setItems((prev) => prev.filter((item) => item.id !== id));
  const clearCart = () => setItems([]);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  return <CartContext.Provider value={{ items, addItem, updateItem, removeItem, subtotal, clearCart }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used in CartProvider");
  return ctx;
}
