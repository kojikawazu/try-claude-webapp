'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type LoginFormProps = {
  onSuccess: () => void;
};

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      onSuccess();
    } else {
      setError(result.error || 'ログインに失敗しました');
    }

    setLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-[var(--book-cream)] rounded-lg shadow-xl p-8 border-4 border-double border-[var(--book-parchment)]">
        {/* 装飾的なヘッダー */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--book-walnut)] mb-4">
            <svg className="w-8 h-8 text-[var(--book-gold)]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[var(--book-ink)]" style={{ fontFamily: 'Georgia, serif' }}>
            ログイン
          </h1>
          <p className="text-sm text-[var(--book-faded)] mt-1">読書の旅を続けましょう</p>
        </div>

        {error && (
          <div className="bg-[#FDF2F2] text-[var(--book-burgundy)] p-3 rounded-md mb-4 text-sm border border-[var(--book-burgundy)]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            type="email"
            label="メールアドレス"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
          />

          <Input
            type="password"
            label="パスワード"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="6文字以上"
          />

          <Button type="submit" className="w-full" loading={loading}>
            ログイン
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t-2 border-[var(--book-parchment)]">
          <p className="text-center text-sm text-[var(--book-sepia)]">
            アカウントをお持ちでない方は{' '}
            <Link href="/signup" className="text-[var(--book-brown)] hover:text-[var(--book-gold)] font-medium transition-colors">
              サインアップ
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
