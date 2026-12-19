import { Mail, MapPin } from 'lucide-react';
import { BRAND, CONTACT } from '../data/ctopData';
import SectionLabel from '../components/SectionLabel';
import EnquiryForm from '../components/EnquiryForm';

export default function ContactPage() {
  return (
    <div>
      <section className="section-navy pt-32 sm:pt-40 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionLabel>{CONTACT.eyebrow}</SectionLabel>
          <h1 className="mt-5 text-4xl sm:text-6xl font-display font-extrabold text-white leading-tight max-w-3xl">
            {CONTACT.headlineLines.join(' ')}
          </h1>
          <p className="mt-5 text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl">{CONTACT.lead}</p>
        </div>
      </section>
      <section className="py-14 sm:py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-4 space-y-6">
            <h2 className="text-2xl font-display font-extrabold text-fg">What happens next</h2>
            <ol className="space-y-4 text-sm sm:text-base text-muted leading-relaxed list-decimal pl-5">
              <li>You send the four answers by email.</li>
              <li>We trace your buyer path and name the first leak.</li>
              <li>You get the smallest useful next build, with scope and timeline before any commitment.</li>
            </ol>
            <div className="rounded-2xl border border-line bg-bg-elevated p-5 space-y-3 text-sm">
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 text-fg hover:text-brand-green break-all"><Mail className="w-4 h-4 text-brand-green shrink-0" />{BRAND.email}</a>
              <p className="flex items-center gap-3 text-muted"><MapPin className="w-4 h-4 text-brand-green shrink-0" />{BRAND.location}</p>
            </div>
          </aside>
          <div className="lg:col-span-8 rounded-3xl border border-line bg-surface p-6 sm:p-10 shadow-sm">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
