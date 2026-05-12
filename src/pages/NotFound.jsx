import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section section-bg-white">
      <div className="text-center max-w-lg">
        <div className="text-8xl font-bold text-[var(--border)] mb-4 font-display">404</div>
        <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">Page not found</h1>
        <p className="text-[var(--text-secondary)] mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[var(--accent-hover)] transition-all">Back to home</Link>
          <Link to="/resources/help" className="px-6 py-3 border-2 border-[var(--border)] rounded-xl font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] transition-all">Visit Help Center</Link>
        </div>
        <div className="mt-12 max-w-sm mx-auto">
          <p className="text-sm text-[var(--text-muted)] mb-3">Or search for what you need:</p>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input type="text" placeholder="Search..." className="w-full pl-12 pr-5 py-3 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
