"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export const PACK_SIZES = [
  "100 ml (Sample)",
  "500 ml",
  "1 kg",
  "5 kg Carboy",
  "25 kg Drum",
] as const;

export type PackSize = (typeof PACK_SIZES)[number];

export interface CartItem {
  id: string | number;
  name: string;
  price: string | number;
  image?: string;
  quantity: number;
  category?: string;
  packSize?: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: any, openCart?: boolean) => void;
  removeFromCart: (id: string | number) => void;
  clearCart: () => void;
  updateQuantity: (id: string | number, delta: number) => void;
  updatePackSize: (id: string | number, packSize: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (product: any, openCart = false) => {
    const packSize = product.packSize || "1 kg";
    const baseId = product.id || product.name;
    const itemKey = `${baseId}::${packSize}`;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === itemKey || item.id === baseId && (item.packSize || "1 kg") === packSize);
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, id: itemKey, packSize, quantity: 1 }];
    });
    if (openCart) setIsCartOpen(true);
  };

  const removeFromCart = (id: string | number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string | number, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const updatePackSize = (id: string | number, packSize: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, packSize } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        clearCart,
        updateQuantity,
        updatePackSize,
        isCartOpen,
        setIsCartOpen,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
