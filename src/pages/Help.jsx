import { useState } from 'react';
import { motion } from 'framer-motion';
import FAQAccordion from '../components/FAQAccordion';
import { faqs } from '../data/faqs';
import { Search, HelpCircle, Mail } from 'lucide-react';

const categories = ['All', ...faqs.map(f => f.category)];

export default function Help() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const allItems = faqs.flatMap(c => c.items.map(i => ({ ...i, cat: c.category })));
  const filtered = allItems.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(search.toLowerCase()) || item.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === 'All' || item.cat === category;
    return matchesSearch && matchesCat;
  });

  return (
    <section className="section section--hero section-bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container max-w-3xl"
      >
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <HelpCircle className="w-5 h-5 text-[var(--accent)]" />
            <span className="section-badge">Help Center</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Find answers to common questions
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search for answers..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 outline-none transition-all bg-[var(--bg-card)]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-12 justify-center"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === cat ? 'btn-primary' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--accent-light)] hover:text-[var(--accent)]'}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 rounded-3xl bg-[var(--bg-secondary)] flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-10 h-10 text-[var(--text-muted)]" />
            </div>
            <p className="text-lg text-[var(--text-secondary)] mb-4">Can't find your answer?</p>
            <a
              href="mailto:support@XCorp.app"
              className="inline-flex items-center gap-2 text-[var(--accent)] font-semibold hover:gap-3 transition-all"
            >
              <Mail className="w-4 h-4" />
              Chat with support
            </a>
          </motion.div>
        ) : (
          <>
            <p className="text-sm text-[var(--text-muted)] mb-8 text-center">
              {filtered.length} result{filtered.length > 1 ? 's' : ''}
            </p>
            <FAQAccordion items={filtered} />
          </>
        )}
      </motion.div>
    </section>
  );
}
