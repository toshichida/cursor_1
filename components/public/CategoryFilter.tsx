"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/lib/mock";

export function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("category") || "all";

  const setCategory = (categoryId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (categoryId === "all") {
      params.delete("category");
    } else {
      params.set("category", categoryId);
    }
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => setCategory("all")}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          current === "all"
            ? "bg-primary text-primary-foreground"
            : "bg-gray-100 hover:bg-gray-200"
        }`}
      >
        すべて
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setCategory(cat.id)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            current === cat.id
              ? "bg-primary text-primary-foreground"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
