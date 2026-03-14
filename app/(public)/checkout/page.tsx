"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useCartContext } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ShippingAddress, CustomerInfo } from "@/lib/types";

const STEPS = ["shipping", "customer", "confirm", "payment"] as const;

export default function CheckoutPage() {
  const t = useTranslations("checkout");
  const router = useRouter();
  const { getItemsWithProducts, getTotal, clearCart } = useCartContext();
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState<ShippingAddress>({
    name: "",
    postalCode: "",
    address: "",
    phone: "",
  });
  const [customer, setCustomer] = useState<CustomerInfo>({
    name: "",
    email: "",
    phone: "",
  });
  const [sameAsShipping, setSameAsShipping] = useState(false);
  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvc: "",
  });

  const items = getItemsWithProducts();
  const total = getTotal();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
    }).format(price);

  const canProceed = () => {
    if (step === 0) {
      return shipping.name && shipping.postalCode && shipping.address && shipping.phone;
    }
    if (step === 1) {
      return customer.name && customer.email && customer.phone;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && sameAsShipping) {
      setCustomer({
        name: shipping.name,
        email: customer.email,
        phone: shipping.phone,
      });
    }
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    }
  };

  const handlePlaceOrder = () => {
    clearCart();
    router.push("/checkout/thanks");
  };

  if (items.length === 0 && step < STEPS.length - 1) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">カートが空です</h1>
        <Link href="/products">
          <Button>商品を見る</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-2xl font-bold mb-8">決済</h1>

      <div className="flex gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className={`h-2 flex-1 rounded ${
              i <= step ? "bg-primary" : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">{t("shipping")}</h2>
          <div>
            <Label>氏名</Label>
            <Input
              value={shipping.name}
              onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
              placeholder="山田 太郎"
            />
          </div>
          <div>
            <Label>郵便番号</Label>
            <Input
              value={shipping.postalCode}
              onChange={(e) =>
                setShipping({ ...shipping, postalCode: e.target.value })
              }
              placeholder="060-0000"
            />
          </div>
          <div>
            <Label>住所</Label>
            <Input
              value={shipping.address}
              onChange={(e) =>
                setShipping({ ...shipping, address: e.target.value })
              }
              placeholder="北海道札幌市..."
            />
          </div>
          <div>
            <Label>電話番号</Label>
            <Input
              value={shipping.phone}
              onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
              placeholder="090-1234-5678"
            />
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">{t("customer")}</h2>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={sameAsShipping}
              onChange={(e) => setSameAsShipping(e.target.checked)}
            />
            配送先と同一
          </label>
          <div>
            <Label>氏名</Label>
            <Input
              value={sameAsShipping ? shipping.name : customer.name}
              onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              disabled={sameAsShipping}
            />
          </div>
          <div>
            <Label>メール</Label>
            <Input
              type="email"
              value={customer.email}
              onChange={(e) =>
                setCustomer({ ...customer, email: e.target.value })
              }
              placeholder="example@email.com"
            />
          </div>
          <div>
            <Label>電話番号</Label>
            <Input
              value={sameAsShipping ? shipping.phone : customer.phone}
              onChange={(e) =>
                setCustomer({ ...customer, phone: e.target.value })
              }
              disabled={sameAsShipping}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-lg font-semibold">{t("confirm")}</h2>
          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">商品</h3>
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex justify-between text-sm py-1"
              >
                <span>
                  {item.product.name} x {item.quantity}
                </span>
                <span>{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
            <div className="border-t mt-2 pt-2 font-semibold flex justify-between">
              <span>{t("total")}</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">配送先</h3>
            <p>{shipping.name}</p>
            <p>
              〒{shipping.postalCode} {shipping.address}
            </p>
            <p>{shipping.phone}</p>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">{t("payment")}</h2>
          <p className="text-sm text-gray-600">
            クレジットカード（モック - 任意の入力でOK）
          </p>
          <div>
            <Label>カード番号</Label>
            <Input
              value={card.number}
              onChange={(e) => setCard({ ...card, number: e.target.value })}
              placeholder="4242 4242 4242 4242"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>有効期限</Label>
              <Input
                value={card.expiry}
                onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                placeholder="MM/YY"
              />
            </div>
            <div>
              <Label>CVC</Label>
              <Input
                value={card.cvc}
                onChange={(e) => setCard({ ...card, cvc: e.target.value })}
                placeholder="123"
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-4 mt-8">
        {step > 0 ? (
          <Button variant="outline" onClick={() => setStep(step - 1)}>
            {t("back")}
          </Button>
        ) : (
          <Link href="/cart">
            <Button variant="outline">{t("back")}</Button>
          </Link>
        )}
        <div className="flex-1" />
        {step < STEPS.length - 1 ? (
          <Button onClick={handleNext} disabled={!canProceed()}>
            {t("next")}
          </Button>
        ) : (
          <Button onClick={handlePlaceOrder}>{t("placeOrder")}</Button>
        )}
      </div>
    </div>
  );
}
