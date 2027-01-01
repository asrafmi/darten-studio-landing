import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { SectionHeading } from './SectionHeading';

export function Services({ locale }: { locale: Locale }) {
  const { services: t } = content[locale];
  return (
    <section id="layanan" className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(84px,10vw,150px)]">
      <SectionHeading {...t.heading} />
      <div className="grid grid-cols-4 gap-3 max-desk:grid-cols-[minmax(0,1fr)]">
        {t.items.map((service, i) => (
          <div
            key={service.title}
            className="flex flex-col gap-[22px] rounded-[32px] bg-white p-5 max-desk:grid max-desk:grid-cols-[104px_minmax(0,1fr)] max-desk:items-center max-desk:gap-[18px]"
          >
            <canvas
              data-c="glyph"
              data-i={i}
              aria-hidden="true"
              className="block aspect-square w-full rounded-[20px] bg-ink"
            />
            <div>
              <h3 className="mt-0 mb-2 font-display text-[25px] leading-[1.05] font-semibold tracking-[-0.04em]">
                {service.title}
              </h3>
              <p className="m-0 leading-[1.5] text-muted">{service.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
