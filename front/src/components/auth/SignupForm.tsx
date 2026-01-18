'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type SignupFormProps = {
  onSuccess: () => void;
};

export function SignupForm({ onSuccess }: SignupFormProps) {
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      newErrors.name = 'ユーザー名は2文字以上で入力してください';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = '有効なメールアドレスを入力してください';
    }

    if (password.length < 6) {
      newErrors.password = 'パスワードは6文字以上で入力してください';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'パスワードが一致しません';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    const result = await signup(name.trim(), email, password);

    if (result.success) {
      onSuccess();
    } else {
      setErrors({ form: result.error || 'サインアップに失敗しました' });
    }

    setLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-[var(--book-cream)] rounded-lg shadow-xl p-8 border-4 border-double border-[var(--book-parchment)]">
        {/* 装飾的なヘッダー */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--book-walnut)] mb-4">
            <svg className="w-8 h-8 text-[var(--book-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[var(--book-ink)]" style={{ fontFamily: 'Georgia, serif' }}>
            アカウント作成
          </h1>
          <p className="text-sm text-[var(--book-faded)] mt-1">読書の旅を始めましょう</p>
        </div>

        {errors.form && (
          <div className="bg-[#FDF2F2] text-[var(--book-burgundy)] p-3 rounded-md mb-4 text-sm border border-[var(--book-burgundy)]">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            type="text"
            label="ユーザー名"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="表示名"
            error={errors.name}
          />

          <Input
            type="email"
            label="メールアドレス"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            error={errors.email}
          />

          <Input
            type="password"
            label="パスワード"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="6文字以上"
            error={errors.password}
          />

          <Input
            type="password"
            label="パスワード（確認）"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="パスワードを再入力"
            error={errors.confirmPassword}
          />

          <Button type="submit" className="w-full" loading={loading}>
            アカウント作成
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t-2 border-[var(--book-parchment)]">
          <p className="text-center text-sm text-[var(--book-sepia)]">
            すでにアカウントをお持ちの方は{' '}
            <Link href="/login" className="text-[var(--book-brown)] hover:text-[var(--book-gold)] font-medium transition-colors">
              ログイン
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
