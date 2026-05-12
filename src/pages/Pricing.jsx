import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Zap, ShieldCheck, TrendingUp } from 'lucide-react';
import { pricingPlans, moduleAddons } from '../data/pricing';
import FAQAccordion from '../components/FAQAccordion';
import { faqs } from '../data/faqs';

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const toggleAddon = (name) => {
    setSelectedAddons(prev =>
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  const totalAddonPrice = selectedAddons.reduce((sum, name) => {
    const addon = moduleAddons.find(a => a.name === name);
    return sum + (addon ? (annual ? addon.price * 0.8 : addon.price) : 0);
  }, 0);

  return (
    <div>
      {/* ═══════════════════════════════════════════
          Hero
          ═══════════════════════════════════════════ */}
      <section className="section section--hero section-bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container"
        >
          <div className="section-center">
            <div className="section-eyebrow">
              <span className="section-badge">Transparent Pricing</span>
            </div>
            <h1 className="text-h1 section-headline">
              Simple, transparent pricing
            </h1>
            <p className="text-body-lg section-subhead-center">
              Start free. Pay only when you're ready. All plans include a 30-day free trial.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Toggle */}
      <div className="section-bg-white" style={{ marginTop: '-48px', paddingBottom: '48px' }}>
        <div className="container">
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm font-medium ${!annual ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-14 h-7 rounded-full transition-colors ${annual ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'}`}
              aria-label="Toggle annual billing"
            >
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${annual ? 'translate-x-8' : 'translate-x-1'}`} />
            </button>
            <span className={`text-sm font-medium ${annual ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}>
              Annual <span className="text-[var(--success)] text-xs font-semibold">Save 20%</span>
            </span>
          </div>

          {/* Plans */}
          <div className="card-grid card-grid-3 max-w-5xl mx-auto" style={{ gap: '20px' }}>
            {pricingPlans.map((plan, i) => {
              const monthlyPrice = plan.price.monthly;
              const annualPrice = plan.price.annual;
              const displayPrice = annual ? (annualPrice || monthlyPrice) : monthlyPrice;

              if (plan.featured) {
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="pricing-card-featured relative"
                  >
                    {plan.badge && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-[var(--accent)] text-xs font-semibold rounded-full shadow-md">
                        {plan.badge}
                      </div>
                    )}
                    <h3 className="text-eyebrow !text-white/80 mb-1">{plan.name}</h3>
                    <p className="text-sm text-white/70 mb-4">{plan.description}</p>
                    <div className="mb-6">
                      {displayPrice ? (
                        <>
                          <span className="text-4xl font-bold text-white">${displayPrice}</span>
                          <span className="text-sm text-white/70">/user/month</span>
                          {annual && <div className="text-xs text-white/80 mt-1 font-medium">${monthlyPrice}/user/month billed annually</div>}
                        </>
                      ) : (
                        <span className="text-2xl font-bold text-white">Contact us</span>
                      )}
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-white/80">
                          <Check size={16} className="text-white mt-0.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={plan.ctaLink}
                      className="block text-center py-3.5 rounded-xl font-semibold transition-all bg-white text-[var(--accent)] hover:bg-gray-100"
                    >
                      {plan.cta}
                    </Link>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card card-hover rounded-2xl border border-[var(--border)]"
                >
                  <h3 className="text-eyebrow mb-1">{plan.name}</h3>
                  <p className="text-sm text-[var(--text-secondary)] mb-4">{plan.description}</p>
                  <div className="mb-6">
                    {displayPrice ? (
                      <>
                        <span className="text-4xl font-bold text-[var(--text-primary)]">${displayPrice}</span>
                        <span className="text-sm text-[var(--text-muted)]">/user/month</span>
                        {annual && <div className="text-xs text-[var(--success)] mt-1 font-medium">${monthlyPrice}/user/month billed annually</div>}
                      </>
                    ) : (
                      <span className="text-2xl font-bold text-[var(--text-primary)]">Contact us</span>
                    )}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                        <Check size={16} className="text-[var(--success)] mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={plan.ctaLink}
                    className="block text-center py-3.5 rounded-xl font-semibold transition-all btn-secondary !w-full"
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          Module Add-ons (gray bg)
          ═══════════════════════════════════════════ */}
      <section className="section section-bg-gray">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container"
        >
          <div className="section-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[var(--accent)]" />
              <h2 className="text-h2">Module add-ons</h2>
            </div>
            <p className="text-body section-subhead-center">
              Pick individual modules if you don't need a bundle
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="card bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] overflow-hidden">
              {moduleAddons.map((mod, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between px-6 py-4 ${i < moduleAddons.length - 1 ? 'border-b border-[var(--border)]' : ''}`}
                >
                  <div>
                    <span className="text-sm font-medium text-[var(--text-primary)]">{mod.name}</span>
                    <span className="text-sm text-[var(--text-muted)] ml-2">
                      ${annual ? (mod.price * 0.8).toFixed(1) : mod.price}/user/month
                    </span>
                  </div>
                  <button
                    onClick={() => toggleAddon(mod.name)}
                    className={`w-10 h-6 rounded-full transition-colors ${selectedAddons.includes(mod.name) ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'}`}
                    aria-label={`Toggle ${mod.name}`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${selectedAddons.includes(mod.name) ? 'translate-x-5' : 'translate-x-1'}`}
                    />
                  </button>
                </div>
              ))}
            </div>
            {selectedAddons.length > 0 && (
              <div className="mt-6 bg-[var(--bg-secondary)] rounded-2xl p-6 border border-[var(--border)]">
                <p className="text-sm text-[var(--text-secondary)]">
                  Your add-on total: <strong className="text-[var(--text-primary)]">${totalAddonPrice.toFixed(1)}/user/month</strong>
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          FAQ Section
          ═══════════════════════════════════════════ */}
      <section className="section section-bg-gray">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container"
        >
          <div className="max-w-3xl mx-auto">
            <div className="section-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-[var(--accent)]" />
                <h2 className="text-h2">Frequently asked questions</h2>
              </div>
            </div>
            {faqs.map((cat, i) => (
              <div key={i} className="mb-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
                  {cat.category}
                </h3>
                <FAQAccordion items={cat.items} />
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          Enterprise CTA
          ═══════════════════════════════════════════ */}
      <section className="section section-bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container"
        >
          <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-[var(--accent-light)] to-[var(--bg-card)] rounded-3xl p-12 border border-[var(--accent)]/20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[var(--accent)]" />
              <h2 className="text-h2">500+ employees?</h2>
            </div>
            <p className="text-body section-description mx-auto mb-8">
              We'll customize a plan for your organization with volume pricing and dedicated support.
            </p>
            <Link
              to="/contact-sales"
              className="btn-primary inline-flex items-center"
            >
              Contact Sales →
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
