import { Lang } from './i18n/content.model';

/** Every prerendered page; each one exists in English (root) and Spanish (/es/). */
export type PageId = 'home' | 'quickstart' | 'compare' | 'agents';

export const PAGE_IDS: readonly PageId[] = ['home', 'quickstart', 'compare', 'agents'];

/** Guide pages linked from the header and footer, in display order. */
export const GUIDE_PAGE_IDS: readonly Exclude<PageId, 'home'>[] = [
  'quickstart',
  'agents',
  'compare',
];

export function isPageId(value: unknown): value is PageId {
  return typeof value === 'string' && (PAGE_IDS as readonly string[]).includes(value);
}

/**
 * Router path (no trailing slash) used by `routerLink`, e.g. `/`, `/es`, `/quickstart`,
 * `/es/quickstart`.
 */
export function routerPath(lang: Lang, page: PageId = 'home'): string {
  const prefix = lang === 'es' ? '/es' : '';
  if (page === 'home') {
    return prefix || '/';
  }
  return `${prefix}/${page}`;
}

/**
 * Canonical public path with a trailing slash, matching the prerendered `<dir>/index.html`
 * layout on the static host, e.g. `/`, `/es/`, `/quickstart/`, `/es/quickstart/`.
 */
export function publicPath(lang: Lang, page: PageId = 'home'): string {
  const path = routerPath(lang, page);
  return path.endsWith('/') ? path : `${path}/`;
}
