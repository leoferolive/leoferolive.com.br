import type { Lang } from './types';

export const langPathPrefix = (lang: Lang) => (lang === 'pt' ? '' : '/en');

export const langFromPath = (pathname: string): Lang => (pathname.startsWith('/en') ? 'en' : 'pt');

/**
 * Routes that have language-specific slugs. Each entry maps PT ↔ EN paths.
 * The home (`/` ↔ `/en`) is handled by the default prefix logic.
 */
const LOCALIZED_ROUTES: Array<{ pt: string; en: string }> = [
  { pt: '/arquitetura', en: '/en/architecture' },
];

/**
 * Always returns a same-origin absolute path: backslashes become slashes and
 * runs of slashes collapse to one, so `//evil.com` (protocol-relative URL)
 * can never come out of a path derived from the current location.
 */
const toInternalPath = (pathname: string) =>
  `/${pathname
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .replace(/\/{2,}/g, '/')}`;

export const swapLangPath = (rawPathname: string, hash: string, target: Lang) => {
  const pathname = toInternalPath(rawPathname);
  for (const r of LOCALIZED_ROUTES) {
    if (pathname === r.pt || pathname === r.en) {
      return `${target === 'pt' ? r.pt : r.en}${hash}`;
    }
  }
  const stripped = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  const base = target === 'en' ? `/en${stripped === '/' ? '' : stripped}` : stripped;
  return `${base}${hash}`;
};
