/*
# Programs catalogue, enrollment workflow, inquiry notes, site settings

1. New Tables
- `programs`: the admin-managed course catalogue (replaces config-only data).
  - `id` (uuid, primary key), `slug` (text, unique) — stable URL identifier
  - `title_en`, `title_ar`, `description_en`, `description_ar` (bilingual content)
  - `category_slug` (text) — maps to the six public training areas
  - `level` (text, default 'beginner'), `duration` (text), `format` (in-person/online/hybrid),
    `language` (en/ar/both)
  - `objectives`, `requirements` (text arrays), `curriculum` (jsonb array of {title, body})
  - `cover_image` (text), `price_mad` (numeric, nullable — unset until owner supplies pricing)
  - `featured`, `published` (booleans, default false)
  - `seo_title`, `seo_description` (text)
- `site_settings`: single-row (id='default') editable website content/settings.
  - Academy display name EN/AR, homepage hero EN/AR, academy intro EN/AR
  - contact_email, contact_phone, whatsapp, social links, default_language

2. Modified Tables
- `applications`: status check widened to the admin workflow vocabulary
  ('new','contacted','accepted','declined','enrolled' plus legacy values),
  default changed to 'new'; added `internal_notes` (text).
- `leads`: added `internal_notes` (text).

3. Seed Data
- The six existing sample programs are inserted into `programs` (published = true)
  keyed by their stable slugs, so the public catalogue reads from the database
  immediately. Safe to re-run (ON CONFLICT DO NOTHING).

4. Security
- RLS enabled on `programs` and `site_settings`.
- `programs`: anyone can view published rows; admins (profiles.role in
  academy_admin/super_admin) can view all, create, update, delete.
- `site_settings`: anyone can read (intentionally public display content);
  only admins can update/insert.
- Grants issued in the same migration for all roles the app uses, including service_role.
*/

