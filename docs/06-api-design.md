# API設計書

> **注記**: 現在のバージョンはローカルストレージを使用しています。
> 本ドキュメントは将来のバックエンド連携を想定したAPI仕様です。

## 1. 概要

### 1.1 基本情報

| 項目 | 値 |
|------|-----|
| ベースURL | `/api` |
| 認証方式 | Bearer Token (JWT) |
| レスポンス形式 | JSON |
| 文字コード | UTF-8 |

### 1.2 共通レスポンス形式

**成功時**:
```json
{
  "success": true,
  "data": { ... }
}
```

**エラー時**:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "エラーメッセージ"
  }
}
```

### 1.3 HTTPステータスコード

| コード | 説明 |
|--------|------|
| 200 | 成功 |
| 201 | 作成成功 |
| 400 | リクエスト不正 |
| 401 | 認証エラー |
| 403 | 権限エラー |
| 404 | リソースが見つからない |
| 500 | サーバーエラー |

---

## 2. 認証API

### 2.1 サインアップ

ユーザーアカウントを作成する。

**エンドポイント**: `POST /api/auth/signup`

**リクエスト**:
```json
{
  "name": "ユーザー名",
  "email": "user@example.com",
  "password": "password123"
}
```

**レスポンス** (201):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "ユーザー名",
      "email": "user@example.com",
      "createdAt": "2024-01-01T00:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**エラー**:
| コード | 説明 |
|--------|------|
| EMAIL_EXISTS | メールアドレスが既に使用されている |
| INVALID_EMAIL | メールアドレスの形式が不正 |
| WEAK_PASSWORD | パスワードが脆弱（6文字未満） |

---

### 2.2 ログイン

ユーザー認証を行う。

**エンドポイント**: `POST /api/auth/login`

**リクエスト**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**レスポンス** (200):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "ユーザー名",
      "email": "user@example.com",
      "createdAt": "2024-01-01T00:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**エラー**:
| コード | 説明 |
|--------|------|
| INVALID_CREDENTIALS | メールアドレスまたはパスワードが間違っている |

---

### 2.3 ログアウト

セッションを終了する。

**エンドポイント**: `POST /api/auth/logout`

**ヘッダー**:
```
Authorization: Bearer {token}
```

**レスポンス** (200):
```json
{
  "success": true,
  "data": null
}
```

---

### 2.4 現在のユーザー取得

認証済みユーザーの情報を取得する。

**エンドポイント**: `GET /api/auth/me`

**ヘッダー**:
```
Authorization: Bearer {token}
```

**レスポンス** (200):
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "ユーザー名",
    "email": "user@example.com",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

---

## 3. 書籍API

### 3.1 書籍一覧取得

書籍の一覧を取得する。

**エンドポイント**: `GET /api/books`

**クエリパラメータ**:
| パラメータ | 型 | 説明 |
|-----------|-----|------|
| q | string | 検索クエリ（タイトル・著者） |
| page | number | ページ番号（デフォルト: 1） |
| limit | number | 取得件数（デフォルト: 20） |
| sort | string | ソート順（createdAt, title, rating） |
| order | string | 昇順/降順（asc, desc） |

**レスポンス** (200):
```json
{
  "success": true,
  "data": {
    "books": [
      {
        "id": "uuid",
        "title": "リーダブルコード",
        "author": "Dustin Boswell",
        "publisher": "オライリージャパン",
        "publishedDate": "2012-06-23",
        "description": "より良いコードを...",
        "coverImage": "https://...",
        "averageRating": 4.5,
        "reviewCount": 12,
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

---

### 3.2 書籍詳細取得

書籍の詳細情報を取得する。

**エンドポイント**: `GET /api/books/:id`

**レスポンス** (200):
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "リーダブルコード",
    "author": "Dustin Boswell",
    "publisher": "オライリージャパン",
    "publishedDate": "2012-06-23",
    "description": "より良いコードを書くための...",
    "coverImage": "https://...",
    "averageRating": 4.5,
    "reviewCount": 12,
    "createdAt": "2024-01-01T00:00:00Z",
    "createdBy": {
      "id": "user-uuid",
      "name": "登録者名"
    }
  }
}
```

**エラー**:
| コード | 説明 |
|--------|------|
| BOOK_NOT_FOUND | 書籍が見つからない |

---

### 3.3 書籍登録

新しい書籍を登録する（要認証）。

**エンドポイント**: `POST /api/books`

**ヘッダー**:
```
Authorization: Bearer {token}
```

**リクエスト**:
```json
{
  "title": "書籍タイトル",
  "author": "著者名",
  "publisher": "出版社",
  "publishedDate": "2024-01-01",
  "description": "書籍の説明",
  "coverImage": "https://..."
}
```

**レスポンス** (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "書籍タイトル",
    "author": "著者名",
    "publisher": "出版社",
    "publishedDate": "2024-01-01",
    "description": "書籍の説明",
    "coverImage": "https://...",
    "averageRating": 0,
    "reviewCount": 0,
    "createdAt": "2024-01-01T00:00:00Z",
    "createdBy": {
      "id": "user-uuid",
      "name": "登録者名"
    }
  }
}
```

**エラー**:
| コード | 説明 |
|--------|------|
| TITLE_REQUIRED | タイトルが必須 |
| AUTHOR_REQUIRED | 著者が必須 |

---

## 4. レビューAPI

### 4.1 レビュー一覧取得

書籍のレビュー一覧を取得する。

**エンドポイント**: `GET /api/books/:bookId/reviews`

**クエリパラメータ**:
| パラメータ | 型 | 説明 |
|-----------|-----|------|
| page | number | ページ番号 |
| limit | number | 取得件数 |
| sort | string | ソート順（createdAt, rating） |

**レスポンス** (200):
```json
{
  "success": true,
  "data": {
    "reviews": [
      {
        "id": "uuid",
        "bookId": "book-uuid",
        "user": {
          "id": "user-uuid",
          "name": "レビュアー名"
        },
        "rating": 5,
        "content": "素晴らしい本です...",
        "createdAt": "2024-01-15T00:00:00Z",
        "updatedAt": "2024-01-15T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "totalPages": 3
    }
  }
}
```

---

### 4.2 レビュー投稿

書籍にレビューを投稿する（要認証）。

**エンドポイント**: `POST /api/books/:bookId/reviews`

**ヘッダー**:
```
Authorization: Bearer {token}
```

**リクエスト**:
```json
{
  "rating": 5,
  "content": "レビュー内容（10文字以上）"
}
```

**レスポンス** (201):
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "bookId": "book-uuid",
    "user": {
      "id": "user-uuid",
      "name": "レビュアー名"
    },
    "rating": 5,
    "content": "レビュー内容",
    "createdAt": "2024-01-15T00:00:00Z",
    "updatedAt": "2024-01-15T00:00:00Z"
  }
}
```

**エラー**:
| コード | 説明 |
|--------|------|
| RATING_REQUIRED | 評価が必須 |
| INVALID_RATING | 評価は1〜5の整数 |
| CONTENT_TOO_SHORT | 内容が10文字未満 |
| ALREADY_REVIEWED | すでにレビュー済み |

---

### 4.3 レビュー更新

自分のレビューを更新する（要認証）。

**エンドポイント**: `PUT /api/reviews/:id`

**ヘッダー**:
```
Authorization: Bearer {token}
```

**リクエスト**:
```json
{
  "rating": 4,
  "content": "更新されたレビュー内容"
}
```

**レスポンス** (200):
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "bookId": "book-uuid",
    "user": {
      "id": "user-uuid",
      "name": "レビュアー名"
    },
    "rating": 4,
    "content": "更新されたレビュー内容",
    "createdAt": "2024-01-15T00:00:00Z",
    "updatedAt": "2024-01-20T00:00:00Z"
  }
}
```

