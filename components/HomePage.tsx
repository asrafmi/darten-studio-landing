import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { ArtStage } from './ArtStage';
import { Contact } from './Contact';
import { Faq } from './Faq';
import { Hero } from './Hero';
import { Problem } from './Problem';
import { Process } from './Process';
import { Services } from './Services';
import { SiteHeader } from './SiteHeader';
import { StructuredData } from './StructuredData';
import { Team } from './Team';
import { Testimonials } from './Testimonials';
import { Work } from './Work';

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <ArtStage>
      <StructuredData locale={locale} />
      <SiteHeader locale={locale} labels={content[locale].header} />
      <main>
        <Hero locale={locale} />
        <Problem locale={locale} />
        <div className="ldots bg-paper">
          <Work locale={locale} />
          <Services locale={locale} />
          <Process locale={locale} />
          <Testimonials locale={locale} />
          <Team locale={locale} />
          <Faq locale={locale} />
          <Contact locale={locale} />
        </div>
      </main>
    </ArtStage>
  );
}
