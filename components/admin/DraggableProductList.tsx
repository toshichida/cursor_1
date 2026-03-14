"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { GripVertical } from "lucide-react";

interface DraggableProductListProps {
  products: Product[];
  onReorder: (orderedIds: string[]) => void;
}

export function DraggableProductList({
  products,
  onReorder,
}: DraggableProductListProps) {
  const [items, setItems] = useState(products);
  const [dragged, setDragged] = useState<string | null>(null);

  const handleDragStart = (id: string) => {
    setDragged(id);
  };

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!dragged || dragged === targetId) return;
    const fromIndex = items.findIndex((p) => p.id === dragged);
    const toIndex = items.findIndex((p) => p.id === targetId);
    if (fromIndex < 0 || toIndex < 0) return;
    const newItems = [...items];
    const [removed] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, removed);
    setItems(newItems);
    onReorder(newItems.map((p) => p.id));
  };

  const handleDragEnd = () => {
    setDragged(null);
  };

  return (
    <div className="space-y-2">
      {items.map((product) => (
        <div
          key={product.id}
          draggable
          onDragStart={() => handleDragStart(product.id)}
          onDragOver={(e) => handleDragOver(e, product.id)}
          onDragEnd={handleDragEnd}
          className={`flex items-center gap-2 p-2 border rounded bg-white cursor-move ${
            dragged === product.id ? "opacity-50" : ""
          }`}
        >
          <GripVertical className="size-4 text-gray-400" />
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-10 h-10 object-cover rounded"
          />
          <span className="flex-1 font-medium">{product.name}</span>
          <span className="text-sm text-gray-600">順序: {product.displayOrder}</span>
        </div>
      ))}
    </div>
  );
}
