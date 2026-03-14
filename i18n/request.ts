import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

export const locales = ["ja", "en"] as const;
export const defaultLocale = "ja" as const;

export default getRequestConfig(async () => {
  const store = await cookies();
  const locale = (store.get("locale")?.value as "ja" | "en") || defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
