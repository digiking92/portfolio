import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HERO } from '../../data/ctopData';

const PATH = [
  ['01', 'Attention', 'Content, ads or referrals bring the right people in.'],
  ['02', 'Offer', 'One clear promise, price and reason to act now.'],
  ['03', 'Payment', 'A direct road to pay, without chat tennis.'],
  ['04', 'Follow up', 'Reminders, delivery and the next offer, on system.'],
];

export default function Hero({ onContactClick }: { onContactClick: () => void }) {
  return (
    <section className="relative overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_75%_35%,rgba(74,222,128,0.20),transparent_55%)]" />
        <div className="absolute inset-0 bg-grid-fade opacity-35" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-32 sm:pt-40 pb-16 sm:pb-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-7">
          <p className="brand-label text-brand-green">{HERO.eyebrow}</p>
          <h1 className="font-display font-extrabold tracking-tight leading-[1.05] text-4xl sm:text-6xl lg:text-7xl">
            {HERO.headline}{' '}
            <span className="text-brand-green">{HERO.headlineAccent}</span>
          </h1>
          <p className="text-white/75 text-base sm:text-lg leading-relaxed max-w-2xl">{HERO.description}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={onContactClick} className="inline-flex justify-center items-center gap-2 px-7 py-4 bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-sm uppercase tracking-wider rounded-md cursor-pointer">
              {HERO.primaryCta} <ArrowRight className="w-4 h-4" />
            </button>
            <Link to="/work" className="inline-flex justify-center items-center px-7 py-4 border border-white/25 hover:border-brand-green/60 text-white font-semibold text-sm uppercase tracking-wider rounded-md">
              {HERO.secondaryCta}
            </Link>
          </div>
          <p className="flex items-center gap-2 text-sm text-white/65">
            <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" /> {HERO.trustLine}
          </p>
        </div>
        <div className="lg:col-span-5" aria-label="The buyer path we build">
          <ol className="space-y-3">
            {PATH.map(([num, title, body], i) => (
              <li key={num} className="flex gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-5" style={{ marginLeft: `${i * 0.75}rem` }}>
                <span className="font-display font-extrabold text-brand-green">{num}</span>
                <span>
                  <span className="block font-display font-bold text-lg">{title}</span>
                  <span className="block text-sm text-white/65 leading-relaxed mt-1">{body}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-white/60">If one step is missing, more traffic only makes the leak bigger.</p>
        </div>
      </div>
    </section>
  );
}
