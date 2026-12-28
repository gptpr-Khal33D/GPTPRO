const BASE_URL = 'https://gptproacademy.com';

const ORG_ID = `${BASE_URL}/#organization`;

type JsonLdGraph = Record<string, unknown>[];

export function organizationJsonLd(name = 'GPT Academy'): JsonLdGraph {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      '@id': ORG_ID,
      name,
      url: BASE_URL,
      description:
        'Professional training academy delivering bilingual (English/Arabic) programs in therapeutic arts, wellness practices, business skills and digital commerce.',
      areaServed: ['MA', 'Worldwide'],
      sameAs: [],
    },
  ];
}

export function websiteJsonLd(): JsonLdGraph {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: 'GPT Academy',
      publisher: { '@id': ORG_ID },
      inLanguage: ['en', 'ar'],
    },
  ];
}

export function courseJsonLd(program: {
  slug: string;
  title_en: string;
  description_en: string;
  category_slug: string | null;
  price_mad: number | null;
  format: string;
  language: string;
}): JsonLdGraph {
  const course: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: program.title_en,
    description: program.description_en,
    url: `${BASE_URL}/programs/${program.slug}`,
    provider: { '@id': ORG_ID },
    inLanguage: program.language === 'both' ? ['en', 'ar'] : program.language,
  };
  if (program.price_mad !== null && program.price_mad !== undefined) {
    course.offers = {
      '@type': 'Offer',
      price: program.price_mad,
      priceCurrency: 'MAD',
      availability: 'https://schema.org/InStock',
    };
  }
  return [course];
}
