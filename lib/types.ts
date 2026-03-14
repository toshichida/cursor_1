/**
 * 共通型定義（functional-design.md のデータモデルを参照）
 */

export interface Product {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  price: number;
  categoryId: string;
  imageUrl: string;
  status: "on_sale" | "in_stock" | "out_of_stock" | "sold_out";
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  nameEn?: string;
  slug: string;
  displayOrder: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product?: Product;
}

export interface Cart {
  items: CartItem[];
}

export interface ShippingAddress {
  name: string;
  postalCode: string;
  address: string;
  phone: string;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  customerInfo: CustomerInfo;
  totalAmount: number;
  status: "pending" | "completed";
  createdAt: string;
}
