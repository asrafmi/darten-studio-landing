'use client';

import { useEffect, useRef, useState } from 'react';
import type { Content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import { PixelIcon } from './PixelIcon';

export function SiteHeader({ locale, labels }: { locale: Locale; labels: Content['header'] }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Tutup menu saat klik di luar, tekan Esc, atau jendela kehilangan fokus.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer, true);
    document.addEventListener('keydown', onKey);
    window.addEventListener('blur', close);
    return () => {
      document.removeEventListener('pointerdown', onPointer, true);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('blur', close);
    };
  }, [open]);

  return (
    <header className="sticky top-4 z-50 h-0">
      <div className="mx-auto flex max-w-[1344px] items-start justify-between px-[clamp(16px,3.4vw,48px)]">
        <a
          href="#atas"
          className="flex h-[52px] items-center gap-[9px] rounded-full border border-solid border-[#2B2B2B] bg-black px-5 font-display text-[19px] font-semibold tracking-[-0.03em] text-white no-underline hover:text-white"
        >
          Darten
          <svg width="21" height="9" viewBox="0 0 21 9" aria-hidden="true">
            <circle cx="4.5" cy="4.5" r="4.5" fill="#FF5B35" />
            <rect x="12" width="9" height="9" fill="#FFFFFF" />
          </svg>
        </a>
        <div className="flex items-start gap-2">
          <LanguageSwitcher locale={locale} label={labels.languageLabel} />
          <div ref={wrapper} className="relative">
            <button
              ref={button}
              type="button"
              className="menu flex h-[54px] cursor-pointer items-center gap-3 rounded-full border border-solid border-[#2B2B2B] bg-black px-5 font-display text-[18px] font-semibold tracking-[-0.02em] text-white"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
            >
              <span className="inline-block min-w-[52px] text-left max-[420px]:sr-only">
                {open ? labels.close : labels.menu}
              </span>
              <PixelIcon name="menu" />
            </button>
            <nav
              className="mnav absolute top-[62px] right-0 box-border flex w-[260px] flex-col rounded-[28px] border border-solid border-[#2B2B2B] bg-black p-[10px]"
              data-open={open}
              aria-label={labels.menuLabel}
            >
              {labels.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[52px] items-center rounded-[18px] px-4 font-display text-[24px] font-semibold tracking-[-0.04em] text-white no-underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
