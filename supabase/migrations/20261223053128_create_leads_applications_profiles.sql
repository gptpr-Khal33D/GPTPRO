/*
# Create leads, applications and profiles tables

1. New Tables
- `leads`: prospective-student inquiries from public contact/inquiry forms.
  - `id` (uuid, primary key)
  - `full_name` (text, not null)
  - `email` (text, not null)
  - `phone` (text, nullable)
  - `interested_program` (text, nullable)
  - `preferred_language` (text, 'en' or 'ar', default 'en')
  - `message` (text, nullable)
  - `status` (text, default 'new') — for admin pipeline tracking
  - `created_at` (timestamptz, default now())
- `applications`: formal admission applications (distinct from inquiries).
  - Same contact fields as leads, plus `program_slug`, `notes`,
    and `status` ('pending' | 'contacted' | 'admitted' | 'rejected' | 'enrolled', default 'pending')
- `profiles`: one row per authenticated user, holding the platform role.
  - `id` (uuid, primary key, references auth.users, on delete cascade)
  - `email` (text, not null)
  - `full_name` (text, nullable)
  - `role` (text, default 'student') — 'student' | 'instructor' | 'academy_admin' | 'super_admin'
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on all three tables.
- `leads`: anyone (anon) may SUBMIT an inquiry (insert); only authenticated
  admins may read/update/delete. Insert uses a WITH CHECK limited to true
  because the submitter is anonymous by definition; no sensitive columns are
  returned to the client (insert does not select).
- `applications`: same model as leads.
- `profiles`: users may read and update their OWN row (auth.uid() = id);
  inserts happen via trigger on signup (service role); admin role changes are
  done server-side. Role column update is restricted: a user cannot elevate
  their own role — handled by a WITH CHECK that keeps role unchanged.
- Grants: SELECT/INSERT on leads + applications for anon & authenticated;
  full CRUD for authenticated on own profile rows; service_role granted all.

3. Functions & Triggers
- `handle_new_user()`: SECURITY DEFINER trigger function that inserts a
  `profiles` row whenever a new auth user is created, defaulting role to
  'student'. Search path pinned for safety.
*/

-- ─── Tables ──────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  interested_program text,
  preferred_language text NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en','ar')),
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  program_slug text,
  preferred_language text NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en','ar')),
  notes text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','contacted','admitted','rejected','enrolled')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  role text NOT NULL DEFAULT 'student' CHECK (role IN ('student','instructor','academy_admin','super_admin')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_created_at ON applications (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications (status);

-- ─── RLS ─────────────────────────────────────────────────────────────

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- leads: public may submit only
DROP POLICY IF EXISTS "Anyone can submit a lead" ON leads;
CREATE POLICY "Anyone can submit a lead"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view leads" ON leads;
CREATE POLICY "Admins can view leads"
ON leads FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

DROP POLICY IF EXISTS "Admins can update leads" ON leads;
CREATE POLICY "Admins can update leads"
ON leads FOR UPDATE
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

DROP POLICY IF EXISTS "Admins can delete leads" ON leads;
CREATE POLICY "Admins can delete leads"
ON leads FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

-- applications: public may submit only
DROP POLICY IF EXISTS "Anyone can submit an application" ON applications;
CREATE POLICY "Anyone can submit an application"
ON applications FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view applications" ON applications;
CREATE POLICY "Admins can view applications"
ON applications FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

DROP POLICY IF EXISTS "Admins can update applications" ON applications;
CREATE POLICY "Admins can update applications"
ON applications FOR UPDATE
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

DROP POLICY IF EXISTS "Admins can delete applications" ON applications;
CREATE POLICY "Admins can delete applications"
ON applications FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

-- profiles: self access only; admins may read all
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
TO authenticated
USING (
  auth.uid() = id
  OR EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = auth.uid() AND p.role IN ('academy_admin','super_admin')
  )
);

DROP POLICY IF EXISTS "Users can update own non-role fields" ON profiles;
CREATE POLICY "Users can update own non-role fields"
ON profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (
  auth.uid() = id
  AND role = (SELECT p.role FROM profiles p WHERE p.id = auth.uid())
);

-- ─── Grants ──────────────────────────────────────────────────────────

GRANT SELECT, INSERT ON leads TO anon, authenticated;
GRANT SELECT, INSERT ON applications TO anon, authenticated;
GRANT UPDATE, DELETE ON leads TO authenticated;
GRANT UPDATE, DELETE ON applications TO authenticated;
GRANT SELECT, UPDATE ON profiles TO authenticated;
GRANT ALL ON leads, applications, profiles TO service_role;

-- ─── New-user trigger ────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    'student'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon;
