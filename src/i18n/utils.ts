import { LOCALES, DEFAULT_LOCALE, type Locale } from './config';

const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** Resolve the active locale from the current URL pathname (e.g. "/en/services"). */
export const getLocaleFromUrl = (url: URL): Locale => {
  const segment = url.pathname.split('/').filter(Boolean)[0] ?? '';
  return isLocale(segment) ? segment : DEFAULT_LOCALE;
};

/** Build a path prefixed with the locale, e.g. localizePath('/services', 'en') -> '/en/services'. */
export const localizePath = (path: string, locale: Locale): string => {
  const clean = `/${path}`.replace(/\/{2,}/g, '/').replace(/\/$/, '');
  return clean === '' ? `/${locale}` : `/${locale}${clean}`;
};

/** Given the current pathname and a target locale, produce the swapped-language path. */
export const switchLocalePath = (pathname: string, target: Locale): string => {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length && isLocale(segments[0])) {
    segments[0] = target;
  } else {
    segments.unshift(target);
  }
  return `/${segments.join('/')}`;
};

export type { Locale };
export { LOCALES, DEFAULT_LOCALE };
