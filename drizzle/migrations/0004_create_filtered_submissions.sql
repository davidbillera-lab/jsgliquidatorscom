CREATE TABLE public.filtered_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  form text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  service text,
  message text,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  reason text NOT NULL
);
GRANT SELECT ON public.filtered_submissions TO authenticated;
GRANT ALL ON public.filtered_submissions TO service_role;
ALTER TABLE public.filtered_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can view filtered submissions" ON public.filtered_submissions
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));