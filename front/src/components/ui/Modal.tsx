'use client';

import { ReactNode, useEffect } from 'react';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-[var(--book-walnut)] bg-opacity-70" onClick={onClose} />
      <div className="relative bg-[var(--book-cream)] rounded-lg shadow-2xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto border-4 border-double border-[var(--book-parchment)]">
        <div className="flex items-center justify-between p-4 border-b-2 border-[var(--book-parchment)] bg-[var(--book-paper)]">
          <h2 className="text-lg font-semibold text-[var(--book-ink)]" style={{ fontFamily: 'Georgia, serif' }}>{title}</h2>
          <button
            onClick={onClose}
            className="text-[var(--book-faded)] hover:text-[var(--book-brown)] transition-colors p-1 rounded-full hover:bg-[var(--book-parchment)]"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
