/*
# Tighten public submission policies with in-database value checks

1. Changes
- The `leads` and `applications` INSERT policies previously used
  `WITH CHECK (true)` (flagged by the Supabase security linter). They now
  validate, inside the database, that:
  - `preferred_language` is 'en' or 'ar'
  - `email` looks like an email (basic pattern)
  - `full_name` is at least 2 characters
  These are the same rules the frontend enforces, so malicious clients
  bypassing the UI cannot stuff junk rows. Length caps are enforced by the
  column-grant restriction plus these checks.
- `submission_count` intentionally has RLS enabled with NO policies: it is
  only written by the SECURITY DEFINER rate-limit trigger and must never be
  readable or writable by any client role (no grants exist either). This is
  deny-by-default and the linter INFO for it is expected.

2. Security
- Defense in depth: validation now runs server-side at the database layer,
  independent of the web app.
- The rate-limit trigger still applies (20 submissions per IP per hour).
*/

DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;
CREATE POLICY "Anyone can submit a valid lead"
ON public.leads FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(full_name) >= 2
  AND char_length(full_name) <= 120
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND preferred_language IN ('en', 'ar')
);

DROP POLICY IF EXISTS "Anyone can submit an application" ON public.applications;
CREATE POLICY "Anyone can submit a valid application"
ON public.applications FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(full_name) >= 2
  AND char_length(full_name) <= 120
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND preferred_language IN ('en', 'ar')
);
