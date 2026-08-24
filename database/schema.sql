-- 1J1E (1Jeune 1Emploi) - Database Schema

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Drop existing tables to avoid "already exists" errors during setup
drop table if exists public.applications cascade;
drop table if exists public.job_offers cascade;
drop table if exists public.validations cascade;
drop table if exists public.experience_skills cascade;
drop table if exists public.skills cascade;
drop table if exists public.experiences cascade;
drop table if exists public.company_profiles cascade;
drop table if exists public.student_profiles cascade;
drop table if exists public.profiles cascade;

-- 1. PROFILES (Extends Supabase Auth Users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  role text check (role in ('student', 'company', 'admin')) not null,
  first_name text,
  last_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. STUDENT PROFILES
create table public.student_profiles (
  id uuid references public.profiles(id) on delete cascade primary key,
  school text,
  major text, -- Filière
  level text, -- Niveau d'étude
  status text, -- En recherche de stage, d'emploi, etc.
  privacy_portfolio boolean default true, -- Visible publiquement
  privacy_carnet boolean default false -- Privé par défaut
);

-- 3. COMPANY PROFILES
create table public.company_profiles (
  id uuid references public.profiles(id) on delete cascade primary key,
  company_name text not null,
  industry text,
  company_size text,
  website text
);

-- 4. EXPERIENCES (Le Carnet)
create table public.experiences (
  id uuid default uuid_generate_v4() primary key,
  student_id uuid references public.student_profiles(id) on delete cascade not null,
  title text not null,
  type text check (type in ('stage', 'emploi', 'projet', 'formation', 'benevolat')) not null,
  start_date date not null,
  end_date date,
  description text,
  proof_url text,
  is_in_portfolio boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. SKILLS
create table public.skills (
  id uuid default uuid_generate_v4() primary key,
  name text unique not null,
  category text
);

-- 6. EXPERIENCE SKILLS (Liaison)
create table public.experience_skills (
  experience_id uuid references public.experiences(id) on delete cascade,
  skill_id uuid references public.skills(id) on delete cascade,
  primary key (experience_id, skill_id)
);

-- 7. VALIDATIONS
create table public.validations (
  id uuid default uuid_generate_v4() primary key,
  experience_id uuid references public.experiences(id) on delete cascade not null,
  validator_name text not null,
  validator_role text not null,
  validator_email text not null,
  status text check (status in ('pending', 'confirmed', 'rejected')) default 'pending',
  comment text,
  token uuid default uuid_generate_v4() unique not null, -- Pour le lien sans compte
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. JOB OFFERS
create table public.job_offers (
  id uuid default uuid_generate_v4() primary key,
  company_id uuid references public.company_profiles(id) on delete cascade not null,
  title text not null,
  description text,
  location text,
  contract_type text,
  status text check (status in ('active', 'pending', 'closed')) default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. APPLICATIONS (Candidatures)
create table public.applications (
  id uuid default uuid_generate_v4() primary key,
  job_offer_id uuid references public.job_offers(id) on delete cascade not null,
  student_id uuid references public.student_profiles(id) on delete cascade not null,
  share_carnet boolean default false,
  status text check (status in ('applied', 'reviewed', 'accepted', 'rejected')) default 'applied',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (job_offer_id, student_id)
);

-- Row Level Security (RLS)

-- Activer RLS sur toutes les tables
alter table public.profiles enable row level security;
alter table public.student_profiles enable row level security;
alter table public.company_profiles enable row level security;
alter table public.experiences enable row level security;
alter table public.validations enable row level security;
alter table public.job_offers enable row level security;
alter table public.applications enable row level security;

-- Politiques de base (à affiner selon les besoins métiers)

-- Profiles: chacun peut lire et modifier son propre profil.
create policy "Users can manage their own profile" on public.profiles for all using (auth.uid() = id);

-- Profils spécifiques :
create policy "Students can manage their own profile" on public.student_profiles for all using (auth.uid() = id);
create policy "Companies can manage their own profile" on public.company_profiles for all using (auth.uid() = id);

-- Experiences: privées par défaut (seul l'étudiant les voit)
create policy "Students can manage their own experiences" on public.experiences for all using (auth.uid() = student_id);

-- Un utilisateur entreprise peut voir les expériences si 'is_in_portfolio' = true ou via une candidature (logique simplifiée ici)
create policy "Anyone can view portfolio experiences" on public.experiences for select using (is_in_portfolio = true);

-- Job offers: publiques pour la lecture, modification par l'entreprise
create policy "Anyone can view active job offers" on public.job_offers for select using (status = 'active');
create policy "Companies can manage their offers" on public.job_offers for all using (auth.uid() = company_id);

-- Validations: L'étudiant peut voir ses validations
create policy "Students can view validations for their experiences" on public.validations for select 
using (
  experience_id in (select id from public.experiences where student_id = auth.uid())
);
