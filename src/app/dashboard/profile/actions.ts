'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()

  // Verify auth
  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    throw new Error('Not authenticated')
  }

  const userId = authData.user.id
  const role = authData.user.user_metadata?.role || 'student'

  const firstName = formData.get('first_name') as string
  const lastName = formData.get('last_name') as string
  const avatarFile = formData.get('avatar') as File | null

  let avatarUrl = undefined

  // Handle Avatar Upload
  if (avatarFile && avatarFile.size > 0) {
    const fileExt = avatarFile.name.split('.').pop()
    const fileName = `${userId}/avatar-${Date.now()}.${fileExt}`

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(fileName, avatarFile, { upsert: true })

    if (uploadError) {
      console.error('Error uploading avatar:', uploadError)
    } else if (uploadData) {
      const { data: publicUrlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName)
      
      avatarUrl = publicUrlData.publicUrl
    }
  }

  // Upsert base profile
  const profileData: any = {
    id: userId,
    role: role,
    first_name: firstName,
    last_name: lastName,
  }

  if (avatarUrl !== undefined) {
    profileData.avatar_url = avatarUrl
  }

  const { error: profileError } = await supabase
    .from('profiles')
    .upsert(profileData)

  if (profileError) {
    console.error('Error updating base profile:', profileError)
    throw new Error('Failed to update base profile')
  }

  // Upsert specific profile
  if (role === 'student') {
    const school = formData.get('school') as string
    const major = formData.get('major') as string
    const level = formData.get('level') as string
    const status = formData.get('status') as string
    const privacyPortfolio = formData.get('privacy_portfolio') === 'on'

    const { error: studentError } = await supabase
      .from('student_profiles')
      .upsert({
        id: userId,
        school: school,
        major: major,
        level: level,
        status: status,
        privacy_portfolio: privacyPortfolio,
      })

    if (studentError) {
      console.error('Error updating student profile:', studentError)
      throw new Error('Failed to update student profile')
    }
  } else if (role === 'company') {
    const companyName = formData.get('company_name') as string
    const industry = formData.get('industry') as string
    const companySize = formData.get('company_size') as string
    const website = formData.get('website') as string

    const { error: companyError } = await supabase
      .from('company_profiles')
      .upsert({
        id: userId,
        company_name: companyName,
        industry: industry,
        company_size: companySize,
        website: website,
      })

    if (companyError) {
      console.error('Error updating company profile:', companyError)
      throw new Error('Failed to update company profile')
    }
  }

  revalidatePath('/dashboard/profile')
  revalidatePath('/dashboard')
  return { success: true }
}
