'use client';

import { useState, useEffect, useCallback } from 'react';
import { Review } from '@/types';
import { storage, generateId } from '@/lib/storage';
import { initializeMockData } from '@/data/mockData';

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeMockData();
    setReviews(storage.getReviews());
    setIsLoading(false);
  }, []);

  const getReviewsByBookId = useCallback(
    (bookId: string): Review[] => {
      return reviews
        .filter((review) => review.bookId === bookId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    },
    [reviews]
  );

  const getAverageRating = useCallback(
    (bookId: string): number => {
      const bookReviews = reviews.filter((review) => review.bookId === bookId);
      if (bookReviews.length === 0) return 0;
      const sum = bookReviews.reduce((acc, review) => acc + review.rating, 0);
      return Math.round((sum / bookReviews.length) * 10) / 10;
    },
    [reviews]
  );

  const getReviewCount = useCallback(
    (bookId: string): number => {
      return reviews.filter((review) => review.bookId === bookId).length;
    },
    [reviews]
  );

  const addReview = useCallback(
    (reviewData: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>): Review => {
      const newReview: Review = {
        ...reviewData,
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updatedReviews = [...reviews, newReview];
      storage.setReviews(updatedReviews);
      setReviews(updatedReviews);
      return newReview;
    },
    [reviews]
  );

  const deleteReview = useCallback(
    (id: string): boolean => {
      const updatedReviews = reviews.filter((review) => review.id !== id);
      if (updatedReviews.length === reviews.length) return false;
      storage.setReviews(updatedReviews);
      setReviews(updatedReviews);
      return true;
    },
    [reviews]
  );

  return {
    reviews,
    isLoading,
    getReviewsByBookId,
    getAverageRating,
    getReviewCount,
    addReview,
    deleteReview,
  };
}
