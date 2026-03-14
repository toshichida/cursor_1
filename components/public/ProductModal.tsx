"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCartContext } from "@/components/providers/CartProvider";
import { useState } from "react";

interface ProductModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductModal({
  product,
  open,
  onOpenChange,
}: ProductModalProps) {
  const t = useTranslations("product");
  const router = useRouter();
  const { addItem } = useCartContext();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
    }).format(price);

  const handleAddToCart = () => {
    addItem(product.id, quantity);
    onOpenChange(false);
  };

  const handleBuyNow = () => {
    addItem(product.id, quantity);
    onOpenChange(false);
    router.push("/checkout");
  };

  const isSoldOut = product.status === "sold_out" || product.status === "out_of_stock";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden shrink-0">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-gray-600 text-sm mb-4">{product.description}</p>
            <p className="text-xl font-bold text-accent-orange mb-4">
              {formatPrice(product.price)}
            </p>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm font-medium">数量:</span>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 px-2 py-1 border rounded"
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleAddToCart}
                disabled={isSoldOut}
                className="flex-1"
              >
                {t("addToCart")}
              </Button>
              <Button
                onClick={handleBuyNow}
                disabled={isSoldOut}
                variant="outline"
                className="flex-1"
              >
                {t("buyNow")}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
