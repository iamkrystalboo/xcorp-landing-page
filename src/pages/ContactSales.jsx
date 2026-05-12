import { useState } from 'react';
import { Check, Loader2, ArrowRight } from 'lucide-react';
import { mockContactSales } from '../data/mockApi';
import { toast } from 'sonner';

const currentTools = ['Asana', 'ClickUp', 'Monday', 'Jira', 'Notion', 'Base', 'Misa', 'Excel/Sheets', 'Other'];

export default function ContactSales() {
  const [form, setForm] = useState({ name: '', email: '', title: '', company: '', size: '', tools: [], reason: '', contactMethod: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const toggleTool = (tool) => {
    setForm(f => ({ ...f, tools: f.tools.includes(tool) ? f.tools.filter(t => t !== tool) : [...f.tools, tool] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await mockContactSales(form);
      setSuccess(true);
    } catch {
      toast.error('Something went wrong.');
    } finally { setSubmitting(false); }
  };

  if (success) {
    return (
      <section className="section section-bg-white">
        <div className="max-w-md text-center bg-white rounded-2xl p-12 border border-[var(--border)] shadow-sm">
          <Check size={48} className="text-green-500 mx-auto mb-6" />
          <h2 className="font-display text-3xl font-bold mb-4">We'll be in touch!</h2>
          <p className="text-[var(--text-secondary)]">Our sales team will reach out within 1 business day.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-bg-white">
      <div className="max-w-5xl w-full grid lg:grid-cols-5 gap-12 items-start">
        <div className="lg:col-span-2 lg:sticky lg:top-24">
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-6">XCorp for larger teams</h1>
          <p className="text-[var(--text-secondary)] mb-6">For organizations with 500+ employees or complex requirements, we offer:</p>
          <ul className="space-y-3 mb-8">
            {['Custom pricing based on actual usage', 'Dedicated Customer Success Manager', 'SLA-backed uptime guarantee', 'SSO/SAML integration', 'On-premise deployment (on request)', 'Vietnamese-language onboarding sessions'].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"><Check size={16} className="text-[var(--accent)] mt-0.5 flex-shrink-0" />{item}</li>
            ))}
          </ul>
          <p className="text-sm text-[var(--text-muted)] italic">Typically quoted within 1 business day.</p>
        </div>
        <div className="lg:col-span-3 bg-white rounded-2xl p-8 border border-[var(--border)] shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium mb-1">Full Name *</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none" /></div>
              <div><label className="block text-sm font-medium mb-1">Work Email *</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required placeholder="you@company.com" className="w-full px-4 py-3 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium mb-1">Job Title *</label><input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required placeholder="Your title" className="w-full px-4 py-3 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none" /></div>
              <div><label className="block text-sm font-medium mb-1">Company Name *</label><input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} required placeholder="Company" className="w-full px-4 py-3 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none" /></div>
            </div>
            <div><label className="block text-sm font-medium mb-1">Company Size *</label>
              <select value={form.size} onChange={e=>setForm({...form,size:e.target.value})} required className="w-full px-4 py-3 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none bg-white">
                <option value="">Select range</option>{['100–300','300–500','500–1000','1000+'].map(s=><option key={s} value={s}>{s}</option>)}</select></div>
            <div><label className="block text-sm font-medium mb-2">Current tools *</label>
              <div className="flex flex-wrap gap-2">{currentTools.map(t=>(
                <button key={t} type="button" onClick={()=>toggleTool(t)} className={`px-4 py-2 rounded-xl text-sm border transition-colors ${form.tools.includes(t)?'border-[var(--accent)] bg-[var(--accent-light)] text-[var(--accent)]':'border-[var(--border)] text-[var(--text-secondary)]'}`}>{t}</button>
              ))}</div></div>
            <div><label className="block text-sm font-medium mb-1">What are you evaluating XCorp for? *</label>
              <textarea value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} required rows={3} className="w-full px-4 py-3 rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none" /></div>
            <div><label className="block text-sm font-medium mb-2">Preferred contact method *</label>
              <div className="flex gap-4">{['Email','Phone call','Zoom call'].map(m=>(
                <label key={m} className="flex items-center gap-2 cursor-pointer"><input type="radio" name="contactMethod" value={m} onChange={e=>setForm({...form,contactMethod:e.target.value})} className="accent-[var(--accent)]" /><span className="text-sm">{m}</span></label>
              ))}</div></div>
            <button type="submit" disabled={submitting} className="w-full py-3.5 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[var(--accent-hover)] disabled:opacity-50 transition-all">
              {submitting ? <span className="flex items-center justify-center gap-2"><Loader2 size={18} className="animate-spin" /> Submitting…</span> : 'Submit →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
