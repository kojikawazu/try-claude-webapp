# データフロー設計書

## 1. 状態管理アーキテクチャ

### 1.1 概要図

```
+------------------------------------------------------------------+
|                         React Context                             |
|  +--------------------+  +--------------------+                   |
|  |    AuthContext     |  |   (将来: 他Context) |                   |
|  |  - user            |  |                    |                   |
|  |  - isAuthenticated |  |                    |                   |
|  +--------------------+  +--------------------+                   |
+------------------------------------------------------------------+
            ↑ 読み取り / 更新 ↓
+------------------------------------------------------------------+
|                      カスタムフック                                |
|  +---------------+  +---------------+  +---------------+          |
|  |   useAuth     |  |   useBooks    |  |  useReviews   |          |
|  +---------------+  +---------------+  +---------------+          |
+------------------------------------------------------------------+
            ↑ 読み取り / 更新 ↓
+------------------------------------------------------------------+
|                     ローカルストレージ                             |
|  +---------------+  +---------------+  +---------------+          |
|  | techbook-     |  | techbook-     |  | techbook-     |          |
|  | session       |  | books         |  | reviews       |          |
|  +---------------+  +---------------+  +---------------+          |
|  +---------------+                                                |
|  | techbook-     |                                                |
|  | users         |                                                |
|  +---------------+                                                |
+------------------------------------------------------------------+
```

---

## 2. ローカルストレージ設計

### 2.1 ストレージキー一覧

| キー | 型 | 説明 |
|------|-----|------|
| `techbook-users` | `User[]` | 登録ユーザー一覧 |
| `techbook-books` | `Book[]` | 書籍一覧 |
| `techbook-reviews` | `Review[]` | レビュー一覧 |
| `techbook-session` | `Session \| null` | ログインセッション |

### 2.2 データ構造

```typescript
// ユーザー
type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string; // 簡易ハッシュ
  createdAt: string;    // ISO 8601
}

// 書籍
type Book = {
  id: string;
  title: string;
  author: string;
  publisher: string;
  publishedDate: string;
  description: string;
  coverImage: string;
  createdAt: string;
  createdBy: string;    // User ID
}

// レビュー
type Review = {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  rating: number;       // 1-5
  content: string;
  createdAt: string;
  updatedAt: string;
}

// セッション
type Session = {
  userId: string;
  email: string;
  name: string;
  expiresAt: string;    // ISO 8601
}
```

---

## 3. Context設計

### 3.1 AuthContext

```typescript
// contexts/AuthContext.tsx

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}
```

**責務**:
- ログイン状態の管理
- ログイン/サインアップ/ログアウト処理
- セッションの永続化・復元

---

## 4. カスタムフック設計

### 4.1 useAuth

```typescript
// hooks/useAuth.ts

function useAuth(): AuthContextType
```

**使用方法**:
```typescript
const { user, isAuthenticated, login, logout } = useAuth();
```

---

### 4.2 useBooks

```typescript
// hooks/useBooks.ts

type UseBooksReturn = {
  books: Book[];
  isLoading: boolean;
  getBook: (id: string) => Book | undefined;
  addBook: (book: Omit<Book, 'id' | 'createdAt' | 'createdBy'>) => Book;
  searchBooks: (query: string) => Book[];
  getAverageRating: (bookId: string) => number;
  getReviewCount: (bookId: string) => number;
}

function useBooks(): UseBooksReturn
```

**使用方法**:
```typescript
const { books, addBook, searchBooks } = useBooks();
```

---

### 4.3 useReviews

```typescript
// hooks/useReviews.ts

type UseReviewsReturn = {
  reviews: Review[];
  isLoading: boolean;
  getReviewsByBookId: (bookId: string) => Review[];
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => Review;
  updateReview: (id: string, data: Partial<Review>) => Review | null;
  deleteReview: (id: string) => boolean;
}

function useReviews(): UseReviewsReturn
```

**使用方法**:
```typescript
const { getReviewsByBookId, addReview } = useReviews();
```

