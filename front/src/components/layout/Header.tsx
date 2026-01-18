'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

type HeaderProps = {
  onSearch?: (query: string) => void;
};

export function Header({ onSearch }: HeaderProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <header className="bg-[var(--book-walnut)] border-b-4 border-[var(--book-gold)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <svg
              className="w-10 h-10 text-[var(--book-gold)]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <div>
              <span className="text-2xl font-bold text-[var(--book-cream)] tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
                TechBook Review
              </span>
              <span className="hidden sm:block text-xs text-[var(--book-gold)] tracking-widest">
                - 本と出会う場所 -
              </span>
            </div>
          </Link>

          {onSearch && (
            <form onSubmit={handleSearch} className="hidden sm:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="書籍を検索..."
                  className="w-full px-4 py-2.5 pl-10 bg-[var(--book-cream)] text-[var(--book-ink)] border-2 border-[var(--book-parchment)] rounded-md focus:outline-none focus:border-[var(--book-gold)] placeholder-[var(--book-faded)]"
                />
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--book-faded)]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </form>
          )}

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="flex items-center gap-2 text-[var(--book-cream)] hover:text-[var(--book-gold)] transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[var(--book-brown)] flex items-center justify-center border-2 border-[var(--book-gold)]">
                    <span className="text-sm font-bold">{user?.name?.charAt(0).toUpperCase()}</span>
                  </div>
                  <span className="hidden sm:inline">{user?.name}</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-[var(--book-cream)] rounded-md shadow-lg py-1 z-50 border-2 border-[var(--book-parchment)]">
                    <button
                      onClick={() => {
                        logout();
                        setShowMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-[var(--book-ink)] hover:bg-[var(--book-parchment)] transition-colors"
                    >
                      ログアウト
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="px-5 py-2 bg-[var(--book-brown)] text-[var(--book-cream)] rounded-md hover:bg-[var(--book-gold)] hover:text-[var(--book-walnut)] transition-colors font-medium border-2 border-[var(--book-gold)]"
              >
                ログイン
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
