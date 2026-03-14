"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/lib/mock";
import { categories } from "@/lib/mock";
import { ProductCard } from "@/components/public/ProductCard";
import { ProductModal } from "@/components/public/ProductModal";
import { CategoryFilter } from "@/components/public/CategoryFilter";
import { SortSelect } from "@/components/public/SortSelect";
import { SearchBar } from "@/components/public/SearchBar";
import { useTranslations } from "next-intl";
import type { Product } from "@/lib/types";

export default function ProductsPage() {
  const t = useTranslations("nav");
  const tProduct = useTranslations("product");
  const searchParams = useSearchParams();
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const categoryId = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "recommended";
  const query = searchParams.get("q") || "";

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (categoryId !== "all") {
      result = result.filter((p) => p.categoryId === categoryId);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sort === "priceAsc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "priceDesc") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => a.displayOrder - b.displayOrder);
    }

    return result;
  }, [categoryId, sort, query]);

  const popularProducts = products.slice(0, 6);
  const seasonalProducts = products.slice(2, 8);
  const newProducts = products.slice(4, 10);

  const openModal = (product: Product) => {
    setModalProduct(product);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="bg-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold mb-6">{tProduct("allProducts")}</h1>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <SearchBar placeholder={t("searchPlaceholder")} />
            </div>
            <CategoryFilter />
            <SortSelect />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={openModal}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="text-center text-gray-500 py-12">
              該当する商品がありません
            </p>
          )}
        </div>
      </div>

      {/* 人気商品セクション */}
      <section className="bg-[var(--color-beige-light)] py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">{tProduct("popular")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-x-auto pb-4">
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={openModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 旬のおすすめ */}
      <section className="bg-[var(--color-yellow-pale)] py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">{tProduct("seasonal")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-x-auto pb-4">
            {seasonalProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={openModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 新着商品 */}
      <section className="bg-[var(--color-gray-dark)] py-12 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">{tProduct("newArrivals")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-x-auto pb-4">
            {newProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={openModal}
              />
            ))}
          </div>
        </div>
      </section>

      <ProductModal
        product={modalProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}
