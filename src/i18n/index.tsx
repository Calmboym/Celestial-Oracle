// Centralized I18n Context, Hooks and Utilities for Celestial Oracle
import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { SupportedLocale, TranslationDictionary } from './types';
import { faTranslations } from './fa';
import { enTranslations } from './en';
import { parsePathname, buildPath, switchLocalePath, getRouteMetadata } from './routes';
import { toPersianDigits, formatNumber, formatCurrencyUSD, formatLocalizedDate } from './formatters';

interface I18nContextType {
  locale: SupportedLocale;
  language: SupportedLocale;
  isRtl: boolean;
  setLocale: (newLocale: SupportedLocale) => void;
  toggleLocale: () => void;
  t: (keyPath: string, params?: Record<string, string | number>) => string;
  formatNumber: (val: number) => string;
  formatCurrency: (valUSD: number) => string;
  formatDate: (date: string | number | Date) => string;
  toPersianDigits: (val: string | number) => string;
  translations: TranslationDictionary;
}

const I18nContext = createContext<I18nContextType | null>(null);

const TRANSLATIONS: Record<SupportedLocale, TranslationDictionary> = {
  fa: faTranslations,
  en: enTranslations
};

/**
 * Traverses a nested object by dot notation path (e.g. 'home.heroTitle')
 * with built-in namespace alias fallback.
 */
function getNestedValue(obj: any, path: string): string | undefined {
  if (!obj || !path) return undefined;
  const parts = path.split('.');
  let curr = obj;
  for (const part of parts) {
    if (curr && typeof curr === 'object' && part in curr) {
      curr = curr[part];
    } else {
      curr = undefined;
      break;
    }
  }
  if (typeof curr === 'string') return curr;

  // Aliases mapping for common key pathways
  const aliases: Record<string, string> = {
    'common.appName': 'brand.name',
    'common.tagline': 'brand.tagline',
    'pricing.title': 'pricing.modalTitle',
    'pricing.subtitle': 'pricing.modalSubtitle',
    'pricing.currentBalance': 'pricing.currentWallet',
    'pricing.creditPackagesTitle': 'pricing.creditsTab',
    'pricing.subscriptionsTitle': 'pricing.subscriptionsTab',
    'pricing.buyNowBtn': 'pricing.buyBtn',
    'pricing.couponTitle': 'pricing.couponLabel',
    'pricing.couponApplyBtn': 'pricing.redeemBtn',
    'pricing.secureStripeNotice': 'pricing.sslEncrypted',
    'legal.title': 'trust.termsTitle',
    'legal.methodology': 'trust.howItWorksTitle',
    'legal.antiDeterminism': 'trust.aiEthicsTitle',
    'legal.privacy': 'trust.privacyTitle',
    'legal.terms': 'trust.termsTitle',
    'legal.disclaimerText': 'footer.disclaimer',
    'tarot.studioTitle': 'readings.tarotTitle',
    'tarot.encyclopediaTitle': 'encyclopedia.tarotTitle',
    'astrology.natalTitle': 'readings.natalTitle',
    'astrology.compatibilityTitle': 'readings.compatTitle',
    'numerology.title': 'readings.numerologyTitle',
    'dream.title': 'readings.dreamTitle',
    'sanctuary.title': 'readings.spiritualTitle',
    'zodiac.title': 'encyclopedia.zodiacTitle',
    'articles.title': 'articles.title',
    'nav.tarotReading': 'nav.tarotStudio',
    'nav.tarotCards': 'nav.tarotDeck',
    'nav.astrologyNatal': 'nav.natalChart',
    'nav.dreamInterpretation': 'nav.dreamDecoder'
  };

  if (path.startsWith('reading.')) {
    const pluralPath = 'readings.' + path.substring(8);
    const val = getNestedValue(obj, pluralPath);
    if (typeof val === 'string') return val;
  }

  if (path.startsWith('readings.')) {
    const singularPath = 'reading.' + path.substring(9);
    const val = getNestedValue(obj, singularPath);
    if (typeof val === 'string') return val;
  }

  if (aliases[path]) {
    const aliasVal = getNestedValue(obj, aliases[path]);
    if (typeof aliasVal === 'string') return aliasVal;
  }

  return undefined;
}

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Determine initial locale from URL first (e.g., /en/...), then localStorage, defaulting to 'fa' (Persian)
  const [locale, setLocaleState] = useState<SupportedLocale>(() => {
    if (typeof window !== 'undefined') {
      const parsed = parsePathname(window.location.pathname);
      if (parsed.locale === 'en') return 'en';
      const stored = localStorage.getItem('celestial_locale') as SupportedLocale;
      if (stored === 'en') return 'en';
    }
    return 'fa'; // Default is Persian
  });

  const isRtl = locale === 'fa';

  // Apply DOM attributes on locale change
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      
      // Update body class for Persian typography
      if (isRtl) {
        document.body.classList.add('font-persian');
        document.body.classList.remove('font-english');
      } else {
        document.body.classList.add('font-english');
        document.body.classList.remove('font-persian');
      }
    }
    try {
      localStorage.setItem('celestial_locale', locale);
    } catch {
      // ignore
    }
  }, [locale, isRtl]);

  const setLocale = (newLocale: SupportedLocale) => {
    if (newLocale === locale) return;
    setLocaleState(newLocale);
    // Update browser URL to reflect language change without breaking the current view
    if (typeof window !== 'undefined') {
      const newPath = switchLocalePath(window.location.pathname, newLocale);
      if (newPath !== window.location.pathname) {
        window.history.pushState({}, '', newPath);
      }
    }
  };

  const toggleLocale = () => {
    setLocale(locale === 'fa' ? 'en' : 'fa');
  };

  const t = (keyPath: string, params?: Record<string, string | number>): string => {
    const dict = TRANSLATIONS[locale] || TRANSLATIONS.fa;
    let text = getNestedValue(dict, keyPath);

    // Fallback to Persian if missing in English dictionary
    if (!text && locale !== 'fa') {
      text = getNestedValue(TRANSLATIONS.fa, keyPath);
    }

    if (!text) {
      // If still missing, return the last token of the key path gracefully rather than raw dot-path
      const parts = keyPath.split('.');
      return parts[parts.length - 1] || keyPath;
    }

    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = (text as string).replace(new RegExp(`{${k}}`, 'g'), String(v));
      });
    }

    return text;
  };

  const value = useMemo<I18nContextType>(() => ({
    locale,
    language: locale,
    isRtl,
    setLocale,
    toggleLocale,
    t,
    formatNumber: (val: number) => formatNumber(val, locale),
    formatCurrency: (valUSD: number) => formatCurrencyUSD(valUSD, locale),
    formatDate: (d: string | number | Date) => formatLocalizedDate(d, locale),
    toPersianDigits,
    translations: TRANSLATIONS[locale]
  }), [locale, isRtl]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (!context) {
    // Fallback default if rendered outside provider
    return {
      locale: 'fa',
      language: 'fa',
      isRtl: true,
      setLocale: () => {},
      toggleLocale: () => {},
      t: (keyPath: string) => {
        const text = getNestedValue(faTranslations, keyPath);
        return text || keyPath;
      },
      formatNumber: (val: number) => formatNumber(val, 'fa'),
      formatCurrency: (val: number) => formatCurrencyUSD(val, 'fa'),
      formatDate: (d: any) => formatLocalizedDate(d, 'fa'),
      toPersianDigits,
      translations: faTranslations
    };
  }
  return context;
};

export * from './types';
export * from './routes';
export * from './formatters';
