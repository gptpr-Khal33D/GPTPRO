'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SectionHeading } from '@/components/brand/section-heading';
import { InquiryForm } from '@/components/forms/inquiry-form';

function ContactInner() {
  const params = useSearchParams();
  const program = params.get('program') ?? '';

  return (
    <div className="grid gap-14 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          subtitle="Questions about a program, schedule or corporate training? Send a message and our team will respond."
        />
        <div className="mt-8 space-y-4 border-t border-border pt-8 text-sm">
          <p className="flex items-center gap-3 text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Response time: 1–2 business days
          </p>
          <p className="flex items-center gap-3 text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Languages: English, Arabic
          </p>
          <p className="flex items-center gap-3 text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Corporate inquiries: use the message field to tell us about your team
          </p>
        </div>
      </div>
      <div className="lg:col-span-3">
        <div className="border border-border bg-card p-6 sm:p-8">
          <InquiryForm defaultProgram={program} />
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Loading…</div>}>
          <ContactInner />
        </Suspense>
      </div>
    </div>
  );
}
