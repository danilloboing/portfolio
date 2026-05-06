import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { en } from './en';
import { pt } from './pt';
const STORAGE_KEY = 'portfolio.locale';
const TRANSLATIONS = { pt, en };
const I18nContext = createContext(null);
function isLocale(value) {
    return value === 'pt' || value === 'en';
}
function resolveInitialLocale() {
    if (typeof window === 'undefined')
        return 'en';
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored))
        return stored;
    return window.navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}
export function I18nProvider({ children }) {
    const [locale, setLocaleState] = useState(resolveInitialLocale);
    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY, locale);
        document.documentElement.lang = locale;
    }, [locale]);
    const setLocale = useCallback((next) => {
        setLocaleState(next);
    }, []);
    const toggleLocale = useCallback(() => {
        setLocaleState((current) => (current === 'pt' ? 'en' : 'pt'));
    }, []);
    const value = useMemo(() => ({ locale, t: TRANSLATIONS[locale], setLocale, toggleLocale }), [locale, setLocale, toggleLocale]);
    return _jsx(I18nContext.Provider, { value: value, children: children });
}
export function useI18n() {
    const ctx = useContext(I18nContext);
    if (!ctx)
        throw new Error('useI18n must be used within an I18nProvider');
    return ctx;
}
