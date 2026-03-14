"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { categories } from "@/lib/mock";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ImageUpload } from "./ImageUpload";

const STATUS_OPTIONS: { value: Product["status"]; label: string }[] = [
  { value: "on_sale", label: "販売中" },
  { value: "in_stock", label: "在庫あり" },
  { value: "out_of_stock", label: "在庫なし" },
  { value: "sold_out", label: "売り切れ" },
];

interface ProductFormProps {
  product: Partial<Product>;
  onSubmit: (product: Product) => void;
  onCancel: () => void;
}

export function ProductForm({
  product,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [form, setForm] = useState({
    name: product.name ?? "",
    description: product.description ?? "",
    price: product.price ?? 0,
    categoryId: product.categoryId ?? categories[0].id,
    imageUrl: product.imageUrl ?? "",
    status: (product.status ?? "on_sale") as Product["status"],
    displayOrder: product.displayOrder ?? 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...product,
      ...form,
      id: product.id ?? `prod-${Date.now()}`,
      name: form.name,
      description: form.description,
      price: form.price,
      categoryId: form.categoryId,
      imageUrl: form.imageUrl || "https://placehold.co/400x400",
      status: form.status,
      displayOrder: form.displayOrder,
    } as Product);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <div>
        <Label>商品名</Label>
        <Input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>
      <div>
        <Label>説明</Label>
        <Input
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>
      <div>
        <Label>価格</Label>
        <Input
          type="number"
          value={form.price || ""}
          onChange={(e) =>
            setForm({ ...form, price: parseInt(e.target.value) || 0 })
          }
          required
        />
      </div>
      <div>
        <Label>カテゴリー</Label>
        <Select
          value={form.categoryId}
          onValueChange={(v) => v && setForm({ ...form, categoryId: v })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>ステータス</Label>
        <Select
          value={form.status}
          onValueChange={(v) =>
            v && setForm({ ...form, status: v as Product["status"] })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>表示順</Label>
        <Input
          type="number"
          value={form.displayOrder}
          onChange={(e) =>
            setForm({ ...form, displayOrder: parseInt(e.target.value) || 0 })
          }
        />
      </div>
      <ImageUpload
        value={form.imageUrl}
        onChange={(v) => setForm({ ...form, imageUrl: v })}
      />
      <div className="flex gap-2">
        <Button type="submit">保存</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          キャンセル
        </Button>
      </div>
    </form>
  );
}
