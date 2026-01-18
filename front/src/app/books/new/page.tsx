'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { BookForm } from '@/components/books/BookForm';
import { useAuth } from '@/contexts/AuthContext';
import { useBooks } from '@/hooks/useBooks';

export default function NewBookPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { addBook } = useBooks();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  if (authLoading || !isAuthenticated) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </main>
      </>
    );
  }

  const handleSubmit = (data: {
    title: string;
    author: string;
    publisher: string;
    publishedDate: string;
    description: string;
    coverImage: string;
  }) => {
    if (!user) return;
    const newBook = addBook(data, user.id);
    router.push(`/books/${newBook.id}`);
  };

  return (
    <>
      <Header />
      <main className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">書籍を登録する</h1>
        <div className="bg-white rounded-lg shadow-md p-6">
          <BookForm onSubmit={handleSubmit} onCancel={() => router.push('/')} />
        </div>
      </main>
    </>
  );
}
