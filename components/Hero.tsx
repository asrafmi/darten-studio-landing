import { contact } from '@/lib/content';
import { PillButton } from './PillButton';

export function Hero() {
  const br = <br className="hidden max-desk:inline" />;
  return (
    <section className="dots pb-[clamp(48px,6vw,88px)] text-white">
      <div className="mx-auto max-w-[1344px] px-[clamp(16px,3.4vw,48px)] pt-[clamp(116px,9.5vw,140px)]">
        <h1 className="m-0 text-center font-display text-[clamp(46px,6.35vw,92px)] leading-[.95] font-semibold tracking-[-0.052em] [word-spacing:.04em]">
          <span data-sweep="" className="text-dim">
            Dari proses {br}manual
          </span>
          <br />
          jadi sistem yang {br}jalan sendiri.
        </h1>
        <div className="my-[clamp(28px,3.2vw,46px)] flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <p className="m-0 max-w-[420px] font-display text-[19px] leading-[1.3] font-medium tracking-[-0.02em]">
            Darten merancang dan membangun website serta aplikasi web.{' '}
            <span className="text-dim">Satu tim, dari rancangan pertama hingga digunakan.</span>
          </p>
          <div className="flex flex-wrap gap-[10px]">
            <PillButton href={contact.whatsappUrl} external>
              Mulai percakapan
            </PillButton>
            <PillButton href="#karya" variant="white">
              Lihat karya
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
            aria-label="Chat dan catatan yang berantakan berubah jadi dua pita kaca yang saling mengait"
            className="absolute inset-0 h-full w-full touch-pan-y"
          />
        </div>
      </div>
    </section>
  );
}