-- ─── Programs table ──────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS programs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title_en text NOT NULL,
  title_ar text,
  description_en text NOT NULL DEFAULT '',
  description_ar text,
  category_slug text,
  level text NOT NULL DEFAULT 'beginner',
  duration text NOT NULL DEFAULT '',
  format text NOT NULL DEFAULT 'in-person' CHECK (format IN ('in-person','online','hybrid')),
  language text NOT NULL DEFAULT 'both' CHECK (language IN ('en','ar','both')),
  objectives text[] NOT NULL DEFAULT '{}',
  requirements text[] NOT NULL DEFAULT '{}',
  curriculum jsonb NOT NULL DEFAULT '[]',
  cover_image text,
  price_mad numeric,
  featured boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT false,
  seo_title text,
  seo_description text,
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO programs (slug, title_en, title_ar, description_en, description_ar, category_slug, level, duration, format, objectives, requirements, curriculum, cover_image, featured, published) VALUES
('foundation-of-hijama','Foundation of Hijama Therapy','أساسيات العلاج بالحجامة','A complete introduction to cupping therapy: history, theory, safety, contraindications and supervised practical sessions.','مقدمة شاملة للعلاج بالحجامة: التاريخ والنظرية والسلامة وموانع الاستعمال وجلسات عملية تحت الإشراف.','medical-cupping','foundation','8 weeks','hybrid','{"Explain the theory and history of cupping therapy","Apply safety and hygiene protocols throughout treatment","Identify contraindications and referral situations","Perform foundational cupping techniques under supervision"}','{"Minimum age 18","Basic background in health or wellness recommended","Commitment to attend all supervised practical sessions"}','[{"title":"Module 1 — History & Theory","body":"Origins of cupping, traditional and modern perspectives."},{"title":"Module 2 — Safety & Hygiene","body":"Sterilization, PPE, workspace preparation and clinical safety."},{"title":"Module 3 — Anatomy for Cupping","body":"Relevant surface anatomy and key cupping points."},{"title":"Module 4 — Practical Application","body":"Supervised hands-on sessions with structured feedback."},{"title":"Module 5 — Assessment","body":"Written and practical assessment for program completion."}]','https://images.pexels.com/photos/8313238/pexels-photo-8313238.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',true,true),
('sports-massage-essentials','Sports Massage Essentials','أساسيات التدليك الرياضي','Practical sports massage training covering pre- and post-event techniques, working with athletes and client care.','تدريب عملي على التدليك الرياضي يشمل تقنيات ما قبل وبعد المنافسات والعمل مع الرياضيين ورعاية العملاء.','therapeutic-massage','foundation','6 weeks','in-person','{"Demonstrate core sports massage techniques","Adapt treatment for pre-event and recovery contexts","Communicate professionally with athletes and coaches"}','{"Minimum age 18","Physical fitness for hands-on work"}','[{"title":"Module 1 — Foundations","body":"Muscle groups, movement and massage fundamentals."},{"title":"Module 2 — Techniques","body":"Effleurage, petrissage, compression and stretching."},{"title":"Module 3 — Applied Practice","body":"Supervised sessions with real clients."},{"title":"Module 4 — Assessment","body":"Practical demonstration and written review."}]','https://images.pexels.com/photos/5888067/pexels-photo-5888067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',true,true),
('natural-skincare-formulation','Natural Skincare Formulation','تركيب مستحضرات العناية الطبيعية','Learn to formulate safe, stable natural skincare products — from ingredient selection to hygiene and batch production.','تعلّم تركيب منتجات عناية طبيعية آمنة وثابتة — من اختيار المكونات إلى النظافة والإنتاج بالدفعات.','natural-cosmetics','foundation','6 weeks','in-person','{"Select ingredients by function and stability","Apply cosmetic hygiene and preservation principles","Produce sample batches with documentation"}','{"Minimum age 18","Interest in cosmetic science"}','[{"title":"Module 1 — Ingredients","body":"Oils, butters, actives and preservatives."},{"title":"Module 2 — Hygiene & Safety","body":"Sanitation, contamination control and labelling."},{"title":"Module 3 — Formulation Lab","body":"Guided formulation of creams, balms and serums."},{"title":"Module 4 — Product Development","body":"Testing, iteration and batch documentation."}]','https://images.pexels.com/photos/8709568/pexels-photo-8709568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',true,true),
('medical-office-administration','Medical Office Administration','الإدارة الطبية للمكاتب','Train for the front line of clinics: scheduling, patient records, insurance basics and professional communication.','تدرّب على العمل في واجهة العيادات: الجدولة وسجلات المرضى وأساسيات التأمين والتواصل المهني.','medical-secretary','foundation','4 weeks','online','{"Manage scheduling and patient flow in a clinic setting","Maintain accurate and confidential patient records","Communicate with patients and practitioners professionally"}','{"High school completion","Basic computer literacy"}','[{"title":"Module 1 — Clinic Operations","body":"Roles, workflows and daily routines."},{"title":"Module 2 — Records & Confidentiality","body":"Documentation standards and privacy."},{"title":"Module 3 — Scheduling & Billing","body":"Appointments, reminders and payment basics."},{"title":"Module 4 — Communication","body":"Front-desk etiquette and difficult conversations."}]','https://images.pexels.com/photos/1181661/pexels-photo-1181661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',false,true),
('ecommerce-store-launch','E-commerce Store Launch','إطلاق متجر إلكتروني','From idea to first sale: choosing a niche, building your store, sourcing products and running your first marketing campaigns.','من الفكرة إلى أول عملية بيع: اختيار المجال وبناء المتجر وتوريد المنتجات وإطلاق أولى حملاتك التسويقية.','ecommerce','foundation','4 weeks','online','{"Plan and validate a product niche","Build and configure an online storefront","Launch and evaluate a first marketing campaign"}','{"Basic computer literacy","Commitment to complete a live store build"}','[{"title":"Module 1 — Niche & Products","body":"Market research and product sourcing."},{"title":"Module 2 — Storefront Setup","body":"Platform setup, payments and shipping."},{"title":"Module 3 — Marketing","body":"Content, ads and first-campaign analytics."},{"title":"Module 4 — Operations","body":"Orders, fulfilment and customer service."}]','https://images.pexels.com/photos/4440794/pexels-photo-4440794.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',false,true),
('essential-oil-distillation','Essential Oil Distillation','تقطير الزيوت الأساسية','Hands-on training in botanical distillation: plant selection, extraction equipment, safety and small-batch production.','تدريب عملي على تقطير النباتات: اختيار النباتات ومعدات الاستخلاص والسلامة والإنتاج بكميات صغيرة.','herbs-distillation','foundation','10 weeks','hybrid','{"Select and prepare botanical material for distillation","Operate distillation equipment safely","Produce and document small-batch essential oils"}','{"Minimum age 18","Comfort with hands-on equipment work"}','[{"title":"Module 1 — Botanicals","body":"Plant families, harvesting and preparation."},{"title":"Module 2 — Distillation Science","body":"Steam and water distillation principles."},{"title":"Module 3 — Equipment Lab","body":"Guided operation of distillation units."},{"title":"Module 4 — Production & Safety","body":"Batch production, storage and documentation."}]','https://images.pexels.com/photos/6694212/pexels-photo-6694212.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',false,true)
ON CONFLICT (slug) DO NOTHING;

