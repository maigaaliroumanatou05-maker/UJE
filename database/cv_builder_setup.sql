-- Mise à jour du schéma pour le Générateur de CV (CV Builder)

-- 1. Ajout de colonnes à la table profiles (téléphone et localisation)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS phone text,
ADD COLUMN IF NOT EXISTS location text;

-- 2. Création de la table educations (Formations)
CREATE TABLE IF NOT EXISTS public.educations (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id uuid REFERENCES public.student_profiles(id) ON DELETE CASCADE NOT NULL,
  school text NOT NULL,
  degree text NOT NULL,
  start_year text,
  end_year text,
  description text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Création de la table student_skills (Compétences techniques, Soft skills et Langues)
CREATE TABLE IF NOT EXISTS public.student_skills (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id uuid REFERENCES public.student_profiles(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  type text CHECK (type IN ('hard_skill', 'soft_skill', 'language')) NOT NULL,
  level text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Activer la sécurité RLS pour educations
ALTER TABLE public.educations ENABLE ROW LEVEL SECURITY;

-- 5. Politique : L'étudiant peut gérer ses propres formations
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Students can manage their own educations') THEN
    CREATE POLICY "Students can manage their own educations" ON public.educations FOR ALL USING (auth.uid() = student_id);
  END IF;
END
$$;

-- 6. Activer la sécurité RLS pour student_skills
ALTER TABLE public.student_skills ENABLE ROW LEVEL SECURITY;

-- 7. Politique : L'étudiant peut gérer ses propres compétences
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Students can manage their own skills') THEN
    CREATE POLICY "Students can manage their own skills" ON public.student_skills FOR ALL USING (auth.uid() = student_id);
  END IF;
END
$$;
