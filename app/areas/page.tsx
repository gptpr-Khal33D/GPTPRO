'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/brand/section-heading';
import { Reveal } from '@/components/reveal';
import { useLocale } from '@/components/locale-provider';
import { categories } from '@/lib/courses';

export default function AreasPage() {
  const { t, locale } = useLocale();
  const isAr = locale === 'ar';

  return (
    <div className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('nav.areas')}
          title="Professional training areas"
          subtitle="Six disciplines, each structured as a complete learning path from foundations to supervised practice."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Reveal key={cat.id}>
              <Link
                href={`/areas/${cat.slug}`}
                className="group relative flex h-72 flex-col justify-end overflow-hidden border border-border transition-all hover:border-gold/60"
              >
                <Image
                  src={cat.cover_image ?? ''}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="relative p-6">
                  <h3 className="font-display text-2xl text-white">
                    {isAr && cat.name_ar ? cat.name_ar : cat.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-white/70">
                    {isAr && cat.description_ar ? cat.description_ar : cat.description}
                  </p>
                  <span className="mt-4 flex items-center gap-2 text-sm text-gold">
                    View programs
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
