CREATE OR REPLACE FUNCTION public.consume_form_limit(_key_hash text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO public
AS $$
DECLARE current_time timestamptz := clock_timestamp(); count_now integer;
BEGIN
  IF length(_key_hash) <> 64 THEN RETURN false; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(_key_hash, 0));
  DELETE FROM public.form_rate_limits WHERE key_hash = _key_hash AND window_start <= current_time - interval '1 hour';
  SELECT coalesce(sum(attempts), 0) INTO count_now FROM public.form_rate_limits WHERE key_hash = _key_hash AND window_start > current_time - interval '1 hour';
  IF count_now >= 5 THEN RETURN false; END IF;
  INSERT INTO public.form_rate_limits(key_hash, window_start, attempts) VALUES (_key_hash, current_time, 1)
  ON CONFLICT (key_hash, window_start) DO UPDATE SET attempts = public.form_rate_limits.attempts + 1;
  RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.consume_form_limit(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_form_limit(text) TO service_role;