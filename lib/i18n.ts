export const locales = ['id', 'en'] as const;

export type Locale = (typeof locales)[number];

/** Path halaman, kode bahasa, dan locale Open Graph tiap bahasa. Bahasa default ada di `/`. */
export const localeInfo: Record<Locale, { path: string; tag: string; ogLocale: string; name: string }> = {
  id: { path: '/', tag: 'id-ID', ogLocale: 'id_ID', name: 'Bahasa Indonesia' },
  en: { path: '/en', tag: 'en-US', ogLocale: 'en_US', name: 'English (US)' },
};

export const defaultLocale: Locale = 'id';
