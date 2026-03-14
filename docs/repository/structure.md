# リポジトリ構造定義書

## 1. ルート構成

```
project-root/
├── app/                    # Next.js App Router
├── components/             # 共通・UIコンポーネント
├── lib/                    # ユーティリティ、モックデータ、型定義
├── hooks/                  # カスタムフック
├── messages/               # 多言語リソース (next-intl)
├── public/                 # 静的アセット
├── docs/                   # ドキュメント（本ドキュメント群）
├── .cursor/                 # Cursor 設定（任意）
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 2. 公開ページ用ディレクトリ

### 2.1 app/(public)/

```
app/
├── (public)/               # ルートグループ（公開ページ）
│   ├── layout.tsx          # 公開用レイアウト（ヘッダー、フッター）
│   ├── page.tsx            # トップページ
│   ├── products/
│   │   └── page.tsx        # 商品一覧
│   ├── cart/
│   │   └── page.tsx        # カート
│   ├── checkout/
│   │   └── page.tsx        # 決済フロー
│   └── auth/
│       ├── login/
│       │   └── page.tsx    # ログイン
│       └── register/
│           └── page.tsx    # 会員登録
```

### 2.2 公開ページ用コンポーネント

```
components/
├── public/
│   ├── ProductCard.tsx     # 商品カード
│   ├── ProductModal.tsx     # 商品モーダル
│   ├── CartItem.tsx         # カート内商品
│   ├── CategoryFilter.tsx   # カテゴリーフィルター
│   ├── SortSelect.tsx       # ソート選択
│   ├── SearchBar.tsx        # 検索バー
│   ├── HeroCarousel.tsx     # ヒーローカルーセル
│   └── CheckoutForm.tsx     # 決済フォーム（各ステップ）
```

---

## 3. 管理者ページ用ディレクトリ

### 3.1 app/admin/

```
app/
├── admin/
│   ├── layout.tsx          # 管理者用レイアウト（認証チェック）
│   ├── page.tsx            # ダッシュボード or ログイン
│   ├── login/
│   │   └── page.tsx        # 管理者ログイン（未認証時）
│   └── products/
│       ├── page.tsx        # 商品一覧・管理
│       └── [id]/
│           └── page.tsx    # 商品編集（id=new で新規）
```

### 3.2 管理者ページ用コンポーネント

```
components/
├── admin/
│   ├── AdminHeader.tsx     # 管理者ヘッダー
│   ├── ProductTable.tsx    # 商品管理テーブル
│   ├── ProductForm.tsx     # 商品編集フォーム
│   ├── ImageUpload.tsx     # 画像アップロード
│   ├── DraggableProductList.tsx  # ドラッグ&ドロップ並び替え
│   └── DashboardSummary.tsx     # ダッシュボードサマリー
```

---

## 4. 共通リソース

### 4.1 レイアウト・共通コンポーネント

```
components/
├── layout/
│   ├── Header.tsx          # 公開ページヘッダー
│   ├── Footer.tsx          # フッター
│   ├── TopBar.tsx          # トップバー（お知らせ等）
│   └── LanguageSwitcher.tsx # 言語切り替え
├── ui/                     # shadcn/ui コンポーネント
│   ├── button.tsx
│   ├── card.tsx
│   ├── dialog.tsx
│   ├── input.tsx
│   └── ...
```

### 4.2 lib/

```
lib/
├── mock/
│   ├── products.ts         # ダミー商品データ
│   ├── categories.ts       # ダミーカテゴリーデータ
│   └── index.ts
├── utils.ts                # ユーティリティ関数
├── types.ts                # 共通型定義
└── cart.ts                 # カート関連ロジック（任意）
```

### 4.3 多言語 (messages/)

```
messages/
├── ja.json                 # 日本語
└── en.json                 # 英語
```

### 4.4 フック

```
hooks/
├── useCart.ts              # カート状態管理
├── useProducts.ts          # 商品一覧（フィルター・ソート）
└── useLanguage.ts          # 言語切り替え（next-intl 使用時は不要の可能性）
```

---

## 5. 命名規則

| 種別 | 規則 | 例 |
|------|------|-----|
| ファイル名（コンポーネント） | PascalCase | `ProductCard.tsx` |
| ファイル名（ユーティリティ） | camelCase | `utils.ts` |
| フォルダ名 | kebab-case または lowercase | `product-card/`, `admin/` |
| コンポーネント名 | PascalCase | `ProductCard` |
| 定数 | UPPER_SNAKE_CASE | `MAX_ITEMS` |
| 型・インターフェース | PascalCase | `Product`, `CartItem` |

---

## 6. 配置ルール

### 6.1 新規コンポーネント追加時の判断フロー

```
新規コンポーネントが必要
    │
    ├─ 公開ページ専用？ → components/public/
    ├─ 管理者ページ専用？ → components/admin/
    ├─ レイアウト・全ページ共通？ → components/layout/
    └─ UI部品（ボタン等）？ → components/ui/ または shadcn add
```

### 6.2 新規ページ追加時

- 公開ページ: `app/(public)/` 配下に `page.tsx` を配置
- 管理者ページ: `app/admin/` 配下に配置
- 動的ルート: `[id]` 等のフォルダを使用

### 6.3 モックデータ追加時

- `lib/mock/` に追加し、`index.ts` からエクスポート
- 型定義は `lib/types.ts` に追加
