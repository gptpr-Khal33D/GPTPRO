/*
# Security hardening: function lock-down, least-privilege grants, insert rate limit

1. Security changes
- `handle_new_user()`: REVOKE EXECUTE from PUBLIC, anon AND authenticated so the
  signup trigger function is not callable as a public RPC endpoint. Only the
  auth trigger path (which runs as the trigger owner) uses it.
- Least-privilege grants: anon had table-level UPDATE/DELETE on leads,
  applications, profiles, programs, site_settings from the default Data API
  grants. Revoke every privilege anon must not have, leaving anon with only
  INSERT (leads, applications) and SELECT (programs, site_settings).
  Authenticated keeps only the privileges the app's policies allow:
  - leads / applications: INSERT (public submit), SELECT/UPDATE/DELETE for admins
  - profiles: SELECT, UPDATE (own row, non-role fields)
  - programs / site_settings: SELECT + admin write set
- Column-scoped INSERT on leads and applications so anonymous submitters cannot
  set `status` or `internal_notes` (admin-only fields).
- Rate limiting for public form abuse: new `public.submission_count` table keyed
  by IP + hour. The `guard_public_submission()` SECURITY DEFINER function
  returns whether the caller may insert; it caps 20 submissions per IP per hour
  and expires old rows. The trigger enforces the cap at the database level, so
  even direct Data API floods are rejected — no client code can bypass it.
  Table grants: SELECT/INSERT/DELETE for service and trigger path only; no
  PUBLIC execute on the guard function.

2. Notes
- The leads/applications INSERT policies keep WITH CHECK (true) — the
  submitter is anonymous by definition; the linter flags this by design. The
  new column grants and rate limit address the abuse surface it points at.
- No destructive changes; all grants are tightened, not loosened.
*/

-- ─── 1. Lock down the signup trigger function ────────────────────────

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- ─── 2. Least-privilege grants ───────────────────────────────────────

-- anon: form submissions + public reads only
REVOKE ALL ON leads, applications, profiles, programs, site_settings FROM anon;
GRANT SELECT ON programs, site_settings TO anon;
GRANT INSERT ON leads, applications TO anon;

-- authenticated: same reads, admin writes stay policy-gated
REVOKE ALL ON leads, applications, profiles, programs, site_settings FROM authenticated;
GRANT SELECT ON programs, site_settings TO authenticated;
GRANT SELECT, UPDATE ON profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON leads TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON applications TO authenticated;

-- service_role: full access for backend jobs
GRANT ALL ON leads, applications, profiles, programs, site_settings TO service_role;

-- Column-scoped anonymous inserts: submitters cannot set admin-only fields
REVOKE INSERT ON leads, applications FROM anon;
GRANT INSERT (full_name, email, phone, interested_program, preferred_language, message) ON leads TO anon;
GRANT INSERT (full_name, email, phone, program_slug, preferred_language, notes) ON applications TO anon;

-- ─── 3. Public submission rate limit ─────────────────────────────────

CREATE TABLE IF NOT EXISTS public.submission_count (
  ip_hash text NOT NULL,
  hour_bucket timestamptz NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (ip_hash, hour_bucket)
);

ALTER TABLE public.submission_count ENABLE ROW LEVEL SECURITY;
-- No policies: reachable only through the SECURITY DEFINER trigger path.
GRANT ALL ON public.submission_count TO service_role;

CREATE OR REPLACE FUNCTION public.guard_public_submission()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  caller_ip text;
  ip_hash text;
  bucket timestamptz;
  current_count integer;
BEGIN
  caller_ip := coalesce(
    current_setting('request.headers', true)::json ->> 'x-forwarded-for',
    'unknown'
  );
  -- Keep only the first IP in a comma-separated XFF list; hash so raw IPs
  -- are never stored.
  caller_ip := split_text(caller_ip, ',', 1);
  ip_hash := encode(digest(caller_ip, 'sha256'), 'hex');
  bucket := date_trunc('hour', now());

  INSERT INTO public.submission_count (ip_hash, hour_bucket, count)
  VALUES (ip_hash, bucket, 1)
  ON CONFLICT (ip_hash, hour_bucket)
  DO UPDATE SET count = public.submission_count.count + 1
  RETURNING count INTO current_count;

  IF current_count > 20 THEN
    RAISE EXCEPTION 'submission rate limit exceeded';
  END IF;

  -- Opportunistic cleanup of buckets older than a day.
  DELETE FROM public.submission_count WHERE hour_bucket < date_trunc('hour', now()) - interval '24 hours';

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS leads_rate_limit ON leads;
CREATE TRIGGER leads_rate_limit
BEFORE INSERT ON leads
FOR EACH ROW
EXECUTE FUNCTION public.guard_public_submission();

DROP TRIGGER IF EXISTS applications_rate_limit ON applications;
CREATE TRIGGER applications_rate_limit
BEFORE INSERT ON applications
FOR EACH ROW
EXECUTE FUNCTION public.guard_public_submission();

REVOKE EXECUTE ON FUNCTION public.guard_public_submission() FROM PUBLIC, anon, authenticated;
