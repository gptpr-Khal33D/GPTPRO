import { Suspense } from 'react';
import { SectionHeading } from '@/components/brand/section-heading';
import { ProgramCatalogue } from '@/components/brand/program-catalogue';
import { getPublishedPrograms } from '@/lib/programs';

export const metadata = {
  title: 'Training Programs',
  description:
    'Browse every published program: objectives, duration, delivery format, curriculum and tuition in MAD. Bilingual delivery in English and Arabic.',
  alternates: { canonical: '/programs' },
};

export default async function ProgramsPage() {
  const programs = await getPublishedPrograms();

  return (
    <div className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Training Programs"
          title="All training programs"
          subtitle="Browse every published program. Each listing includes objectives, duration, delivery format and curriculum."
        />
        <div className="mt-12">
          {programs.length === 0 ? (
            <div className="border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
              The program catalogue is being prepared. Please check back soon or contact admissions.
            </div>
          ) : (
            <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Loading…</div>}>
              <ProgramCatalogue programs={programs} />
            </Suspense>
          )}
        </div>
      </div>
    </div>
  );
}
