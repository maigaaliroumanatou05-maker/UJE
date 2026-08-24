-- Mise à jour pour les liens sociaux et la publication du CV
ALTER TABLE public.student_profiles
ADD COLUMN IF NOT EXISTS github_url text,
ADD COLUMN IF NOT EXISTS linkedin_url text,
ADD COLUMN IF NOT EXISTS portfolio_url text,
ADD COLUMN IF NOT EXISTS cv_template text default 'modern',
ADD COLUMN IF NOT EXISTS is_cv_published boolean default false;
