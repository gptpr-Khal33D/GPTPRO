/*
# Fix rate-limit trigger: replace missing split_text with built-in string functions

1. Changes
- `guard_public_submission()` referenced a `split_text()` helper that does not
  exist in this database, which would make EVERY leads/applications insert
  fail at runtime. Recreated the function using only built-in string
  functions: `trim()` + `split_part()` on the raw X-Forwarded-For value.
- Function body, security posture (SECURITY DEFINER, pinned search_path),
  rate-limit threshold (20/hour per hashed IP), and revocations unchanged.

2. Verification
- pg_proc proacl for both trigger functions shows execute granted only to
  postgres (owner) and service_role — not to anon, authenticated or PUBLIC.
*/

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
  caller_ip := trim(split_part(caller_ip, ',', 1));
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

  DELETE FROM public.submission_count WHERE hour_bucket < date_trunc('hour', now()) - interval '24 hours';

  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.guard_public_submission() FROM PUBLIC, anon, authenticated;
