import { content, contact } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { PillButton } from './PillButton';

export function Contact({ locale }: { locale: Locale }) {
  const { contact: t, common, whatsappUrl } = content[locale];
  return (
    <section id="kontak" className="px-[clamp(8px,1.2vw,16px)] pt-[clamp(84px,10vw,150px)] pb-[clamp(8px,1.2vw,16px)]">
      <div className="dots rounded-[clamp(28px,3.4vw,48px)] bg-ink px-[clamp(16px,3vw,44px)] py-[clamp(28px,4vw,56px)] text-white">
        <div className="relative">
          <h2
            data-led=""
            className="m-0 font-display text-[clamp(50px,9.7vw,150px)] leading-[1.02] font-semibold tracking-[-0.03em]"
          >
            {t.title}
          </h2>
          <canvas data-c="led" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        </div>
        <div className="mt-[clamp(36px,5vw,72px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
          <div className="flex flex-col items-start gap-5">
            <p className="m-0 font-display text-[20px] leading-[1.3] font-medium tracking-[-0.02em]">
              {t.lead} <span className="text-dim">{t.leadDim}</span>
            </p>
            <PillButton href={whatsappUrl} external>
              {common.startConversation}
            </PillButton>
          </div>
          <div className="leading-[1.7] text-soft">
            {contact.phone}
            <br />
            {contact.domain}
          </div>
        </div>
      </div>
    </section>
  );
}
