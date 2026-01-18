# TechBook Review

技術書のレビューを投稿・閲覧できるWebアプリケーション

## 概要

技術書を読んだ感想やレビューを共有できるプラットフォームです。
Claude Codeのお試しプロジェクトとして作成しています。

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: TailwindCSS
- **データ管理**: ローカルストレージ（デモ用）

## 機能

- ユーザー認証（サインアップ/ログイン/ログアウト）
- 書籍の一覧表示・詳細表示
- 書籍の検索（タイトル・著者名）
- 書籍の登録（要ログイン）
- レビューの投稿（要ログイン）
- 星評価（1〜5）

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

http://localhost:3000 でアクセス可能

## ディレクトリ構成

```
src/
├── app/          # ページコンポーネント
├── components/   # 再利用可能なコンポーネント
├── hooks/        # カスタムフック
├── lib/          # ユーティリティ
├── types/        # 型定義
└── data/         # モックデータ
```

## ドキュメント

- [要件定義書](./docs/01-requirements.md)
- [アーキテクチャ設計書](./docs/02-architecture.md)
- [画面設計書](./docs/03-screen-design.md)
- [コンポーネント設計書](./docs/04-component-design.md)
- [データフロー設計書](./docs/05-data-flow-design.md)
- [API設計書](./docs/06-api-design.md)

## ライセンス

MIT
