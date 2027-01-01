import type { MetadataRoute } from 'next';
import { content, site } from '@/lib/content';
import { defaultLocale } from '@/lib/i18n';

export default function manifest(): MetadataRoute.Manifest {
  const { title, description } = content[defaultLocale].meta;
  return {
    name: title,
    short_name: site.name,
    description,
    lang: 'id',
    start_url: '/',
    display: 'browser',
    background_color: '#0b0b0b',
    theme_color: '#0b0b0b',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
