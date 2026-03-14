# モックアップ実装計画（タスクリスト）

本ドキュメントは、`docs/` 内の各種ドキュメントに基づく実装タスクをフェーズ別・チェックリスト形式で整理したものです。  
Cursor Agent が各フェーズを実行する際は、**参照ドキュメント** を必ず確認してください。

---

## フェーズ 0: プロジェクト初期化

**参照ドキュメント:**
- [docs/technical/technical-spec.md](technical/technical-spec.md) … 技術スタック、開発コマンド
- [docs/repository/structure.md](repository/structure.md) … ディレクトリ構成、命名規則

### タスク

- [x] Next.js (App Router) + TypeScript でプロジェクトを初期化
- [x] Tailwind CSS を導入・設定
- [x] shadcn/ui を初期化（`npx shadcn@latest init`）
- [x] 必要な shadcn/ui コンポーネントを追加（button, card, dialog, input, select, dropdown-menu 等）
- [x] `docs/repository/structure.md` に従い、`app/`, `components/`, `lib/`, `hooks/`, `messages/`, `public/` のディレクトリを作成
- [x] `npm run dev` で開発サーバーが起動することを確認

---

## フェーズ 1: 基盤・共通基盤

**参照ドキュメント:**
- [docs/technical/technical-spec.md](technical/technical-spec.md) … モックデータ配置、データフロー
- [docs/design/design-spec.md](design/design-spec.md) … カラーパレット、タイポグラフィ、コンポーネントスタイル
- [docs/repository/structure.md](repository/structure.md) … lib/, components/ の配置
- [docs/design/functional-design.md](design/functional-design.md) … データモデル（型定義）

### タスク

- [x] `lib/types.ts` に Product, Category, CartItem, Cart, Order 等の型定義を作成（functional-design.md のデータモデルを参照）
- [x] `lib/mock/categories.ts` にダミーカテゴリーデータを作成（食べ物、雑貨、飲み物等）
- [x] `lib/mock/products.ts` にダミー商品データを作成（ダミー画像URL使用）
- [x] `lib/mock/index.ts` でモックデータをエクスポート
- [x] `tailwind.config.ts` にデザイン設計書のカラーパレット（オレンジ、ベージュ、ダークブラウン等）を CSS 変数または extend で追加
- [x] フォント（Noto Sans JP 等）を Google Fonts から導入
- [x] `messages/ja.json` と `messages/en.json` の雛形を作成（機能設計書の翻訳キー一覧を参照）
- [x] next-intl を導入し、多言語の基本設定を行う

---

## フェーズ 2: 公開ページ - レイアウト・トップ

**参照ドキュメント:**
- [docs/requirements/requirements.md](requirements/requirements.md) … 公開ページ要件
- [docs/design/design-spec.md](design/design-spec.md) … ワイヤーフレーム、セクション構成、カラーパレット
- [docs/design/functional-design.md](design/functional-design.md) … 画面遷移、機能仕様
- [docs/repository/structure.md](repository/structure.md) … コンポーネント配置

### タスク

- [x] `app/(public)/layout.tsx` を作成（公開用レイアウト）
- [x] `components/layout/TopBar.tsx` を作成（薄いピンク背景、お知らせ、カート/ログイン/新規登録）
- [x] `components/layout/Header.tsx` を作成（ロゴ、検索バー、ナビゲーション）
- [x] `components/layout/Footer.tsx` を作成（会社概要、特定商取引法、プライバシー、お問い合わせ、SNS、著作権）
- [x] `components/layout/LanguageSwitcher.tsx` を作成（日本語/英語切り替え）
- [x] `components/public/HeroCarousel.tsx` を作成（ヒーローカルーセル、左右矢印、ドット）
- [x] CTA・決済ロゴセクション（「公式オンラインストア」ボタン、Visa/Mastercard 等）を実装
- [x] 商品紹介セクション（説明文、もっと見る、画像）を実装
- [x] ブランド紹介セクション（ライトグリーン背景）を実装
- [x] お知らせセクション（ダークブラウン背景、ニュース/ブログ/キャンペーンリンク）を実装
- [x] `app/(public)/page.tsx` にトップページの全セクションを組み立てる（デザイン設計書のワイヤーフレーム順序に従う）

---

## フェーズ 3: 公開ページ - 商品一覧・モーダル・カート

**参照ドキュメント:**
- [docs/design/functional-design.md](design/functional-design.md) … 商品一覧、商品モーダル、カートの機能仕様
- [docs/design/design-spec.md](design/design-spec.md) … 商品カード、モーダル、カルーセルのスタイル
- [docs/repository/structure.md](repository/structure.md) … コンポーネント配置

### タスク

- [x] `components/public/CategoryFilter.tsx` を作成（カテゴリーフィルター）
- [x] `components/public/SortSelect.tsx` を作成（おすすめ順、安い順、高い順）
- [x] `components/public/SearchBar.tsx` を作成（キーワード検索）
- [x] `components/public/ProductCard.tsx` を作成（画像、名前、価格、カテゴリー、「商品を見る」）
- [x] 人気商品セクション（ライトベージュ背景、商品カルーセル）を実装
- [x] カテゴリ検索セクション（ダークブラウン背景、アイコン+カテゴリ名）を実装
- [x] 商品一覧セクション（白背景、グリッド）を実装
- [x] `app/(public)/products/page.tsx` を作成（商品一覧専用ページ、カテゴリーフィルター・ソート・検索付き）
- [x] 旬のおすすめセクション（ペールイエロー、カルーセル）を実装
- [x] 新着商品セクション（ダークグレー、カルーセル）を実装
- [x] `components/public/ProductModal.tsx` を作成（画像、名前、説明、価格、カート追加/即購入）
- [x] `hooks/useCart.ts` を作成（カート状態管理）
- [x] `app/(public)/cart/page.tsx` を作成（カート画面、数量変更、削除、合計、決済へ進む）
- [x] 商品カードクリックでモーダル表示、カート追加・即購入が動作することを確認

