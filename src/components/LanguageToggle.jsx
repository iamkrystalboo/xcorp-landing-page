import { useState, useEffect } from 'react';

export default function LanguageToggle() {
  const [lang, setLang] = useState(() => localStorage.getItem('XCorp-lang') || 'en');

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('XCorp-lang', lang);
  }, [lang]);

  const toggle = () => setLang(l => l === 'en' ? 'vi' : 'en');

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] transition-colors"
      aria-label="Toggle language"
    >
      <span className={lang === 'en' ? 'text-[var(--accent)]' : ''}>EN</span>
      <span className="text-[var(--text-muted)]">|</span>
      <span className={lang === 'vi' ? 'text-[var(--accent)]' : ''}>VI</span>
    </button>
  );
}
