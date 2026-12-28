'use client';

import Image from 'next/image';
import { CourseCard } from '@/components/brand/course-card';
import { Reveal } from '@/components/reveal';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/locale-provider';
import { getCategory, getCoursesByCategory } from '@/lib/courses';

export default function AreaDetailPage({ params }: { params: { slug: string } }) {
  const { locale } = useLocale();
  const isAr = locale === 'ar';
  const category = getCategory(params.slug);
  const areaCourses = category ? getCoursesByCategory(category.id) : [];

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="font-display text-3xl">Training area not found</h1>
        <p className="mt-4 text-muted-foreground">The area you are looking for does not exist.</p>
      </div>
    );
  }

  const name = isAr && category.name_ar ? category.name_ar : category.name;
  const description = isAr && category.description_ar ? category.description_ar : category.description;

  return (
    <div>
      <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-ink text-white">
        <Image src={category.cover_image ?? ''} alt="" fill priority className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <p className="eyebrow text-gold">Training Area</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">{name}</h1>
          {description && <p className="mt-4 max-w-2xl text-white/70">{description}</p>}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {areaCourses.length === 0 ? (
            <div className="border border-border bg-secondary/40 p-10 text-center">
              <p className="text-muted-foreground">
                Programs for this area are being finalized. Contact admissions for the latest schedule.
              </p>
              <Button asChild variant="outline" className="mt-6 border-gold text-gold hover:bg-gold hover:text-ink">
                <a href="/contact">Contact admissions</a>
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {areaCourses.map((course) => (
                <Reveal key={course.id}>
                  <CourseCard course={course} locale={locale} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
