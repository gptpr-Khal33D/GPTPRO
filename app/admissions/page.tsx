'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SectionHeading } from '@/components/brand/section-heading';
import { ApplicationForm } from '@/components/forms/application-form';

function AdmissionsInner() {
  const params = useSearchParams();
  const program = params.get('program') ?? '';

  return (
    <div className="grid gap-14 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <SectionHeading
          eyebrow="Admissions"
          title="Apply to GPT Academy"
          subtitle="Submit your application and our admissions team will contact you to confirm prerequisites, timing and expectations."
        />
        <ol className="mt-8 space-y-4 text-sm text-muted-foreground">
          <li className="flex gap-3">
            <span className="font-display text-xl leading-none text-gold">01</span>
            Submit this application form.
          </li>
          <li className="flex gap-3">
            <span className="font-display text-xl leading-none text-gold">02</span>
            Admissions conversation with our team.
          </li>
          <li className="flex gap-3">
            <span className="font-display text-xl leading-none text-gold">03</span>
            Accept your offer and confirm your seat.
          </li>
          <li className="flex gap-3">
            <span className="font-display text-xl leading-none text-gold">04</span>
            Join your cohort and begin training.
          </li>
        </ol>
      </div>
      <div className="lg:col-span-3">
        <div className="border border-border bg-card p-6 sm:p-8">
          <ApplicationForm defaultProgram={program} />
        </div>
      </div>
    </div>
  );
}

export default function AdmissionsPage() {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Loading…</div>}>
          <AdmissionsInner />
        </Suspense>
      </div>
    </div>
  );
}
