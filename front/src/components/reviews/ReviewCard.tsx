import { Review } from '@/types';
import { StarRating } from './StarRating';

type ReviewCardProps = {
  review: Review;
  isOwner?: boolean;
  onDelete?: () => void;
};

export function ReviewCard({ review, isOwner, onDelete }: ReviewCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-[var(--book-cream)] rounded-lg border-2 border-[var(--book-parchment)] p-5 relative">
      {/* 装飾的な引用符 */}
      <div className="absolute top-3 left-3 text-4xl text-[var(--book-parchment)] opacity-50" style={{ fontFamily: 'Georgia, serif' }}>
        "
      </div>

      <div className="flex items-start justify-between mb-3 pl-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[var(--book-walnut)] rounded-full flex items-center justify-center border-2 border-[var(--book-gold)]">
            <span className="text-[var(--book-cream)] font-medium">
              {review.userName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="font-medium text-[var(--book-ink)]">{review.userName}</p>
            <p className="text-sm text-[var(--book-faded)]">{formatDate(review.createdAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StarRating rating={review.rating} size="sm" />
          {isOwner && onDelete && (
            <button
              onClick={onDelete}
              className="text-[var(--book-burgundy)] hover:opacity-70 text-sm transition-opacity"
            >
              削除
            </button>
          )}
        </div>
      </div>
      <p className="text-[var(--book-sepia)] whitespace-pre-wrap pl-6 leading-relaxed">{review.content}</p>
    </div>
  );
}
