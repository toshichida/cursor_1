# 機能設計書

## 1. 画面一覧・遷移図

### 1.1 公開ページ

```mermaid
flowchart TB
    subgraph public [公開ページ]
        Top[トップ/商品一覧]
        Modal[商品モーダル]
        Cart[カート]
        Checkout[決済フロー]
        Login[ログイン/会員登録]
    end
    
    Top -->|商品クリック| Modal
    Modal -->|カートに追加| Cart
    Modal -->|即購入| Checkout
    Top -->|カートアイコン| Cart
    Cart -->|決済へ進む| Checkout
    Top -->|ログイン/登録| Login
    Checkout -->|ゲスト/会員切替| Login
```

### 1.2 管理者ページ

```mermaid
flowchart TB
    subgraph admin [管理者ページ]
        AdminLogin[ログイン]
        Dashboard[ダッシュボード]
        ProductList[商品一覧・管理]
        ProductEdit[商品編集/新規]
    end
    
    AdminLogin -->|認証成功| Dashboard
    Dashboard -->|商品管理| ProductList
    ProductList -->|編集/新規| ProductEdit
    ProductEdit -->|保存| ProductList
```

### 1.3 全体遷移

```mermaid
flowchart LR
    Public[公開ページ]
    Admin[管理者ページ]
    Public -->|/admin へ| Admin
    Admin -->|/ へ| Public
```

---

## 2. 公開ページ機能設計

### 2.1 商品一覧

| 項目 | 内容 |
|------|------|
| 表示要素 | 商品カード（画像、名前、価格、カテゴリー）、カテゴリーフィルター、ソート、検索バー |
| カテゴリーフィルター | 食べ物、雑貨、飲み物等。選択で一覧を絞り込み |
| ソート | おすすめ順（デフォルト）、安い順、高い順。ドロップダウンまたはタブ |
| 検索 | キーワード入力で商品名・説明を検索 |
| アクション | 商品カードクリック → モーダル表示 |
| バリデーション | 検索は空文字許可（全件表示） |

### 2.2 商品モーダル

| 項目 | 内容 |
|------|------|
| 表示要素 | 商品画像、商品名、説明、価格、在庫表示（任意） |
| アクション | 「カートに追加」「今すぐ購入」ボタン、閉じる（×またはオーバーレイクリック） |
| カート追加 | 数量選択（デフォルト1）、追加後トーストまたはメッセージ |
| 即購入 | クリックで決済フローへ遷移（カートに1件追加してから遷移） |
| バリデーション | 在庫切れ時はボタン無効化 |

### 2.3 カート

| 項目 | 内容 |
|------|------|
| 表示要素 | 商品一覧（画像、名前、単価、数量、小計）、合計金額、「決済へ進む」ボタン |
| アクション | 数量変更、削除、決済へ進む |
| 数量変更 | +/- または数値入力。0以下は削除扱い |
| バリデーション | カート空の場合は決済ボタン無効、または空カートメッセージ表示 |

### 2.4 決済フロー

| ステップ | 表示要素 | アクション |
|----------|----------|------------|
| 1. 配送先 | 氏名、郵便番号、住所、電話番号 | 次へ |
| 2. 注文者情報 | 氏名、メール、電話（配送先と同一チェック） | 次へ |
| 3. 注文確認 | 商品サマリー、配送先、合計 | 支払いへ |
| 4. 支払い | クレジットカード入力（番号、有効期限、CVC）、注文確定 | 注文確定（モック） |

| 項目 | 内容 |
|------|------|
| ゲスト/会員 | 会員は配送先・注文者を保存済みから選択可能。ゲストは都度入力 |
| バリデーション | 必須項目の入力チェック、カード番号形式（モックでは簡易） |
| 完了 | 注文完了画面へ遷移（サンクスページ） |

### 2.5 認証

| 項目 | 内容 |
|------|------|
| ログイン | ID（メール）/ パスワード、ログインボタン |
| 会員登録 | メール、パスワード、氏名等。登録後ログイン状態に |
| ゲスト切り替え | 決済フロー内で「ゲストで購入」リンク、またはログイン画面から「ゲストで続ける」 |
| モック | 認証状態はローカルストレージ等で簡易管理。固定ID/パスでログイン成功とする |

---

## 3. 管理者ページ機能設計

### 3.1 ログイン

| 項目 | 内容 |
|------|------|
| 表示要素 | ID、パスワード入力欄、ログインボタン |
| 認証 | 固定のID/パスワードで照合（モック）。一致でダッシュボードへ |
| バリデーション | 未入力時はエラーメッセージ |

### 3.2 ダッシュボード

| 項目 | 内容 |
|------|------|
| 表示要素 | 販売商品数（品目数）、販売中/在庫あり/在庫なし/売り切れの件数、サマリーカード |
| アクション | 商品管理へのリンク |

### 3.3 商品一覧・管理

| 項目 | 内容 |
|------|------|
| 表示要素 | 商品テーブル（画像、名前、価格、カテゴリー、ステータス、表示順）、新規追加ボタン |
| アクション | 編集、削除、表示順のドラッグ&ドロップ並び替え |
| 表示順 | ドラッグ&ドロップで並び替え、保存ボタンで反映 |
| 削除 | 確認ダイアログ後、非表示または論理削除（モック） |

### 3.4 商品編集/新規

| 項目 | 内容 |
|------|------|
| 表示要素 | 商品名、説明、価格、カテゴリー、ステータス、画像アップロード、表示順 |
| 画像アップロード | ファイル選択、プレビュー表示。モックでは選択したファイルを base64 等で保持 |
| ステータス | 販売中/在庫あり/在庫なし/売り切れ から選択 |
| アクション | 保存、キャンセル |

---

## 4. データモデル（モック用）

### 4.1 商品 (Product)

```typescript
interface Product {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  price: number;
  categoryId: string;
  imageUrl: string;
  status: 'on_sale' | 'in_stock' | 'out_of_stock' | 'sold_out';
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}
```

### 4.2 カテゴリー (Category)

```typescript
interface Category {
  id: string;
  name: string;
  nameEn?: string;
  slug: string;
  displayOrder: number;
}
```

### 4.3 カート (Cart)

```typescript
interface CartItem {
  productId: string;
  quantity: number;
  product?: Product; // 表示用
}

interface Cart {
  items: CartItem[];
}
```

### 4.4 注文 (Order) - モック用

```typescript
interface Order {
  id: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  customerInfo: CustomerInfo;
  totalAmount: number;
  status: 'pending' | 'completed';
  createdAt: string;
}

interface ShippingAddress {
  name: string;
  postalCode: string;
  address: string;
  phone: string;
}

interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
}
```

---

## 5. 多言語対応設計

### 5.1 翻訳キー一覧（主要）

| キー | 日本語 | 英語 |
|------|--------|------|
| nav.products | 商品一覧 | Products |
| nav.categories | カテゴリ | Categories |
| nav.cart | カート | Cart |
| nav.login | ログイン | Login |
| nav.register | 新規会員登録 | Register |
| sort.recommended | おすすめ順 | Recommended |
| sort.priceAsc | 安い順 | Price: Low to High |
| sort.priceDesc | 高い順 | Price: High to Low |
| product.addToCart | カートに追加 | Add to Cart |
| product.buyNow | 今すぐ購入 | Buy Now |
| cart.checkout | 決済へ進む | Proceed to Checkout |

### 5.2 切り替えUI配置

- ヘッダー右端、ログイン/カートの近くに「日本語 | English」等の切り替えリンクまたはドロップダウン
- 管理者ページも同様に配置（任意）
