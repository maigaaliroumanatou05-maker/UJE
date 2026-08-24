'use client'

import { useState, useEffect, useRef } from 'react'
import { createClient } from '@/utils/supabase/client'
import { chatWithAI, savePortfolio, getPreviewData } from './actions'
import ReactMarkdown from 'react-markdown'
import Link from 'next/link'

type Attachment = {
  data: string; // base64
  mimeType: string;
  name: string;
}

type Message = { role: 'user' | 'model', text: string, attachments?: Attachment[] }

export default function CVAIGeneratorPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [saveLoading, setSaveLoading] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewData, setPreviewData] = useState<any>(null)
  
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ role: 'model', text: "Bonjour ! Je suis votre Coach CV IA. Je peux vous aider à rédiger votre CV, analyser vos documents (ancien CV, notes), ou générer des images pour votre profil ! Comment puis-je vous aider aujourd'hui ?" }])
    }
  }, [messages.length])

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]);
      };
      reader.onerror = error => reject(error);
    });
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    const newFiles = Array.from(e.target.files);

    const newAttachments: Attachment[] = [];
    for (const file of newFiles) {
      try {
        const base64 = await fileToBase64(file);
        newAttachments.push({
          data: base64,
          mimeType: file.type,
          name: file.name
        });
      } catch (err) {
        console.error("Error converting file", file.name, err);
      }
    }

    setAttachments(prev => [...prev, ...newAttachments]);
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // reset input
    }
  }

  const handleRemoveAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  }

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if ((!input.trim() && attachments.length === 0) || loading) return

    const newMessages: Message[] = [...messages, { role: 'user', text: input, attachments: [...attachments] }]
    setMessages(newMessages)
    setInput('')
    setAttachments([])
    setLoading(true)

    try {
      const result = await chatWithAI(newMessages)
      if (result.success && result.text) {
        setMessages([...newMessages, { role: 'model', text: result.text }])
      }
    } catch (err: any) {
      setMessages([...newMessages, { role: 'model', text: "Erreur: " + (err.message || "Une erreur s'est produite") }])
    } finally {
      setLoading(false)
    }
  }

  const handlePublish = async () => {
    const lastModelMessage = [...messages].reverse().find(m => m.role === 'model')
    if (!lastModelMessage) return

    setSaveLoading(true)
    setSaveSuccess(false)

    const formData = new FormData()
    formData.append('ai_bio', lastModelMessage.text) // We keep saving to ai_bio for now

    try {
      await savePortfolio(formData)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (err: any) {
      alert("Erreur lors de la publication.")
    } finally {
      setSaveLoading(false)
    }
  }

  const lastModelMessage = [...messages].reverse().find(m => m.role === 'model')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 100px)' }}>
      <div className="page-title-section" style={{ paddingBottom: '1rem', flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Link href="/dashboard/cv" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', fontSize: '0.9rem' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_back</span>
              Retour
            </Link>
          </div>
          <h1 className="page-title">Coach CV IA</h1>
          <p className="page-subtitle">Générez un CV professionnel grâce à l'IA.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button onClick={async () => {
            setPreviewOpen(true);
            if (!previewData) {
              const data = await getPreviewData();
              setPreviewData(data);
            }
          }} className="btn btn-secondary" disabled={!lastModelMessage} style={{ backgroundColor: 'white', border: '1px solid var(--border-light)' }}>
            Aperçu
          </button>
          <button onClick={handlePublish} className="btn btn-accent" disabled={saveLoading || !lastModelMessage}>
            {saveLoading ? 'Publication...' : 'Publier le dernier rendu'}
          </button>
          {saveSuccess && <span style={{ color: 'var(--success)', fontSize: '0.9rem' }}>Publié !</span>}
        </div>
      </div>

      <div className="corp-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
        {/* Chat History */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: '#f8fafc' }}>
          {messages.map((msg, index) => (
            <div key={index} style={{
              alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: msg.role === 'user' ? 'var(--primary-dark)' : 'white',
              color: msg.role === 'user' ? 'white' : 'var(--text-main)',
              padding: '1rem',
              borderRadius: '12px',
              maxWidth: '80%',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
              border: msg.role === 'model' ? '1px solid var(--border-light)' : 'none'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '0.8rem', opacity: 0.8 }}>
                {msg.role === 'user' ? 'Vous' : 'Coach IA'}
              </div>

              {/* Render User Attachments */}
              {msg.attachments && msg.attachments.length > 0 && (
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                  {msg.attachments.map((att, i) => (
                    <div key={i} style={{
                      backgroundColor: 'rgba(255,255,255,0.2)', padding: '0.2rem 0.5rem',
                      borderRadius: '4px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem'
                    }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>attach_file</span>
                      {att.name}
                    </div>
                  ))}
                </div>
              )}

              <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', padding: '1rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
              <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>L'IA réfléchit...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input Area */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--border-light)', backgroundColor: 'white' }}>
          {/* Pending Attachments Preview */}
          {attachments.length > 0 && (
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
              {attachments.map((att, i) => (
                <div key={i} style={{
                  backgroundColor: 'var(--bg-app)', padding: '0.2rem 0.5rem',
                  borderRadius: '4px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
                  border: '1px solid var(--border-light)'
                }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '14px', color: 'var(--primary-dark)' }}>attach_file</span>
                  {att.name}
                  <button type="button" onClick={() => handleRemoveAttachment(i)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 0, display: 'flex' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '14px', color: 'var(--danger)' }}>close</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <input
              type="file"
              multiple
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={handleFileChange}
              accept="image/*,application/pdf"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                background: 'transparent', border: 'none', color: 'var(--primary-dark)',
                cursor: 'pointer', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
              title="Joindre un fichier"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>attach_file</span>
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Demandez à l'IA d'analyser vos fichiers ou rédiger votre CV..."
              className="input-field"
              style={{ flex: 1, marginBottom: 0 }}
              disabled={loading}
            />
            <button type="submit" className="btn btn-primary" disabled={loading || (!input.trim() && attachments.length === 0)}>
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>

      {/* Preview Modal */}
      {previewOpen && lastModelMessage && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000,
          display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem'
        }}>
          <div style={{
            backgroundColor: 'white', borderRadius: '12px', width: '100%', maxWidth: '800px',
            maxHeight: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
          }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 10 }}>
              <h2 style={{ margin: 0, color: 'var(--primary-dark)', fontSize: '1.5rem' }}>Aperçu du CV public</h2>
              <button onClick={() => setPreviewOpen(false)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>close</span>
              </button>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', backgroundColor: 'var(--bg-app)', position: 'relative' }}>
              {previewData ? (
                <div style={{ paddingBottom: '2rem' }}>
                  <header style={{ backgroundColor: 'var(--primary-dark)', color: '#fff', padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                      <div style={{
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: 'var(--bg-light)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', flexShrink: 0
                      }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--primary-dark)', fontSize: '40px' }}>person</span>
                      </div>
                      <div>
                        <h1 style={{ fontSize: '1.8rem', fontWeight: '800', margin: '0 0 0.3rem 0' }}>
                          {previewData.student?.profiles?.first_name} {previewData.student?.profiles?.last_name}
                        </h1>
                        <p style={{ fontSize: '1rem', margin: 0, color: 'var(--accent)', fontWeight: 'bold' }}>
                          {previewData.student?.status || 'Étudiant'}
                        </p>
                      </div>
                    </div>
                  </header>

                  <main style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      
                      <div className="corp-card">
                        <h2 style={{ color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1.5rem 0', borderBottom: '2px solid var(--border-light)', paddingBottom: '1rem' }}>
                          <span className="material-symbols-outlined">auto_awesome</span>
                          Curriculum Vitae
                        </h2>
                        <div className="markdown-content" style={{ lineHeight: '1.6', color: 'var(--text-main)' }}>
                          <ReactMarkdown>{lastModelMessage.text}</ReactMarkdown>
                        </div>
                      </div>

                      <div className="corp-card">
                        <h2 style={{ color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1.5rem 0' }}>
                          <span className="material-symbols-outlined">menu_book</span>
                          Carnet d'Expérience
                        </h2>
                        
                        {previewData.experiences && previewData.experiences.length > 0 ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {previewData.experiences.map((exp: any) => (
                              <div key={exp.id} style={{ borderLeft: '3px solid var(--accent)', paddingLeft: '1.5rem', position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-8px', top: '0', width: '13px', height: '13px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></div>
                                <h3 style={{ margin: '0 0 0.2rem 0', color: 'var(--primary-dark)' }}>{exp.title}</h3>
                                <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                  <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>{exp.type}</span> • {new Date(exp.start_date).toLocaleDateString('fr-FR')} {exp.end_date ? `- ${new Date(exp.end_date).toLocaleDateString('fr-FR')}` : ''}
                                </p>
                                {exp.description && (
                                  <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
                                    {exp.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Aucune expérience publique dans le carnet pour le moment.</p>
                        )}
                      </div>

                    </div>

                    <div>
                      <div className="corp-card" style={{ position: 'sticky', top: '1rem' }}>
                        <h3 style={{ color: 'var(--primary-dark)', margin: '0 0 1rem 0' }}>Informations Académiques</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          <div>
                            <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>École / Université</p>
                            <p style={{ margin: 0, color: 'var(--text-main)', fontWeight: '500' }}>{previewData.student?.school || 'Non renseigné'}</p>
                          </div>
                          <div>
                            <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>Filière</p>
                            <p style={{ margin: 0, color: 'var(--text-main)', fontWeight: '500' }}>{previewData.student?.major || 'Non renseigné'}</p>
                          </div>
                          <div>
                            <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>Niveau</p>
                            <p style={{ margin: 0, color: 'var(--text-main)', fontWeight: '500' }}>{previewData.student?.level || 'Non renseigné'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                  </main>
                </div>
              ) : (
                <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  Chargement de votre profil...
                </div>
              )}
            </div>
            <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-light)', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button onClick={() => setPreviewOpen(false)} className="btn btn-secondary" style={{ backgroundColor: 'white' }}>Fermer</button>
              <button onClick={() => { setPreviewOpen(false); handlePublish(); }} className="btn btn-accent">Publier maintenant</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
