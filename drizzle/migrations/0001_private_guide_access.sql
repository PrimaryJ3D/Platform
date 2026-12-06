CREATE TABLE public.guide_access_tokens (token_hash text PRIMARY KEY, airtable_record_id text NOT NULL, expires_at timestamptz NOT NULL);
GRANT ALL ON public.guide_access_tokens TO service_role;
ALTER TABLE public.guide_access_tokens ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service manages private field guides" ON storage.objects FOR ALL TO service_role USING (bucket_id = 'davos-guide-private') WITH CHECK (bucket_id = 'davos-guide-private');