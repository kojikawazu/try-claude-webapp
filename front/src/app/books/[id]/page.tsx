'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { StarRating } from '@/components/reviews/StarRating';
import { ReviewCard } from '@/components/reviews/ReviewCard';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import { useAuth } from '@/contexts/AuthContext';
import { useBooks } from '@/hooks/useBooks';
import { useReviews } from '@/hooks/useReviews';
import { Book } from '@/types';

export default function BookDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { books, getBook, isLoading: booksLoading } = useBooks();
  const { getReviewsByBookId, getAverageRating, addReview, deleteReview, isLoading: reviewsLoading } = useReviews();

  const [book, setBook] = useState<Book | undefined>();
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const bookId = params.id as string;

  useEffect(() => {
    if (!booksLoading && books.length > 0) {
      const foundBook = getBook(bookId);
      if (!foundBook) {
        setNotFound(true);
      } else {
        setBook(foundBook);
      }
    }
  }, [bookId, booksLoading, books.length, getBook]);

  useEffect(() => {
    if (notFound) {
      router.push('/');
    }
  }, [notFound, router]);

  if (booksLoading || reviewsLoading || !book) {
    return (
      <>
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-[var(--book-parchment)] border-t-[var(--book-brown)]" />
          <p className="mt-4 text-[var(--book-faded)]">読み込み中...</p>
        </main>
      </>
    );
  }

  const reviews = getReviewsByBookId(bookId);
  const averageRating = getAverageRating(bookId);
  const hasReviewed = reviews.some((r) => r.userId === user?.id);

  const handleReviewSubmit = (data: { rating: number; content: string }) => {
    if (!user) return;
    addReview({
      bookId,
      userId: user.id,
      userName: user.name,
      rating: data.rating,
      content: data.content,
    });
    setShowReviewModal(false);
  };

  const handleDeleteReview = (reviewId: string) => {
    if (confirm('このレビューを削除しますか？')) {
      deleteReview(reviewId);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('ja-JP');
  };

  return (
    <>
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="inline-flex items-center text-[var(--book-brown)] hover:text-[var(--book-gold)] transition-colors mb-6">
          <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          一覧に戻る
        </Link>

        {/* 書籍情報カード */}
        <div className="bg-[var(--book-cream)] rounded-lg shadow-lg p-6 mb-8 border-2 border-[var(--book-parchment)]">
          <div className="flex flex-col sm:flex-row gap-8">
            {/* 書籍カバー */}
            <div className="w-full sm:w-56 flex-shrink-0">
              <div className="aspect-[3/4] rounded-md overflow-hidden shadow-lg border-4 border-[var(--book-walnut)]">
                {book.coverImage ? (
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[var(--book-brown)] to-[var(--book-walnut)] p-6">
                    <div className="absolute inset-4 border-2 border-[var(--book-gold)] opacity-30 rounded pointer-events-none" />
                    <svg
                      className="w-20 h-20 text-[var(--book-gold)] mb-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                    <p className="text-[var(--book-gold)] text-center font-medium" style={{ fontFamily: 'Georgia, serif' }}>
                      {book.title}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* 書籍情報 */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-[var(--book-ink)] mb-3" style={{ fontFamily: 'Georgia, serif' }}>
                {book.title}
              </h1>
              <p className="text-lg text-[var(--book-sepia)] mb-4">著者: {book.author}</p>

              <div className="space-y-1 text-sm text-[var(--book-faded)] mb-4 pb-4 border-b border-[var(--book-parchment)]">
                {book.publisher && <p>出版社: {book.publisher}</p>}
                {book.publishedDate && <p>出版日: {formatDate(book.publishedDate)}</p>}
              </div>

              <div className="flex items-center gap-3 mb-6">
                <StarRating rating={averageRating} size="md" />
                <span className="text-[var(--book-sepia)] font-medium">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-[var(--book-faded)]">
                  ({reviews.length}件のレビュー)
                </span>
              </div>

              {book.description && (
                <div>
                  <h2 className="font-semibold text-[var(--book-ink)] mb-2" style={{ fontFamily: 'Georgia, serif' }}>概要</h2>
                  <p className="text-[var(--book-sepia)] whitespace-pre-wrap leading-relaxed">{book.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* レビューセクション */}
        <div className="bg-[var(--book-cream)] rounded-lg shadow-lg p-6 border-2 border-[var(--book-parchment)]">
          <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-double border-[var(--book-parchment)]">
            <h2 className="text-xl font-bold text-[var(--book-ink)]" style={{ fontFamily: 'Georgia, serif' }}>
              レビュー
            </h2>
            {isAuthenticated && !hasReviewed && (
              <Button onClick={() => setShowReviewModal(true)}>
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                レビューを書く
              </Button>
            )}
          </div>

          {reviews.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-12 h-12 mx-auto text-[var(--book-parchment)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              <p className="text-[var(--book-faded)]">まだレビューがありません</p>
              {isAuthenticated && !hasReviewed && (
                <p className="text-sm text-[var(--book-faded)] mt-2">最初のレビューを書いてみませんか？</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  isOwner={review.userId === user?.id}
                  onDelete={() => handleDeleteReview(review.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title="レビューを投稿"
      >
        <ReviewForm
          onSubmit={handleReviewSubmit}
          onCancel={() => setShowReviewModal(false)}
        />
      </Modal>
    </>
  );
}
