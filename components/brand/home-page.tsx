'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, BookOpen, Building2, Users } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/brand/section-heading';
import { CourseCard } from '@/components/brand/course-card';
import { Button } from '@/components/ui/button';
import { categories } from '@/lib/courses';
import type { ProgramRecord, SiteSettings } from '@/types';

const HERO_IMAGE =
  'https://images.pexels.com/photos/31172528/pexels-photo-31172528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export default function HomePage({
  programs,
  settings,
}: {
  programs: ProgramRecord[];
  settings: SiteSettings | null;
}) {
  const { t, locale } = useLocale();
  const isAr = locale === 'ar';

  const heroTitle =
    (isAr && settings?.hero_title_ar) || settings?.hero_title_en || t('home.hero.title1');
  const heroSubtitle =
    (isAr && settings?.hero_subtitle_ar) || settings?.hero_subtitle_en || t('home.hero.subtitle');
  const intro = (isAr && settings?.intro_ar) || settings?.intro_en || t('home.about.p1');

  const featured = programs.filter((p) => p.featured).slice(0, 3);
  const why = [
    { icon: Users, title: t('home.why.1.title'), body: t('home.why.1.body') },
    { icon: BookOpen, title: t('home.why.2.title'), body: t('home.why.2.body') },
    { icon: Award, title: t('home.why.3.title'), body: t('home.why.3.body') },
    { icon: Building2, title: t('home.why.4.title'), body: t('home.why.4.body') },
  ];
  const methodology = [1, 2, 3, 4].map((n) => ({
    step: `0${n}`,
    title: t(`home.methodology.step${n}.title`),
    body: t(`home.methodology.step${n}.body`),
  }));
  const process = [1, 2, 3, 4].map((n) => ({
    step: `0${n}`,
    title: t(`home.process.step${n}.title`),
    body: t(`home.process.step${n}.body`),
  }));

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-ink text-white">
        <Image src={HERO_IMAGE} alt="" fill priority className="object-cover opacity-30" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow animate-fade-up text-gold">{t('home.hero.eyebrow')}</p>
            <h1
              className={`mt-6 whitespace-pre-line text-4xl font-medium leading-[1.15] sm:text-5xl lg:text-6xl ${isAr ? 'font-arabic' : 'font-display'}`}
              style={{ animationDelay: '0.1s' }}
            >
              <span className="animate-fade-up block">{heroTitle}</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-white/70" style={{ animationDelay: '0.3s' }}>
              {heroSubtitle}
            </p>
            <div className="animate-fade-up mt-10 flex flex-wrap gap-4" style={{ animationDelay: '0.4s' }}>
              <Button asChild size="lg" className="bg-gold text-ink hover:bg-gold-soft">
                <Link href="/programs">
                  {t('home.hero.ctaPrimary')}
                  <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:border-gold hover:bg-transparent hover:text-gold">
                <Link href="/contact">{t('home.hero.ctaSecondary')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Positioning ──────────────────────────────────────── */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading
            eyebrow={t('home.positioning.eyebrow')}
            title={t('home.positioning.title')}
            subtitle={t('home.positioning.body')}
            align="center"
          />
        </div>
      </section>

      {/* ── Featured programs ────────────────────────────────── */}
      {featured.length > 0 && (
        <section className="bg-secondary/40 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow={t('home.featured.eyebrow')} title={t('home.featured.title')} />
              <Link href="/programs" className="group flex items-center gap-2 pb-1 text-sm text-gold hover:text-gold-deep">
                {t('home.featured.viewAll')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((course) => (
                <Reveal key={course.id}>
                  <CourseCard
                    course={{
                      id: course.id,
                      slug: course.slug,
                      title: course.title_en,
                      title_ar: course.title_ar,
                      description: course.description_en,
                      description_ar: course.description_ar,
                      category_id: course.category_slug,
                      cover_image: course.cover_image,
                      objectives: course.objectives,
                      duration: course.duration,
                      format: course.format,
                      language: course.language,
                      requirements: course.requirements,
                      curriculum: course.curriculum,
                      status: course.published ? 'open' : 'closed',
                      featured: course.featured,
                    }}
                    locale={locale}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Training areas ───────────────────────────────────── */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('home.categories.eyebrow')}
            title={t('home.categories.title')}
            subtitle={t('home.categories.subtitle')}
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => (
              <Reveal key={cat.id} className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
                <Link href={`/areas/${cat.slug}`} className="group relative flex h-56 flex-col justify-end overflow-hidden border border-border">
                  <Image
                    src={cat.cover_image ?? ''} alt="" fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <div className="relative p-5">
                    <h3 className="font-display text-xl text-white">{isAr && cat.name_ar ? cat.name_ar : cat.name}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-white/60">
                      {isAr && cat.description_ar ? cat.description_ar : cat.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Academy intro ────────────────────────────────────── */}
      <section className="bg-ink py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="eyebrow text-gold">{t('home.about.eyebrow')}</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">{t('home.about.title')}</h2>
            <p className="mt-6 leading-relaxed text-white/70">{intro}</p>
            <p className="mt-4 leading-relaxed text-white/70">{t('home.about.p2')}</p>
            <Button asChild variant="outline" className="mt-8 border-gold bg-transparent text-gold hover:bg-gold hover:text-ink">
              <Link href="/about">{t('home.about.cta')}</Link>
            </Button>
          </Reveal>
          <Reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/11182201/pexels-photo-11182201.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Methodology ──────────────────────────────────────── */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.methodology.eyebrow')} title={t('home.methodology.title')} align="center" />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {methodology.map((m) => (
              <Reveal key={m.step} className="border-t-2 border-gold/40 pt-6">
                <span className="font-display text-4xl text-gold/70">{m.step}</span>
                <h3 className="mt-4 text-lg font-medium">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why GPT Academy ──────────────────────────────────── */}
      <section className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.why.eyebrow')} title={t('home.why.title')} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <Reveal key={w.title} className="border border-border bg-card p-6 transition-colors hover:border-gold/50">
                <w.icon className="h-7 w-7 text-gold" strokeWidth={1.5} />
                <h3 className="mt-4 font-medium">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Corporate ────────────────────────────────────────── */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="relative overflow-hidden bg-ink-soft px-8 py-16 text-white sm:px-14">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">{t('home.corporate.eyebrow')}</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">{t('home.corporate.title')}</h2>
              <p className="mt-4 leading-relaxed text-white/70">{t('home.corporate.body')}</p>
              <Button asChild className="mt-8 bg-gold text-ink hover:bg-gold-soft">
                <Link href="/corporate">{t('home.corporate.cta')}</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Enrollment process ───────────────────────────────── */}
      <section className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.process.eyebrow')} title={t('home.process.title')} align="center" />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <Reveal key={p.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 font-display text-xl text-gold">
                  {p.step}
                </div>
                <h3 className="mt-4 font-medium">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-ink text-white hover:bg-ink-soft">
              <Link href="/admissions">{t('cta.apply')}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────── */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading
            eyebrow={t('home.contact.eyebrow')}
            title={t('home.contact.title')}
            subtitle={t('home.contact.body')}
            align="center"
          />
          <Button asChild size="lg" variant="outline" className="mt-8 border-ink text-ink hover:bg-ink hover:text-white">
            <Link href="/contact">{t('home.contact.cta')}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
