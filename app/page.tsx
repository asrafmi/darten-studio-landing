import { ArtStage } from '@/components/ArtStage';
import { Contact } from '@/components/Contact';
import { Faq } from '@/components/Faq';
import { Hero } from '@/components/Hero';
import { Problem } from '@/components/Problem';
import { Process } from '@/components/Process';
import { Services } from '@/components/Services';
import { SiteHeader } from '@/components/SiteHeader';
import { Team } from '@/components/Team';
import { Testimonials } from '@/components/Testimonials';
import { Work } from '@/components/Work';

export default function Home() {
  return (
    <ArtStage>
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
