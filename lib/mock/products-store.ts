"use client";

import type { Product } from "@/lib/types";
import { products as initialProducts } from "./products";

const STORAGE_KEY = "admin_products";

function loadProducts(): Product[] {
  if (typeof window === "undefined") return initialProducts;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return initialProducts;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : initialProducts;
  } catch {
    return initialProducts;
  }
}

function saveProducts(products: Product[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function getProducts(): Product[] {
  return loadProducts();
}

export function saveProduct(product: Product) {
  const products = loadProducts();
  const index = products.findIndex((p) => p.id === product.id);
  if (index >= 0) {
    products[index] = { ...product, updatedAt: new Date().toISOString() };
  } else {
    products.push({
      ...product,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
  saveProducts(products);
  return products;
}

export function deleteProduct(id: string) {
  const products = loadProducts().filter((p) => p.id !== id);
  saveProducts(products);
  return products;
}

export function reorderProducts(orderedIds: string[]) {
  const products = loadProducts();
  const byId = new Map(products.map((p) => [p.id, p]));
  const reordered = orderedIds
    .map((id, i) => {
      const p = byId.get(id);
      return p ? { ...p, displayOrder: i } : null;
    })
    .filter((p): p is Product => p !== null);
  saveProducts(reordered);
  return reordered;
}
