export const LOCALES = ['zh', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'zh';

export const LOCALE_LABELS: Record<Locale, string> = {
  zh: '繁體中文',
  en: 'English',
};

export const LOCALE_SHORT: Record<Locale, string> = {
  zh: '中',
  en: 'EN',
};

export const HTML_LANG: Record<Locale, string> = {
  zh: 'zh-Hant',
  en: 'en',
};

export const OG_LOCALE: Record<Locale, string> = {
  zh: 'zh_TW',
  en: 'en_US',
};
