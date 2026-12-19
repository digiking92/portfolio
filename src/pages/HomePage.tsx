import Hero from '../components/home/Hero';
import Problem from '../components/home/Problem';
import Solution from '../components/home/Solution';
import Capabilities from '../components/home/Capabilities';
import CaseStudiesPreview from '../components/home/CaseStudiesPreview';
import Process from '../components/home/Process';
import WhyCtop from '../components/home/WhyCtop';
import FAQ from '../components/home/FAQ';
import ContactCTA from '../components/home/ContactCTA';

interface HomePageProps {
  onContactClick: (intent?: 'book' | 'message') => void;
}

/** One buyer path: verdict, leakage, mechanism, builds, work, process, why, objections, CTA. */
export default function HomePage({ onContactClick }: HomePageProps) {
  return (
    <>
      <Hero onContactClick={() => onContactClick('message')} />
      <Problem />
      <Solution onContactClick={() => onContactClick('message')} />
      <Capabilities onContactClick={() => onContactClick('message')} />
      <CaseStudiesPreview />
      <Process />
      <WhyCtop onContactClick={() => onContactClick('message')} />
      <FAQ onContactClick={() => onContactClick('message')} />
      <ContactCTA onContactClick={onContactClick} />
    </>
  );
}
