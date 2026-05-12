import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, ArrowRight, Newspaper, Mail, Sparkles } from 'lucide-react';

export default function Blog() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setState('submitting');
    setTimeout(() => {
      setState('success');
    }, 800);
  };

  return (
    <section className="section section-bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card card-hover max-w-lg w-full p-12 text-center"
      >
        <div className="w-20 h-20 rounded-3xl bg-[var(--accent-light)] flex items-center justify-center mx-auto mb-6">
          <Newspaper size={40} className="text-[var(--accent)]" />
        </div>
        <h1 className="font-display text-4xl font-bold text-[var(--text-primary)] mb-4">
          Blog — Coming Soon
        </h1>
        <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-md mx-auto">
          Insights on operations, AI, and scaling Vietnamese businesses.
        </p>

        {state === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[var(--success)]/10 rounded-2xl p-8 border border-[var(--success)]/20"
          >
            <Check size={40} className="text-[var(--success)] mx-auto mb-4" />
            <p className="text-[var(--success)] font-semibold">You're on the list!</p>
            <p className="text-sm text-[var(--success)]/80 mt-2">
              We'll send you our first 3 articles when we go live.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              className="flex-1 px-5 py-4 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 outline-none transition-all bg-[var(--bg-card)]"
            />
            <button
              type="submit"
              disabled={state === 'submitting'}
              className="btn-primary whitespace-nowrap"
            >
              {state === 'submitting' ? <Loader2 size={18} className="animate-spin mx-auto" /> : 'Notify me'}
            </button>
          </form>
        )}

        {state === 'idle' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-[var(--text-muted)] mt-6"
          >
            <span className="flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3" />
              We'll email you when we launch. No spam.
            </span>
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
