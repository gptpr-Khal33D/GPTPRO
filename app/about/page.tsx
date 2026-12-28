'use client';

import Image from 'next/image';
import Link from 'next/link';
import { SectionHeading } from '@/components/brand/section-heading';
import { Reveal } from '@/components/reveal';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/locale-provider';

export default function AboutPage() {
  const { t } = useLocale();

  return (
    <div>
      <section className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-gold">{t('nav.about')}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl">
            {t('home.about.title')}
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="https://images.pexels.com/photos/36236656/pexels-photo-36236656.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
          <Reveal className="space-y-6">
            <h2 className="font-display text-3xl">{t('home.positioning.title')}</h2>
            <p className="leading-relaxed text-muted-foreground">{t('home.about.p1')}</p>
            <p className="leading-relaxed text-muted-foreground">{t('home.about.p2')}</p>
            <p className="leading-relaxed text-muted-foreground">{t('home.positioning.body')}</p>
            <div className="border-s-2 border-gold/50 ps-5">
              <p className="text-sm italic text-muted-foreground">
                Placeholder: the academy&apos;s official mission statement and founding details
                will be inserted here once verified institutional copy is provided.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.methodology.eyebrow')} title={t('home.methodology.title')} align="center" />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <Reveal key={n} className="border-t-2 border-gold/40 pt-6">
                <span className="font-display text-4xl text-gold/70">0{n}</span>
                <h3 className="mt-4 font-medium">{t(`home.methodology.step${n}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(`home.methodology.step${n}.body`)}
                </p>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Button asChild size="lg" className="bg-ink text-white hover:bg-ink-soft">
              <Link href="/programs">Explore our programs</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
