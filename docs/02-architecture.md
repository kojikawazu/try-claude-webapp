# 技術書レビューサイト - アーキテクチャ設計書

## 1. ディレクトリ構成

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # ルートレイアウト
│   ├── page.tsx            # トップページ（書籍一覧）
│   ├── login/
│   │   └── page.tsx        # ログインページ
│   ├── signup/
│   │   └── page.tsx        # サインアップページ
│   └── books/
│       ├── [id]/
│       │   └── page.tsx    # 書籍詳細ページ
│       └── new/
│           └── page.tsx    # 書籍登録ページ
│
├── components/             # 再利用可能なコンポーネント
│   ├── layout/
│   │   ├── Header.tsx      # ヘッダー
│   │   └── Footer.tsx      # フッター
│   ├── books/
│   │   ├── BookCard.tsx    # 書籍カード
│   │   ├── BookList.tsx    # 書籍一覧
│   │   ├── BookDetail.tsx  # 書籍詳細
│   │   └── BookForm.tsx    # 書籍登録フォーム
│   ├── reviews/
│   │   ├── ReviewCard.tsx  # レビューカード
│   │   ├── ReviewList.tsx  # レビュー一覧
│   │   ├── ReviewForm.tsx  # レビュー投稿フォーム
│   │   └── StarRating.tsx  # 星評価コンポーネント
│   ├── auth/
│   │   ├── LoginForm.tsx   # ログインフォーム
│   │   └── SignupForm.tsx  # サインアップフォーム
│   └── ui/
│       ├── Button.tsx      # ボタン
│       ├── Input.tsx       # 入力フィールド
│       ├── Card.tsx        # カード
│       └── SearchBar.tsx   # 検索バー
│
├── hooks/                  # カスタムフック
│   ├── useAuth.ts          # 認証フック
│   ├── useBooks.ts         # 書籍データフック
│   └── useReviews.ts       # レビューデータフック
│
├── lib/                    # ユーティリティ
│   ├── storage.ts          # ローカルストレージ操作
│   └── utils.ts            # 汎用ユーティリティ
│
├── types/                  # 型定義
│   └── index.ts            # 全ての型定義
│
└── data/                   # モックデータ
    └── mockData.ts         # 初期データ
```

---

## 2. 技術選定理由

### 2.1 Next.js 14 (App Router)
- **理由**: 最新のReact Server Componentsを活用可能
- **メリット**: ファイルベースルーティング、SEO対応、パフォーマンス最適化

### 2.2 TypeScript
- **理由**: 型安全性による開発効率向上
- **メリット**: コンパイル時エラー検出、IDEサポート強化

### 2.3 TailwindCSS
- **理由**: 高速なUI開発
- **メリット**: ユーティリティファースト、カスタマイズ性、バンドルサイズ最適化

---

## 3. 状態管理

### 3.1 クライアント状態
- **React Context**: 認証状態のグローバル管理
- **useState/useReducer**: ローカルコンポーネント状態

### 3.2 データ永続化
- **ローカルストレージ**: ブラウザにデータを永続化
  - `techbook-users`: ユーザー情報
  - `techbook-books`: 書籍情報
  - `techbook-reviews`: レビュー情報
  - `techbook-session`: ログインセッション

---

## 4. コンポーネント設計方針

### 4.1 Presentational / Container パターン
- **Presentational**: 見た目のみを担当（ui/配下）
- **Container**: ロジックを担当（ページコンポーネント）

### 4.2 コンポーネント命名規則
- PascalCase: `BookCard.tsx`
- 機能ごとにディレクトリ分け

---

## 5. API設計（将来の拡張用）

将来バックエンドを追加する際のAPI設計案:

| メソッド | エンドポイント | 説明 |
|----------|----------------|------|
| GET | `/api/books` | 書籍一覧取得 |
| GET | `/api/books/:id` | 書籍詳細取得 |
| POST | `/api/books` | 書籍登録 |
| GET | `/api/books/:id/reviews` | レビュー一覧取得 |
| POST | `/api/books/:id/reviews` | レビュー投稿 |
| POST | `/api/auth/login` | ログイン |
| POST | `/api/auth/signup` | サインアップ |
| POST | `/api/auth/logout` | ログアウト |

---

## 6. セキュリティ考慮事項

### 6.1 現行（モック実装）
- ローカルストレージのデータは暗号化されていない
- パスワードはハッシュ化して保存（bcryptは使用せず、単純なハッシュ）

### 6.2 本番環境への移行時
- HTTPSの使用必須
- JWTトークンによる認証
- パスワードのbcryptハッシュ化
- CSRF対策
- Rate Limiting
