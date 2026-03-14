import Link from "next/link";
import { useTranslations } from "next-intl";
import { ShoppingCart, User } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function TopBar() {
  const t = useTranslations("nav");

  return (
    <div className="bg-[var(--color-pink-pale)] border-b border-gray-200 hidden md:block">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between text-sm">
        <Link href="/" className="hover:text-accent-orange transition-colors">
          {t("news")}
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="flex items-center gap-1 hover:text-accent-orange transition-colors"
          >
            <ShoppingCart className="size-4" />
            {t("cart")}
          </Link>
          <Link
            href="/auth/login"
            className="flex items-center gap-1 hover:text-accent-orange transition-colors"
          >
            <User className="size-4" />
            {t("login")}
          </Link>
          <Link
            href="/auth/register"
            className="hover:text-accent-orange transition-colors"
          >
            {t("register")}
          </Link>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}
