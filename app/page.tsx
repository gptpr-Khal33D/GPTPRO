import type { Metadata } from 'next';
import HomePage from '@/components/brand/home-page';
import { getPublishedPrograms, getSiteSettings } from '@/lib/programs';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings?.academy_name_en
    ? `${settings.academy_name_en} — Global Professional Training Academy`
    : 'GPT Academy — Global Professional Training Academy';
  const description =
    settings?.hero_subtitle_en ||
    'Professional training in therapeutic arts, wellness practices, business skills and digital commerce. International standards, bilingual delivery.';

  return {
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      url: '/',
      title,
      description,
      locale: 'en',
      alternateLocale: 'ar',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function Page() {
  const [programs, settings] = await Promise.all([getPublishedPrograms(), getSiteSettings()]);
  const jsonLd = [...organizationJsonLd(), ...websiteJsonLd()];

  return (
    <>
      <script
        type="application/ld+json"
        // Data comes from static helpers, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePage programs={programs} settings={settings} />
    </>
  );
}
