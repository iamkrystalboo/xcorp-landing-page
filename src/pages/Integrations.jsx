import { useState } from 'react';
import { motion } from 'framer-motion';
import { integrations } from '../data/content';
import { Search, Link, Clock, ArrowRight } from 'lucide-react';

export default function Integrations() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const cats = ['All', ...new Set(integrations.map(i => i.category))];
  const filtered = integrations.filter(i => {
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = filter === 'All' || i.category === filter;
    return matchSearch && matchCat;
  });

  return (
    <section className="section section--hero section-bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container max-w-4xl"
      >
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Link className="w-5 h-5 text-[var(--accent)]" />
            <span className="section-badge">Integrations</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            XCorp connects with the tools you already use
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search integrations..."
              className="w-full pl-12 pr-5 py-4 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 outline-none transition-all bg-[var(--bg-card)]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-12 justify-center"
        >
          {cats.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === c ? 'btn-primary' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--accent-light)] hover:text-[var(--accent)]'}`}
            >
              {c}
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
              <Clock className="w-10 h-10 text-[var(--text-muted)]" />
            </div>
            <p className="text-lg text-[var(--text-secondary)] mb-4">Don't see your tool?</p>
            <a
              href="mailto:integrations@XCorp.app"
              className="inline-flex items-center gap-2 text-[var(--accent)] font-semibold hover:gap-3 transition-all"
            >
              Request an integration
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((int, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`card card-hover p-6 ${int.comingSoon ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className={`font-semibold text-lg ${int.comingSoon ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
                    {int.name}
                  </h3>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--bg-secondary)] text-[var(--text-muted)]">
                    {int.category}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] mb-4">
                  {int.description}
                </p>
                {int.comingSoon ? (
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--warning)] font-medium">
                    <Clock className="w-3 h-3" />
                    Coming Soon
                  </span>
                ) : (
                  <a
                    href={int.setupUrl || '#'}
                    className="inline-flex items-center gap-1 text-xs text-[var(--accent)] font-medium hover:gap-2 transition-all"
                  >
                    View setup guide
                    <ArrowRight className="w-3 h-3" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
