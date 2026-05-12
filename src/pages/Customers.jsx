import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { customers } from '../data/content';

export default function Customers() {
  const [filter, setFilter] = useState('All');
  const industries = ['All', ...new Set(customers.map(c => c.industry))];
  const filtered = filter === 'All' ? customers : customers.filter(c => c.industry === filter);

  return (
    <section className="section section--hero section-bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="section-badge">Customer Stories</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Customers & Case Studies
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
            See how Vietnamese companies use XCorp to streamline operations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {industries.map(ind => (
            <button
              key={ind}
              onClick={() => setFilter(ind)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === ind ? 'btn-primary --text-trial' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--accent-light)] hover:text-[var(--accent)]'}`}
            >
              {ind}
            </button>
          ))}
        </motion.div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[var(--text-secondary)] mb-4">We don't have a case study for this industry yet.</p>
            <Link to="/demo" className="text-[var(--accent)] font-semibold hover:underline">
              Book a free consultation →
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {filtered.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/customers/${c.slug}`}
                  className="card card-hover block p-8 h-full"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--accent-light)] text-[var(--accent)]">
                      {c.industry}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {c.companySize} employees
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-[var(--accent)] font-display mb-2">{c.metric}</div>
                  <p className="text-sm text-[var(--text-secondary)] mb-6 italic">
                    "{c.excerpt}"
                  </p>
                  <span className="text-sm font-semibold text-[var(--accent)]">Read story →</span>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
