"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MOCK_EMAIL = "user@example.com";
const MOCK_PASSWORD = "password123";

export default function LoginPage() {
  const t = useTranslations("nav");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
      if (typeof window !== "undefined") {
        localStorage.setItem("auth", JSON.stringify({ email, loggedIn: true }));
      }
      router.push("/");
      router.refresh();
    } else {
      setError("メールアドレスまたはパスワードが正しくありません");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <h1 className="text-2xl font-bold mb-8">{t("login")}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>メールアドレス</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@example.com"
            required
          />
        </div>
        <div>
          <Label>パスワード</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>
        {error && <p className="text-destructive text-sm">{error}</p>}
        <Button type="submit" className="w-full">
          {t("login")}
        </Button>
      </form>
      <p className="mt-4 text-sm text-gray-600 text-center">
        モック: {MOCK_EMAIL} / {MOCK_PASSWORD} でログイン
      </p>
      <p className="mt-4 text-center">
        <Link href="/auth/register" className="text-primary hover:underline">
          {t("register")}
        </Link>
      </p>
    </div>
  );
}
