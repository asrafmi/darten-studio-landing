import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { PillButton } from './PillButton';

export function Hero({ locale }: { locale: Locale }) {
  const { hero: t, common, whatsappUrl } = content[locale];
  const br = <br className="hidden max-desk:inline" />;
  return (
    <section className="dots pb-[clamp(48px,6vw,88px)] text-white">
      <div className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(116px,9.5vw,140px)]">
        <h1 className="m-0 text-center font-display text-[clamp(46px,6.35vw,92px)] leading-[.95] font-semibold tracking-[-0.052em] [word-spacing:.04em]">
          <span data-sweep="" className="text-dim">
            {t.titleDim[0]} {br}
            {t.titleDim[1]}
          </span>
          <br />
          {t.title[0]} {br}
          {t.title[1]}
        </h1>
        <div className="my-[clamp(28px,3.2vw,46px)] flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <p className="m-0 max-w-[420px] font-display text-[19px] leading-[1.3] font-medium tracking-[-0.02em]">
            {t.lead} <span className="text-dim">{t.leadDim}</span>
          </p>
          <div className="flex flex-wrap gap-[10px]">
            <PillButton href={whatsappUrl} external>
              {common.startConversation}
            </PillButton>
            <PillButton href="#karya" variant="white">
              {t.viewWork}
            </PillButton>
          </div>
        </div>
        <div
          data-panel=""
          className="relative aspect-[2/1] origin-top overflow-hidden rounded-[clamp(20px,2.6vw,36px)] bg-ink shadow-[inset_0_0_0_1px_#242424] max-desk:aspect-[4/5]"
        >
          {/* gambar cadangan kalau WebGL tidak tersedia */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-poster=""
            src="/images/ribbons-poster.webp"
            alt=""
            className="absolute inset-0 h-full w-full object-contain opacity-0"
          />
          <canvas
            data-c="hero"
            role="img"
            aria-label={t.canvasLabel}
            className="absolute inset-0 h-full w-full touch-pan-y"
          />
        </div>
      </div>
    </section>
  );
}
