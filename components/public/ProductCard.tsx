"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
  onViewProduct?: (product: Product) => void;
}

export function ProductCard({ product, onViewProduct }: ProductCardProps) {
  const t = useTranslations("product");

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
    }).format(price);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square relative bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
        <p className="text-accent-orange font-semibold mt-1">
          {formatPrice(product.price)}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        {onViewProduct ? (
          <Button
            className="w-full"
            size="sm"
            onClick={() => onViewProduct(product)}
          >
            {t("viewProduct")}
          </Button>
        ) : (
          <Link href={`/products?highlight=${product.id}`}>
            <Button className="w-full" size="sm">
              {t("viewProduct")}
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
