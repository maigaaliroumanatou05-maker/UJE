import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error("Missing env vars");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

async function seed() {
  const fakeEmail = 'fake.student@example.com'
  
  // Try to sign up
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: fakeEmail,
    password: 'password123',
    options: {
      data: {
        role: 'student'
      }
    }
  })

  if (authError) {
    console.error("Auth error:", authError)
    // Maybe user exists?
  }

  // Wait a moment for trigger to run
  await new Promise(r => setTimeout(r, 1000))

  // Try to log in just to be sure we have a session (if confirmation is disabled)
  const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
    email: fakeEmail,
    password: 'password123'
  })

  const user = loginData?.user || authData?.user;
  if (!user) {
    console.error("Could not get user details. Login error:", loginError);
    return;
  }
  console.log("Fake User ID:", user.id);

  // Update Profile
  await supabase.from('profiles').update({
    first_name: 'Fictif',
    last_name: 'Étudiant'
  }).eq('id', user.id);

  // Upsert Student Profile
  const aiBioMarkdown = `
# Développeur Full-Stack Junior

Je suis un développeur passionné par la création de belles interfaces et d'API performantes.

## Compétences Principales
- **Front-end** : React, Next.js, TypeScript
- **Back-end** : Node.js, PostgreSQL
- **Outils** : Git, Figma, Docker

## Mon Objectif
Je suis activement à la recherche d'un stage de fin d'études de 6 mois pour mettre en pratique mes compétences et apprendre de développeurs seniors.
  `;

  await supabase.from('student_profiles').upsert({
    id: user.id,
    school: 'ESIG Global Success',
    major: 'Génie Logiciel',
    level: 'Licence 3',
    status: 'En recherche de stage',
    privacy_portfolio: true,
    ai_bio: aiBioMarkdown
  });

  // Delete old experiences just in case
  await supabase.from('experiences').delete().eq('student_id', user.id);

  // Add fake experiences
  await supabase.from('experiences').insert([
    {
      student_id: user.id,
      title: 'Projet de Fin de Semestre (Plateforme Web)',
      type: 'projet',
      start_date: '2023-09-01',
      end_date: '2023-12-15',
      description: "Développement d'une plateforme de e-commerce en équipe de 4. Technologies: React, Supabase.",
      is_in_portfolio: true
    },
    {
      student_id: user.id,
      title: 'Stage d\'observation - Développeur',
      type: 'stage',
      start_date: '2022-06-01',
      end_date: '2022-08-30',
      description: "Observation et participation à l'amélioration de l'UI d'une application interne.",
      is_in_portfolio: true
    }
  ]);

  console.log("Seed successful!");
}

seed();
