# タスク管理システム

Next.js (App Router) + Supabase + Vercel で作るシンプルなタスク管理 Web アプリです。

## 機能

- メール / パスワードによるユーザー認証（Supabase Auth）
- タスクの作成・削除
- ステータス管理（未着手 / 進行中 / 完了）
- 優先度（低 / 中 / 高）と期限の設定、期限超過の表示
- 行レベルセキュリティ (RLS) により、各ユーザーは自分のタスクのみ閲覧・操作可能

## 技術スタック

| 領域 | 技術 |
| --- | --- |
| フレームワーク | Next.js 16 (App Router, Server Actions) |
| 言語 | TypeScript |
| スタイル | Tailwind CSS v4 |
| DB / 認証 | Supabase (PostgreSQL + Auth) |
| ホスティング | Vercel |

---

## セットアップ手順

### 1. Supabase プロジェクトの作成

1. [supabase.com](https://supabase.com) でプロジェクトを作成
2. **SQL Editor** を開き、[`supabase/schema.sql`](./supabase/schema.sql) の内容を貼り付けて実行
   （tasks テーブル・RLS ポリシー・トリガーが作成されます）
3. **Project Settings > API** から以下を控える
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. 環境変数の設定

`.env.example` をコピーして `.env.local` を作成し、値を設定します。

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. ローカルで起動

```bash
npm install
npm run dev
```

http://localhost:3000 を開き、新規登録 → ログインするとタスク管理画面が表示されます。

> メール確認が有効な場合、Supabase の **Authentication > Providers > Email** で
> "Confirm email" をオフにすると、確認なしですぐログインできます（開発用）。

---

## Vercel へのデプロイ

1. このリポジトリを GitHub にプッシュ
2. [vercel.com](https://vercel.com) で **New Project** から本リポジトリをインポート
3. **Environment Variables** に以下を追加
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. **Deploy** をクリック

または Vercel CLI:

```bash
npm i -g vercel
vercel            # プレビューデプロイ
vercel --prod     # 本番デプロイ
```

### Supabase 側の追加設定（デプロイ後）

**Authentication > URL Configuration** の **Site URL** / **Redirect URLs** に
Vercel の本番 URL（例: `https://your-app.vercel.app`）を追加してください。

---

## ディレクトリ構成

```
src/
  app/
    actions.ts          # タスク CRUD の Server Actions
    page.tsx            # メイン画面（タスク一覧）
    TaskForm.tsx        # タスク作成フォーム
    TaskItem.tsx        # 個別タスク（ステータス変更・削除）
    login/
      page.tsx          # ログイン / 新規登録画面
      actions.ts        # 認証の Server Actions
  lib/
    supabase/
      client.ts         # ブラウザ用 Supabase クライアント
      server.ts         # サーバー用 Supabase クライアント
      middleware.ts     # セッション更新ロジック
    types.ts            # 型定義とラベル
  middleware.ts         # 未認証ユーザーを /login にリダイレクト
supabase/
  schema.sql            # DB スキーマ（Supabase で実行）
```
