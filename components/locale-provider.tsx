'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createTranslator, defaultLocale, dirFor, isLocale, type Locale, type Translator } from '@/lib/i18n';

type LocaleContextValue = {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  t: Translator;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

const STORAGE_KEY = 'gpt-academy-locale';

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const stored: string | null = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored ?? undefined)) setLocaleState(stored as Locale);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dirFor(locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value: LocaleContextValue = {
    locale,
    dir: dirFor(locale),
    t: createTranslator(locale),
    setLocale,
  };

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
