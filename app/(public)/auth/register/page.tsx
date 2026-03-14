"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const t = useTranslations("nav");
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "auth",
        JSON.stringify({ email, name, loggedIn: true })
      );
    }
    router.push("/");
    router.refresh();
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <h1 className="text-2xl font-bold mb-8">{t("register")}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>氏名</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="山田 太郎"
            required
          />
        </div>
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
        <Button type="submit" className="w-full">
          登録
        </Button>
      </form>
      <p className="mt-4 text-center">
        <Link href="/auth/login" className="text-primary hover:underline">
          {t("login")}
        </Link>
      </p>
    </div>
  );
}
