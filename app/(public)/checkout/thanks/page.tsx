import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";

export default async function ThanksPage() {
  const t = await getTranslations("checkout");

  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-bold mb-4">{t("thanks")}</h1>
      <p className="text-gray-600 mb-8">
        ご注文が完了しました。モックのため、メール等の通知は行われません。
      </p>
      <Link href="/products">
        <Button size="lg">商品一覧へ戻る</Button>
      </Link>
    </div>
  );
}
