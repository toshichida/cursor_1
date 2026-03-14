"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MOCK_ID = "admin";
const MOCK_PASSWORD = "admin123";

export default function AdminLoginPage() {
  const router = useRouter();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (id === MOCK_ID && password === MOCK_PASSWORD) {
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "admin_auth",
          JSON.stringify({ id, loggedIn: true })
        );
      }
      router.push("/admin");
      router.refresh();
    } else {
      setError("IDまたはパスワードが正しくありません");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold mb-8 text-center">管理者ログイン</h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow space-y-4"
        >
          <div>
            <Label>ID</Label>
            <Input
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="admin"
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
            ログイン
          </Button>
        </form>
        <p className="mt-4 text-sm text-gray-600 text-center">
          モック: {MOCK_ID} / {MOCK_PASSWORD}
        </p>
      </div>
    </div>
  );
}
