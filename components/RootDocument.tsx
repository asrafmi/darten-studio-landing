import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import '@fontsource-variable/inter';
import '@fontsource-variable/inter-tight';
import type { Locale } from '@/lib/i18n';
import '@/app/globals.css';

/** Kerangka HTML yang dipakai root layout tiap bahasa. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
