'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Input';
import { StarRating } from './StarRating';

type ReviewFormProps = {
  onSubmit: (data: { rating: number; content: string }) => void;
  onCancel: () => void;
};

export function ReviewForm({ onSubmit, onCancel }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState<{ rating?: string; content?: string }>({});

  const validate = () => {
    const newErrors: { rating?: string; content?: string } = {};

    if (rating === 0) {
      newErrors.rating = '評価を選択してください';
    }

    if (content.trim().length < 10) {
      newErrors.content = 'レビュー内容は10文字以上で入力してください';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ rating, content: content.trim() });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          評価 <span className="text-red-500">*</span>
        </label>
        <StarRating rating={rating} size="lg" interactive onChange={setRating} />
        {errors.rating && <p className="mt-1 text-sm text-red-500">{errors.rating}</p>}
      </div>

      <Textarea
        label="レビュー内容"
        required
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="この本を読んだ感想を書いてください..."
        rows={5}
        error={errors.content}
      />

      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onCancel}>
          キャンセル
        </Button>
        <Button type="submit">投稿する</Button>
      </div>
    </form>
  );
}
