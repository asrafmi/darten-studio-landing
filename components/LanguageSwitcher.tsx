import Link from 'next/link';
import { localeInfo, locales, type Locale } from '@/lib/i18n';

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  return (
    <nav
      className="box-border flex h-[54px] items-center gap-[2px] rounded-full border border-solid border-[#2B2B2B] bg-black px-1 font-display text-[16px] font-semibold tracking-[-0.02em]"
      aria-label={label}
    >
      {locales.map((code) => (
        <Link
          key={code}
          href={localeInfo[code].path}
          hrefLang={localeInfo[code].tag}
          aria-current={code === locale ? 'true' : undefined}
          aria-label={`${code.toUpperCase()}, ${localeInfo[code].name}`}
          className="flex h-11 w-11 items-center justify-center rounded-full text-white no-underline transition-colors hover:bg-[#1c1c1c] hover:text-coral aria-current:bg-white aria-current:text-ink"
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
