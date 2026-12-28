/*
# Fix rate-limit trigger: resolve ambiguous ip_hash variable

1. Changes
- PL/pgSQL raised "column reference ip_hash is ambiguous" because the
  function's local variable `ip_hash` collided with the `submission_count.ip_hash`
  column inside the INSERT statement. Renamed all local variables to a
  `v_` prefix (v_caller_ip, v_ip_hash, v_bucket, v_current_count) so the
  INSERT column references resolve unambiguously.
- Hashing stays on the built-in md5(); 20 submissions per IP per hour;
  buckets older than 24h are cleaned opportunistically.

2. Verification
- A rollback-wrapped smoke insert into `leads` must succeed with the trigger
  in place (performed right after this migration).
*/

CREATE OR REPLACE FUNCTION public.guard_public_submission()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_caller_ip text;
  v_ip_hash text;
  v_bucket timestamptz;
  v_current_count integer;
BEGIN
  v_caller_ip := coalesce(
    current_setting('request.headers', true)::json ->> 'x-forwarded-for',
    'unknown'
  );
  v_caller_ip := trim(split_part(v_caller_ip, ',', 1));
  v_ip_hash := md5(v_caller_ip);
  v_bucket := date_trunc('hour', now());

  INSERT INTO public.submission_count (ip_hash, hour_bucket, count)
  VALUES (v_ip_hash, v_bucket, 1)
  ON CONFLICT (ip_hash, hour_bucket)
  DO UPDATE SET count = public.submission_count.count + 1
  RETURNING count INTO v_current_count;

  IF v_current_count > 20 THEN
    RAISE EXCEPTION 'submission rate limit exceeded';
  END IF;

  DELETE FROM public.submission_count WHERE hour_bucket < date_trunc('hour', now()) - interval '24 hours';

  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.guard_public_submission() FROM PUBLIC, anon, authenticated;
