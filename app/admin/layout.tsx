"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

const ADMIN_AUTH_KEY = "admin_auth";
const MOCK_ADMIN_ID = "admin";
const MOCK_ADMIN_PASSWORD = "admin123";

function isAdminAuthenticated() {
  if (typeof window === "undefined") return false;
  try {
    const stored = localStorage.getItem(ADMIN_AUTH_KEY);
    if (!stored) return false;
    const { id } = JSON.parse(stored);
    return id === MOCK_ADMIN_ID;
  } catch {
    return false;
  }
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  useEffect(() => {
    const auth = isAdminAuthenticated();
    setIsAuth(auth);
    if (!auth && !pathname?.includes("/admin/login")) {
      router.replace("/admin/login");
    }
  }, [pathname, router]);

  if (pathname?.includes("/admin/login")) {
    return <div className="min-h-screen bg-gray-50">{children}</div>;
  }

  if (isAuth === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        読み込み中...
      </div>
    );
  }

  if (!isAuth) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <Link href="/admin" className="font-bold">
          管理者
        </Link>
        <div className="flex gap-4">
          <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">
            公開ページへ
          </Link>
          <button
            onClick={() => {
              localStorage.removeItem(ADMIN_AUTH_KEY);
              router.push("/admin/login");
            }}
            className="text-sm text-destructive hover:underline"
          >
            ログアウト
          </button>
        </div>
      </header>
      <main className="p-4">{children}</main>
    </div>
  );
}
