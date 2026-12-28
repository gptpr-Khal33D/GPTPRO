import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, Globe2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Course } from '@/types';

const formatLabel: Record<Course['format'], string> = {
  'in-person': 'In person',
  online: 'Online',
  hybrid: 'Hybrid',
};

export function CourseCard({ course, locale = 'en' }: { course: Course; locale?: string }) {
  const isAr = locale === 'ar';
  const title = isAr && course.title_ar ? course.title_ar : course.title;
  const description = isAr && course.description_ar ? course.description_ar : course.description;

  return (
    <Link
      href={`/programs/${course.slug}`}
      className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:border-gold/60 hover:shadow-[0_12px_40px_-16px_rgba(198,166,107,0.35)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={course.cover_image ?? ''}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
        {course.status === 'open' ? (
          <Badge className="absolute left-3 top-3 border-none bg-gold text-ink">Open</Badge>
        ) : course.status === 'waitlist' ? (
          <Badge className="absolute left-3 top-3 border-none bg-ink/80 text-white">Waitlist</Badge>
        ) : (
          <Badge variant="secondary" className="absolute left-3 top-3">Closed</Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-xl text-foreground">{title}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        <div className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-gold" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5 text-gold" />
            {formatLabel[course.format]}
          </span>
          <ArrowRight className="ms-auto h-4 w-4 text-gold transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