---

## フェーズ 4: 公開ページ - 決済フロー・認証

**参照ドキュメント:**
- [docs/design/functional-design.md](design/functional-design.md) … 決済フロー、認証の機能仕様
- [docs/requirements/requirements.md](requirements/requirements.md) … 決済手段、クレジットカードのみ
- [docs/design/design-spec.md](design/design-spec.md) … ボタン、フォームのスタイル

### タスク

- [x] `app/(public)/checkout/page.tsx` を作成（決済フロー）
- [x] 決済ステップ1: 配送先入力（氏名、郵便番号、住所、電話番号）
- [x] 決済ステップ2: 注文者情報（氏名、メール、電話、配送先と同一チェック）
- [x] 決済ステップ3: 注文確認（商品サマリー、配送先、合計）
- [x] 決済ステップ4: クレジットカード入力（番号、有効期限、CVC）、注文確定（モック）
- [x] 注文完了（サンクス）ページを実装
- [x] ゲスト/会員の切り替えUIを実装（モックでは簡易）
- [x] `app/(public)/auth/login/page.tsx` を作成（ログイン）
- [x] `app/(public)/auth/register/page.tsx` を作成（会員登録）
- [x] 認証状態はローカルストレージ等で簡易管理。固定ID/パスでログイン成功とする

---

## フェーズ 5: 管理者ページ

**参照ドキュメント:**
- [docs/requirements/requirements.md](requirements/requirements.md) … 管理者ページ要件
- [docs/design/functional-design.md](design/functional-design.md) … 管理者ページの機能仕様
- [docs/technical/technical-spec.md](technical/technical-spec.md) … ルーティング

### タスク

- [x] `app/admin/layout.tsx` を作成（認証チェック、未認証時はログインへ）
- [x] `app/admin/login/page.tsx` を作成（固定ID/パスワードでログイン）
- [x] `app/admin/page.tsx` を作成（ダッシュボード）
- [x] `components/admin/DashboardSummary.tsx` を作成（品目数、販売中/在庫あり/在庫なし/売り切れの件数）
- [x] `app/admin/products/page.tsx` を作成（商品一覧・管理）
- [x] `components/admin/ProductTable.tsx` を作成（画像、名前、価格、カテゴリー、ステータス、編集/削除）
- [x] `components/admin/DraggableProductList.tsx` を作成（ドラッグ&ドロップで表示順変更）
- [x] `app/admin/products/[id]/page.tsx` を作成（商品編集、id=new で新規）
- [x] `components/admin/ProductForm.tsx` を作成（商品名、説明、価格、カテゴリー、ステータス、表示順）
- [x] `components/admin/ImageUpload.tsx` を作成（ファイル選択、プレビュー、モックでは base64 等で保持）
- [x] 削除時に確認ダイアログを表示
- [x] 公開ページから `/admin` へのリンクを配置（ヘッダー等）

---

## フェーズ 6: 多言語・レスポンシブ・仕上げ

**参照ドキュメント:**
- [docs/technical/technical-spec.md](technical/technical-spec.md) … 多言語、レスポンシブ設計
- [docs/design/design-spec.md](design/design-spec.md) … レスポンシブ考慮
- [docs/design/functional-design.md](design/functional-design.md) … 翻訳キー一覧

### タスク

- [x] `messages/ja.json` と `messages/en.json` に全画面の翻訳キーを追加（機能設計書のキー一覧を参照）
- [x] 各コンポーネントで next-intl を使用し、翻訳を適用
- [x] 言語切り替えが動作することを確認
- [x] スマホ: ヘッダーをハンバーガーメニューに、グリッド1列、カルーセルはスワイプ
- [x] タブレット: グリッド2列、ナビは折り返し
- [x] PC: グリッド3〜4列、フルナビ表示
- [x] トップバーをモバイルで非表示または簡略化
- [x] `npm run build` でビルドが成功することを確認
- [x] 全画面の動作確認（公開ページ、管理者ページ、カート、決済フロー）

---

## 参照ドキュメント一覧

| ドキュメント | 主な用途 |
|-------------|----------|
| [docs/requirements/requirements.md](requirements/requirements.md) | 要件の確認、スコープの把握 |
| [docs/technical/technical-spec.md](technical/technical-spec.md) | 技術スタック、アーキテクチャ、レスポンシブ、多言語 |
| [docs/design/design-spec.md](design/design-spec.md) | カラー、タイポグラフィ、ワイヤーフレーム、コンポーネントスタイル |
| [docs/design/functional-design.md](design/functional-design.md) | 画面遷移、機能仕様、データモデル、翻訳キー |
| [docs/repository/structure.md](repository/structure.md) | ディレクトリ構成、命名規則、配置ルール |
