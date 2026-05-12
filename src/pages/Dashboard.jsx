import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  return (
    <section className="section section-bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card card-hover max-w-2xl w-full p-12 text-center"
      >
        <div className="w-20 h-20 rounded-3xl bg-[var(--accent-light)] flex items-center justify-center mx-auto mb-6">
          <LayoutDashboard size={40} className="text-[var(--accent)]" />
        </div>
        <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">
          You're logged in!
        </h1>
        <p className="text-lg text-[var(--text-secondary)] mb-8">
          This is a prototype. In production, you'd be redirected to your XCorp dashboard.
        </p>
        <Link
          to="/"
          className="btn-primary --text-trial inline-flex items-center"
        >
          Back to home <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </motion.div>
    </section>
  );
}
