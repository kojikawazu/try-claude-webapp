import { InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, className = '', id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-[var(--book-sepia)] mb-1.5">
          {label}
          {props.required && <span className="text-[var(--book-burgundy)] ml-1">*</span>}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-4 py-2.5 bg-[#FFFDF8] text-[var(--book-ink)] border-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--book-gold)] focus:border-[var(--book-gold)] placeholder-[var(--book-faded)] transition-colors ${
          error ? 'border-[var(--book-burgundy)]' : 'border-[var(--book-parchment)]'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm text-[var(--book-burgundy)]">{error}</p>}
    </div>
  );
}

type TextareaProps = InputHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  rows?: number;
};

export function Textarea({ label, error, className = '', id, rows = 4, ...props }: TextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-[var(--book-sepia)] mb-1.5">
          {label}
          {props.required && <span className="text-[var(--book-burgundy)] ml-1">*</span>}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        className={`w-full px-4 py-2.5 bg-[#FFFDF8] text-[var(--book-ink)] border-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--book-gold)] focus:border-[var(--book-gold)] placeholder-[var(--book-faded)] resize-none transition-colors ${
          error ? 'border-[var(--book-burgundy)]' : 'border-[var(--book-parchment)]'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm text-[var(--book-burgundy)]">{error}</p>}
    </div>
  );
}
