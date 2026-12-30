import type { Metadata } from 'next';
import { ArtStage } from '@/components/ArtStage';
import { Contact } from '@/components/Contact';
import { Faq } from '@/components/Faq';
import { Hero } from '@/components/Hero';
import { Problem } from '@/components/Problem';
import { Process } from '@/components/Process';
import { Services } from '@/components/Services';
import { SiteHeader } from '@/components/SiteHeader';
import { StructuredData } from '@/components/StructuredData';
import { Team } from '@/components/Team';
import { Testimonials } from '@/components/Testimonials';
import { Work } from '@/components/Work';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <ArtStage>
      <StructuredData />
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <div className="ldots bg-paper">
          <Work />
          <Services />
          <Process />
          <Testimonials />
          <Team />
          <Faq />
          <Contact />
        </div>
      </main>
    </ArtStage>
  );
}
