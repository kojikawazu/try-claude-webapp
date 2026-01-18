import Link from 'next/link';
import { Book } from '@/types';
import { StarRating } from '@/components/reviews/StarRating';

type BookCardProps = {
  book: Book;
  averageRating?: number;
  reviewCount?: number;
};

export function BookCard({ book, averageRating = 0, reviewCount = 0 }: BookCardProps) {
  return (
    <Link href={`/books/${book.id}`}>
      <div className="group bg-[var(--book-cream)] border-2 border-[var(--book-parchment)] rounded-lg h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_16px_rgba(93,64,55,0.2)]"
        style={{
          boxShadow: '0 2px 4px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.1)',
        }}
      >
        {/* 本の表紙部分 */}
        <div className="relative aspect-[3/4] bg-[var(--book-parchment)] rounded-t-md overflow-hidden">
          {book.coverImage ? (
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[var(--book-brown)] to-[var(--book-walnut)] p-4">
              {/* 装飾的な枠 */}
              <div className="absolute inset-3 border-2 border-[var(--book-gold)] opacity-30 rounded pointer-events-none" />
              <svg
                className="w-16 h-16 text-[var(--book-gold)] mb-3"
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
              <p className="text-[var(--book-gold)] text-center text-sm font-medium line-clamp-3" style={{ fontFamily: 'Georgia, serif' }}>
                {book.title}
              </p>
            </div>
          )}
          {/* 本の背表紙風の側面エフェクト */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-[rgba(0,0,0,0.2)] to-transparent" />
        </div>

        {/* 書籍情報 */}
        <div className="p-4 flex flex-col flex-1 border-t-2 border-double border-[var(--book-parchment)]">
          <h3 className="font-semibold text-[var(--book-ink)] line-clamp-2 mb-1 group-hover:text-[var(--book-brown)] transition-colors" style={{ fontFamily: 'Georgia, serif' }}>
            {book.title}
          </h3>
          <p className="text-sm text-[var(--book-sepia)] mb-3">{book.author}</p>
          <div className="mt-auto flex items-center gap-2">
            <StarRating rating={averageRating} size="sm" />
            <span className="text-sm text-[var(--book-faded)]">
              ({averageRating.toFixed(1)}) {reviewCount}件
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