-- ─── Applications workflow + notes ───────────────────────────────────

ALTER TABLE applications DROP CONSTRAINT IF EXISTS applications_status_check;
ALTER TABLE applications ADD CONSTRAINT applications_status_check
  CHECK (status IN ('new','contacted','accepted','declined','enrolled','pending','admitted','rejected'));
ALTER TABLE applications ALTER COLUMN status SET DEFAULT 'new';
ALTER TABLE applications ADD COLUMN IF NOT EXISTS internal_notes text;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS internal_notes text;

-- ─── Site settings ───────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS site_settings (
  id text PRIMARY KEY DEFAULT 'default',
  academy_name_en text NOT NULL DEFAULT 'GPT Academy',
  academy_name_ar text NOT NULL DEFAULT 'أكاديمية GPT',
  hero_title_en text NOT NULL DEFAULT '',
  hero_title_ar text NOT NULL DEFAULT '',
  hero_subtitle_en text NOT NULL DEFAULT '',
  hero_subtitle_ar text NOT NULL DEFAULT '',
  intro_en text NOT NULL DEFAULT '',
  intro_ar text NOT NULL DEFAULT '',
  contact_email text NOT NULL DEFAULT '',
  contact_phone text NOT NULL DEFAULT '',
  whatsapp text NOT NULL DEFAULT '',
  facebook_url text NOT NULL DEFAULT '',
  instagram_url text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT '',
  default_language text NOT NULL DEFAULT 'en' CHECK (default_language IN ('en','ar')),
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO site_settings (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

-- ─── RLS ─────────────────────────────────────────────────────────────

ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view published programs" ON programs;
CREATE POLICY "Anyone can view published programs"
ON programs FOR SELECT
TO anon, authenticated
USING (published = true);

DROP POLICY IF EXISTS "Admins can view all programs" ON programs;
CREATE POLICY "Admins can view all programs"
ON programs FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

DROP POLICY IF EXISTS "Admins can create programs" ON programs;
CREATE POLICY "Admins can create programs"
ON programs FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

DROP POLICY IF EXISTS "Admins can update programs" ON programs;
CREATE POLICY "Admins can update programs"
ON programs FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

DROP POLICY IF EXISTS "Admins can delete programs" ON programs;
CREATE POLICY "Admins can delete programs"
ON programs FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

DROP POLICY IF EXISTS "Anyone can view site settings" ON site_settings;
CREATE POLICY "Anyone can view site settings"
ON site_settings FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Admins can update site settings" ON site_settings;
CREATE POLICY "Admins can update site settings"
ON site_settings FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

DROP POLICY IF EXISTS "Admins can insert site settings" ON site_settings;
CREATE POLICY "Admins can insert site settings"
ON site_settings FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

-- ─── Grants ──────────────────────────────────────────────────────────

GRANT SELECT ON programs, site_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON programs TO authenticated;
GRANT INSERT, UPDATE ON site_settings TO authenticated;
GRANT ALL ON programs, site_settings TO service_role;
