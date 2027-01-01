/** Semua teks, tautan, dan data halaman. Ubah konten cukup di folder ini. */
import type { Locale } from '@/lib/i18n';
import { en } from './en';
import { id } from './id';
import type { Content } from './types';

export const content: Record<Locale, Content> = { id, en };

export { contact, site } from './shared';
export type { Content, Project } from './types';
