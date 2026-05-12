import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const productData = {
  okr: {
    title: 'Goals & Performance',
    headline: 'Stop reporting OKRs in PowerPoint',
    description: 'Connect company strategy to daily execution. Set OKRs at every level, track progress in real time, and get automated reminders before check-ins.',
    features: [
      'Company OKRs with cascade to teams and individuals',
      'Real-time progress tracking with % completion and status indicators',
      'Automated check-in reminders via email and Slack',
      'Quarterly OKR reports with export to PDF/Excel',
      'Alignment view — see how every team contributes to company goals',
    ],
    who: 'Perfect for CEOs who want visibility and teams that want to stay aligned without endless status meetings.',
  },
  project: {
    title: 'Project & Task Management',
    headline: 'Your projects, finally under control',
    description: 'Asana + ClickUp equivalent, built for Vietnamese teams at a fraction of the cost. Boards, timelines, workload views — all in one place.',
    features: [
      'Kanban boards, List views, Gantt timeline, and Workload view',
      'Milestone tracking with dependencies and critical path',
      'Time tracking with billable hours and team capacity',
      'GitHub/GitLab integration — PRs auto-link to tasks',
      'Slack notifications for task updates and approvals',
    ],
    who: 'For project managers who need one source of truth across engineering, operations, and leadership.',
  },
  automation: {
    title: 'Automation Workflow',
    headline: 'Build workflows in minutes. No engineers required.',
    description: 'Connect HR, projects, and communication with no-code automation. Save hours every week.',
    features: [
      'Visual workflow builder — drag, connect, activate',
      'Triggers: leave approved, milestone missed, new hire, task overdue',
      'Actions: Slack message, create task, email, webhook',
      'Pre-built templates for common workflows',
      'Conditional logic (if/else) for complex automation',
    ],
    who: 'For ops managers who want to eliminate repetitive manual processes.',
  },
  hr: {
    title: 'HR & People Ops',
    headline: 'HR without the spreadsheets',
    description: 'Leave management, timesheets, attendance, and check-in — all in one place. Your HR team stops chasing people for approvals.',
    features: [
      'Leave management: annual, sick, unpaid, remote — all with approval workflows',
      'Timesheet with weekly/monthly views and project tagging',
      'Check-in & attendance with optional GPS for field teams',
      'Payroll-ready export in Vietnamese labor law format',
      'Automated leave balance calculations and reminders',
    ],
    who: 'For HR teams currently managing leave in Excel and chasing approvals through Zalo.',
  },
  ai: {
    title: 'AI Assistant',
    headline: 'Your operations, intelligently automated',
    description: 'A built-in AI that understands your data, answers questions, and surfaces problems before they escalate.',
    features: [
      'Meeting summarizer — auto-transcribe, extract action items, push to tasks',
      'Smart Q&A — "What\'s the status of Project Alpha?" pulls from tasks',
      'Blocker detection — flags tasks 2+ days overdue on critical path',
      'Onboarding assistant — answers "Who do I talk to about expense claims?"',
      'Trend analysis — spots patterns in project delays and HR data',
    ],
    who: 'For teams that want to stop asking "Where does this stand?" and just know.',
  },
};

export default function ProductDetail() {
  const { slug } = useParams();
  const product = productData[slug];

  if (!product) {
    return (
      <section className="section section-bg-white">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">Coming soon</h1>
          <p className="text-[var(--text-secondary)] mb-8">We're building this module. Stay tuned.</p>
          <Link to="/products" className="text-[var(--accent)] hover:underline">← Back to all products</Link>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="section section--hero section-bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Link to="/products" className="text-sm text-[var(--accent)] hover:underline mb-4 inline-block">← All products</Link>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">{product.headline}</h1>
              <p className="text-lg text-[var(--text-secondary)] mb-6">{product.description}</p>
              <ul className="space-y-3 mb-8">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--accent)] font-bold mt-0.5">✓</span> {f}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-[var(--text-muted)] mb-8 italic">{product.who}</p>
              <Link to="/signup" className="inline-flex items-center px-8 py-3 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[var(--accent-hover)] transition-all">Start Free Trial →</Link>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-[var(--border)] shadow-sm h-80 flex items-center justify-center">
              <p className="text-[var(--text-muted)] text-sm">Product mockup — {product.title}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-bg-gray">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-4">Ready to get started?</h2>
          <p className="text-[var(--text-secondary)] mb-8 text-center">Start your free 30-day trial. No credit card required.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="btn-primary">Start Free Trial <ArrowRight size={16} className="ml-1.5" /></Link>
            <Link to="/demo" className="px-8 py-3 border-2 border-[var(--border)] text-[var(--text-primary)] font-semibold rounded-xl hover:border-[var(--accent)] transition-all">Schedule a Demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
