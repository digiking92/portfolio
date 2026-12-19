import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { BRAND } from '../data/ctopData';

const inputClass =
  'w-full px-4 py-3.5 bg-bg border border-line rounded-xl text-fg placeholder-subtle focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/25 text-base sm:text-sm transition-colors';

export default function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', business: '', sell: '', source: '', leak: '' });
  const [opened, setOpened] = useState(false);
  const set = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Diagnosis request from ${form.business || form.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Business: ${form.business}`,
        '',
        'What I sell and who it is for:',
        form.sell,
        '',
        'Where buyers and enquiries come from:',
        form.source,
        '',
        'How payment and follow up work today, and where it gets stuck:',
        form.leak,
      ].join('\n'),
    );
    setOpened(true);
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-label="Request a diagnosis">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor={compact ? 'modal-name' : 'contact-name'} className="text-sm font-medium text-fg">Your name</label>
          <input id={compact ? 'modal-name' : 'contact-name'} required autoComplete="name" value={form.name} onChange={set('name')} className={inputClass} placeholder="Your name" />
        </div>
        <div className="space-y-2">
          <label htmlFor={compact ? 'modal-email' : 'contact-email'} className="text-sm font-medium text-fg">Email address</label>
          <input id={compact ? 'modal-email' : 'contact-email'} type="email" required autoComplete="email" value={form.email} onChange={set('email')} className={inputClass} placeholder="you@company.com" />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor={compact ? 'modal-business' : 'contact-business'} className="text-sm font-medium text-fg">Business name</label>
        <input id={compact ? 'modal-business' : 'contact-business'} required autoComplete="organization" value={form.business} onChange={set('business')} className={inputClass} placeholder="Business or brand name" />
      </div>
      <div className="space-y-2">
        <label htmlFor={compact ? 'modal-sell' : 'contact-sell'} className="text-sm font-medium text-fg">What do you sell, and who is it for?</label>
        <textarea id={compact ? 'modal-sell' : 'contact-sell'} required rows={compact ? 2 : 3} value={form.sell} onChange={set('sell')} className={`${inputClass} resize-none`} placeholder="Example: online course for young professionals who want..." />
      </div>
      <div className="space-y-2">
        <label htmlFor={compact ? 'modal-source' : 'contact-source'} className="text-sm font-medium text-fg">Where do buyers and enquiries come from now?</label>
        <textarea id={compact ? 'modal-source' : 'contact-source'} required rows={compact ? 2 : 3} value={form.source} onChange={set('source')} className={`${inputClass} resize-none`} placeholder="Facebook, TikTok, WhatsApp, referrals, walk ins..." />
      </div>
      <div className="space-y-2">
        <label htmlFor={compact ? 'modal-leak' : 'contact-leak'} className="text-sm font-medium text-fg">How do payment and follow up work today?</label>
        <textarea id={compact ? 'modal-leak' : 'contact-leak'} required rows={compact ? 2 : 3} value={form.leak} onChange={set('leak')} className={`${inputClass} resize-none`} placeholder="Where do people get stuck or disappear?" />
      </div>
      <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-8 bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-sans font-bold text-sm uppercase tracking-wider rounded-md cursor-pointer transition-colors">
        <Send className="w-4 h-4" /> Send diagnosis request
      </button>
      <p className="text-sm text-muted leading-relaxed" role="status">
        {opened
          ? 'Your email app should open with the request filled in. Press send there to complete it.'
          : `This opens your email app addressed to ${BRAND.email}. Nothing is sent until you press send.`}
      </p>
    </form>
  );
}
