"use client";

import { useMemo } from "react";
import { products } from "@/lib/mock";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function DashboardSummary() {
  const stats = useMemo(() => {
    const total = products.length;
    const onSale = products.filter((p) => p.status === "on_sale").length;
    const inStock = products.filter((p) => p.status === "in_stock").length;
    const outOfStock = products.filter((p) => p.status === "out_of_stock").length;
    const soldOut = products.filter((p) => p.status === "sold_out").length;

    return { total, onSale, inStock, outOfStock, soldOut };
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <h3 className="text-sm font-medium text-gray-600">品目数</h3>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{stats.total}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <h3 className="text-sm font-medium text-gray-600">販売中</h3>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{stats.onSale}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <h3 className="text-sm font-medium text-gray-600">在庫あり</h3>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{stats.inStock}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <h3 className="text-sm font-medium text-gray-600">在庫なし</h3>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{stats.outOfStock}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <h3 className="text-sm font-medium text-gray-600">売り切れ</h3>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{stats.soldOut}</p>
        </CardContent>
      </Card>
    </div>
  );
}
