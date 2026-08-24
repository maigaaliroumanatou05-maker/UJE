'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function applyToJobOffer(offerId: string) {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const user = authData.user

  // Ensure the user is a student
  if (user.user_metadata?.role !== 'student') {
    throw new Error('Seuls les étudiants/talents peuvent postuler à une offre.')
  }

  // Check if they already applied
  const { data: existingApp } = await supabase
    .from('applications')
    .select('id')
    .eq('job_offer_id', offerId)
    .eq('student_id', user.id)
    .single()

  if (existingApp) {
    throw new Error('Vous avez déjà postulé à cette offre.')
  }

  // Insert the application
  const { error } = await supabase
    .from('applications')
    .insert({
      job_offer_id: offerId,
      student_id: user.id,
      share_carnet: true,
      status: 'applied'
    })

  if (error) {
    console.error('Error applying to job:', error)
    throw new Error('Erreur lors de la candidature.')
  }

  revalidatePath(`/offres/${offerId}`)
  
  return { success: true }
}
