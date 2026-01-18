import { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed border-2';

  const variantStyles = {
    primary: 'bg-[var(--book-brown)] text-[var(--book-cream)] border-[var(--book-gold)] hover:bg-[var(--book-walnut)] focus:ring-[var(--book-gold)]',
    secondary: 'bg-transparent text-[var(--book-brown)] border-[var(--book-brown)] hover:bg-[var(--book-parchment)] focus:ring-[var(--book-brown)]',
    danger: 'bg-[var(--book-burgundy)] text-[var(--book-cream)] border-[var(--book-burgundy)] hover:opacity-90 focus:ring-[var(--book-burgundy)]',
    ghost: 'bg-transparent text-[var(--book-sepia)] border-transparent hover:bg-[var(--book-parchment)] focus:ring-[var(--book-parchment)]',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          読み込み中...
        </>
      ) : (
        children
      )}
    </button>
  );
}