---

## 5. データフロー図

### 5.1 ログインフロー

```
[LoginForm]
    |
    | email, password
    ↓
[useAuth.login()]
    |
    | 1. ユーザー検索
    ↓
[storage.getUsers()]
    |
    | 2. パスワード検証
    ↓
[validatePassword()]
    |
    | 3. セッション作成
    ↓
[storage.setSession()]
    |
    | 4. Context更新
    ↓
[AuthContext.user = user]
    |
    | 5. リダイレクト
    ↓
[router.push('/')]
```

### 5.2 書籍一覧表示フロー

```
[トップページ]
    |
    | 初期化
    ↓
[useBooks()]
    |
    | 1. ストレージから取得
    ↓
[storage.getBooks()]
    |
    | 2. 状態にセット
    ↓
[books state更新]
    |
    | 3. レビュー情報取得
    ↓
[useReviews()]
    |
    | 4. 平均評価計算
    ↓
[getAverageRating()]
    |
    | 5. 表示
    ↓
[BookList → BookCard]
```

### 5.3 レビュー投稿フロー

```
[ReviewForm]
    |
    | rating, content
    ↓
[useReviews.addReview()]
    |
    | 1. レビュー作成
    ↓
[createReview()]
    |
    | 2. ストレージに保存
    ↓
[storage.setReviews()]
    |
    | 3. 状態更新
    ↓
[reviews state更新]
    |
    | 4. UI更新
    ↓
[ReviewList再レンダリング]
```

### 5.4 検索フロー

```
[SearchBar]
    |
    | 検索クエリ入力
    ↓
[onSearch()]
    |
    | クエリを渡す
    ↓
[useBooks.searchBooks(query)]
    |
    | 1. タイトル検索
    ↓
[books.filter(b => b.title.includes(query))]
    |
    | 2. 著者検索
    ↓
[books.filter(b => b.author.includes(query))]
    |
    | 3. 結果マージ
    ↓
[filteredBooks]
    |
    | 4. 表示更新
    ↓
[BookList更新]
```

---

## 6. 初期データ

### 6.1 モックデータ

アプリ初回起動時、ローカルストレージが空の場合にモックデータを投入:

```typescript
// data/mockData.ts

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'リーダブルコード',
    author: 'Dustin Boswell, Trevor Foucher',
    publisher: 'オライリージャパン',
    publishedDate: '2012-06-23',
    description: 'より良いコードを書くためのシンプルで実践的なテクニック...',
    coverImage: '/images/readable-code.jpg',
    createdAt: '2024-01-01T00:00:00Z',
    createdBy: 'system'
  },
  // ... 他の書籍
];

export const mockReviews: Review[] = [
  {
    id: '1',
    bookId: '1',
    userId: 'demo-user',
    userName: 'デモユーザー',
    rating: 5,
    content: '非常に読みやすく、実践的な内容が多い...',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  // ... 他のレビュー
];
```

---

## 7. エラーハンドリング

### 7.1 ストレージエラー

```typescript
// lib/storage.ts

function safeGetItem<T>(key: string, defaultValue: T): T {
  try {
    if (typeof window === 'undefined') return defaultValue;
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Failed to get ${key} from localStorage:`, error);
    return defaultValue;
  }
}
```

### 7.2 バリデーションエラー

各フォームでクライアントサイドバリデーションを実施し、エラー時はフォーム上にメッセージ表示。

---

## 8. SSR対応

### 8.1 ローカルストレージアクセス

```typescript
// Server Componentsではwindowがundefined
// Client Componentsでのみアクセス

'use client';

useEffect(() => {
  // ここでlocalStorageにアクセス
  const data = localStorage.getItem('key');
}, []);
```

### 8.2 初期ローディング状態

```typescript
const [isLoading, setIsLoading] = useState(true);

useEffect(() => {
  // データ読み込み
  setIsLoading(false);
}, []);

if (isLoading) {
  return <LoadingSkeleton />;
}
```
