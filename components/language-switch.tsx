'use client';

import { useLocale } from '@/components/locale-provider';
import { locales, type Locale } from '@/lib/i18n';

export function LanguageSwitch() {
  const { locale, setLocale } = useLocale();
  return (
    <div className="flex items-center gap-1 text-sm" role="group" aria-label="Language">
      {locales.map((l: Locale) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          className={`px-2 py-1 uppercase tracking-wider transition-colors ${
            locale === l ? 'text-gold' : 'text-muted-foreground hover:text-foreground'
          }`}
          aria-pressed={locale === l}
        >
          {l === 'en' ? 'EN' : 'AR'}
        </button>
      ))}
    </div>
  );
}
