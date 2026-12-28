import type { MetadataRoute } from 'next';
import { getPublishedPrograms } from '@/lib/programs';

const BASE_URL = 'https://gptproacademy.com';

const STATIC_ROUTES = [
  '',
  '/about',
  '/programs',
  '/areas',
  '/corporate',
  '/admissions',
  '/contact',
  '/faq',
  '/privacy',
  '/terms',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));

  const programs = await getPublishedPrograms();
  const programEntries: MetadataRoute.Sitemap = programs.map((program) => ({
    url: `${BASE_URL}/programs/${program.slug}`,
    lastModified: program.created_at ? new Date(program.created_at) : now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticEntries, ...programEntries];
}
