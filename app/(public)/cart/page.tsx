"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCartContext } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartPage() {
  const t = useTranslations("cart");
  const tProduct = useTranslations("product");
  const {
    getItemsWithProducts,
    getTotal,
    updateQuantity,
    removeItem,
    isLoaded,
  } = useCartContext();

  const items = getItemsWithProducts();
  const total = getTotal();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
    }).format(price);

  if (!isLoaded) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        読み込み中...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold mb-6">{t("empty")}</h1>
        <Link href="/products">
          <Button>{tProduct("viewProduct")}</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-8">カート</h1>

      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.productId}
            className="flex gap-4 p-4 border rounded-lg bg-white"
          >
            <div className="w-24 h-24 shrink-0 bg-gray-100 rounded overflow-hidden">
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium truncate">{item.product.name}</h3>
              <p className="text-accent-orange font-semibold">
                {formatPrice(item.product.price)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() =>
                  updateQuantity(item.productId, item.quantity - 1)
                }
              >
                <Minus className="size-4" />
              </Button>
              <span className="w-8 text-center font-medium">
                {item.quantity}
              </span>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() =>
                  updateQuantity(item.productId, item.quantity + 1)
                }
              >
                <Plus className="size-4" />
              </Button>
            </div>
            <div className="text-right">
              <p className="font-semibold">
                {formatPrice(item.product.price * item.quantity)}
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive"
                onClick={() => removeItem(item.productId)}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-medium">{t("total")}</span>
          <span className="text-xl font-bold text-accent-orange">
            {formatPrice(total)}
          </span>
        </div>
        <Link href="/checkout">
          <Button className="w-full" size="lg">
            {t("checkout")}
          </Button>
        </Link>
      </div>
    </div>
  );
}
