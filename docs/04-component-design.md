# コンポーネント設計書

## 1. コンポーネント一覧

### 1.1 レイアウトコンポーネント

| コンポーネント | パス | 説明 |
|---------------|------|------|
| Header | `components/layout/Header.tsx` | 共通ヘッダー |
| Footer | `components/layout/Footer.tsx` | 共通フッター |

### 1.2 書籍コンポーネント

| コンポーネント | パス | 説明 |
|---------------|------|------|
| BookCard | `components/books/BookCard.tsx` | 書籍カード（一覧用） |
| BookList | `components/books/BookList.tsx` | 書籍一覧 |
| BookDetail | `components/books/BookDetail.tsx` | 書籍詳細 |
| BookForm | `components/books/BookForm.tsx` | 書籍登録フォーム |

### 1.3 レビューコンポーネント

| コンポーネント | パス | 説明 |
|---------------|------|------|
| ReviewCard | `components/reviews/ReviewCard.tsx` | レビューカード |
| ReviewList | `components/reviews/ReviewList.tsx` | レビュー一覧 |
| ReviewForm | `components/reviews/ReviewForm.tsx` | レビュー投稿フォーム |
| StarRating | `components/reviews/StarRating.tsx` | 星評価（表示/入力） |

### 1.4 認証コンポーネント

| コンポーネント | パス | 説明 |
|---------------|------|------|
| LoginForm | `components/auth/LoginForm.tsx` | ログインフォーム |
| SignupForm | `components/auth/SignupForm.tsx` | サインアップフォーム |

### 1.5 UIコンポーネント

| コンポーネント | パス | 説明 |
|---------------|------|------|
| Button | `components/ui/Button.tsx` | 汎用ボタン |
| Input | `components/ui/Input.tsx` | 汎用入力フィールド |
| Card | `components/ui/Card.tsx` | 汎用カード |
| Modal | `components/ui/Modal.tsx` | モーダル |
| SearchBar | `components/ui/SearchBar.tsx` | 検索バー |

---

## 2. コンポーネント詳細

### 2.1 Header

```typescript
// components/layout/Header.tsx
'use client';

type HeaderProps = {
  // propsなし（内部でuseAuthを使用）
}

// 機能
// - ロゴ表示（クリックでトップページへ）
// - 検索バー表示
// - 認証状態に応じてログインボタンまたはユーザーメニュー表示
```

**状態依存**: `useAuth`フックから認証状態を取得

---

### 2.2 BookCard

```typescript
// components/books/BookCard.tsx

type BookCardProps = {
  book: Book;
  averageRating?: number;
  reviewCount?: number;
}

// 機能
// - 書籍のカード表示
// - クリックで詳細ページへ遷移
// - 平均評価の星表示
```

**使用場所**: トップページの書籍一覧

---

### 2.3 BookList

```typescript
// components/books/BookList.tsx

type BookListProps = {
  books: Book[];
  reviews: Review[];
}

// 機能
// - BookCardをグリッド表示
// - レスポンシブ対応（1/2/4列）
// - 書籍がない場合のEmpty State表示
```

**使用場所**: トップページ

---

### 2.4 BookDetail

```typescript
// components/books/BookDetail.tsx

type BookDetailProps = {
  book: Book;
  reviews: Review[];
  onReviewSubmit: (review: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

// 機能
// - 書籍の詳細情報表示
// - レビュー一覧表示
// - レビュー投稿ボタン（ログイン時のみ）
```

**使用場所**: 書籍詳細ページ

---

### 2.5 BookForm

```typescript
// components/books/BookForm.tsx

type BookFormProps = {
  onSubmit: (book: Omit<Book, 'id' | 'createdAt' | 'createdBy'>) => void;
  onCancel: () => void;
}

// 機能
// - 書籍情報の入力フォーム
// - バリデーション（タイトル・著者必須）
// - 送信/キャンセル処理
```

**使用場所**: 書籍登録ページ

---

### 2.6 ReviewCard

