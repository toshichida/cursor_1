import Link from "next/link";
import { DashboardSummary } from "@/components/admin/DashboardSummary";
import { Button } from "@/components/ui/button";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">ダッシュボード</h1>
      <DashboardSummary />
      <div className="mt-8">
        <Link href="/admin/products">
          <Button>商品管理</Button>
        </Link>
      </div>
    </div>
  );
}
