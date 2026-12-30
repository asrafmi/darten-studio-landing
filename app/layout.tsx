import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/inter';
import '@fontsource-variable/inter-tight';
import './globals.css';

const title = 'Darten | Website dan aplikasi web';
const description =
  'Darten merancang dan membangun website serta aplikasi web. Satu tim, dari rancangan pertama hingga digunakan.';

export const metadata: Metadata = {
  metadataBase: new URL('https://dartenstudio.com'),
  title,
  description,
  openGraph: { title, description, locale: 'id_ID', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#0B0B0B' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
