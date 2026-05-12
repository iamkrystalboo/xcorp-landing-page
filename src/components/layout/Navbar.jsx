import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Target, Layout, Zap, Users, Sparkles, HelpCircle, Grid3X3, BookOpen, ChevronRight, BarChart3, GitPullRequest } from 'lucide-react';

const menuItems = [
  {
    label: 'Products',
    type: 'products',
    columns: [
      {
        title: 'Operations',
        items: [
          { icon: Target, name: 'Goals & OKR', desc: 'OKR/KPI tracking & reviews', slug: '/products/okr' },
          { icon: Layout, name: 'Project Management', desc: 'Tasks, boards & milestones', slug: '/products/project' },
          { icon: BarChart3, name: 'Analytics', desc: 'Real-time dashboards & reports', slug: '/products/analytics' },
        ],
      },
      {
        title: 'People & AI',
        items: [
          { icon: Users, name: 'HR & People Ops', desc: 'Leave, timesheets & attendance', slug: '/products/hr' },
          { icon: Sparkles, name: 'AI Assistant', desc: 'Smart insights & automation', slug: '/products/ai' },
          { icon: Zap, name: 'Automation', desc: 'No-code workflow builder', slug: '/products/automation' },
        ],
      },
    ],
  },
  {
    label: 'Solutions',
    type: 'solutions',
    columns: [
      {
        title: 'By Role',
        items: [
          { name: 'For HR Teams', slug: '/solutions/for-hr' },
          { name: 'For Project Managers', slug: '/solutions/for-pm' },
          { name: 'For CEOs & Leadership', slug: '/solutions/for-ceo' },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    type: 'resources',
    columns: [
      {
        title: 'Learn',
        items: [
          { name: 'Help Center', slug: '/resources/help' },
          { name: 'Integrations', slug: '/resources/integrations' },
          { name: 'Blog', slug: '/resources/blog', comingSoon: true },
        ],
      },
    ],
  },
];

export default function Navbar() {
  const location = useLocation();
  const pathname = location.pathname;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const closeTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('[data-dropdown]')) setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEscape = (e) => { if (e.key === 'Escape') setOpenDropdown(null); };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const isActive = (path) => pathname === path || pathname.startsWith(path + '/');

  const MegaDropdown = ({ type, columns }) => (
    <div className="flex gap-0" style={{ minWidth: columns.length > 1 ? '520px' : '220px' }}>
      {columns.map((col, ci) => (
        <div key={ci} className={ci > 0 ? 'border-l border-[var(--border)]' : ''}>
          <div className="px-5 py-4">
            <p className="text-caption mb-3 tracking-wider" style={{ fontSize: '11px', letterSpacing: '0.08em' }}>{col.title}</p>
            <div className="flex flex-col gap-0.5" style={{ minWidth: '180px' }}>
              {col.items.map((item, ii) => (
                <Link
                  key={ii}
                  to={item.slug}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    item.comingSoon
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-[var(--accent-light)] group'
                  }`}
                  onClick={(e) => { if (item.comingSoon) e.preventDefault(); }}
                  {...(item.comingSoon ? { 'aria-disabled': true } : {})}
                >
                  {item.icon && (
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-muted)] flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent-light)] transition-colors">
                      <item.icon size={16} className="text-[var(--accent)]" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{item.name}</p>
                    {item.desc && <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{item.desc}</p>}
                    {item.comingSoon && <span className="text-[10px] font-medium text-[var(--warning)]">Coming soon</span>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
          {type === 'products' && ci === columns.length - 1 && (
            <div className="px-5 pb-4 pt-0">
              <Link to="/products" className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline">
                View all features <ChevronRight size={12} />
              </Link>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/85 backdrop-blur-lg border-b border-[var(--border)] shadow-xs' : 'bg-transparent'
      }`}
      data-dropdown
    >
      <div className="container" style={{ padding: '0 var(--space-8)' }}>
        <div className="flex items-center justify-between" style={{ height: '64px' }}>
          {/* Logo */}
          <Link to="/">
            <img src="/logo.png" alt="XCorp" className="h-15 w-auto" style={{ objectFit: 'contain' }} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center" style={{ gap: '36px' }}>
            {menuItems.map((item) => (
              <div key={item.type} className="relative">
                <button
                  onMouseEnter={() => { clearTimeout(closeTimeout.current); setOpenDropdown(item.type); }}
                  onMouseLeave={() => { closeTimeout.current = setTimeout(() => setOpenDropdown(null), 150); }}
                  onClick={() => setOpenDropdown(openDropdown === item.type ? null : item.type)}
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    openDropdown === item.type
                      ? 'text-[var(--accent)] bg-[var(--accent-muted)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                  }`}
                  aria-expanded={openDropdown === item.type}
                  aria-haspopup="true"
                >
                  {item.label} <ChevronDown size={13} className={`transition-transform ${openDropdown === item.type ? 'rotate-180' : ''}`} />
                </button>
                {openDropdown === item.type && (
                  <div
                    onMouseEnter={() => clearTimeout(closeTimeout.current)}
                    onMouseLeave={() => { closeTimeout.current = setTimeout(() => setOpenDropdown(null), 150); }}
                    className="absolute left-0 top-full pt-2 z-50"
                  >
                    <div className="bg-white border border-[var(--border)] rounded-xl shadow-xl overflow-hidden">
                      <MegaDropdown type={item.type} columns={item.columns} />
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link
              to="/pricing"
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive('/pricing') ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
              }`}
            >
              Pricing
            </Link>
          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center" style={{ gap: 'var(--space-2)' }}>
            <Link to="/login" className="btn-ghost text-sm">
              Log in
            </Link>
            <Link to="/signup" className="btn-primary" style={{ height: '36px', padding: '0 16px', fontSize: '13px' }}>
              Start Free Trial
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-xl overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <img src="/logo.png" alt="XCorp" className="h-15 w-auto" style={{ objectFit: 'contain' }} />
              </Link>
              <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>

            <div className="px-5 py-4 space-y-3">
              {menuItems.map((item) => (
                <MobileSection key={item.type} title={item.label} icon={<ChevronDown size={14} />}>
                  {item.columns.map((col) => (
                    <div key={col.title}>
                      <p className="text-caption px-3 py-1.5">{col.title}</p>
                      {col.items.map((sub) => (
                        <Link key={sub.slug} to={sub.slug} onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[var(--accent-light)] transition-colors">
                          {sub.icon && (
                            <div className="w-8 h-8 rounded-lg bg-[var(--accent-muted)] flex items-center justify-center flex-shrink-0">
                              <sub.icon size={15} className="text-[var(--accent)]" />
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-medium text-[var(--text-primary)]">{sub.name}</p>
                            {sub.desc && <p className="text-xs text-[var(--text-tertiary)]">{sub.desc}</p>}
                          </div>
                        </Link>
                      ))}
                    </div>
                  ))}
                </MobileSection>
              ))}
              <Link to="/pricing" onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
                Pricing
              </Link>
            </div>

            <div className="px-5 py-4 border-t border-[var(--border)] space-y-3">
              <Link to="/login" onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-2.5 border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--bg-secondary)] transition-colors">
                Log in
              </Link>
              <Link to="/signup" onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-2.5 bg-[var(--accent)] text-white rounded-lg text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors">
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileSection({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
        {title} <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="ml-2 mt-1 space-y-0.5">{children}</div>}
    </div>
  );
}
