# 技術仕様書

## 1. 技術スタック

| 項目 | 技術 | 備考 |
|------|------|------|
| フレームワーク | Next.js (App Router) | 14.x 以降推奨 |
| 言語 | TypeScript | 厳格モード推奨 |
| スタイリング | Tailwind CSS | v4 または v3 |
| UIコンポーネント | shadcn/ui | Radix UI ベース、カスタマイズ可能 |
| 状態管理 | React Context / Zustand 等 | モック規模に応じて選択 |
| パッケージマネージャ | npm / pnpm / yarn | プロジェクトで統一 |

### shadcn/ui の導入

- `npx shadcn@latest init` で初期化
- 必要なコンポーネントを `npx shadcn@latest add button` 等で追加
- カスタマイズは `tailwind.config` および `components.json` で制御

---

## 2. アーキテクチャ

### 2.1 ルーティング

```
app/
├── (public)/           # 公開ページ（ルートグループ）
│   ├── page.tsx        # トップ
│   ├── products/      # 商品一覧
│   ├── cart/          # カート
│   ├── checkout/      # 決済フロー
│   └── layout.tsx     # 公開用レイアウト
├── admin/             # 管理者ページ
│   ├── page.tsx       # ログイン or ダッシュボード
│   ├── products/      # 商品管理
│   └── layout.tsx     # 管理者用レイアウト
└── layout.tsx         # ルートレイアウト
```

### 2.2 コンポーネント分割方針

- **共通**: ヘッダー、フッター、ボタン、カード、モーダル等
- **公開ページ**: 商品カード、商品モーダル、カート一覧、決済フォーム等
- **管理者ページ**: 商品管理テーブル、ドラッグ&ドロップ並び替え、画像アップロード等

### 2.3 データフロー

- モックデータは `lib/` または `data/` 配下の JSON/TS で定義
- クライアント状態は React Context または Zustand で管理
- サーバーコンポーネントで初期データ取得、クライアントでインタラクション

---

## 3. ディレクトリ構成

概要のみ記載。詳細は [リポジトリ構造定義書](../repository/structure.md) を参照。

```text
app/          # ページ・ルート
components/   # 共通・UIコンポーネント
lib/          # ユーティリティ、モックデータ
hooks/        # カスタムフック
i18n/         # 多言語リソース
```

---

## 4. レスポンシブ設計

| ブレークポイント | 幅 | 用途 |
|-----------------|-----|------|
| sm | 640px | スマホ |
| md | 768px | タブレット |
| lg | 1024px | デスクトップ |
| xl | 1280px | 大画面 |

- モバイルファーストで設計
- グリッドは `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` 等で段階的に表示
- カルーセル・ナビゲーションはモバイルでハンバーガーメニュー等に切り替え

---

## 5. 多言語実装

| 項目 | 内容 |
|------|------|
| ライブラリ | next-intl または next-i18next |
| 対応言語 | 日本語（ja）、英語（en） |
| 配置 | `messages/ja.json`, `messages/en.json` または `i18n/` 配下 |
| 切り替え | ヘッダー等に言語切り替えUIを配置 |

---

## 6. モックデータ

| 項目 | 内容 |
|------|------|
| 配置 | `lib/mock/` または `data/` |
| 形式 | TypeScript の型定義 + 定数オブジェクト |
| 内容 | 商品、カテゴリー、ダミー画像URL |
| 画像 | プレースホルダー（Placeholder.com / Unsplash 等）またはローカル assets |

---

## 7. 開発・ビルド

| コマンド | 用途 |
|----------|------|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | 本番ビルド |
| `npm run start` | 本番サーバー起動 |
| `npm run lint` | ESLint 実行 |

環境変数はモックのため必須項目なし。必要に応じて `NEXT_PUBLIC_*` で公開用設定を追加。
