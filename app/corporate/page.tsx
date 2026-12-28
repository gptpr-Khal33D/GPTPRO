'use client';

import { Building2, GraduationCap, MapPin, Users } from 'lucide-react';
import { SectionHeading } from '@/components/brand/section-heading';
import { Reveal } from '@/components/reveal';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/locale-provider';

export default function CorporatePage() {
  const { t } = useLocale();
  const features = [
    { icon: GraduationCap, title: 'Customized curricula', body: 'Programs shaped around your team roles, industry and objectives.' },
    { icon: Users, title: 'Group delivery', body: 'Cohort-based training for teams of any size, scheduled around your operations.' },
    { icon: MapPin, title: 'On site or remote', body: 'Delivered at your facilities, our campus, or online — whichever fits.' },
    { icon: Building2, title: 'Dedicated coordination', body: 'A single point of contact from proposal to completion.' },
  ];

  return (
    <div>
      <section className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-gold">{t('home.corporate.eyebrow')}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl">{t('home.corporate.title')}</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-white/70">{t('home.corporate.body')}</p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Reveal key={f.title} className="border border-border bg-card p-6 transition-colors hover:border-gold/50">
                <f.icon className="h-7 w-7 text-gold" strokeWidth={1.5} />
                <h3 className="mt-4 font-medium">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Corporate Proposals"
                title="Request a proposal"
                subtitle="Tell us about your organization and training goals. We will prepare a tailored proposal with program options, scheduling and pricing."
              />
            </div>
            <div className="border border-border bg-card p-6 sm:p-8">
              <Button asChild className="w-full bg-gold text-ink hover:bg-gold-soft">
                <a href="/contact">Contact our corporate team</a>
              </Button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Use the contact form and mention &ldquo;corporate training&rdquo; — proposals are prepared individually.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
