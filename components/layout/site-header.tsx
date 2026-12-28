'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Globe } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { useLocale } from '@/components/locale-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/about', key: 'nav.about' },
  { href: '/programs', key: 'nav.programs' },
  { href: '/areas', key: 'nav.areas' },
  { href: '/corporate', key: 'nav.corporate' },
  { href: '/admissions', key: 'nav.admissions' },
  { href: '/contact', key: 'nav.contact' },
];

export function SiteHeader() {
  const { t, locale, setLocale } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        scrolled ? 'border-border bg-background/95 backdrop-blur' : 'border-transparent bg-background'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo locale={locale} />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm transition-colors hover:text-gold',
                pathname.startsWith(item.href) ? 'text-gold' : 'text-foreground/80'
              )}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors hover:border-gold hover:text-gold"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5" />
            {locale === 'en' ? 'العربية' : 'English'}
          </button>
          <Button asChild className="hidden bg-ink text-white hover:bg-ink-soft sm:inline-flex">
            <Link href="/admissions">{t('nav.apply')}</Link>
          </Button>
          <button
            className="lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border-b border-border/50 py-3 text-base text-foreground/90"
            >
              {t(item.key)}
            </Link>
          ))}
          <Button asChild className="mt-4 w-full bg-ink text-white hover:bg-ink-soft">
            <Link href="/admissions">{t('nav.apply')}</Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
