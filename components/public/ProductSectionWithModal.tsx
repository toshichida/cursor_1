"use client";

import { useState } from "react";
import { ProductCard } from "@/components/public/ProductCard";
import { ProductModal } from "@/components/public/ProductModal";
import type { Product } from "@/lib/types";

interface ProductSectionWithModalProps {
  products: Product[];
  title: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function ProductSectionWithModal({
  products,
  title,
  actionLabel,
  actionHref,
  className = "",
}: ProductSectionWithModalProps) {
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className={className}>
      <h2 className="text-2xl font-bold mb-8">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-x-auto pb-4 md:overflow-visible">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onViewProduct={(p) => {
              setModalProduct(p);
              setModalOpen(true);
            }}
          />
        ))}
      </div>
      {actionLabel && actionHref && (
        <div className="text-center mt-8">
          <a
            href={actionHref}
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50"
          >
            {actionLabel}
          </a>
        </div>
      )}
      <ProductModal
        product={modalProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}
