import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

export async function GET() {
  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
  const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
    return NextResponse.json({ error: "Missing env vars" }, { status: 500 })
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY)
  const fakeEmail = 'fake.student@example.com'

  try {
    // 1. SignUp Fake User
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: fakeEmail,
      password: 'password123',
      options: { data: { role: 'student' } }
    })

    if (authError) {
      console.log("Signup returned:", authError.message)
      // Might already exist
    }

    // Wait a little for triggers
    await new Promise(r => setTimeout(r, 1000))

    // 2. Login to get ID reliably (if confirmation is not strict, this might work, or if it already existed)
    const { data: loginData } = await supabase.auth.signInWithPassword({
      email: fakeEmail,
      password: 'password123'
    })

    const user = loginData?.user || authData?.user;
    
    if (!user) {
      return NextResponse.json({ error: "Could not create or find user." }, { status: 500 })
    }

    // 3. Update Profiles
    await supabase.from('profiles').upsert({
      id: user.id,
      first_name: 'Fictif',
      last_name: 'Étudiant',
      role: 'student'
    })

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
    })

    // 4. Add Experiences
    await supabase.from('experiences').delete().eq('student_id', user.id)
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
    ])

    return NextResponse.json({ success: true, message: "Utilisateur fictif généré avec succès !", email: fakeEmail, password: 'password123' })
    
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
