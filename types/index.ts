export type Locale = 'en' | 'ar';
export type DeliveryFormat = 'in-person' | 'online' | 'hybrid';
export type EnrollmentStatus = 'open' | 'waitlist' | 'closed';

export type Course = {
  id: string;
  slug: string;
  title: string;
  title_ar: string | null;
  description: string;
  description_ar: string | null;
  category_id: string | null;
  cover_image: string | null;
  objectives: string[];
  duration: string;
  format: DeliveryFormat;
  language: 'en' | 'ar' | 'both';
  requirements: string[];
  curriculum: { title: string; body: string }[];
  status: EnrollmentStatus;
  featured: boolean;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  name_ar: string | null;
  description: string | null;
  description_ar: string | null;
  cover_image: string | null;
};

export type Lead = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  interested_program: string | null;
  preferred_language: Locale;
  message: string | null;
  status: 'new' | 'handled';
  internal_notes: string | null;
  created_at: string;
};

export type Application = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  program_slug: string | null;
  preferred_language: Locale;
  notes: string | null;
  status: 'new' | 'contacted' | 'accepted' | 'declined' | 'enrolled' | 'pending' | 'admitted' | 'rejected';
  internal_notes: string | null;
  created_at: string;
};

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  role: 'student' | 'instructor' | 'academy_admin' | 'super_admin';
  created_at: string;
};

export type ProgramRecord = {
  id: string;
  slug: string;
  title_en: string;
  title_ar: string | null;
  description_en: string;
  description_ar: string | null;
  category_slug: string | null;
  level: string;
  duration: string;
  format: DeliveryFormat;
  language: 'en' | 'ar' | 'both';
  objectives: string[];
  requirements: string[];
  curriculum: { title: string; body: string }[];
  cover_image: string | null;
  price_mad: number | null;
  featured: boolean;
  published: boolean;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
};

export type SiteSettings = {
  id: string;
  academy_name_en: string;
  academy_name_ar: string;
  hero_title_en: string;
  hero_title_ar: string;
  hero_subtitle_en: string;
  hero_subtitle_ar: string;
  intro_en: string;
  intro_ar: string;
  contact_email: string;
  contact_phone: string;
  whatsapp: string;
  facebook_url: string;
  instagram_url: string;
  linkedin_url: string;
  default_language: 'en' | 'ar';
  updated_at: string;
};
