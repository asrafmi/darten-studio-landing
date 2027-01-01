import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { PixelIcon } from './PixelIcon';
import { SectionHeading } from './SectionHeading';

export function Faq({ locale }: { locale: Locale }) {
  const { faq: t } = content[locale];
  return (
    <section id="faq" className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(84px,10vw,150px)]">
      <SectionHeading {...t.heading} />
      <div className="flex flex-col gap-[10px]">
        {t.items.map((faq) => (
          <details key={faq.question} className="rounded-[30px] bg-[#E0E0DB] pr-[14px] pl-7">
            <summary className="flex min-h-[78px] items-center justify-between gap-[18px] font-display text-[21px] leading-[1.2] font-semibold tracking-[-0.03em]">
              {faq.question}
              <span className="flex h-[50px] w-[50px] flex-none items-center justify-center rounded-2xl bg-ink text-coral">
                <PixelIcon name="plus" size={30} />
              </span>
            </summary>
            <p className="m-0 max-w-[640px] pb-7 leading-[1.55] text-body">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
