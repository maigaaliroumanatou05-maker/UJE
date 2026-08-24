'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function createJobOffer(formData: FormData) {
  const supabase = await createClient()

  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    redirect('/login')
  }

  const user = authData.user

  // Security check: Only companies can create offers
  if (user.user_metadata?.role !== 'company') {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title') as string
  const location = formData.get('location') as string
  const contract_type = formData.get('contract_type') as string
  const description = formData.get('description') as string

  if (!title || !contract_type || !description) {
    throw new Error('Veuillez remplir tous les champs obligatoires.')
  }

  const { error } = await supabase
    .from('job_offers')
    .insert({
      company_id: user.id,
      title,
      location,
      contract_type,
      description,
      status: 'active'
    })

  if (error) {
    console.error('Error creating job offer:', error)
    throw new Error('Erreur lors de la création de l\'offre.')
  }

  // Clear cache for the offers page so the new one appears immediately
  revalidatePath('/dashboard-entreprise/offres')
  
  // Redirect back to the offers list
  redirect('/dashboard-entreprise/offres')
}
