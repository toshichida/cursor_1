import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HeroCarousel } from "@/components/public/HeroCarousel";
import { ProductSectionWithModal } from "@/components/public/ProductSectionWithModal";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/lib/mock";

export default async function HomePage() {
  const t = await getTranslations("nav");
  const tProduct = await getTranslations("product");

  const popularProducts = products.slice(0, 6);
  const seasonalProducts = products.slice(2, 8);
  const newProducts = products.slice(4, 10);

  return (
    <div>
      {/* 1. ヒーローカルーセル */}
      <HeroCarousel />

      {/* 2. CTA・決済ロゴ */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4 text-center">
          <Link href="/products">
            <Button size="lg" className="mb-8">
              {t("officialStore")}
            </Button>
          </Link>
          <div className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>JCB</span>
            <span>Amex</span>
            <span>PayPal</span>
          </div>
        </div>
      </section>

      {/* 3. 商品紹介 */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-4">北海道のお土産</h2>
            <p className="text-gray-600 mb-6">
              北海道の厳選された特産品を全国にお届けします。白い恋人、六花亭、メロンジャムなど、定番から旬の商品まで幅広く取り揃えております。
            </p>
            <Link href="/products">
              <Button variant="outline">詳しくはこちら</Button>
            </Link>
          </div>
          <div className="flex-1">
            <img
              src="https://placehold.co/600x400/F5F0E8/3D2C29?text=商品画像"
              alt="商品紹介"
              className="w-full rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* 4. ブランド紹介 */}
      <section className="bg-[var(--color-green-light)] py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-4">ブランド紹介</h2>
            <p className="text-gray-700 mb-6">
              私たちは北海道の厳選された生産者と直接取引し、品質を保証した商品のみをお届けしています。地元の味と伝統を全国にお届けします。
            </p>
          </div>
          <div className="flex-1">
            <img
              src="https://placehold.co/500x350/E8F0E8/3D2C29?text=パンフレット"
              alt="ブランド"
              className="w-full rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* 5. 人気商品 */}
      <section className="bg-[var(--color-beige-light)] py-12">
        <div className="container mx-auto px-4">
          <ProductSectionWithModal
            products={popularProducts}
            title={tProduct("popular")}
            actionLabel="もっと見る"
            actionHref="/products"
          />
        </div>
      </section>

      {/* 6. カテゴリ検索 */}
      <section className="bg-[var(--color-brown-dark)] py-12 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">
            {tProduct("categorySearch")}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <div className="size-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                  🛍️
                </div>
                <span className="text-sm font-medium">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 商品一覧 */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <ProductSectionWithModal
            products={products.slice(0, 8)}
            title={tProduct("allProducts")}
            actionLabel="商品一覧へ"
            actionHref="/products"
          />
        </div>
      </section>

      {/* 8. 旬のおすすめ */}
      <section className="bg-[var(--color-yellow-pale)] py-12">
        <div className="container mx-auto px-4">
          <ProductSectionWithModal
            products={seasonalProducts}
            title={tProduct("seasonal")}
            actionLabel="詳細を見る"
            actionHref="/products"
          />
        </div>
      </section>

      {/* 9. 新着商品 */}
      <section className="bg-[var(--color-gray-dark)] py-12 text-white">
        <div className="container mx-auto px-4">
          <ProductSectionWithModal
            products={newProducts}
            title={tProduct("newArrivals")}
            className="text-white"
          />
          <div className="flex justify-center gap-2 mt-6">
            <span className="size-2 rounded-full bg-white" />
            <span className="size-2 rounded-full bg-white/50" />
            <span className="size-2 rounded-full bg-white/50" />
          </div>
        </div>
      </section>

      {/* 10. お知らせ */}
      <section className="bg-[var(--color-brown-dark)] py-12 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">{t("news")}</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/news" className="hover:underline">
              ニュース
            </Link>
            <Link href="/blog" className="hover:underline">
              ブログ
            </Link>
            <Link href="/campaign" className="hover:underline">
              キャンペーン
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
