'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';

type BookFormData = {
  title: string;
  author: string;
  publisher: string;
  publishedDate: string;
  description: string;
  coverImage: string;
};

type BookFormProps = {
  onSubmit: (data: BookFormData) => void;
  onCancel: () => void;
};

export function BookForm({ onSubmit, onCancel }: BookFormProps) {
  const [formData, setFormData] = useState<BookFormData>({
    title: '',
    author: '',
    publisher: '',
    publishedDate: '',
    description: '',
    coverImage: '',
  });
  const [errors, setErrors] = useState<Partial<BookFormData>>({});

  const validate = () => {
    const newErrors: Partial<BookFormData> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'タイトルは必須です';
    }

    if (!formData.author.trim()) {
      newErrors.author = '著者は必須です';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        title: formData.title.trim(),
        author: formData.author.trim(),
        publisher: formData.publisher.trim(),
        description: formData.description.trim(),
        coverImage: formData.coverImage.trim(),
      });
    }
  };

  const handleChange = (field: keyof BookFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="タイトル"
        required
        value={formData.title}
        onChange={(e) => handleChange('title', e.target.value)}
        placeholder="書籍のタイトル"
        error={errors.title}
      />

      <Input
        label="著者"
        required
        value={formData.author}
        onChange={(e) => handleChange('author', e.target.value)}
        placeholder="著者名"
        error={errors.author}
      />

      <Input
        label="出版社"
        value={formData.publisher}
        onChange={(e) => handleChange('publisher', e.target.value)}
        placeholder="出版社名"
      />

      <Input
        type="date"
        label="出版日"
        value={formData.publishedDate}
        onChange={(e) => handleChange('publishedDate', e.target.value)}
      />

      <Input
        type="url"
        label="表紙画像URL"
        value={formData.coverImage}
        onChange={(e) => handleChange('coverImage', e.target.value)}
        placeholder="https://..."
      />

      <Textarea
        label="概要"
        value={formData.description}
        onChange={(e) => handleChange('description', e.target.value)}
        placeholder="書籍の概要"
        rows={4}
      />

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          キャンセル
        </Button>
        <Button type="submit">登録する</Button>
      </div>
    </form>
  );
}
