import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
export function Problem({ locale }: { locale: Locale }) {
  const { problem: t } = content[locale];
  return (
    <section className="dots text-white">
      <div className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(56px,8vw,120px)] pb-[clamp(72px,9vw,130px)]">
        <h2 className="mx-auto my-0 max-w-[1080px] font-display text-[clamp(32px,4.6vw,66px)] leading-[1.04] font-semibold tracking-[-0.05em]">
          {t.title}{' '}
          <span data-scrub="" className="text-dim">
            {t.text}
          </span>
        </h2>
      </div>
      <canvas data-c="div" aria-hidden="true" className="block h-[clamp(150px,17vw,250px)] w-full" />
    </section>
  );
}
