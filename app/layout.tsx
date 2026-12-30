import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import '@fontsource-variable/inter';
import '@fontsource-variable/inter-tight';
import { site } from '@/lib/content';
import './globals.css';

const { name, url, title, description, keywords } = site;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords,
  applicationName: name,
  authors: [{ name, url }],
  openGraph: { title, description, url: '/', siteName: name, locale: 'id_ID', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const viewport: Viewport = { themeColor: '#0B0B0B' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
