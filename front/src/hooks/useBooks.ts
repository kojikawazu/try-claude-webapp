'use client';

import { useState, useEffect, useCallback } from 'react';
import { Book } from '@/types';
import { storage, generateId } from '@/lib/storage';
import { initializeMockData } from '@/data/mockData';

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeMockData();
    setBooks(storage.getBooks());
    setIsLoading(false);
  }, []);

  const getBook = useCallback(
    (id: string): Book | undefined => {
      return books.find((book) => book.id === id);
    },
    [books]
  );

  const addBook = useCallback(
    (bookData: Omit<Book, 'id' | 'createdAt' | 'createdBy'>, userId: string): Book => {
      const newBook: Book = {
        ...bookData,
        id: generateId(),
        createdAt: new Date().toISOString(),
        createdBy: userId,
      };
      const updatedBooks = [...books, newBook];
      storage.setBooks(updatedBooks);
      setBooks(updatedBooks);
      return newBook;
    },
    [books]
  );

  const searchBooks = useCallback(
    (query: string): Book[] => {
      if (!query.trim()) return books;
      const lowerQuery = query.toLowerCase();
      return books.filter(
        (book) =>
          book.title.toLowerCase().includes(lowerQuery) ||
          book.author.toLowerCase().includes(lowerQuery)
      );
    },
    [books]
  );

  return {
    books,
    isLoading,
    getBook,
    addBook,
    searchBooks,
  };
}
