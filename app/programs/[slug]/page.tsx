import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ClipboardList, Clock, Globe2, GraduationCap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getCategory } from '@/lib/courses';
import { getProgramBySlug } from '@/lib/programs';
import { courseJsonLd } from '@/lib/seo';

const formatLabel = { 'in-person': 'In person', online: 'Online', hybrid: 'Hybrid' } as const;
const langLabel = { en: 'English', ar: 'Arabic', both: 'English & Arabic' } as const;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const program = await getProgramBySlug(params.slug);
  if (!program) return { title: 'Program not found' };
  const title = program.seo_title || program.title_en;
  const description = program.seo_description || program.description_en;
  return {
    title,
    description,
    alternates: { canonical: `/programs/${program.slug}` },
    openGraph: {
      type: 'website',
      url: `/programs/${program.slug}`,
      title,
      description,
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function CourseDetailPage({ params }: { params: { slug: string } }) {
  const course = await getProgramBySlug(params.slug);
  if (!course || !course.published) notFound();

  const category = course.category_slug ? getCategory(course.category_slug) : undefined;
  const priceDisplay =
    course.price_mad !== null && course.price_mad !== undefined
      ? `${course.price_mad} MAD`
      : null;

  return (
    <div>
      <script
        type="application/ld+json"
        // Data comes from the published program record.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            courseJsonLd({
              slug: course.slug,
              title_en: course.title_en,
              description_en: course.description_en,
              category_slug: course.category_slug,
              price_mad: course.price_mad,
              format: course.format,
              language: course.language,
            })
          ),
        }}
      />
      {/* Hero */}
      <section className="relative flex min-h-[46vh] items-end overflow-hidden bg-ink text-white">
        {course.cover_image && (
          <Image src={course.cover_image} alt="" fill priority className="object-cover opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          {category && (
            <Link href={`/areas/${category.slug}`} className="eyebrow text-gold transition-colors hover:text-gold-soft">
              {category.name}
            </Link>
          )}
          <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl">{course.title_en}</h1>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Badge className="border-none bg-gold text-ink">Enrollment open</Badge>
            <span className="flex items-center gap-2 text-white/80">
              <Clock className="h-4 w-4 text-gold" /> {course.duration}
            </span>
            <span className="flex items-center gap-2 text-white/80">
              <Globe2 className="h-4 w-4 text-gold" /> {formatLabel[course.format]}
            </span>
            <span className="flex items-center gap-2 text-white/80">
              <GraduationCap className="h-4 w-4 text-gold" /> {langLabel[course.language]}
            </span>
            {priceDisplay && (
              <span className="text-white/80">{priceDisplay}</span>
            )}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="space-y-14 lg:col-span-2">
            <div>
              <h2 className="font-display text-2xl">About this program</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{course.description_en}</p>
            </div>

            {course.objectives.length > 0 && (
              <div>
                <h2 className="font-display text-2xl">Learning objectives</h2>
                <ul className="mt-5 space-y-3">
                  {course.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <span className="text-foreground/90">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course.curriculum.length > 0 && (
              <div>
                <h2 className="font-display text-2xl">Curriculum</h2>
                <ol className="mt-5 space-y-0 border-t border-border">
                  {course.curriculum.map((mod, i) => (
                    <li key={mod.title} className="flex gap-5 border-b border-border py-5">
                      <span className="font-display text-2xl leading-none text-gold/70">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-medium">{mod.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{mod.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="border border-border bg-card p-6 lg:sticky lg:top-24">
              <h3 className="font-display text-xl">Requirements</h3>
              <ul className="mt-4 space-y-2.5">
                {course.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {r}
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Format</span>
                  <span className="font-medium">{formatLabel[course.format]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Language</span>
                  <span className="font-medium">{langLabel[course.language]}</span>
                </div>
                {priceDisplay && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tuition</span>
                    <span className="font-medium">{priceDisplay}</span>
                  </div>
                )}
              </div>
              <Button asChild className="mt-6 w-full bg-gold text-ink hover:bg-gold-soft">
                <Link href={`/admissions?program=${course.slug}`}>Apply for this program</Link>
              </Button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                An application starts a conversation with admissions — it is not a confirmed enrollment.
              </p>
            </div>

            <Button asChild variant="ghost" className="w-full text-muted-foreground hover:text-gold">
              <Link href="/programs">
                <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" />
                All programs
              </Link>
            </Button>
          </aside>
        </div>
      </section>
    </div>
  );
}
