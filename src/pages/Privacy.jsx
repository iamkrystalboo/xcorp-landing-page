import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Database, Cloud, User, Mail, FileText } from 'lucide-react';

export default function Privacy() {
  const sections = [
    { title: '1. Introduction', content: 'XCorp ("we," "us," "our") operates XCorp.app. This policy explains how we collect, use, and protect your personal data.', icon: ShieldCheck },
    { title: '2. Information We Collect', content: 'We collect information you provide: name, email, company details, and account credentials. We also collect usage data: pages visited, features used, and interactions.', icon: Database },
    { title: '3. How We Use Your Data', content: 'We use your data to provide and improve our service, communicate with you, process transactions, and comply with legal obligations. We never sell your personal data.', icon: User },
    { title: '4. Data Sharing', content: 'We do not share your personal data with third parties except: service providers (hosting, analytics), legal requirements, and with your explicit consent.', icon: Cloud },
    { title: '5. Data Security', content: 'We implement encryption at rest and in transit, access controls, and regular security audits. However, no method of transmission is 100% secure.', icon: Lock },
    { title: '6. Your Rights', content: 'You can access, update, export, or delete your data at any time from your account settings. Contact privacy@XCorp.app for assistance.', icon: User },
    { title: '7. Contact', content: 'Questions? Contact us at privacy@XCorp.app or write to: XCorp, Ho Chi Minh City, Vietnam.', icon: Mail },
  ];

  return (
    <section className="section section--hero section-bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container max-w-3xl"
      >
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ShieldCheck className="w-5 h-5 text-[var(--accent)]" />
            <span className="section-badge">Privacy Policy</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            Last updated: March 2026
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((sec, i) => (
            <motion.section
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card card-hover p-6 md:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--accent-light)] flex items-center justify-center flex-shrink-0">
                  <sec.icon size={24} className="text-[var(--accent)]" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-3">
                    {sec.title}
                  </h2>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {sec.content}
                  </p>
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <FileText className="w-4 h-4" />
            <span>For any questions, contact privacy@XCorp.app</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
