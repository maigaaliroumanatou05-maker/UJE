'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addExperience(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  const rawTitle = formData.get('title') as string
  const typeSelect = formData.get('type_select') as string
  const customType = formData.get('custom_type') as string
  
  let dbType = 'projet'
  if (typeSelect === 'Stage') dbType = 'stage'
  else if (typeSelect === 'Emploi') dbType = 'emploi'
  else if (typeSelect === 'Projet académique') dbType = 'projet'
  else if (typeSelect === 'Formation') dbType = 'formation'
  else if (typeSelect === 'Bénévolat') dbType = 'benevolat'

  let finalTitle = rawTitle
  if (typeSelect === 'Autre') {
    dbType = 'projet'
    finalTitle = `[${customType}] ${rawTitle}`
  }
  const startDate = formData.get('start_date') as string
  const endDate = formData.get('end_date') as string | null
  const description = formData.get('description') as string
  const proofFile = formData.get('proof_file') as File | null

  let proofUrl = null

  if (proofFile && proofFile.size > 0) {
    const fileExt = proofFile.name.split('.').pop()
    const fileName = `${user.id}/proof-${Date.now()}.${fileExt}`

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('proofs')
      .upload(fileName, proofFile, { upsert: true })

    if (uploadError) {
      console.error('Error uploading proof:', uploadError)
    } else if (uploadData) {
      const { data: publicUrlData } = supabase.storage
        .from('proofs')
        .getPublicUrl(fileName)

      proofUrl = publicUrlData.publicUrl
    }
  }

  const { error } = await supabase
    .from('experiences')
    .insert({
      student_id: user.id,
      title: finalTitle,
      type: dbType,
      start_date: startDate,
      end_date: endDate || null,
      description,
      proof_url: proofUrl,
      is_in_portfolio: false
    })

  if (error) {
    console.error("Error adding experience:", error)
    throw new Error(`Failed to add experience: ${error.message}`)
  }

  revalidatePath('/dashboard/carnet')
}

export async function deleteExperience(formData: FormData) {
  const supabase = await createClient()
  const id = formData.get('id') as string

  const { error } = await supabase
    .from('experiences')
    .delete()
    .eq('id', id)

  if (error) {
    console.error("Error deleting experience:", error)
    throw new Error("Failed to delete experience")
  }

  revalidatePath('/dashboard/carnet')
}

export async function togglePortfolio(formData: FormData) {
  const supabase = await createClient()
  const id = formData.get('id') as string
  const currentState = formData.get('current_state') === 'true'

  const { error } = await supabase
    .from('experiences')
    .update({ is_in_portfolio: !currentState })
    .eq('id', id)

  if (error) {
    console.error("Error toggling portfolio state:", error)
    throw new Error("Failed to update portfolio state")
  }

  revalidatePath('/dashboard/carnet')
}

export async function editExperience(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  const id = formData.get('id') as string
  const rawTitle = formData.get('title') as string
  const typeSelect = formData.get('type_select') as string
  const customType = formData.get('custom_type') as string
  
  let dbType = 'projet'
  if (typeSelect === 'Stage') dbType = 'stage'
  else if (typeSelect === 'Emploi') dbType = 'emploi'
  else if (typeSelect === 'Projet académique') dbType = 'projet'
  else if (typeSelect === 'Formation') dbType = 'formation'
  else if (typeSelect === 'Bénévolat') dbType = 'benevolat'

  let finalTitle = rawTitle
  if (typeSelect === 'Autre') {
    dbType = 'projet'
    finalTitle = `[${customType}] ${rawTitle}`
  }
  const startDate = formData.get('start_date') as string
  const endDate = formData.get('end_date') as string | null
  const description = formData.get('description') as string
  const proofFile = formData.get('proof_file') as File | null

  let proofUrl = undefined

  if (proofFile && proofFile.size > 0) {
    const fileExt = proofFile.name.split('.').pop()
    const fileName = `${user.id}/proof-${Date.now()}.${fileExt}`

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('proofs')
      .upload(fileName, proofFile, { upsert: true })

    if (uploadError) {
      console.error('Error uploading proof:', uploadError)
    } else if (uploadData) {
      const { data: publicUrlData } = supabase.storage
        .from('proofs')
        .getPublicUrl(fileName)

      proofUrl = publicUrlData.publicUrl
    }
  }

  const updateData: any = {
    title: finalTitle,
    type: dbType,
    start_date: startDate,
    end_date: endDate || null,
    description
  }

  if (proofUrl !== undefined) {
    updateData.proof_url = proofUrl
  }

  const { error } = await supabase
    .from('experiences')
    .update(updateData)
    .eq('id', id)

  if (error) {
    console.error("Error editing experience:", error)
    throw new Error(`Failed to edit experience: ${error.message}`)
  }

  revalidatePath('/dashboard/carnet')
}
