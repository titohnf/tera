'use server'

import { ambilTautanLainSesi, galatSimpanPembahasan } from '@/lib/tautan-sesi'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUser } from '@/lib/supabase/get-user'
import { revalidatePath } from 'next/cache'
import { checkAndCompleteSession } from '@/lib/actions/session-completion'
import { isSessionTutor } from '@/lib/actions/session-access'

export async function updateSessionTopicTutor(
  sessionId: string,
  curriculumTopicId: string | null,
  topicText: string,
  selectedCpIds: string[] = [],
): Promise<{ error?: string }> {
  const user = await getUser()
  if (!user) return { error: 'Tidak terautentikasi' }

  const admin = createAdminClient()

  if (!(await isSessionTutor(admin, sessionId, user.id))) return { error: 'Sesi tidak ditemukan' }

  const { error } = await admin
    .from('sessions')
    .update({
      curriculum_topic_id: curriculumTopicId,
      topic: topicText,
      selected_cp_ids: selectedCpIds,
      custom_theme: null,
      custom_learning_outcomes: [],
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId)

  if (error) return { error: error.message }

  await checkAndCompleteSession(sessionId)

  revalidatePath(`/tutor/sessions/${sessionId}`)
  revalidatePath(`/admin/sessions/${sessionId}`)
  return {}
}

export async function saveCustomTopicTutor(
  sessionId: string,
  theme: string,
  topicText: string,
  learningOutcomes: string[] = [],
): Promise<{ error?: string }> {
  const user = await getUser()
  if (!user) return { error: 'Tidak terautentikasi' }

  const admin = createAdminClient()

  if (!(await isSessionTutor(admin, sessionId, user.id))) return { error: 'Sesi tidak ditemukan' }

  const { error } = await admin
    .from('sessions')
    .update({
      custom_theme: theme || null,
      topic: topicText,
      custom_learning_outcomes: learningOutcomes.filter(Boolean),
      curriculum_topic_id: null,
      selected_cp_ids: [],
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId)

  if (error) return { error: error.message }

  await checkAndCompleteSession(sessionId)

  revalidatePath(`/tutor/sessions/${sessionId}`)
  revalidatePath(`/admin/sessions/${sessionId}`)
  return {}
}

export async function saveSessionCpUrlsTutor(
  sessionId: string,
  cpUrls: Record<string, string>,
  cpPembahasanUrls?: Record<string, string>,
): Promise<{ error?: string }> {
  const user = await getUser()
  if (!user) return { error: 'Tidak terautentikasi' }

  const admin = createAdminClient()

  if (!(await isSessionTutor(admin, sessionId, user.id))) return { error: 'Sesi tidak ditemukan' }

  // Tolak pembahasan yang sama dengan soal, Materi, atau asesmen sesi ini, dan
  // yang bukan tautan sungguhan — sebelum tersimpan, supaya tutor tahu seketika.
  const { data: lama } = await admin.from('sessions').select('cp_pembahasan_urls').eq('id', sessionId).single()
  const galat = galatSimpanPembahasan(
    cpPembahasanUrls ?? {},
    (lama?.cp_pembahasan_urls ?? null) as Record<string, string> | null,
    cpUrls,
    await ambilTautanLainSesi(admin, sessionId),
  )
  if (galat) return { error: galat }

  const { error } = await admin
    .from('sessions')
    .update(cpPembahasanUrls === undefined
      ? { cp_urls: cpUrls, updated_at: new Date().toISOString() }
      : { cp_urls: cpUrls, cp_pembahasan_urls: cpPembahasanUrls, updated_at: new Date().toISOString() })
    .eq('id', sessionId)

  if (error) return { error: error.message }

  // Latihan soal dan pembahasannya ikut menentukan kelengkapan jurnal, jadi
  // menyimpannya bisa membuat sesi ini genap selesai.
  await checkAndCompleteSession(sessionId)

  revalidatePath(`/tutor/sessions/${sessionId}`)
  revalidatePath(`/admin/sessions/${sessionId}`)
  return {}
}
