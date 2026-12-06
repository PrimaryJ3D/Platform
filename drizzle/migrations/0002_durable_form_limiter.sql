CREATE TABLE public.form_rate_limits (key_hash text NOT NULL, window_start timestamptz NOT NULL, attempts integer NOT NULL DEFAULT 1, PRIMARY KEY (key_hash, window_start));
GRANT ALL ON public.form_rate_limits TO service_role;
ALTER TABLE public.form_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.consume_form_limit(_key_hash text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE bucket timestamptz; count_now integer;
BEGIN
IF length(_key_hash) <> 64 THEN RETURN false; END IF;
bucket := to_timestamp(floor(extract(epoch FROM clock_timestamp()) / 600) * 600);
DELETE FROM public.form_rate_limits WHERE window_start < bucket - interval '1 day';
INSERT INTO public.form_rate_limits(key_hash,window_start,attempts) VALUES (_key_hash,bucket,1)
ON CONFLICT(key_hash,window_start) DO UPDATE SET attempts=public.form_rate_limits.attempts+1 RETURNING attempts INTO count_now;
RETURN count_now <= 5;
END;
$$;
REVOKE ALL ON FUNCTION public.consume_form_limit(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_form_limit(text) TO service_role;