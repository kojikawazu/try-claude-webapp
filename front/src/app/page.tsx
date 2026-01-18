'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { BookCard } from '@/components/books/BookCard';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { useBooks } from '@/hooks/useBooks';
import { useReviews } from '@/hooks/useReviews';

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const { books, isLoading: booksLoading } = useBooks();
  const { getAverageRating, getReviewCount, isLoading: reviewsLoading } = useReviews();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = useMemo(() => {
    if (!searchQuery.trim()) return books;
    const query = searchQuery.toLowerCase();
    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
    );
  }, [books, searchQuery]);

  const isLoading = booksLoading || reviewsLoading;

  return (
    <>
      <Header onSearch={setSearchQuery} />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ページヘッダー */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[var(--book-ink)] mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            技術書レビュー
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-[var(--book-gold)]" />
            <p className="text-[var(--book-sepia)] italic">知識の扉を開く</p>
            <div className="h-px w-16 bg-[var(--book-gold)]" />
          </div>
        </div>

        {/* アクションバー */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-double border-[var(--book-parchment)]">
          <p className="text-[var(--book-sepia)]">
            {filteredBooks.length}冊の書籍
          </p>
          {isAuthenticated && (
            <Link href="/books/new">
              <Button>
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                書籍を登録する
              </Button>
            </Link>
          )}
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-[var(--book-parchment)] border-t-[var(--book-brown)]" />
            <p className="mt-4 text-[var(--book-faded)]">読み込み中...</p>
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto text-[var(--book-parchment)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <p className="text-[var(--book-faded)] text-lg">
              {searchQuery ? '検索結果が見つかりませんでした' : '書籍がありません'}
            </p>
            {!searchQuery && isAuthenticated && (
              <Link href="/books/new" className="mt-4 inline-block">
                <Button variant="secondary">最初の書籍を登録する</Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                averageRating={getAverageRating(book.id)}
                reviewCount={getReviewCount(book.id)}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
