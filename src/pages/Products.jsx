import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Layout, Zap, Users, Sparkles, ArrowRight, LayoutGrid, BarChart3 } from 'lucide-react';

const clusters = [
  {
    icon: Target,
    title: 'Goals & Performance',
    slug: '/products/okr',
    color: 'bg-blue-100 text-blue-600',
    features: ['Company OKRs → Team OKRs → Individual OKRs', 'Real-time progress tracking', 'Automated check-in reminders', 'Quarterly OKR reports'],
    mockup: 'KPI Dashboard'
  },
  {
    icon: Layout,
    title: 'Project & Task Management',
    slug: '/products/project',
    color: 'bg-emerald-100 text-emerald-600',
    features: ['Kanban boards + List + Timeline views', 'Milestones & dependencies', 'Time tracking & workload', 'Slack + GitHub integrations'],
    mockup: 'Project Board'
  },
  {
    icon: Zap,
    title: 'Automation Workflow',
    slug: '/products/automation',
    color: 'bg-amber-100 text-amber-600',
    features: ['No-code visual workflow builder', 'Triggers: HR, Projects, Notifications', 'Custom actions & conditions', 'Slack/Zalo notifications'],
    mockup: 'Automation Builder'
  },
  {
    icon: Users,
    title: 'HR & People Ops',
    slug: '/products/hr',
    color: 'bg-rose-100 text-rose-600',
    features: ['Leave management (annual, sick, unpaid)', 'Timesheet & attendance tracking', 'Check-in with GPS (mobile)', 'Payroll-ready export'],
    mockup: 'HR Portal'
  },
  {
    icon: Sparkles,
    title: 'AI Assistant',
    slug: '/products/ai',
    color: 'bg-purple-100 text-purple-600',
    features: ['Meeting summarizer & action items', 'Smart Q&A about your data', 'Blocker detection & alerts', 'Onboarding assistant'],
    mockup: 'AI Chat'
  },
];

export default function Products() {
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
              <div className="flex items-center justify-center gap-2 mb-6">
                <LayoutGrid className="w-5 h-5 text-[var(--accent)]" />
                <span className="section-badge">All-in-one Operations</span>
              </div>
            </div>
            <h1 className="text-h1 section-headline">
              Five powerful modules.<br />One seamless workflow.
            </h1>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          Products Grid
          ═══════════════════════════════════════════ */}
      <section className="section section-bg-gray">
        <div className="container space-y-24">
          {clusters.map((mod, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`grid md:grid-cols-2 gap-12 lg:gap-16 items-center ${i % 2 === 1 ? '' : ''}`}
            >
              <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                <div className={`w-14 h-14 rounded-2xl ${mod.color} flex items-center justify-center mb-4`}>
                  <mod.icon size={28} />
                </div>
                <h2 className="text-h1 mb-4">
                  {mod.title}
                </h2>
                <ul className="space-y-4 mb-8">
                  {mod.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-body text-[var(--text-secondary)]">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${mod.color.split(' ')[1]}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={mod.slug}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3 transition-all"
                >
                  Explore {mod.title.split(' ')[0]} <ArrowRight size={14} />
                </Link>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`card card-hover bg-[var(--bg-card)] rounded-2xl p-6 shadow-xl border border-[var(--border)] h-72 flex flex-col ${i % 2 === 1 ? 'md:order-1' : ''}`}
              >
                <div className="bg-[var(--bg-secondary)] rounded-xl p-6 flex-1 flex items-center justify-center">
                  <mod.icon size={48} className={`${mod.color.split(' ')[1]} opacity-20`} />
                  <p className="ml-4 text-2xl font-bold text-[var(--text-primary)]">{mod.mockup}</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>Real-time dashboard</span>
                  <span className="text-[var(--success)]">● Live</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
