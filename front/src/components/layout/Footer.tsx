export function Footer() {
  return (
    <footer className="bg-[var(--book-walnut)] border-t-4 border-[var(--book-gold)] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-[var(--book-gold)]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span className="text-lg font-bold text-[var(--book-cream)]" style={{ fontFamily: 'Georgia, serif' }}>
              TechBook Review
            </span>
          </div>
          <div className="w-24 h-0.5 bg-[var(--book-gold)] opacity-50" />
          <p className="text-center text-[var(--book-parchment)] text-sm">
            &copy; {new Date().getFullYear()} TechBook Review. All rights reserved.
          </p>
          <p className="text-center text-[var(--book-faded)] text-xs italic">
            「読書は心の栄養」
          </p>
        </div>
      </div>
    </footer>
  );
}
