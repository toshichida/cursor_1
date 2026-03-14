import Link from "next/link";
import { useTranslations } from "next-intl";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="bg-[var(--color-gray-dark)] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold mb-4">会社情報</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/company" className="hover:text-white transition-colors">
                  {t("company")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  {t("terms")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">ご利用ガイド</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/guide" className="hover:text-white transition-colors">
                  ご利用方法
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-white transition-colors">
                  送料について
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  よくある質問
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">カテゴリ</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/products?category=food" className="hover:text-white transition-colors">
                  食べ物
                </Link>
              </li>
              <li>
                <Link href="/products?category=goods" className="hover:text-white transition-colors">
                  雑貨
                </Link>
              </li>
              <li>
                <Link href="/products?category=drinks" className="hover:text-white transition-colors">
                  飲み物
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">SNS</h3>
            <div className="flex gap-4">
              <Link href="#" className="hover:opacity-80 transition-opacity">
                <Facebook className="size-6" />
              </Link>
              <Link href="#" className="hover:opacity-80 transition-opacity">
                <Instagram className="size-6" />
              </Link>
              <Link href="#" className="hover:opacity-80 transition-opacity">
                <Twitter className="size-6" />
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-sm text-gray-400">
          {t("copyright")}
        </div>
      </div>
    </footer>
  );
}
