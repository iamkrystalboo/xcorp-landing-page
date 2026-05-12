import { useState } from 'react';
import { Check, ArrowRight, Calendar, Users, Target, Sparkles, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mockDemo } from '../data/mockApi';
import { toast } from 'sonner';

const demoBenefits = [
  { icon: Target, text: 'Set up company OKRs in 5 minutes' },
  { icon: Play, text: 'A real project board connected to GitHub' },
  { icon: Sparkles, text: 'AI assistant answering operational questions' },
  { icon: Users, text: 'How 3 teams use XCorp differently' },
];

export default function Demo() {
  const [form, setForm] = useState({ name: '', email: '', company: '', role: '', size: '', date: '', time: '', challenge: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name) e.name = 'Required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.company) e.company = 'Required';
    if (!form.role) e.role = 'Required';
    if (!form.size) e.size = 'Required';
    if (!form.date) e.date = 'Required';
    else { const d = new Date(form.date); if (d.getDay() === 0 || d.getDay() === 6) e.date = 'Please select a weekday'; }
    if (!form.time) e.time = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await mockDemo({ date: form.date });
      setSuccess({ date: form.date, time: form.time, email: form.email });
    } catch (err) {
      if (err.error === 'slot_full') setErrors({ time: 'This slot is full. Please select another time.' });
      else toast.error('Something went wrong. Please try again.');
    } finally { setSubmitting(false); }
  };

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  if (success) {
    return (
      <section className="section section-bg-white">
        <div className="container--sm text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="w-20 h-20 rounded-3xl bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-[var(--success)]" />
            </div>
            <h2 className="text-h1 mb-3">Demo booked!</h2>
            <p className="text-body-lg mb-2">
              <strong>{success.date}</strong> at <strong>{success.time}</strong>
            </p>
            <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
              A calendar invite is on its way to {success.email}.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#" className="btn-primary">Add to Google Calendar</a>
              <a href="#" className="btn-secondary">Add to Outlook</a>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* ═══ Left — Benefits ═══ */}
          <div className="lg:col-span-5">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="lg:sticky lg:top-24" style={{ maxWidth: '380px' }}>
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent-light)] flex items-center justify-center mb-5">
                  <Calendar size={22} className="text-[var(--accent)]" />
                </div>
                <h1 className="text-h1 mb-4">See XCorp in action</h1>
                <p className="text-body-lg mb-7">
                  In a 30-minute personalized demo, we'll show you exactly how XCorp fits your team.
                </p>

                <div className="space-y-4 mb-8">
                  {demoBenefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <div className="w-8 h-8 rounded-lg bg-[var(--accent-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <b.icon size={16} className="text-[var(--accent)]" />
                      </div>
                      {b.text}
                    </div>
                  ))}
                </div>

                <div className="card rounded-2xl p-5" style={{ background: 'var(--bg-secondary)', border: 'none' }}>
                  <p className="text-xs italic" style={{ color: 'var(--text-muted)' }}>
                    Perfect for decision-makers evaluating tools for their organization.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ═══ Right — Form ═══ */}
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <div className="card rounded-2xl p-8 md:p-10 border border-[var(--border)]" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}>
                <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-7">Book your demo</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Full Name <span className="text-[var(--danger)]">*</span></label>
                    <input value={form.name} onChange={e => updateField('name', e.target.value)}
                      placeholder="Your full name"
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                        border: `1px solid ${errors.name ? 'var(--danger)' : 'var(--border)'}`,
                        outline: 'none', transition: 'all 150ms ease', background: 'white',
                      }}
                      className="input-field"
                    />
                    {errors.name && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }}>{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Work Email <span className="text-[var(--danger)]">*</span></label>
                    <input value={form.email} onChange={e => updateField('email', e.target.value)}
                      placeholder="you@company.com"
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                        border: `1px solid ${errors.email ? 'var(--danger)' : 'var(--border)'}`,
                        outline: 'none', transition: 'all 150ms ease', background: 'white',
                      }}
                      className="input-field"
                    />
                    {errors.email && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }}>{errors.email}</p>}
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Company <span className="text-[var(--danger)]">*</span></label>
                    <input value={form.company} onChange={e => updateField('company', e.target.value)}
                      placeholder="Your company"
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                        border: `1px solid ${errors.company ? 'var(--danger)' : 'var(--border)'}`,
                        outline: 'none', transition: 'all 150ms ease', background: 'white',
                      }}
                      className="input-field"
                    />
                    {errors.company && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }}>{errors.company}</p>}
                  </div>

                  {/* Role + Company Size */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Role <span className="text-[var(--danger)]">*</span></label>
                      <select value={form.role} onChange={e => updateField('role', e.target.value)}
                        style={{
                          width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                          border: `1px solid ${errors.role ? 'var(--danger)' : 'var(--border)'}`,
                          outline: 'none', transition: 'all 150ms ease', background: 'white', color: 'var(--text-primary)',
                        }}
                        className="input-field"
                      >
                        <option value="">Select role</option>
                        {['CEO', 'HR', 'Ops', 'PM', 'Other'].map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                      {errors.role && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }}>{errors.role}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Company Size <span className="text-[var(--danger)]">*</span></label>
                      <select value={form.size} onChange={e => updateField('size', e.target.value)}
                        style={{
                          width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                          border: `1px solid ${errors.size ? 'var(--danger)' : 'var(--border)'}`,
                          outline: 'none', transition: 'all 150ms ease', background: 'white', color: 'var(--text-primary)',
                        }}
                        className="input-field"
                      >
                        <option value="">Select size</option>
                        {['10-30', '31-100', '101-300', '300-500', '500+'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.size && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }}>{errors.size}</p>}
                    </div>
                  </div>

                  {/* Date + Time */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Preferred Date <span className="text-[var(--danger)]">*</span></label>
                      <input type="date" value={form.date} onChange={e => updateField('date', e.target.value)}
                        style={{
                          width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                          border: `1px solid ${errors.date ? 'var(--danger)' : 'var(--border)'}`,
                          outline: 'none', transition: 'all 150ms ease', background: 'white',
                        }}
                        className="input-field"
                      />
                      {errors.date && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }}>{errors.date}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Preferred Time <span className="text-[var(--danger)]">*</span></label>
                      <div className="flex flex-wrap gap-2">
                        {['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'].map(t => (
                          <button key={t} type="button" onClick={() => updateField('time', t)}
                            className="size-option"
                            style={{
                              padding: '10px 16px', borderRadius: '10px', fontSize: '14px', cursor: 'pointer',
                              border: `1px solid ${form.time === t ? 'var(--accent)' : 'var(--border)'}`,
                              background: form.time === t ? 'var(--accent-light)' : 'white',
                              color: form.time === t ? 'var(--accent)' : 'var(--text-secondary)',
                              fontWeight: form.time === t ? 600 : 400,
                              transition: 'all 150ms ease',
                            }}
                            onMouseEnter={e => { if (form.time !== t) { e.currentTarget.style.borderColor = 'var(--accent)'; }}}
                            onMouseLeave={e => { if (form.time !== t) { e.currentTarget.style.borderColor = 'var(--border)'; }}}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      {errors.time && <p className="text-xs" style={{ color: 'var(--danger)', marginTop: '6px' }}>{errors.time}</p>}
                    </div>
                  </div>

                  {/* Challenge textarea */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      What's your biggest ops challenge? <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span>
                    </label>
                    <textarea value={form.challenge} onChange={e => updateField('challenge', e.target.value.slice(0, 300))}
                      rows={3} placeholder="Tell us briefly so we can tailor the demo..."
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', fontSize: '15px',
                        border: '1px solid var(--border)', outline: 'none', transition: 'all 150ms ease',
                        background: 'white', resize: 'vertical', minHeight: '80px',
                      }}
                      className="input-field"
                    />
                    <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: '4px', textAlign: 'right' }}>
                      {form.challenge.length}/300
                    </p>
                  </div>

                  {/* Submit */}
                  <button type="submit" disabled={submitting}
                    style={{
                      width: '100%', padding: '14px 24px', borderRadius: '10px', fontSize: '15px',
                      fontWeight: 600, border: 'none', cursor: submitting ? 'not-allowed' : 'pointer',
                      background: submitting ? 'var(--text-muted)' : 'var(--accent)',
                      color: 'white', transition: 'all 200ms ease',
                    }}
                    onMouseEnter={e => { if (!submitting) e.currentTarget.style.background = 'var(--accent-hover)'; }}
                    onMouseLeave={e => { if (!submitting) e.currentTarget.style.background = 'var(--accent)'; }}
                  >
                    {submitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Booking your demo…
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Book Demo <ArrowRight size={16} />
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
