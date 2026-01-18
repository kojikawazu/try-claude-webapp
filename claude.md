# Claude Code プロジェクト設定

## プロジェクト概要

技術書レビューサイト「TechBook Review」の開発プロジェクト。
Next.js 14 / TypeScript / TailwindCSSを使用。

## コーディング規約

### TypeScript
- 厳格な型定義を使用する
- `any`型の使用は避ける
- 型定義は`src/types/index.ts`に集約する

### React / Next.js
- App Routerを使用
- Server Componentsをデフォルトとし、必要な場合のみ`'use client'`を使用
- コンポーネントは関数コンポーネントで記述

### スタイリング
- TailwindCSSのユーティリティクラスを使用
- カスタムCSSは最小限に抑える
- レスポンシブデザインを考慮（mobile-first）

### ファイル命名規則
- コンポーネント: PascalCase（例: `BookCard.tsx`）
- フック: camelCase + use prefix（例: `useAuth.ts`）
- ユーティリティ: camelCase（例: `storage.ts`）

## ディレクトリ構成

```
src/
├── app/          # ページ（App Router）
├── components/   # UIコンポーネント
├── hooks/        # カスタムフック
├── lib/          # ユーティリティ関数
├── types/        # 型定義
└── data/         # モックデータ
```

## 重要なファイル

- `docs/requirements.md` - 要件定義書
- `docs/architecture.md` - アーキテクチャ設計書
- `src/types/index.ts` - 型定義
- `src/lib/storage.ts` - ローカルストレージ操作

## コマンド

```bash
npm run dev      # 開発サーバー起動
npm run build    # 本番ビルド
npm run lint     # ESLint実行
```

## 注意事項

- データはローカルストレージに保存（デモ用）
- 認証はモック実装
- セキュリティ要件は本番環境では別途対応が必要
