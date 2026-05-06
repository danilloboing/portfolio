import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  I18nContextValue,
  I18nProviderProps,
  Locale,
  Translations,
} from './I18nContext.types';
import { en } from './en';
import { pt } from './pt';

const STORAGE_KEY = 'portfolio.locale';
const TRANSLATIONS: Record<Locale, Translations> = { pt, en };

const I18nContext = createContext<I18nContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
  return value === 'pt' || value === 'en';
}

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLocale(stored)) return stored;
  return window.navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function I18nProvider({ children }: I18nProviderProps): JSX.Element {
  const [locale, setLocaleState] = useState<Locale>(resolveInitialLocale);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => (current === 'pt' ? 'en' : 'pt'));
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ locale, t: TRANSLATIONS[locale], setLocale, toggleLocale }),
    [locale, setLocale, toggleLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within an I18nProvider');
  return ctx;
}
