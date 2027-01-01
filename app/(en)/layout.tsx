import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { RootDocument } from '@/components/RootDocument';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata('en');

export const viewport: Viewport = { themeColor: '#0B0B0B' };

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
