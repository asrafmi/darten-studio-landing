import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { SectionHeading } from './SectionHeading';

export function Process({ locale }: { locale: Locale }) {
  const { process: t } = content[locale];
  return (
    <section className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(84px,10vw,150px)]">
      <SectionHeading {...t.heading} />
      <div className="max-desk:relative">
        <canvas
          data-c="wave"
          aria-hidden="true"
          className="relative block h-[170px] w-full max-desk:absolute max-desk:top-0 max-desk:left-0 max-desk:h-full max-desk:w-9"
        />
        <ol className="m-0 grid list-none grid-cols-4 gap-6 p-0 max-desk:grid-cols-[minmax(0,1fr)] max-desk:gap-9 max-desk:pl-[52px]">
          {t.steps.map((step) => (
            <li key={step.title}>
              <h3 className="mt-0 mb-[10px] font-display text-[clamp(28px,2.6vw,36px)] leading-none font-semibold tracking-[-0.05em]">
                {step.title}
              </h3>
              <p className="m-0 max-w-[270px] leading-[1.5] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