**エラー**:
| コード | 説明 |
|--------|------|
| REVIEW_NOT_FOUND | レビューが見つからない |
| FORBIDDEN | 他人のレビューは編集不可 |

---

### 4.4 レビュー削除

自分のレビューを削除する（要認証）。

**エンドポイント**: `DELETE /api/reviews/:id`

**ヘッダー**:
```
Authorization: Bearer {token}
```

**レスポンス** (200):
```json
{
  "success": true,
  "data": null
}
```

**エラー**:
| コード | 説明 |
|--------|------|
| REVIEW_NOT_FOUND | レビューが見つからない |
| FORBIDDEN | 他人のレビューは削除不可 |

---

## 5. エラーコード一覧

| コード | 説明 |
|--------|------|
| UNAUTHORIZED | 認証が必要 |
| FORBIDDEN | 権限がない |
| NOT_FOUND | リソースが見つからない |
| VALIDATION_ERROR | バリデーションエラー |
| EMAIL_EXISTS | メールアドレスが既に使用されている |
| INVALID_CREDENTIALS | 認証情報が不正 |
| BOOK_NOT_FOUND | 書籍が見つからない |
| REVIEW_NOT_FOUND | レビューが見つからない |
| ALREADY_REVIEWED | 既にレビュー済み |
| INTERNAL_ERROR | サーバー内部エラー |

---

## 6. 認証フロー

```
+--------+                               +--------+
| Client |                               | Server |
+--------+                               +--------+
    |                                        |
    | POST /api/auth/login                   |
    | { email, password }                    |
    |--------------------------------------->|
    |                                        |
    |    { user, token }                     |
    |<---------------------------------------|
    |                                        |
    | GET /api/books                         |
    | Authorization: Bearer {token}          |
    |--------------------------------------->|
    |                                        |
    |    { books: [...] }                    |
    |<---------------------------------------|
    |                                        |
```

---

## 7. 実装時の移行ガイド

現在のローカルストレージ実装からAPI実装へ移行する際の手順:

1. **カスタムフックの抽象化**
   - `useBooks`, `useReviews`のインターフェースは変更しない
   - 内部実装のみストレージ→API呼び出しに変更

2. **認証の移行**
   - `useAuth`の`login`/`signup`をAPI呼び出しに変更
   - JWTトークンの管理を追加

3. **エラーハンドリング**
   - ネットワークエラーの考慮
   - リトライロジックの追加

4. **ローディング状態**
   - 非同期処理のローディング表示追加
