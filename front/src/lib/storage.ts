import { User, Book, Review, Session } from '@/types';

const KEYS = {
  USERS: 'techbook-users',
  BOOKS: 'techbook-books',
  REVIEWS: 'techbook-reviews',
  SESSION: 'techbook-session',
} as const;

function safeGetItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function safeSetItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to save ${key}:`, error);
  }
}

export const storage = {
  getUsers: (): User[] => safeGetItem(KEYS.USERS, []),
  setUsers: (users: User[]): void => safeSetItem(KEYS.USERS, users),

  getBooks: (): Book[] => safeGetItem(KEYS.BOOKS, []),
  setBooks: (books: Book[]): void => safeSetItem(KEYS.BOOKS, books),

  getReviews: (): Review[] => safeGetItem(KEYS.REVIEWS, []),
  setReviews: (reviews: Review[]): void => safeSetItem(KEYS.REVIEWS, reviews),

  getSession: (): Session | null => safeGetItem(KEYS.SESSION, null),
  setSession: (session: Session | null): void => safeSetItem(KEYS.SESSION, session),

  clearSession: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(KEYS.SESSION);
  },
};

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}

export function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return hash.toString(16);
}
