"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = { id: string; name: string; price: number; qty: number };
type CartCtx = {
  items: CartItem[];
  add: (item: Omit<CartItem,"qty">, qty?: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  subtotal: number;
};

const KEY = "printbiz_cart_v1";
const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Laden beim Start
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  // Speichern bei Änderungen
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const add = (p: Omit<CartItem,"qty">, qty=1) =>
    setItems(prev => {
      const i = prev.findIndex(x => x.id === p.id);
      if (i >= 0) { const copy=[...prev]; copy[i].qty += qty; return copy; }
      return [...prev, { ...p, qty }];
    });

  const remove = (id: string) => setItems(prev => prev.filter(x => x.id !== id));
  const clear = () => setItems([]);

  const subtotal = useMemo(() => items.reduce((s,i)=> s + i.price*i.qty, 0), [items]);
  const value = useMemo(() => ({ items, add, remove, clear, subtotal }), [items, subtotal]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(){
  const v = useContext(Ctx);
  if(!v) throw new Error("useCart must be used within CartProvider");
  return v;
}
