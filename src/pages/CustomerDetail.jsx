import { useParams, Link } from 'react-router-dom';
import { customers } from '../data/content';
import { ArrowRight } from 'lucide-react';

export default function CustomerDetail() {
  const { slug } = useParams();
  const customer = customers.find(c => c.slug === slug);
  if (!customer) return <section className="section section-bg-white"><div className="text-center"><h1 className="font-display text-3xl font-bold mb-4">Case study not found</h1><Link to="/customers" className="text-[var(--accent)] hover:underline">← All customers</Link></div></section>;

  return (
    <section className="section section-bg-white">
      <div className="container max-w-3xl">
        <Link to="/customers" className="text-sm text-[var(--accent)] hover:underline mb-8 inline-block">← All case studies</Link>
        
        {/* Company Snapshot */}
        <div className="bg-white rounded-2xl p-8 border border-[var(--border)] shadow-sm mb-12">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="px-3 py-1 rounded-full bg-[var(--accent-light)] text-[var(--accent)] text-xs font-semibold">{customer.industry}</span>
            <span className="px-3 py-1 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-xs font-medium">{customer.companySize} employees</span>
            <span className="px-3 py-1 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-xs font-medium">Replaced: {customer.toolsReplaced.join(', ')}</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">A {customer.industry.toLowerCase()} company with {customer.companySize} employees</h1>
          <div className="text-2xl font-bold text-[var(--accent)] font-display">{customer.metric}</div>
        </div>

        {/* The Challenge */}
        <section className="mb-12"><h2 className="font-display text-2xl font-bold mb-4">The challenge</h2><p className="text-[var(--text-secondary)] leading-relaxed">{customer.challenge}</p></section>

        {/* Implementation */}
        <section className="mb-12"><h2 className="font-display text-2xl font-bold mb-4">What they implemented</h2>
          <div className="flex flex-wrap gap-2 mb-4">{customer.modulesUsed.map((m,i)=><span key={i} className="px-3 py-1 rounded-full bg-[var(--accent-light)] text-[var(--accent)] text-xs font-semibold">{m}</span>)}</div>
          <p className="text-[var(--text-secondary)] leading-relaxed">{customer.implementation}</p></section>

        {/* Results */}
        <section className="mb-12"><h2 className="font-display text-2xl font-bold mb-4">Results</h2>
          <div className="bg-white rounded-2xl border border-[var(--border)] overflow-hidden">
            <table className="w-full text-sm">
              <thead><tr className="bg-[var(--bg-secondary)]"><th className="text-left px-6 py-3 font-semibold text-[var(--text-primary)]">Metric</th><th className="text-left px-6 py-3 font-semibold text-[var(--text-muted)]">Before</th><th className="text-left px-6 py-3 font-semibold text-[var(--accent)]">After</th></tr></thead>
              <tbody>{customer.results.map((r,i)=>(
                <tr key={i} className="border-t border-[var(--border)]"><td className="px-6 py-4 text-[var(--text-primary)]">{r.label}</td><td className="px-6 py-4 text-[var(--text-muted)]">{r.before}</td><td className="px-6 py-4 text-[var(--accent)] font-semibold">{r.after}</td></tr>
              ))}</tbody></table></div></section>

        {/* Quote */}
        <div className="bg-[var(--accent-light)] rounded-2xl p-8 border border-[var(--accent)]/20 mb-12">
          <p className="text-lg text-[var(--text-primary)] leading-relaxed mb-4">"{customer.quote}"</p>
          <p className="text-sm text-[var(--text-muted)]">— {customer.quoteRole}</p></div>

        {/* CTA */}
        <div className="text-center"><h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">See if XCorp fits your team</h2>
          <Link to="/signup" className="inline-flex items-center px-8 py-3 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[var(--accent-hover)] transition-all">Start Free Trial →</Link></div>
      </div>
    </section>
  );
}
