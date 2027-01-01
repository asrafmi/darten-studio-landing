import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';
import { localeInfo, locales } from '@/lib/i18n';
import { languageAlternates } from '@/lib/metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => new URL(path, site.url).toString();
  const languages = Object.fromEntries(Object.entries(languageAlternates).map(([tag, path]) => [tag, absolute(path)]));

  return locales.map((code) => ({
    url: absolute(localeInfo[code].path),
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages },
  }));
}
