'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, Globe, ChevronDown } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { useLocale } from '@/components/locale-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/programs', key: 'nav.programs', labelEn: 'Explore', labelAr: 'استكشف', dropdown: true },
  { href: '/admissions', key: 'nav.admissions', labelEn: "S'abonner", labelAr: 'اشترك' },
  { href: '/about', key: 'nav.about' },
  { href: '/corporate', key: 'nav.corporate' },
  { href: '/contact', key: 'nav.contact' },
];

export function SiteHeader() {
  const { t, locale, setLocale } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [promoVisible, setPromoVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isAr = locale === 'ar';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Promo bar */}
      {promoVisible && (
        <div className="border-b border-white/10 bg-[#111] text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 py-2 text-center text-[11px] text-white/80 sm:text-xs">
            <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-bold text-black">
              {isAr ? 'عرض العام الجديد' : 'NEW YEAR OFFER'}
            </span>
            <span>
              {isAr
                ? 'خصم 75% على جميع الدورات والدبلومات لفترة محدودة'
                : '75% off all courses & diplomas for a limited time'}
            </span>
            <Link
              href="/programs"
              className="rounded-md border border-white/20 px-2 py-0.5 font-semibold text-white hover:border-primary hover:text-primary"
            >
              NEW-YEAR
            </Link>
            <button
              onClick={() => setPromoVisible(false)}
              className="absolute end-3 top-1.5 text-white/60 hover:text-white"
              aria-label="Dismiss promo"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main header */}
      <div
        className={cn(
          'border-b transition-colors duration-300',
          scrolled
            ? 'border-border bg-background/95 backdrop-blur'
            : 'border-transparent bg-background'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo locale={locale} />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {navItems.slice(0, 2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-1 text-sm transition-colors hover:text-primary',
                  pathname.startsWith(item.href) ? 'text-primary' : 'text-foreground/85'
                )}
              >
                {item.labelEn === 'Explore' && isAr
                  ? 'استكشف'
                  : item.labelEn === "S'abonner" && isAr
                    ? 'اشترك'
                    : item.labelEn}
                {item.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>
            ))}
          </nav>

          {/* Search */}
          <div className="relative hidden max-w-xs flex-1 md:block">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder={isAr ? 'ابحث عن دبلوم أو دورة...' : 'Rechercher un diplôme, un cours...'}
              className="h-10 w-full rounded-lg border border-border bg-secondary/60 ps-9 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
              className="flex h-10 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium transition-colors hover:border-primary hover:text-primary"
              aria-label="Switch language"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{isAr ? 'العربية' : 'Français'}</span>
            </button>

            <Button
              asChild
              className="hidden h-10 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90 sm:inline-flex"
            >
              <Link href="/signin">{isAr ? 'تسجيل الدخول' : 'Se connecter'}</Link>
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

        {/* Mobile menu */}
        {open && (
          <nav className="border-t border-border bg-background px-4 pb-6 pt-2 lg:hidden" aria-label="Mobile">
            <div className="relative my-3">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder={isAr ? 'ابحث...' : 'Rechercher...'}
                className="h-10 w-full rounded-lg border border-border bg-secondary/60 ps-9 pe-3 text-sm"
              />
            </div>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block border-b border-border/50 py-3 text-base text-foreground/90"
              >
                {item.labelEn}
              </Link>
            ))}
            <Button asChild className="mt-4 h-10 w-full rounded-lg bg-primary font-bold text-primary-foreground hover:bg-primary/90">
              <Link href="/signin">{isAr ? 'تسجيل الدخول' : 'Se connecter'}</Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}