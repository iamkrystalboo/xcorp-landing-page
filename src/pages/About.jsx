import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { team } from '../data/content';

export default function About() {
  return (
    <section className="section section--hero section-bg-white">
      <div className="container max-w-4xl">
        {/* Story */}
        <section className="text-center mb-20">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-6">Built by Vietnamese operators, for Vietnamese companies</h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            We built XCorp because we lived the problem — running a company on 8 different tools and spending more time on admin than on actual work. Every Friday, someone manually consolidated data from four tools into Excel. That Excel was outdated by Monday.
          </p>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed mt-4">
            So we built one platform that does everything. OKRs, projects, HR, automation, and AI — connected, real-time, and affordable for Vietnamese SMEs.
          </p>
        </section>

        {/* Team */}
        <section className="mb-20">
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-8 text-center">Our team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[var(--border)] text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-purple-600 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{member.name.charAt(0)}</span>
                </div>
                <h3 className="font-semibold text-[var(--text-primary)] mb-1">{member.name}</h3>
                <p className="text-sm text-[var(--accent)] font-medium">{member.role}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{member.focus}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Ecosystem */}
        <section className="bg-[var(--bg-secondary)] rounded-2xl p-8 border border-[var(--border)] mb-12">
          <p className="text-sm text-[var(--text-secondary)]">Part of the xperc ecosystem. <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">xperc.com</a> (AI consulting) · syrix.ai (AI engine)</p>
        </section>

        {/* CTA */}
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">Ready to streamline your operations?</h2>
          <Link to="/signup" className="btn-primary">Start Free for 30 Days <ArrowRight size={16} className="ml-1.5" /></Link>
        </div>
      </div>
    </section>
  );
}
