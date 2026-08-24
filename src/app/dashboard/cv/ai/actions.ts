'use server'

import { createClient } from '@/utils/supabase/server'
import { GoogleGenAI } from '@google/genai'
import { revalidatePath } from 'next/cache'

type Attachment = {
  data: string; // base64
  mimeType: string;
  name: string;
}

type Message = { role: 'user' | 'model', text: string, attachments?: Attachment[] }

export async function chatWithAI(history: Message[]) {
  const supabase = await createClient()

  // 1. Verify Auth
  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    throw new Error('Non authentifié')
  }
  const userId = authData.user.id

  // 2. Fetch User Profile & Carnet
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', userId).single()
  const { data: studentProfile } = await supabase.from('student_profiles').select('*').eq('id', userId).single()
  const { data: experiences } = await supabase.from('experiences').select('*').eq('student_id', userId).order('start_date', { ascending: false })

  // 3. Prepare System Instruction
  const systemPrompt = `
Tu es l'Assistant IA complet de l'étudiant.
Ton rôle principal est d'aider cet étudiant à rédiger un CV Professionnel (Curriculum Vitae) attractif, structuré, et adapté à sa recherche (emploi, stage, alternance). Tu es aussi capable d'analyser ses documents (brouillon de CV, relevés de notes) et de générer des images pour illustrer son profil !

Informations connues sur l'étudiant (base de données) :
- Nom : ${profile?.first_name} ${profile?.last_name}
- École : ${studentProfile?.school || 'Non spécifié'}
- Filière : ${studentProfile?.major || 'Non spécifié'}
- Niveau : ${studentProfile?.level || 'Non spécifié'}
- Recherche actuelle : ${studentProfile?.status || 'Non spécifié'}
- Expériences : ${experiences && experiences.length > 0 ? experiences.map((exp: any) => `${exp.title} (${exp.type})`).join(', ') : 'Aucune'}

INSTRUCTIONS :
1. Aide l'étudiant à construire un CV. Demande-lui les informations manquantes (compétences, accroche, hobbies).
2. Si l'utilisateur envoie un document (PDF), analyse-le pour extraire les compétences ou expériences et l'aider à améliorer son CV.
3. S'il te demande de générer une image (ex: "crée une photo de développeur"), utilise l'outil "generate_image". L'image s'affichera directement dans le chat.
4. Garde toujours un ton professionnel et encourageant.
5. Lorsque le CV est prêt, structure ta réponse finale en Markdown propre (Titres, listes à puces) pour que le rendu soit parfait.
`

  if (!process.env.GEMINI_API_KEY) {
    throw new Error('La clé API Gemini (GEMINI_API_KEY) est manquante dans la configuration du serveur.')
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

    // Gemini API requires the conversation to start with a 'user' role.
    let validHistory = history
    if (validHistory.length > 0 && validHistory[0].role === 'model') {
      validHistory = validHistory.slice(1) // Remove the initial greeting
    }

    // Format history with multimodal parts
    const contents = validHistory.map(msg => {
      const parts: any[] = []

      // Add attachments if any
      if (msg.attachments && msg.attachments.length > 0) {
        msg.attachments.forEach(att => {
          parts.push({
            inlineData: {
              data: att.data,
              mimeType: att.mimeType
            }
          })
        })
      }

      // Add text (must always have some text, even if empty string)
      parts.push({ text: msg.text || 'Voici les fichiers joints.' })

      return {
        role: msg.role === 'model' ? 'model' : 'user',
        parts: parts
      }
    })

    // Tool definition for Image Generation
    const tools = [{
      functionDeclarations: [
        {
          name: 'generate_image',
          description: 'Génère une image à partir d\'une description textuelle (prompt). Utilise cet outil UNIQUEMENT quand l\'utilisateur te demande explicitement de créer ou dessiner une image.',
          parameters: {
            type: 'OBJECT',
            properties: {
              prompt: {
                type: 'STRING',
                description: 'La description très détaillée en anglais de l\'image à générer (sujet, style, éclairage).'
              }
            },
            required: ['prompt']
          }
        }
      ]
    }]

    // Call Gemini
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        tools: tools as any
      }
    })

    // Check if the model decided to call a function (tool)
    if (response.functionCalls && response.functionCalls.length > 0) {
      const call = response.functionCalls[0]
      if (call.name === 'generate_image') {
        const prompt = (call.args as any).prompt

        // Call Imagen 3 via the SDK
        try {
          const imageResult = await ai.models.generateImages({
            model: 'imagen-3.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg'
            }
          });

          if (imageResult.generatedImages && imageResult.generatedImages.length > 0) {
            const base64Image = imageResult.generatedImages[0].image.imageBytes;
            // Return markdown image syntax directly to the chat
            const imageMarkdown = `![Image générée par l'IA](data:image/jpeg;base64,${base64Image})\n\nVoici l'image que vous avez demandée !`;
            return { success: true, text: imageMarkdown };
          } else {
            return { success: true, text: "Désolé, je n'ai pas pu générer l'image." }
          }
        } catch (imgError: any) {
          console.error("Erreur de génération d'image:", imgError)
          return { success: true, text: "Désolé, une erreur s'est produite lors de la génération de l'image (Vérifiez si l'API Imagen est bien activée sur votre clé)." }
        }
      }
    }

    return { success: true, text: response.text }
  } catch (error: any) {
    console.error('Erreur lors de la génération avec Gemini:', error)
    throw new Error('Échec de la communication avec l\'IA : ' + (error.message || 'Erreur inconnue'))
  }
}

export async function savePortfolio(formData: FormData) {
  const supabase = await createClient()

  // Verify auth
  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) {
    throw new Error('Not authenticated')
  }

  const aiBio = formData.get('ai_bio') as string

  const { error } = await supabase
    .from('student_profiles')
    .update({ ai_bio: aiBio })
    .eq('id', authData.user.id)

  if (error) {
    console.error('Error saving portfolio bio:', error)
    throw new Error('Failed to save portfolio')
  }

  revalidatePath('/dashboard/cv')
  revalidatePath('/talents')

  return { success: true }
}

export async function getPreviewData() {
  const supabase = await createClient()
  
  const { data: authData, error: authError } = await supabase.auth.getUser()
  if (authError || !authData?.user) return null
  
  const userId = authData.user.id
  
  const { data: student } = await supabase
    .from('student_profiles')
    .select(`
      id,
      school,
      major,
      level,
      status,
      profiles (
        first_name,
        last_name,
        avatar_url
      )
    `)
    .eq('id', userId)
    .single()
    
  const { data: experiences } = await supabase
    .from('experiences')
    .select(`id, title, type, start_date, end_date, description, is_in_portfolio`)
    .eq('student_id', userId)
    .eq('is_in_portfolio', true)
    .order('start_date', { ascending: false })
    
  return { student, experiences }
}
