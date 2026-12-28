/*
# Fix rate-limit trigger: use built-in md5() instead of unavailable digest()

1. Changes
- `digest()` (pgcrypto) is not available in this database, so the
  `guard_public_submission()` trigger failed on every leads/applications
  insert. Replaced `encode(digest(caller_ip, 'sha256'), 'hex')` with the
  built-in `md5(caller_ip)`. The hash is a privacy measure (avoid storing raw
  IPs), not a security control, so md5 is sufficient here.
- Everything else unchanged: 20 submissions per IP per hour, opportunistic
  cleanup of buckets older than 24 hours, SECURITY DEFINER with pinned
  search_path, EXECUTE revoked from PUBLIC/anon/authenticated.

2. Verification
- A rollback-wrapped smoke insert into `leads` must succeed with the trigger
  in place (performed after this migration).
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
  ip_hash := md5(caller_ip);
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