```typescript
// components/reviews/ReviewCard.tsx

type ReviewCardProps = {
  review: Review;
  isOwner?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

// 機能
// - レビュー内容の表示
// - 星評価の表示
// - 投稿者名・投稿日時の表示
// - 編集/削除ボタン（自分のレビューの場合）
```

**使用場所**: 書籍詳細ページ

---

### 2.7 ReviewList

```typescript
// components/reviews/ReviewList.tsx

type ReviewListProps = {
  reviews: Review[];
  currentUserId?: string;
  onEdit?: (reviewId: string) => void;
  onDelete?: (reviewId: string) => void;
}

// 機能
// - ReviewCardの一覧表示
// - レビューがない場合のEmpty State表示
```

**使用場所**: 書籍詳細ページ

---

### 2.8 ReviewForm

```typescript
// components/reviews/ReviewForm.tsx

type ReviewFormProps = {
  onSubmit: (data: { rating: number; content: string }) => void;
  onCancel: () => void;
  initialData?: { rating: number; content: string };
}

// 機能
// - 星評価の入力
// - レビュー内容の入力
// - バリデーション（評価必須、内容10文字以上）
```

**使用場所**: 書籍詳細ページ（モーダル内）

---

### 2.9 StarRating

```typescript
// components/reviews/StarRating.tsx

type StarRatingProps = {
  rating: number;
  maxRating?: number; // default: 5
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

// 機能
// - 星評価の表示
// - interactive=trueの場合、クリックで評価変更可能
// - ホバー時のプレビュー表示
```

**使用場所**: BookCard, BookDetail, ReviewCard, ReviewForm

---

### 2.10 LoginForm

```typescript
// components/auth/LoginForm.tsx

type LoginFormProps = {
  onSuccess: () => void;
}

// 機能
// - メールアドレス・パスワード入力
// - バリデーション
// - ログイン処理（useAuth経由）
// - エラーメッセージ表示
```

**使用場所**: ログインページ

---

### 2.11 SignupForm

```typescript
// components/auth/SignupForm.tsx

type SignupFormProps = {
  onSuccess: () => void;
}

// 機能
// - ユーザー名・メールアドレス・パスワード入力
// - パスワード確認
// - バリデーション
// - サインアップ処理（useAuth経由）
// - エラーメッセージ表示
```

**使用場所**: サインアップページ

---

### 2.12 Button

```typescript
// components/ui/Button.tsx

type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
}

// 機能
// - 各種バリアント対応
// - ローディング状態対応
// - disabled状態対応
```

---

### 2.13 Input

```typescript
// components/ui/Input.tsx

type InputProps = {
  label?: string;
  type?: 'text' | 'email' | 'password' | 'date' | 'url';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

// 機能
// - ラベル表示
// - エラーメッセージ表示
// - 各種タイプ対応
```

---

### 2.14 Modal

```typescript
// components/ui/Modal.tsx

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

// 機能
// - オーバーレイ表示
// - 閉じるボタン
// - Escキーで閉じる
// - 外側クリックで閉じる
```

---

### 2.15 SearchBar

```typescript
// components/ui/SearchBar.tsx

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  placeholder?: string;
}

// 機能
// - 検索キーワード入力
// - Enter/ボタンクリックで検索実行
// - クリアボタン
```

---

## 3. コンポーネント階層図

```
app/layout.tsx
├── Header
│   └── SearchBar
├── {children} (各ページ)
└── Footer

app/page.tsx (トップページ)
└── BookList
    └── BookCard
        └── StarRating

app/books/[id]/page.tsx (書籍詳細)
└── BookDetail
    ├── StarRating
    ├── ReviewList
    │   └── ReviewCard
    │       └── StarRating
    └── Modal
        └── ReviewForm
            └── StarRating

app/books/new/page.tsx (書籍登録)
└── BookForm
    ├── Input
    └── Button

app/login/page.tsx (ログイン)
└── LoginForm
    ├── Input
    └── Button

app/signup/page.tsx (サインアップ)
└── SignupForm
    ├── Input
    └── Button
```
