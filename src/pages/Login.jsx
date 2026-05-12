import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { mockLogin } from '../data/mockApi';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (locked) return;
    setSubmitting(true);
    setError('');
    try {
      await mockLogin({ email, password });
      window.location.href = '/dashboard';
    } catch {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (newAttempts >= 5) {
        setLocked(true);
        setError('Too many attempts. Please try again in 5 minutes.');
      } else {
        setError('Incorrect email or password.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = () => {
    setForgotSent(true);
    toast.success('Check your email for a reset link.');
  };

  const updateField = (setter) => (e) => {
    setter(e.target.value);
    if (error) setError('');
  };

  const inputStyle = (hasError) => ({
    width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
    border: `1px solid ${hasError ? 'var(--danger)' : 'var(--border)'}`,
    outline: 'none', transition: 'all 150ms ease', background: 'white',
  });

  return (
    <section className="section section-bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* ═══ Left — Brand + Trust ═══ */}
          <div className="lg:col-span-5">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="lg:sticky lg:top-24" style={{ maxWidth: '380px' }}>
                <h1 className="text-h1 mb-4">Welcome back</h1>
                <p className="text-body-lg mb-8" style={{ lineHeight: '1.7' }}>
                  {forgotMode ? 'Enter your email and we\'ll send a reset link.' : 'Log in to your XCorp account.'}
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-light)] flex items-center justify-center flex-shrink-0">
                      <Lock size={16} className="text-[var(--accent)]" />
                    </div>
                    Secured with 256-bit encryption
                  </div>
                  <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-light)] flex items-center justify-center flex-shrink-0">
                      <ShieldCheck size={16} className="text-[var(--accent)]" />
                    </div>
                    SOC 2 compliant & enterprise-ready
                  </div>
                </div>

                <div className="card" style={{ background: 'var(--bg-secondary)', border: 'none', borderRadius: '16px', padding: '20px' }}>
                  <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    New here?{' '}
                    <Link to="/signup" className="font-semibold" style={{ color: 'var(--accent)' }}>
                      Create a free account →
                    </Link>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ═══ Right — Form ═══ */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="card rounded-2xl p-8 md:p-10 border border-[var(--border)]" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}>
                {forgotMode ? (
                  forgotSent ? (
                    <div className="text-center py-6">
                      <div className="w-16 h-16 rounded-3xl bg-green-100 flex items-center justify-center mx-auto mb-5">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                      </div>
                      <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-2">Check your email</h2>
                      <p className="text-sm text-[var(--text-secondary)] mb-6">We've sent a password reset link to <strong>{email}</strong>.</p>
                      <button onClick={() => { setForgotMode(false); setForgotSent(false); }}
                        className="btn-ghost text-sm font-medium" style={{ color: 'var(--accent)' }}>
                        Back to login
                      </button>
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6">Reset your password</h2>
                      <form onSubmit={(e) => { e.preventDefault(); handleForgot(); }} className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Email <span className="text-[var(--danger)]">*</span></label>
                          <input
                            type="email" value={email} onChange={updateField(setEmail)}
                            required placeholder="you@company.com"
                            style={inputStyle(false)}
                            className="input-field"
                          />
                        </div>
                        <button type="submit"
                          style={{
                            width: '100%', padding: '14px 24px', borderRadius: '10px', fontSize: '15px',
                            fontWeight: 600, border: 'none', cursor: 'pointer',
                            background: 'var(--accent)', color: 'white', transition: 'all 200ms ease',
                          }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-hover)'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent)'; }}
                        >
                          Send reset link <ArrowRight size={16} className="inline ml-1" />
                        </button>
                        <button type="button" onClick={() => setForgotMode(false)}
                          className="btn-ghost w-full text-sm" style={{ color: 'var(--text-muted)' }}>
                          Back to login
                        </button>
                      </form>
                    </div>
                  )
                ) : (
                  <div>
                    <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6">Log in</h2>
                    <form onSubmit={handleLogin} className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Email <span className="text-[var(--danger)]">*</span></label>
                        <input
                          type="email" value={email} onChange={updateField(setEmail)}
                          required placeholder="you@company.com"
                          style={inputStyle(!!error)}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Password <span className="text-[var(--danger)]">*</span></label>
                        <input
                          type="password" value={password} onChange={updateField(setPassword)}
                          required placeholder="Your password"
                          style={inputStyle(!!error)}
                          className="input-field"
                        />
                      </div>

                      {error && (
                        <div className="flex items-start gap-2 p-3 rounded-lg" style={{ background: '#FEF2F2', border: '1px solid rgba(239,68,68,0.15)' }}>
                          <span style={{ color: 'var(--danger)', fontSize: '13px' }}>
                            {error}
                          </span>
                        </div>
                      )}

                      <button type="submit" disabled={submitting || locked}
                        style={{
                          width: '100%', padding: '14px 24px', borderRadius: '10px', fontSize: '15px',
                          fontWeight: 600, border: 'none', cursor: submitting || locked ? 'not-allowed' : 'pointer',
                          background: submitting || locked ? 'var(--text-muted)' : 'var(--accent)',
                          color: 'white', transition: 'all 200ms ease',
                        }}
                        onMouseEnter={e => { if (!submitting && !locked) e.currentTarget.style.background = 'var(--accent-hover)'; }}
                        onMouseLeave={e => { if (!submitting && !locked) e.currentTarget.style.background = 'var(--accent)'; }}
                      >
                        {submitting ? (
                          <span className="flex items-center justify-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Logging in…
                          </span>
                        ) : 'Log in →'}
                      </button>

                      <div className="flex items-center justify-between">
                        <button type="button" onClick={() => setForgotMode(true)}
                          className="btn-ghost text-sm" style={{ color: 'var(--accent)' }}>
                          Forgot password?
                        </button>
                        <Link to="/signup" className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
                          Sign up
                        </Link>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
