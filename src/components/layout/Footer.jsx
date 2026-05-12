import { Link } from 'react-router-dom';

const linkGroups = [
  {
    title: 'Product',
    links: [
      { name: 'Goals & OKR', to: '/products/okr' },
      { name: 'Project Management', to: '/products/project' },
      { name: 'HR & People Ops', to: '/products/hr' },
      { name: 'Automation', to: '/products/automation' },
      { name: 'AI Assistant', to: '/products/ai' },
      { name: 'Pricing', to: '/pricing' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { name: 'For HR Teams', to: '/solutions/for-hr' },
      { name: 'For Project Managers', to: '/solutions/for-pm' },
      { name: 'For CEOs', to: '/solutions/for-ceo' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Help Center', to: '/resources/help' },
      { name: 'Integrations', to: '/resources/integrations' },
      { name: 'Security', to: '/security' },
      { name: 'About XCorp', to: '/about' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'Blog', to: '/resources/blog' },
      { name: 'Customers', to: '/customers' },
      { name: 'Contact Sales', to: '/contact-sales' },
      { name: 'Schedule Demo', to: '/demo' },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: '#0B1120' }}>
      {/* Main footer */}
      <div className="container" style={{ paddingTop: '72px', paddingBottom: '56px' }}>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand column — spans 1 column, full width on mobile */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <img src="/logo.png" alt="XCorp" className="h-10 w-auto" />
            </Link>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#8896AB', marginBottom: '20px', maxWidth: '220px' }}>
              All-in-one operations platform for Vietnamese SMEs.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ background: 'rgba(255,255,255,0.06)', color: '#8896AB' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#8896AB'; }}
                aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ background: 'rgba(255,255,255,0.06)', color: '#8896AB' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#8896AB'; }}
                aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#64748B' }}>
                {group.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.to}
                      className="transition-colors"
                      style={{ fontSize: '14px', color: '#8896AB', textDecoration: 'none' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'white'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#8896AB'; }}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ paddingTop: '20px', paddingBottom: '20px' }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p style={{ fontSize: '13px', color: '#64748B' }}>
              © 2026 XCorp. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/policy/privacy" className="transition-colors" style={{ fontSize: '13px', color: '#64748B', textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.color = 'white'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#64748B'; }}>
                Privacy Policy
              </Link>
              <Link to="/policy/terms" className="transition-colors" style={{ fontSize: '13px', color: '#64748B', textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.color = 'white'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#64748B'; }}>
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
