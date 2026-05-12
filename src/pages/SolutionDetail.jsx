import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, X, Check, ArrowLeft, Play } from 'lucide-react';

const data = {
  'for-hr': {
    title: 'For HR & People Ops',
    headline: 'Everything your HR team needs. Nothing they don\'t.',
    pains: ['Leave tracking in 5 Excel tabs', 'Chasing timesheets every Friday', 'Building reports from scratch monthly', 'Same HR questions on repeat'],
    features: ['Automated leave approvals', 'Timesheet & attendance with GPS check-in', 'AI answers HR policy questions instantly', 'Payroll-ready exports (VN labor law)'],
    workflow: 'Employee submits leave → Manager approves in 1 click → Calendar syncs → HR exports payroll-ready data',
    quote: 'We shut down our HR system within the first month. Leave approvals that used to take 2 days now take 5 minutes.',
    quoteRole: 'HR Manager, logistics company',
  },
  'for-pm': {
    title: 'For Project Managers',
    headline: 'Ship projects. Stop babysitting status updates.',
    pains: ['Jira + Asana + Slack — disconnected', 'Status reports outdated before shared', 'No visibility into team capacity', 'Blockers discovered way too late'],
    features: ['Kanban, Gantt & Timeline views', 'GitHub/GitLab auto-linked PRs', 'Slack push notifications', 'Time tracking + capacity planning'],
    workflow: 'Create task → Assign → Developer pushes PR (auto-linked) → Review → Merge → Status updates everyone automatically',
    quote: 'We replaced Jira, Asana, and our status meeting in one month. Friday afternoons are actually productive now.',
    quoteRole: 'Engineering Manager, IT company',
  },
  'for-ceo': {
    title: 'For CEOs & Leadership',
    headline: 'See everything. Decide faster.',
    pains: ['Finding project slips too late', 'No single source of truth', 'Chasing 3 people for a status update', 'HR issues invisible until someone quits'],
    features: ['Real-time OKR dashboard', 'At-risk project alerts', 'Team capacity overview', 'HR snapshot — headcount & turnover'],
    workflow: 'Open XCorp dashboard → See OKR progress → Spot at-risk projects → See team health → Make decisions — all before morning coffee',
    quote: 'I used to spend 2 hours every Monday morning reading status reports. Now I open my dashboard and know everything in 5 minutes.',
    quoteRole: 'CEO, construction firm (300 employees)',
  },
};

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }} transition={{ duration: 0.5, delay }}>
    {children}
  </motion.div>
);

