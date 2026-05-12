import { motion } from 'framer-motion';
import { FileText, CheckCircle, Shield, AlertCircle, User, CreditCard, Database, Server, Gavel, Mail } from 'lucide-react';

export default function Terms() {
  const sections = [
    { title: '1. Acceptance of Terms', content: 'By accessing XCorp.app, you agree to these terms. If you do not agree, do not use the service.', icon: CheckCircle },
    { title: '2. Account Registration', content: 'You must provide accurate information and keep your credentials secure. You are responsible for all activity under your account.', icon: User },
    { title: '3. Free Trial', content: 'The 30-day free trial includes all features. No credit card is required during the trial period.', icon: CreditCard },
    { title: '4. Paid Plans', content: 'Plans are billed monthly or annually. You can upgrade, downgrade, or cancel at any time. Refunds are prorated for annual plans.', icon: CreditCard },
    { title: '5. Data Ownership', content: 'You retain full ownership of your data. We may use anonymized, aggregated data for product improvement.', icon: Database },
    { title: '6. Service Level', content: 'We strive for 99.9% uptime. Advanced plan includes an SLA. We are not liable for damages from service interruptions.', icon: Server },
    { title: '7. Termination', content: 'Either party may terminate at any time. Your data can be exported before deletion. We retain data for 30 days post-termination.', icon: AlertCircle },
    { title: '8. Limitation of Liability', content: 'XCorp is not liable for indirect, incidental, or consequential damages. Our total liability is limited to the amount paid in the last 12 months.', icon: Shield },
    { title: '9. Governing Law', content: 'These terms are governed by the laws of Vietnam. Disputes will be resolved in Ho Chi Minh City courts.', icon: Gavel },
    { title: '10. Contact', content: 'Questions? Contact us at legal@XCorp.app.', icon: Mail },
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
            <FileText className="w-5 h-5 text-[var(--accent)]" />
            <span className="section-badge">Terms of Service</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Terms of Service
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
          transition={{ delay: 1 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <FileText className="w-4 h-4" />
            <span>For any questions, contact legal@XCorp.app</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
