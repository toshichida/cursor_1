"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SortOption = "recommended" | "priceAsc" | "priceDesc";

export function SortSelect() {
  const t = useTranslations("sort");
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = (searchParams.get("sort") as SortOption) || "recommended";

  const handleChange = (value: SortOption | null) => {
    const v = value ?? "recommended";
    const params = new URLSearchParams(searchParams.toString());
    if (v === "recommended") {
      params.delete("sort");
    } else {
      params.set("sort", v);
    }
    router.push(`/products?${params.toString()}`);
  };

  return (
    <Select value={current} onValueChange={handleChange}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder={t("recommended")} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="recommended">{t("recommended")}</SelectItem>
        <SelectItem value="priceAsc">{t("priceAsc")}</SelectItem>
        <SelectItem value="priceDesc">{t("priceDesc")}</SelectItem>
      </SelectContent>
    </Select>
  );
}
