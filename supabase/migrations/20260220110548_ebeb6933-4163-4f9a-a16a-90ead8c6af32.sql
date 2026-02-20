
-- Make user_id nullable in suggestions for anonymous submissions
ALTER TABLE public.suggestions ALTER COLUMN user_id DROP NOT NULL;

-- Make user_id nullable in votes for anonymous voting
ALTER TABLE public.votes ALTER COLUMN user_id DROP NOT NULL;

-- Drop old RLS on suggestions and recreate to allow anon inserts
DROP POLICY IF EXISTS "Authenticated users can submit suggestions" ON public.suggestions;
DROP POLICY IF EXISTS "Anyone can view approved suggestions" ON public.suggestions;

CREATE POLICY "Anyone can view approved suggestions"
ON public.suggestions FOR SELECT
USING (status = 'approved'::text OR auth.uid() = user_id);

CREATE POLICY "Anyone can submit suggestions"
ON public.suggestions FOR INSERT
WITH CHECK (true);

-- Drop old votes RLS and recreate to allow anon voting
DROP POLICY IF EXISTS "Authenticated users can vote" ON public.votes;
DROP POLICY IF EXISTS "Users can remove own vote" ON public.votes;
DROP POLICY IF EXISTS "Anyone can view votes" ON public.votes;

CREATE POLICY "Anyone can view votes"
ON public.votes FOR SELECT
USING (true);

CREATE POLICY "Anyone can vote"
ON public.votes FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can remove own vote"
ON public.votes FOR DELETE
USING (true);
