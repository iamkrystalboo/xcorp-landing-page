import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Check, ArrowRight, ShieldCheck, Clock, Upload, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockSignup } from '../data/mockApi';
import { toast } from 'sonner';

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
  fullName: z.string().min(2, 'Full name is required'),
  company: z.string().min(1, 'Company name is required'),
  role: z.string().min(1, 'Please select your role'),
  companySize: z.string().min(1, 'Please select company size'),
  useCase: z.string().min(1, 'Please select a primary use case'),
  password: z.string().min(8, 'Password must be at least 8 characters').regex(/[A-Z]/, 'Must include 1 uppercase letter').regex(/[0-9]/, 'Must include 1 number'),
  confirmPassword: z.string(),
  terms: z.literal(true, { errorMap: () => ({ message: 'Please accept the terms' }) }),
}).refine(d => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

const benefits = [
  { icon: Check, text: 'All features included — no limited trial' },
  { icon: Clock, text: 'Setup in under 10 minutes' },
  { icon: Upload, text: 'Import from Asana, Jira, or Excel' },
  { icon: Headphones, text: 'Vietnamese support team available' },
];

export default function Signup() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [emailWarn, setEmailWarn] = useState(false);

  const { register, handleSubmit, watch, formState: { errors, isValid }, setError } = useForm({ resolver: zodResolver(schema), mode: 'onChange' });

  const password = watch('password') || '';
  const email = watch('email') || '';

  const getPwStrength = () => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score <= 1 ? 'weak' : score <= 2 ? 'medium' : 'strong';
  };

  const pwStrength = getPwStrength();

  const onPersonalEmail = (e) => {
    const val = e.target.value;
    const personalDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
    setEmailWarn(personalDomains.some(d => val.toLowerCase().includes(`@${d}`)));
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await mockSignup(data);
      setSuccess(true);
      toast.success('Account created successfully!');
    } catch (err) {
      if (err.error === 'email_exists') {
        setError('email', { message: 'An account with this email already exists' });
      } else {
        toast.error('Something went wrong. Please try again or contact support@XCorp.app');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <section className="section section-bg-white">
        <div className="container--sm text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="w-20 h-20 rounded-3xl bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-[var(--success)]" />
            </div>
            <h2 className="text-h1 mb-3">Your account is ready!</h2>
            <p className="text-body-lg mb-8">We sent a confirmation email to <strong>{email}</strong>.</p>
            <div className="card bg-[var(--bg-secondary)] rounded-2xl p-6 mb-8 text-left space-y-4" style={{ maxWidth: '420px', margin: '0 auto' }}>
              <p className="text-sm font-semibold text-[var(--text-primary)]">What's next:</p>
              {[
                'Check your email and verify your account',
                "We'll guide you through importing your first project",
                'Your 30-day trial starts now',
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                  <Check size={18} className="text-[var(--success)] mt-0.5 flex-shrink-0" />
                  {step}
                </div>
              ))}
            </div>
            <Link to="/dashboard" className="btn-primary inline-flex items-center gap-2">
              Open XCorp <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* ═══ Left Panel — Trust & Benefits ═══ */}
          <div className="lg:col-span-5">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="lg:sticky lg:top-24" style={{ maxWidth: '380px' }}>
                {/* Logo */}
                <h1 className="text-h1 mb-4">
                  Start your free trial
                </h1>
                <p className="text-body-lg mb-8" style={{ lineHeight: '1.7' }}>
                  No credit card required. Full access to all features for 30 days.
                </p>

                {/* Benefits */}
                <div className="space-y-4 mb-8">
                  {benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <div className="w-8 h-8 rounded-lg bg-[var(--accent-light)] flex items-center justify-center flex-shrink-0">
                        <b.icon size={17} className="text-[var(--accent)]" />
                      </div>
                      {b.text}
                    </div>
                  ))}
                </div>

                {/* Trust card */}
                <div className="card bg-[var(--bg-secondary)] rounded-2xl p-5 border-0">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck size={16} className="text-[var(--accent)]" />
                    <span className="text-xs font-semibold text-[var(--text-primary)]">Your data is safe</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    Secured with 256-bit encryption · SOC 2 compliant · Cancel anytime
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ═══ Right Panel — Form ═══ */}
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <div className="card rounded-2xl p-8 md:p-10 border border-[var(--border)]" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}>
                <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-8">Create your account</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Work Email <span className="text-[var(--danger)]">*</span></label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="you@company.com"
                      onBlur={onPersonalEmail}
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                        border: `1px solid ${errors.email ? 'var(--danger)' : 'var(--border)'}`,
                        outline: 'none', transition: 'all 150ms ease', background: 'white',
                      }}
                      className="input-field"
                    />
                    {errors.email && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }} role="alert">{errors.email.message}</p>}
                    {emailWarn && <p className="text-xs" style={{ color: 'var(--warning)', marginTop: '6px' }}>We recommend using your work email for team collaboration.</p>}
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Full Name <span className="text-[var(--danger)]">*</span></label>
                    <input
                      {...register('fullName')}
                      placeholder="Your full name"
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                        border: `1px solid ${errors.fullName ? 'var(--danger)' : 'var(--border)'}`,
                        outline: 'none', transition: 'all 150ms ease', background: 'white',
                      }}
                      className="input-field"
                    />
                    {errors.fullName && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }} role="alert">{errors.fullName.message}</p>}
                  </div>

                  {/* Company Name + Role — 2 columns */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Company Name <span className="text-[var(--danger)]">*</span></label>
                      <input
                        {...register('company')}
                        placeholder="Your company"
                        style={{
                          width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                          border: `1px solid ${errors.company ? 'var(--danger)' : 'var(--border)'}`,
                          outline: 'none', transition: 'all 150ms ease', background: 'white',
                        }}
                        className="input-field"
                      />
                      {errors.company && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }} role="alert">{errors.company.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Your Role <span className="text-[var(--danger)]">*</span></label>
                      <select
                        {...register('role')}
                        style={{
                          width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                          border: `1px solid ${errors.role ? 'var(--danger)' : 'var(--border)'}`,
                          outline: 'none', transition: 'all 150ms ease', background: 'white', color: 'var(--text-primary)',
                        }}
                        className="input-field"
                      >
                        <option value="">Select role</option>
                        {['CEO/Founder', 'HR Manager', 'Ops Manager', 'Project Manager', 'Team Lead', 'Other'].map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                      {errors.role && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }} role="alert">{errors.role.message}</p>}
                    </div>
                  </div>

                  {/* Company Size */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Company Size <span className="text-[var(--danger)]">*</span></label>
                    <div className="flex flex-wrap gap-2.5">
                      {['1–10', '11–30', '31–100', '101–500', '500+'].map(size => (
                        <label key={size} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer transition-all"
                          style={{ borderColor: 'var(--border)', fontSize: '14px', color: 'var(--text-secondary)' }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
                          className="size-option"
                        >
                          <input type="radio" value={size} {...register('companySize')} style={{ accentColor: 'var(--accent)' }} />
                          {size}
                        </label>
                      ))}
                    </div>
                    {errors.companySize && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }} role="alert">{errors.companySize.message}</p>}
                  </div>

                  {/* Primary Use Case */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Primary use case <span className="text-[var(--danger)]">*</span></label>
                    <div className="flex flex-wrap gap-2.5">
                      {[['OKR/Goals', 'okr'], ['Project Management', 'pm'], ['HR', 'hr'], ['Automation', 'auto'], ['All of the above', 'all']].map(([label, val]) => (
                        <label key={val} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer transition-all"
                          style={{ borderColor: 'var(--border)', fontSize: '14px', color: 'var(--text-secondary)' }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
                          className="size-option"
                        >
                          <input type="radio" value={val} {...register('useCase')} style={{ accentColor: 'var(--accent)' }} />
                          {label}
                        </label>
                      ))}
                    </div>
                    {errors.useCase && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }} role="alert">{errors.useCase.message}</p>}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Password <span className="text-[var(--danger)]">*</span></label>
                    <div className="relative">
                      <input
                        {...register('password')}
                        type={showPw ? 'text' : 'password'}
                        placeholder="Min 8 chars, 1 uppercase, 1 number"
                        style={{
                          width: '100%', padding: '12px 16px', paddingRight: '44px', borderRadius: '10px', fontSize: '15px',
                          border: `1px solid ${errors.password ? 'var(--danger)' : 'var(--border)'}`,
                          outline: 'none', transition: 'all 150ms ease', background: 'white',
                        }}
                        className="input-field"
                      />
                      <button type="button" onClick={() => setShowPw(!showPw)}
                        className="absolute" style={{ right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', border: 'none', background: 'none', cursor: 'pointer' }}>
                        {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {password && (
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex gap-1 flex-1">
                          {['weak', 'medium', 'strong'].map((lvl) => (
                            <div key={lvl} className="h-1.5 flex-1 rounded-full transition-all"
                              style={{
                                background: pwStrength === lvl
                                  ? (lvl === 'weak' ? 'var(--danger)' : lvl === 'medium' ? 'var(--warning)' : 'var(--success)')
                                  : (lvl === 'weak' ? '' : pwStrength === 'weak' ? '#E5E7EB' : pwStrength === 'medium' && lvl === 'strong' ? '#E5E7EB' : '#E5E7EB')
                              }}
                            />
                          ))}
                        </div>
                        <span className="text-xs capitalize" style={{
                          color: pwStrength === 'weak' ? 'var(--danger)' : pwStrength === 'medium' ? 'var(--warning)' : 'var(--success)',
                        }}>{pwStrength}</span>
                      </div>
                    )}
                    {errors.password && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }} role="alert">{errors.password.message}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Confirm Password <span className="text-[var(--danger)]">*</span></label>
                    <div className="relative">
                      <input
                        {...register('confirmPassword')}
                        type={showConfirmPw ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        style={{
                          width: '100%', padding: '12px 16px', paddingRight: '44px', borderRadius: '10px', fontSize: '15px',
                          border: `1px solid ${errors.confirmPassword ? 'var(--danger)' : 'var(--border)'}`,
                          outline: 'none', transition: 'all 150ms ease', background: 'white',
                        }}
                        className="input-field"
                      />
                      <button type="button" onClick={() => setShowConfirmPw(!showConfirmPw)}
                        className="absolute" style={{ right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', border: 'none', background: 'none', cursor: 'pointer' }}>
                        {showConfirmPw ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }} role="alert">{errors.confirmPassword.message}</p>}
                  </div>

                  {/* Terms */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" {...register('terms')} style={{ marginTop: '2px', accentColor: 'var(--accent)' }} />
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      I agree to the <Link to="/policy/terms" className="text-[var(--accent)] hover:underline">Terms of Service</Link> and <Link to="/policy/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</Link>
                    </span>
                  </label>
                  {errors.terms && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '4px' }} role="alert">{errors.terms.message}</p>}

                  {/* Submit */}
                  <button type="submit" disabled={submitting || !isValid}
                    style={{
                      width: '100%', padding: '14px 24px', borderRadius: '10px', fontSize: '15px',
                      fontWeight: 600, border: 'none', cursor: submitting || !isValid ? 'not-allowed' : 'pointer',
                      background: submitting || !isValid ? 'var(--text-muted)' : 'var(--accent)',
                      color: 'white', transition: 'all 200ms ease', marginTop: '4px',
                    }}
                    onMouseEnter={e => { if (!submitting && isValid) { e.currentTarget.style.background = 'var(--accent-hover)'; }}}
                    onMouseLeave={e => { if (!submitting && isValid) { e.currentTarget.style.background = 'var(--accent)'; }}}
                  >
                    {submitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Creating your account…
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Create my account <ArrowRight size={16} />
                      </span>
                    )}
                  </button>

                  {/* Login link */}
                  <p className="text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium" style={{ color: 'var(--accent)' }}>Log in</Link>
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
