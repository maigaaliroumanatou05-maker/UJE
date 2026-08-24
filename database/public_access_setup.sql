-- 1J1E - Mise à jour des politiques de sécurité (RLS) pour un accès public en lecture
-- Exécutez ce script dans l'éditeur SQL de Supabase pour permettre aux visiteurs de voir les offres et les talents, et corriger la base de données.

-- 0. Ajout de la colonne manquante ai_bio qui cause l'erreur de chargement
ALTER TABLE public.student_profiles
ADD COLUMN IF NOT EXISTS ai_bio text;

-- 1. Profiles (Tout le monde peut lire les profils de base pour voir les noms et les avatars)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can view profiles') THEN
    CREATE POLICY "Anyone can view profiles" ON public.profiles FOR SELECT USING (true);
  END IF;
END
$$;

-- 2. Company Profiles (Tout le monde peut lire les profils d'entreprise pour les offres)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can view company profiles') THEN
    CREATE POLICY "Anyone can view company profiles" ON public.company_profiles FOR SELECT USING (true);
  END IF;
END
$$;

-- 3. Student Profiles (Tout le monde peut lire les profils étudiants SI le portfolio est public)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can view public student portfolios') THEN
    CREATE POLICY "Anyone can view public student portfolios" ON public.student_profiles FOR SELECT USING (privacy_portfolio = true);
  END IF;
END
$$;

-- 4. Educations (Tout le monde peut lire les formations)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can view educations') THEN
    CREATE POLICY "Anyone can view educations" ON public.educations FOR SELECT USING (true);
  END IF;
END
$$;

-- 5. Student Skills (Tout le monde peut lire les compétences)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can view student skills') THEN
    CREATE POLICY "Anyone can view student skills" ON public.student_skills FOR SELECT USING (true);
  END IF;
END
$$;

-- Note : Les job_offers (status = 'active') et les experiences (is_in_portfolio = true)
-- ont déjà des politiques publiques définies dans le schema.sql initial.
