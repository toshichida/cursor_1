"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ProductTable } from "@/components/admin/ProductTable";
import { DraggableProductList } from "@/components/admin/DraggableProductList";
import { Button } from "@/components/ui/button";
import {
  getProducts,
  deleteProduct,
  reorderProducts,
} from "@/lib/mock/products-store";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showReorder, setShowReorder] = useState(false);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const handleDelete = (id: string) => {
    setProducts(deleteProduct(id));
  };

  const handleReorder = (orderedIds: string[]) => {
    setProducts(reorderProducts(orderedIds));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">商品管理</h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowReorder(!showReorder)}
          >
            表示順を変更
          </Button>
          <Link href="/admin/products/new">
            <Button>新規追加</Button>
          </Link>
        </div>
      </div>

      {showReorder ? (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">ドラッグ&ドロップで並び替え</h2>
          <DraggableProductList products={products} onReorder={handleReorder} />
        </div>
      ) : (
        <ProductTable products={products} onDelete={handleDelete} />
      )}
    </div>
  );
}
