import { Book, Review } from '@/types';

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'リーダブルコード',
    author: 'Dustin Boswell, Trevor Foucher',
    publisher: 'オライリージャパン',
    publishedDate: '2012-06-23',
    description: 'より良いコードを書くためのシンプルで実践的なテクニックを紹介。コードは理解しやすくなければならない。本書はこの原則を日々のコーディングの様々な場面に当てはめる方法を紹介します。',
    coverImage: '',
    createdAt: '2024-01-01T00:00:00Z',
    createdBy: 'system',
  },
  {
    id: '2',
    title: '達人プログラマー',
    author: 'David Thomas, Andrew Hunt',
    publisher: 'オーム社',
    publishedDate: '2020-11-21',
    description: 'ソフトウェア開発の達人になるための実践的なアドバイスを提供。20年以上読み継がれてきた名著の改訂版。',
    coverImage: '',
    createdAt: '2024-01-02T00:00:00Z',
    createdBy: 'system',
  },
  {
    id: '3',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    publisher: 'アスキードワンゴ',
    publishedDate: '2017-12-18',
    description: 'クリーンで保守しやすいコードを書くための原則とパターンを解説。プロフェッショナルなプログラマー必読の一冊。',
    coverImage: '',
    createdAt: '2024-01-03T00:00:00Z',
    createdBy: 'system',
  },
  {
    id: '4',
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford',
    publisher: 'オライリージャパン',
    publishedDate: '2008-12-22',
    description: 'JavaScriptの良い部分に焦点を当て、言語の本質を理解するための必読書。',
    coverImage: '',
    createdAt: '2024-01-04T00:00:00Z',
    createdBy: 'system',
  },
];

export const mockReviews: Review[] = [
  {
    id: '1',
    bookId: '1',
    userId: 'demo',
    userName: 'デモユーザー',
    rating: 5,
    content: '非常に読みやすく、実践的な内容が多いです。変数名や関数名の付け方など、日常的に使えるテクニックが満載。初心者から上級者まで学べる一冊です。',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '2',
    bookId: '1',
    userId: 'demo2',
    userName: '技術書好き',
    rating: 4,
    content: 'コードを書く上での基本的な心構えが学べます。チーム開発をする人には特におすすめ。',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
  },
  {
    id: '3',
    bookId: '2',
    userId: 'demo',
    userName: 'デモユーザー',
    rating: 5,
    content: 'プログラマーとしてのマインドセットが変わる本。定期的に読み返したい名著。',
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
  },
  {
    id: '4',
    bookId: '3',
    userId: 'demo2',
    userName: '技術書好き',
    rating: 4,
    content: 'コードの品質を上げたい人必読。具体的な例が多く分かりやすい。',
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
  },
];

export function initializeMockData(): void {
  if (typeof window === 'undefined') return;

  const booksKey = 'techbook-books';
  const reviewsKey = 'techbook-reviews';

  if (!localStorage.getItem(booksKey)) {
    localStorage.setItem(booksKey, JSON.stringify(mockBooks));
  }

  if (!localStorage.getItem(reviewsKey)) {
    localStorage.setItem(reviewsKey, JSON.stringify(mockReviews));
  }
}
