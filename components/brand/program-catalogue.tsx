'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { SectionHeading } from '@/components/brand/section-heading';
import { CourseCard } from '@/components/brand/course-card';
import { Reveal } from '@/components/reveal';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/components/locale-provider';
import { categories } from '@/lib/courses';
import type { ProgramRecord } from '@/types';

export function ProgramCatalogue({ programs }: { programs: ProgramRecord[] }) {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programs.filter((p) => {
      const matchesCategory = category === 'all' || p.category_slug === category;
      const title = (locale === 'ar' && p.title_ar) || p.title_en;
      const desc = (locale === 'ar' && p.description_ar) || p.description_en;
      const matchesQuery =
        !q || title.toLowerCase().includes(q) || desc.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [programs, query, category, locale]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs…"
            className="ps-9"
            aria-label="Search programs"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-56" aria-label="Filter by area">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All areas</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {locale === 'ar' && c.name_ar ? c.name_ar : c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 border border-dashed border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">
            No programs match your search. Try a different term or clear the filter.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course, i) => (
            <Reveal key={course.id} className={i < 1 ? '' : ''}>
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
      )}
    </div>
  );
}

export { SectionHeading };
