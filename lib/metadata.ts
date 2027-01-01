import type { Metadata } from 'next';
import { content, site } from '@/lib/content';
import { defaultLocale, localeInfo, locales, type Locale } from '@/lib/i18n';

/** Alamat semua versi bahasa, untuk hreflang. */
export const languageAlternates = {
  ...Object.fromEntries(locales.map((code) => [localeInfo[code].tag, localeInfo[code].path])),
  'x-default': localeInfo[defaultLocale].path,
};

export function buildMetadata(locale: Locale): Metadata {
  const { title, description, keywords, ogImage } = content[locale].meta;
  const images = [{ ...ogImage, width: 1200, height: 630 }];
  const { path, ogLocale } = localeInfo[locale];
  const { name, url } = site;

  return {
    metadataBase: new URL(url),
    title,
    description,
    keywords,
    applicationName: name,
    authors: [{ name, url }],
    alternates: { canonical: path, languages: languageAlternates },
    openGraph: { title, description, url: path, siteName: name, locale: ogLocale, type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images },
    robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}
