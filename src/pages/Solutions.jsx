import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Briefcase, Target, ArrowRight, Check } from 'lucide-react';

const solutions = [
  {
    icon: Users,
    title: 'For HR & People Ops',
    slug: '/solutions/for-hr',
    color: 'bg-purple-100 text-purple-600',
    description: 'Leave management, timesheets, performance — connected to your projects and OKRs. No more spreadsheets.',
    features: ['Automated leave approvals', 'Timesheet with GPS check-in', 'Performance review cycles', 'Payroll-ready exports'],
  },
  {
    icon: Briefcase,
    title: 'For Project Managers',
    slug: '/solutions/for-pm',
    color: 'bg-emerald-100 text-emerald-600',
    description: 'From OKRs to daily tasks — see the full picture without switching between Asana, Jira, and Slack.',
    features: ['Kanban, timeline & list views', 'Milestone & dependency tracking', 'Time tracking & workload', 'AI-powered blocker detection'],
  },
  {
    icon: Target,
    title: 'For CEOs & Leadership',
    slug: '/solutions/for-ceo',
    color: 'bg-blue-100 text-blue-600',
    description: 'Company health at a glance. OKR progress, financial metrics, team velocity — one dashboard to lead.',
    features: ['Executive KPI dashboard', 'Automated weekly reports', 'Cross-department visibility', 'Cost comparison vs. old stack'],
  },
];

export default function Solutions() {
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
              <span className="section-badge">Solutions by Role</span>
            </div>
            <h1 className="text-h1 section-headline">
              Built for your team. Works for everyone.
            </h1>
            <p className="text-body-lg section-subhead-center">
              Each team sees XCorp differently — and that's the point. Here's how XCorp adapts to your role.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          Solutions Grid
          ═══════════════════════════════════════════ */}
      <section className="section section-bg-gray">
        <div className="container">
          <div className="card-grid card-grid-3" style={{ gap: '24px' }}>
            {solutions.map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={sol.slug}
                  className="persona-card block h-full flex flex-col"
                >
                  <div className={`w-14 h-14 rounded-2xl ${sol.color} flex items-center justify-center mb-4`}>
                    <sol.icon size={28} />
                  </div>
                  <h2 className="text-h2 mb-3">{sol.title}</h2>
                  <p className="card-description mb-6">
                    {sol.description}
                  </p>
                  <div className="space-y-2 mb-6">
                    {sol.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                        <Check size={16} className="text-[var(--success)] flex-shrink-0" /> {f}
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <span className="text-sm font-semibold text-[var(--accent)]">
                      Learn more <ArrowRight size={14} className="inline ml-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
