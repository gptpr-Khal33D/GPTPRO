import Link from 'next/link';
import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Logo } from '@/components/brand/logo';

const exploreLinks = [
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/areas', label: 'Training Areas' },
  { href: '/corporate', label: 'Corporate Training' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/faq', label: 'FAQ' },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="[&_span]:text-white">
              <Logo />
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Professional education, international standards.
            </p>
            <div className="flex gap-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-white/70 hover:border-primary hover:text-primary">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-white/70 hover:border-primary hover:text-primary">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-white/70 hover:border-primary hover:text-primary">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-4 text-primary">Explore</h3>
            <ul className="space-y-2.5">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/70 transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-4 text-primary">Legal</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/privacy" className="text-sm text-white/70 transition-colors hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-white/70 transition-colors hover:text-primary">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-4 text-primary">Contact</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Placeholder — set official email</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Placeholder — set official phone</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Placeholder — set campus address</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} GPT Academy — Global Professional Training Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}