
-- 1. Add session_id to votes for anonymous browser tracking
ALTER TABLE public.votes ADD COLUMN IF NOT EXISTS session_id TEXT;

-- 2. Unique constraint: one vote per (suggestion, session)
ALTER TABLE public.votes DROP CONSTRAINT IF EXISTS votes_suggestion_session_unique;
ALTER TABLE public.votes ADD CONSTRAINT votes_suggestion_session_unique
  UNIQUE (suggestion_id, session_id);

-- 3. Gallery images table
CREATE TABLE IF NOT EXISTS public.gallery_images (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  state_slug TEXT NOT NULL,
  image_url TEXT NOT NULL,
  caption TEXT,
  tag TEXT,
  uploaded_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;

-- Anyone can view gallery images
CREATE POLICY "Anyone can view gallery images"
ON public.gallery_images FOR SELECT
USING (true);

-- Only admins can insert gallery images
CREATE POLICY "Admins can insert gallery images"
ON public.gallery_images FOR INSERT
TO authenticated
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Only admins can delete gallery images
CREATE POLICY "Admins can delete gallery images"
ON public.gallery_images FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Only admins can update gallery images
CREATE POLICY "Admins can update gallery images"
ON public.gallery_images FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- 4. Storage bucket for gallery
INSERT INTO storage.buckets (id, name, public)
VALUES ('gallery', 'gallery', true)
ON CONFLICT (id) DO NOTHING;

-- 5. RLS on storage objects
CREATE POLICY "Gallery images are publicly viewable"
ON storage.objects FOR SELECT
USING (bucket_id = 'gallery');

CREATE POLICY "Admins can upload gallery images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'gallery' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete gallery images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'gallery' AND has_role(auth.uid(), 'admin'::app_role));

-- 6. Drop old votes policies and recreate with session_id enforcement
DROP POLICY IF EXISTS "Anyone can vote" ON public.votes;
DROP POLICY IF EXISTS "Anyone can remove own vote" ON public.votes;

CREATE POLICY "Anyone can vote once per session"
ON public.votes FOR INSERT
WITH CHECK (session_id IS NOT NULL);

CREATE POLICY "Anyone can remove own session vote"
ON public.votes FOR DELETE
USING (session_id IS NOT NULL);
