import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Layout, Zap, Users, Sparkles, ArrowRight, Check, ChevronRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const CountUp = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setIsVisible(true), 100); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (!isVisible) return;
    let startTime;
    const animate = (ct) => {
      if (!startTime) startTime = ct;
      const p = Math.min((ct - startTime) / (duration * 1000), 1);
      setCount(Math.floor(p * end));
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);
  return <span>{isVisible ? `${count}${suffix}` : '0'}</span>;
};

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }} transition={{ duration: 0.5, delay }}>
    {children}
  </motion.div>
);

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ═══ Section 1 — HERO ═══ */}
      <section className="section section--hero section-bg-white overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center hero-layout">
            {/* Left: Text — 55% */}
            <div className="lg:col-span-7">
              <FadeIn delay={0}>
                <div className="section-eyebrow">
                  <span className="section-badge">All-in-one operations platform</span>
                </div>
                <h1 className="text-display" style={{ marginBottom: '20px' }}>
                  Still juggling Excel, Slack,<br />
                  Asana, and <span className="text-[var(--accent)]">four other tools?</span>
                </h1>
                <p className="text-body-lg" style={{ maxWidth: '52ch', marginBottom: '40px' }}>
                  XCorp replaces your scattered stack with one platform — OKR, projects, HR, automation, and AI in one place. Built for Vietnamese SMEs. <strong className="text-[var(--text-primary)]"><br />30% to 80% cheaper</strong> than the tools you're replacing.
                </p>
                <div className="btn-row" style={{ marginBottom: '16px' }}>
                  <Link to="/signup" className="btn-primary inline-flex items-centers">
                    Start Free for 30 Days
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                  <Link to="/demo" className="btn-secondary">
                    Watch a 3-minute demo
                  </Link>
                </div>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  No credit card required · Setup in under 10 min · Vietnamese support
                </p>
              </FadeIn>
            </div>

            {/* Right: UI Mockup — 45% */}
            <div className="lg:col-span-5 hero-mockup">
              <FadeIn delay={0.15}>
                <div
                  className="bg-white rounded-[16px] overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.08)] border border-[var(--border)]"
                  style={{ transform: 'perspective(1000px) rotateY(-4deg)' }}
                >
                  <div className="h-8 bg-[var(--bg-secondary)] flex items-center px-4 gap-1.5 border-b border-[var(--border)]">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-semibold text-[var(--text-primary)]">Company OKRs — Q2 2026</h3>
                      <span className="px-2 py-0.5 rounded-full bg-[var(--accent-light)] text-xs font-medium text-[var(--accent)]">Live</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      {[
                        { label: 'Revenue Growth', value: 68, color: 'text-[var(--success)]' },
                        { label: 'Customer Satisfaction', value: 85, color: 'text-[var(--purple)]' },
                        { label: 'Product Launch', value: 42, color: 'text-[var(--accent)]' },
                      ].map((s) => (
                        <div key={s.label} className="bg-[var(--bg-secondary)] rounded-xl p-3">
                          <p className="text-xs text-[var(--text-muted)] mb-1">{s.label}</p>
                          <p className={`text-2xl font-bold ${s.color}`}><CountUp end={s.value} suffix="%" /></p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-[var(--accent-light)] rounded-xl p-4 border border-[var(--accent)]/15">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                          <Sparkles size={15} className="text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[var(--accent)]">AI Assistant</p>
                          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                            Task "Design homepage" is 2 days overdue. Should I notify the team?
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Section 2 — PROBLEM MIRROR ═══ */}
      <section className="section section-bg-gray">
        <div className="container">
          <div className="section-center" style={{ marginBottom: 'var(--gap-subhead-to-content)' }}>
            <FadeIn delay={0}>
              <div className="section-eyebrow">
                <span className="section-badge">The problem</span>
              </div>
              <h2 className="text-h1 section-headline">
                Your team is productive.<br />
                <span className="text-[var(--text-muted)]">Your tools are not.</span>
              </h2>
              <p className="text-body-lg" style={{ maxWidth: '52ch', margin: '0 auto', lineHeight: '1.8' }}>
                Most SMEs run on 6+ disconnected tools. The result? Wasted time, missed context, and frustrated teams.
              </p>
            </FadeIn>
          </div>

          <div className="card-grid card-grid-3" style={{ gap: 'var(--gap-between-cards)' }}>
            {[
              { icon: '🔐', title: 'Too many logins', desc: 'HR is in Bamboo. Projects are in Asana. Goals are in a PowerPoint no one updates. Finance is asking for reports that live in three places.' },
              { icon: '📊', title: 'Reporting takes forever', desc: 'Every week someone manually pulls data from four tools into Excel. Then the Excel is already outdated by the time it\'s shared.' },
              { icon: '🔗', title: 'Nothing talks to each other', desc: 'When a project milestone slips, HR doesn\'t know. When an employee is on leave, the PM doesn\'t know. You find out too late, every time.' },
            ].map((card, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="card card-hover bg-[var(--bg-card)]">
                  <div className="card-icon bg-[var(--bg-secondary)]" style={{ fontSize: '20px', padding: '12px' }}>
                    {card.icon}
                  </div>
                  <h3 className="card-title">{card.title}</h3>
                  <p className="card-description">{card.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Section 3 — SOLUTION OVERVIEW ═══ */}
      <section className="section section-bg-white">
        <div className="container">
          <div className="section-center" style={{ marginBottom: 'var(--gap-subhead-to-content)' }}>
            <FadeIn delay={0}>
              <div className="section-eyebrow">
                <span className="section-badge">One platform, everything connected</span>
              </div>
              <h2 className="text-h1 section-headline">Replace five tools with one.</h2>
              <p className="text-body-lg" style={{ maxWidth: '52ch', margin: '0 auto', lineHeight: '1.8' }}>
                Everything your team needs — in one place that actually makes sense.
              </p>
            </FadeIn>
          </div>

          <div className="card-grid card-grid-auto" style={{ gap: '20px' }}>
            {[
              { icon: Target, name: 'Goals & Performance', desc: 'Set company OKRs, cascade to teams and individuals. Track progress in real time.', slug: '/products/okr', color: 'var(--accent)', bg: 'var(--accent-light)' },
              { icon: Layout, name: 'Project & Task Management', desc: 'Boards, lists, milestones, time tracking — everything your teams need.', slug: '/products/project', color: 'var(--success)', bg: '#ECFDF5' },
              { icon: Users, name: 'HR & People', desc: 'Employee records, leave management, performance reviews in one place.', slug: '/products/hr', color: 'var(--purple)', bg: 'var(--purple-light)' },
              { icon: Zap, name: 'Automation', desc: 'Connect your tools and automate repetitive tasks with AI-powered workflows.', slug: '/products/automation', color: 'var(--warning)', bg: '#FFFBEB' },
              { icon: Sparkles, name: 'AI Assistant', desc: 'Intelligent insights, automated reporting, and proactive suggestions.', slug: '/products/ai', color: 'var(--purple)', bg: 'var(--purple-light)' },
              { icon: Target, name: 'Analytics', desc: 'Real-time dashboards and reports to make data-driven decisions.', slug: '/products/analytics', color: '#2563EB', bg: '#EFF6FF' },
            ].map((p, i) => (
              <FadeIn key={i} delay={0.05 * i}>
                <Link to={p.slug} className="card card-hover block h-full flex flex-col bg-[var(--bg-card)]" style={{ padding: '32px' }}>
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: p.bg }}>
                      <p.icon size={22} style={{ color: p.color }} />
                    </div>
                    <ChevronRight size={18} className="text-[var(--text-muted)] flex-shrink-0" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]" style={{ fontSize: '17px', fontWeight: 600, marginBottom: '8px' }}>
                    {p.name}
                  </h3>
                  <p className="card-description flex-1" style={{ marginBottom: 'auto' }}>
                    {p.desc}
                  </p>
                  <span className="text-sm font-semibold text-[var(--accent)] mt-4 inline-block">
                    Explore →
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Section 4 — SOCIAL PROOF ═══ */}
      <section className="section section-bg-dark">
        <div className="container">
          {/* Stats */}
          <FadeIn delay={0}>
            <div className="card-grid card-grid-4" style={{ gap: 'var(--gap-between-cards)', marginBottom: '72px' }}>
              {[
                { num: <><CountUp end={200} suffix="+" /></>, label: 'Companies using XCorp' },
                { num: <><CountUp end={85} suffix="%" /></>, label: 'Reduction in reporting time' },
                { num: <>4.8</>, label: 'Average satisfaction score' },
                { num: <><CountUp end={80} suffix="%" /></>, label: 'Max cost savings vs. old stack' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-[56px] font-bold text-white leading-none mb-2" style={{ color: i === 0 ? 'var(--accent)' : 'white' }}>
                    {s.num}
                  </p>
                  <p style={{ fontSize: '15px', color: 'var(--text-muted-on-dark)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Quote Cards */}
          <div className="card-grid card-grid-2" style={{ gap: 'var(--gap-between-cards)' }}>
            {[
              { quote: '"XCorp replaced Asana, BambooHR, and our Excel reporting in one month. Our weekly report went from 4 hours to 15 minutes."', name: 'Minh Nguyen', title: 'COO, TechVina' },
              { quote: '"The AI Assistant alone saved our PM team 10+ hours a week. Automated standups, smart task assignments — game changer."', name: 'Tran Thi Lan', title: 'VP of Operations, Saigon Digital' },
            ].map((q, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div
                  className="rounded-[16px] p-8"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <Quote size={36} className="text-[var(--accent)] mb-6" />
                  <p className="text-[17px] text-white leading-relaxed italic mb-6">{q.quote}</p>
                  <div>
                    <p className="text-sm font-semibold text-white">{q.name}</p>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted-on-dark)' }}>{q.title}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Section 5 — PERSONA PATHS ═══ */}
      <section className="section section-bg-white">
        <div className="container">
          <div className="section-center" style={{ marginBottom: 'var(--gap-subhead-to-content)' }}>
            <FadeIn delay={0}>
              <div className="section-eyebrow">
                <span className="section-badge">Built for every role</span>
              </div>
              <h2 className="text-h1">One platform, different views for each team.</h2>
            </FadeIn>
          </div>

          <div className="card-grid card-grid-3" style={{ gap: 'var(--gap-between-cards)' }}>
            {[
              {
                badge: 'For HR teams',
                title: 'HR without spreadsheets',
                desc: 'Leave management, timesheets, performance reviews — all connected to your projects and OKRs.',
                features: ['Automated leave approvals', 'Timesheet with GPS check-in', 'Payroll-ready exports'],
                slug: '/solutions/for-hr',
              },
              {
                badge: 'For PMs',
                title: 'Projects that actually ship',
                desc: 'From OKRs to daily tasks — see the full picture without switching between tools.',
                features: ['Kanban, timeline & list views', 'Milestone & dependency tracking', 'AI blocker detection'],
                slug: '/solutions/for-pm',
              },
              {
                badge: 'For CEOs',
                title: 'One dashboard to lead',
                desc: 'See company health at a glance — OKR progress, financial metrics, team velocity.',
                features: ['Executive dashboard with KPIs', 'Automated weekly reports', 'Cost comparison vs. old stack'],
                slug: '/solutions/for-ceo',
              },
            ].map((card, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <Link to={card.slug} className="persona-card block h-full flex flex-col">
                  <span className="role-badge">
                    {card.badge}
                  </span>
                  <h3 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>{card.title}</h3>
                  <p className="card-description" style={{ marginBottom: '24px' }}>{card.desc}</p>
                  <div className="space-y-2" style={{ marginBottom: 'auto' }}>
                    {card.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <Check size={16} className="text-[var(--success)] flex-shrink-0" /> {f}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-[var(--accent)] mt-6">See {card.badge.replace('For ', '')} features →</span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Section 6 — INTEGRATIONS STRIP ═══ */}
      <section className="section section--sm section-bg-gray">
        <div className="container">
          <div className="section-center">
            <FadeIn delay={0}>
              <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '12px', letterSpacing: '0.08em' }}>
                Connects with the tools you already use
              </p>
              <div className="flex items-center justify-center gap-12 flex-wrap" style={{ marginBottom: '32px' }}>
                {['Slack', 'Jira', 'GitHub', 'GitLab', 'Bitbucket'].map((name) => (
                  <div key={name} className="flex flex-col items-center gap-2" style={{ filter: 'grayscale(1)', opacity: 0.5, transition: 'all 200ms ease' }}
                    onMouseEnter={e => { e.currentTarget.style.filter = 'grayscale(0)'; e.currentTarget.style.opacity = '1'; }}
                    onMouseLeave={e => { e.currentTarget.style.filter = 'grayscale(1)'; e.currentTarget.style.opacity = '0.5'; }}>
                    <div className="w-10 h-10 rounded-lg bg-[var(--bg-primary)] border border-[var(--border)] flex items-center justify-center text-sm font-bold text-[var(--text-muted)]">
                      {name[0]}
                    </div>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{name}</span>
                  </div>
                ))}
              </div>
              <Link to="/resources/integrations" className="text-sm font-semibold text-[var(--accent)] hover:underline">
                See all integrations →
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══ Section 7 — PRICING TEASER ═══ */}
      <section className="section section-bg-white">
        <div className="container">
          <div className="section-center" style={{ marginBottom: 'var(--gap-subhead-to-content)' }}>
            <FadeIn delay={0}>
              <div className="section-eyebrow">
                <span className="section-badge">Simple, transparent pricing</span>
              </div>
              <h2 className="text-h1 section-headline">Start free. Pay only when you're ready.</h2>
              <p className="text-body-lg" style={{ maxWidth: '52ch', margin: '0 auto', lineHeight: '1.8' }}>
                30-day free trial on all plans. No credit card required.
              </p>
            </FadeIn>
          </div>

          <div className="card-grid card-grid-3" style={{ gap: '20px', maxWidth: '1024px', margin: '0 auto' }}>
            {/* Basic Ops */}
            <div className="card bg-[var(--bg-card)]" style={{ padding: '36px 32px', borderRadius: '20px' }}>
              <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>Basic Ops</p>
              <p className="text-sm text-[var(--text-secondary)] mt-1 mb-4">For small teams getting started</p>
              <p className="text-[36px] font-bold text-[var(--text-primary)]">$9</p>
              <p className="text-sm text-[var(--text-muted)]">/user/month</p>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '24px 0' }} />
              <ul className="space-y-2.5">
                {['OKR management', 'Task & project boards', 'Basic reporting', 'Email support'].map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <Check size={16} className="text-[var(--success)] flex-shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="btn-primary w-full text-center mt-8 block">Start Free Trial</Link>
            </div>

            {/* Full Ops — featured */}
            <div className="pricing-card-featured relative" style={{ padding: '36px 32px', borderRadius: '20px', marginTop: '-8px', marginBottom: '-8px' }}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-[var(--accent)] text-xs font-semibold rounded-full shadow-md">
                Most Popular
              </div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-white/80">Full Ops</p>
              <p className="text-sm mt-1 mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>For growing companies</p>
              <p className="text-[36px] font-bold text-white">$19</p>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>/user/month</p>
              <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.2)', margin: '24px 0' }} />
              <ul className="space-y-2.5">
                {['Everything in Basic', 'HR & People Ops module', 'Advanced analytics', 'Integrations', 'Priority support'].map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
                    <Check size={16} className="text-white flex-shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="block w-full text-center py-3.5 rounded-xl font-semibold border-2 text-white mt-8" style={{ borderColor: 'rgba(255,255,255,0.3)' }}
  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
  Start Free Trial</Link>
            </div>

            {/* Advanced Ops */}
            <div className="card bg-[var(--bg-card)]" style={{ padding: '36px 32px', borderRadius: '20px' }}>
              <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>Advanced Ops</p>
              <p className="text-sm text-[var(--text-secondary)] mt-1 mb-4">For enterprises with custom needs</p>
              <p className="text-[36px] font-bold text-[var(--text-primary)]">$39</p>
              <p className="text-sm text-[var(--text-muted)]">/user/month</p>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '24px 0' }} />
              <ul className="space-y-2.5">
                {['Everything in Full Ops', 'AI Assistant', 'Custom workflows', 'API access', 'Dedicated support'].map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <Check size={16} className="text-[var(--success)] flex-shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact-sales" className="btn-secondary w-full text-center mt-8 block">Contact Sales</Link>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link to="/pricing" className="text-sm font-semibold text-[var(--accent)] hover:underline">
              View full pricing details →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ Section 8 — FINAL CTA ═══ */}
      <section className="section section-bg-accent">
        <div className="container">
          <div className="section-center">
            <FadeIn delay={0}>
              <h2 className="text-h1 text-white" style={{ color: 'white', marginBottom: '20px' }}>
                Stop switching tabs.<br />
                Start shipping.
              </h2>
              <p className="text-body-lg" style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '46ch', margin: '0 auto 40px' }}>
                Start free. No credit card. Vietnamese support included.
              </p>
              <div className="btn-row justify-center" style={{ marginBottom: '24px' }}>
                <Link to="/signup" className="btn-primary inline-flex items-center">
                  Start Free for 30 Days
                  <ArrowRight className="ml-2" size={18} />
                </Link>
                <Link to="/demo" className="btn-secondary !border-white/20 !text-white/90 hover:!border-white/40 hover:!bg-white/10">
                  Schedule a Demo
                </Link>
              </div>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Free · No credit card · Vietnamese support included
              </p>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
