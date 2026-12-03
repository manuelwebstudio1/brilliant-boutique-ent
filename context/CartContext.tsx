"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CART_STORAGE_KEY } from "@/lib/products";
import { useCatalog } from "./CatalogContext";

export type CartItem = {
  productId: string;
  size?: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  addItem: (productId: string, size?: string) => void;
  removeItem: (productId: string, size?: string) => void;
  setQuantity: (productId: string, size: string | undefined, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function sameLine(a: CartItem, productId: string, size?: string) {
  return a.productId === productId && (a.size || "") === (size || "");
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const { products } = useCatalog();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((productId: string, size?: string) => {
    setItems((current) => {
      const match = current.find((item) => sameLine(item, productId, size));
      if (match) {
        return current.map((item) =>
          sameLine(item, productId, size)
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...current, { productId, size, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: string, size?: string) => {
    setItems((current) => current.filter((item) => !sameLine(item, productId, size)));
  }, []);

  const setQuantity = useCallback(
    (productId: string, size: string | undefined, quantity: number) => {
      setItems((current) => {
        if (quantity <= 0) {
          return current.filter((item) => !sameLine(item, productId, size));
        }
        return current.map((item) =>
          sameLine(item, productId, size) ? { ...item, quantity } : item,
        );
      });
    },
    [],
  );

  const clear = useCallback(() => setItems([]), []);

  const validItems = useMemo(
    () => items.filter((item) => products.some((product) => product.id === item.productId)),
    [items, products],
  );

  const count = useMemo(
    () => validItems.reduce((sum, item) => sum + item.quantity, 0),
    [validItems],
  );

  const value = useMemo(
    () => ({
      items: validItems,
      count,
      addItem,
      removeItem,
      setQuantity,
      clear,
    }),
    [validItems, count, addItem, removeItem, setQuantity, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
