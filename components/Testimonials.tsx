import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { SectionHeading } from './SectionHeading';

export function Testimonials({ locale }: { locale: Locale }) {
  const { testimonials: t } = content[locale];
  return (
    <section className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(84px,10vw,150px)]">
      <SectionHeading {...t.heading} />
      <div className="flex flex-col gap-14">
        <figure className="m-0 flex flex-col gap-[14px]">
          <blockquote className="m-0 font-display text-[clamp(36px,5.6vw,82px)] leading-none font-semibold tracking-[-0.055em]">
            <span data-scrub="" className="text-ink">
              “{t.featured.quote}”
            </span>
          </blockquote>
          <figcaption className="text-[15px] text-muted">{t.featured.by}</figcaption>
        </figure>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-14 gap-y-9">
          {t.items.map((item) => (
            <figure key={item.by} className="m-0 flex flex-col gap-[14px]">
              <blockquote className="m-0 font-display text-[24px] leading-[1.22] font-semibold tracking-[-0.035em]">
                “{item.quote}”
              </blockquote>
              <figcaption className="text-[15px] text-muted">{item.by}</figcaption>
            </figure>
          ))}
        </div>
        {t.note && <p className="m-0 text-[15px] text-muted">{t.note}</p>}
      </div>
    </section>
  );
}