export default function SolutionDetail() {
  const { slug } = useParams();
  const solution = data[slug];
  if (!solution) return (
    <section className="section section-bg-white">
      <div className="container"><p>Solution not found. <Link to="/solutions" className="text-[var(--accent)]">← Back</Link></p></div>
    </section>
  );

  return (
    <div>
      {/* ═══ HERO ═══ */}
      <section className="section section--hero section-bg-white">
        <div className="container">
          <Link to="/solutions" className="text-sm text-[var(--accent)] hover:underline mb-5 inline-flex items-center gap-1">
            <ArrowLeft size={14} /> All solutions
          </Link>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h1 className="text-h1 mb-5" style={{ maxWidth: '480px' }}>
                {solution.headline}
              </h1>
              <Link to="/signup" className="btn-primary inline-flex items-center" style={{ height: '48px', padding: '0 32px', fontSize: '15px' }}>
                Start Free Trial <ArrowRight size={16} className="ml-1.5" />
              </Link>
            </div>
            <div className="space-y-4">
              <div className="card bg-[var(--bg-card)] p-8" style={{ borderRadius: '16px' }}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                  <Play size={14} className="text-[var(--accent)]" /> How it works
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{solution.workflow}</p>
              </div>
              <div className="p-8" style={{ background: 'var(--accent-light)', borderRadius: '16px', border: '1px solid rgba(37,99,235,0.12)' }}>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed mb-3 italic">
                  &ldquo;{solution.quote}&rdquo;
                </p>
                <p className="text-xs text-[var(--text-muted)]">— {solution.quoteRole}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ THE PAIN — Warm/urgent section ═══ */}
      <section className="section section-bg-gray" style={{ paddingBottom: '0' }}>
        <div className="container">
          <FadeIn delay={0}>
            <div className="text-center mb-12">
              <span className="section-badge" style={{ background: '#FEF2F2', borderColor: 'rgba(239,68,68,0.2)', color: '#DC2626' }}>The problem</span>
              <h2 className="text-h1 mt-4 mb-3">Does this sound familiar?</h2>
              <p className="text-body-lg" style={{ maxWidth: '420px', margin: '0 auto' }}>
                Before XCorp, teams like yours were stuck with these frustrations.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-4" style={{ maxWidth: '800px', margin: '0 auto' }}>
            {solution.pains.map((pain, i) => (
              <FadeIn key={i} delay={0.05 * i}>
                <div className="flex items-start gap-3 p-5 rounded-2xl transition-all"
                  style={{ background: '#FEF2F2', border: '1px solid rgba(239,68,68,0.15)' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(239,68,68,0.1)' }}>
                    <X size={15} style={{ color: '#DC2626' }} />
                  </div>
                  <p className="text-sm font-medium" style={{ color: '#991B1B', lineHeight: '1.5' }}>{pain}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THE FIX — Confident/solution section ═══ */}
      <section className="section-bg-accent" style={{ padding: '72px 0' }}>
        <div className="container">
          <FadeIn delay={0}>
            <div className="text-center mb-12">
              <span className="section-badge" style={{ background: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>The solution</span>
              <h2 className="text-h1 mt-4 mb-3" style={{ color: 'white' }}>XCorp fixes all of this.</h2>
              <p className="text-body-lg" style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '420px', margin: '0 auto' }}>
                One platform. One login. Everything connected.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-4" style={{ maxWidth: '800px', margin: '0 auto' }}>
            {solution.features.map((feature, i) => (
              <FadeIn key={i} delay={0.05 * i}>
                <div className="flex items-start gap-3 p-5 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(255,255,255,0.2)' }}>
                    <Check size={15} className="text-white" />
                  </div>
                  <p className="text-sm font-medium" style={{ color: 'white', lineHeight: '1.5' }}>{feature}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* CTA — strategic placement after The Fix */}
          <FadeIn delay={0.2}>
            <div className="text-center mt-12">
              <Link to="/signup" className="inline-flex items-center" style={{
                gap: '6px', height: '48px', padding: '0 32px', fontSize: '15px',
                fontWeight: 600, borderRadius: '10px', color: 'white',
                border: '2px solid rgba(255,255,255,0.3)',
                cursor: 'pointer', transition: 'all 200ms ease', textDecoration: 'none',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                Start Free Trial <ArrowRight size={16} />
              </Link>
              <p className="text-sm mt-3" style={{ color: 'rgba(255,255,255,0.6)' }}>
                No credit card required · 30-day free trial
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="section section-bg-gray text-center">
        <div className="container">
          <FadeIn delay={0}>
            <h2 className="text-h1 mb-3">
              Ready to transform your{' '}
              {solution.title.split(' ')[1]?.toLowerCase() || 'team'}?
            </h2>
            <p className="text-body-lg mb-8" style={{ maxWidth: '400px', margin: '0 auto var(--space-8)' }}>
              Start free. No credit card required.
            </p>
            <div className="btn-row justify-center">
              <Link to="/signup" className="btn-primary inline-flex items-center" style={{ height: '48px', padding: '0 32px', fontSize: '15px' }}>
                Start Free Trial <ArrowRight size={16} className="ml-1.5" />
              </Link>
              <Link to="/demo" className="btn-secondary">Schedule Demo</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
