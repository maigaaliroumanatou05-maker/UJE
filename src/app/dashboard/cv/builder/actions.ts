'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function savePersonalInfo(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const firstName = formData.get('first_name') as string
  const lastName = formData.get('last_name') as string
  const phone = formData.get('phone') as string
  const location = formData.get('location') as string

  const { error } = await supabase
    .from('profiles')
    .update({ 
      first_name: firstName, 
      last_name: lastName, 
      phone: phone, 
      location: location 
    })
    .eq('id', user.id)

  if (error) throw new Error('Failed to update personal info: ' + error.message)
  
  revalidatePath('/dashboard/cv/builder')
}

export async function saveBio(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const aiBio = formData.get('ai_bio') as string

  const { error } = await supabase
    .from('student_profiles')
    .update({ ai_bio: aiBio })
    .eq('id', user.id)

  if (error) throw new Error('Failed to update bio: ' + error.message)
  
  revalidatePath('/dashboard/cv/builder')
}

export async function addEducation(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const school = formData.get('school') as string
  const degree = formData.get('degree') as string
  const startYear = formData.get('start_year') as string
  const endYear = formData.get('end_year') as string

  const { error } = await supabase
    .from('educations')
    .insert({
      student_id: user.id,
      school,
      degree,
      start_year: startYear,
      end_year: endYear
    })

  if (error) throw new Error('Failed to add education: ' + error.message)
  
  revalidatePath('/dashboard/cv/builder')
}

export async function deleteEducation(id: string) {
  const supabase = await createClient()
  await supabase.from('educations').delete().eq('id', id)
  revalidatePath('/dashboard/cv/builder')
}

export async function toggleExperienceVisibility(id: string, isVisible: boolean) {
  const supabase = await createClient()
  await supabase.from('experiences').update({ is_in_portfolio: isVisible }).eq('id', id)
  revalidatePath('/dashboard/cv/builder')
}

export async function addSkill(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const name = formData.get('name') as string
  const type = formData.get('type') as string // 'hard_skill', 'soft_skill', 'language'
  const level = formData.get('level') as string

  const { error } = await supabase
    .from('student_skills')
    .insert({
      student_id: user.id,
      name,
      type,
      level
    })

  if (error) {
    console.error(error)
    throw new Error('Failed to add skill')
  }
  
  revalidatePath('/dashboard/cv/builder')
}

export async function deleteSkill(id: string) {
  const supabase = await createClient()
  await supabase.from('student_skills').delete().eq('id', id)
  revalidatePath('/dashboard/cv/builder')
}

export async function saveSocialLinks(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const github = formData.get('github_url') as string
  const linkedin = formData.get('linkedin_url') as string
  const portfolio = formData.get('portfolio_url') as string

  const { error } = await supabase
    .from('student_profiles')
    .update({ 
      github_url: github,
      linkedin_url: linkedin,
      portfolio_url: portfolio
    })
    .eq('id', user.id)

  if (error) throw new Error('Failed to save social links')
  revalidatePath('/dashboard/cv/builder')
}

export async function publishCV(template: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { error } = await supabase
    .from('student_profiles')
    .update({ 
      is_cv_published: true,
      cv_template: template
    })
    .eq('id', user.id)

  if (error) throw new Error('Failed to publish CV')
  revalidatePath('/dashboard/cv/builder')
}
