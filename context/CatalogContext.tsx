"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  CATALOG_STORAGE_KEY,
  defaultProducts,
  type Product,
  type ProductOverride,
} from "@/lib/products";

type CatalogContextValue = {
  products: Product[];
  getBySlug: (slug: string) => Product | undefined;
  updateProduct: (id: string, patch: ProductOverride) => void;
  resetCatalog: () => void;
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

function applyOverrides(
  products: Product[],
  overrides: Record<string, ProductOverride>,
) {
  return products.map((product) => {
    const patch = overrides[product.id];
    return patch ? { ...product, ...patch } : product;
  });
}

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [overrides, setOverrides] = useState<Record<string, ProductOverride>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
      if (raw) setOverrides(JSON.parse(raw));
    } catch {
      setOverrides({});
    }
  }, []);

  const products = useMemo(
    () => applyOverrides(defaultProducts, overrides),
    [overrides],
  );

  const updateProduct = useCallback((id: string, patch: ProductOverride) => {
    setOverrides((current) => {
      const next = {
        ...current,
        [id]: { ...current[id], ...patch },
      };
      localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const resetCatalog = useCallback(() => {
    localStorage.removeItem(CATALOG_STORAGE_KEY);
    setOverrides({});
  }, []);

  const getBySlug = useCallback(
    (slug: string) => products.find((item) => item.slug === slug),
    [products],
  );

  const value = useMemo(
    () => ({ products, getBySlug, updateProduct, resetCatalog }),
    [products, getBySlug, updateProduct, resetCatalog],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used within CatalogProvider");
  return ctx;
}
