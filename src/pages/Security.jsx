import { Link } from 'react-router-dom';
import { Shield, Lock, Key, Server, Clock, CheckCircle } from 'lucide-react';

const items = [
  { icon: Lock, title: 'Data Encryption', desc: 'All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Your data is protected at every layer.' },
  { icon: Key, title: 'Access Controls', desc: 'Role-based permissions (RBAC) let you control who sees what. SSO/SAML available on Advanced plan.' },
  { icon: Shield, title: 'Compliance', desc: 'Our infrastructure and practices comply with Vietnamese data regulations. Data is processed in accordance with local law.' },
  { icon: Server, title: 'Infrastructure', desc: 'Hosted on AWS AP-Southeast-1 (Singapore). Enterprise-grade infrastructure with automatic failover.' },
  { icon: Clock, title: 'Uptime SLA', desc: '99.9% uptime guaranteed for Advanced plan. Regular penetration testing and security audits.' },
  { icon: CheckCircle, title: 'Data Ownership', desc: 'You own your data. Export anytime. No lock-in, no hidden fees. We never use your data for training.' },
];

export default function Security() {
  return (
    <section className="section section--hero section-bg-white">
      <div className="container max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">Enterprise-grade security for Vietnamese SMEs</h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">Your data is safe with XCorp. We follow industry best practices for security and compliance.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {items.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-[var(--border)]">
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-light)] flex items-center justify-center mb-4">
                <item.icon size={20} className="text-[var(--accent)]" />
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center bg-[var(--accent-light)] rounded-2xl p-12 border border-[var(--accent)]/20">
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">Questions about security?</h2>
          <p className="text-[var(--text-secondary)] mb-8">We're happy to share our security whitepaper or discuss your requirements.</p>
          <Link to="/contact-sales" className="inline-flex items-center px-8 py-3 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[var(--accent-hover)] transition-all">Talk to our team →</Link>
        </div>
      </div>
    </section>
  );
}
