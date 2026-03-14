"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ProductForm } from "@/components/admin/ProductForm";
import { getProducts, saveProduct } from "@/lib/mock/products-store";
import type { Product } from "@/lib/types";

export default function AdminProductEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const isNew = id === "new";

  const [product, setProduct] = useState<Partial<Product> | null>(
    isNew ? {} : null
  );

  useEffect(() => {
    if (!isNew) {
      const found = getProducts().find((p) => p.id === id);
      setProduct(found ?? null);
    }
  }, [id, isNew]);

  const handleSubmit = (p: Product) => {
    saveProduct(p);
    router.push("/admin/products");
    router.refresh();
  };

  const handleCancel = () => {
    router.push("/admin/products");
  };

  if (!isNew && product === null) {
    return (
      <div>
        <p>商品が見つかりません</p>
        <Link href="/admin/products">一覧に戻る</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        {isNew ? "新規商品" : "商品編集"}
      </h1>
      <ProductForm
        product={product ?? {}}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}
