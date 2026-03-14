"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/public/SearchBar";
import { useState } from "react";

const navItems = [
  { key: "products", href: "/products" },
  { key: "categories", href: "/products?category=all" },
  { key: "home", href: "/" },
];

export function Header() {
  const t = useTranslations("nav");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold text-accent-orange shrink-0">
            お土産ストア
          </Link>

          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <SearchBar placeholder={t("searchPlaceholder")} />
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link href="/admin">
              <Button variant="ghost" size="sm">
                管理
              </Button>
            </Link>
            <Link href="/cart">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="size-5" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="ghost" size="icon">
                <User className="size-5" />
              </Button>
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="size-5" />
            </Button>
            <Link href="/cart">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="size-5" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </div>

        {searchOpen && (
          <div className="md:hidden mt-3">
            <SearchBar placeholder={t("searchPlaceholder")} />
          </div>
        )}

        <nav
          className={`md:flex gap-6 mt-4 ${
            mobileMenuOpen ? "flex flex-col" : "hidden"
          }`}
        >
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-gray-700 hover:text-accent-orange transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t(item.key as "products" | "categories" | "home")}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
