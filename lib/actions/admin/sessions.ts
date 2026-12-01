'use server'

import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUser } from '@/lib/supabase/get-user'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { syncPrivateClassDraftInvoices } from './invoices'

export type ActionState = { error: string } | null

// date/time are entered in WIB (Asia/Jakarta, UTC+7, no DST); convert
// explicitly instead of relying on the server process's local timezone.
function wibToUtcDate(date: string, time: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  const [h, min] = time.split(':').map(Number)
  return new Date(Date.UTC(y, m - 1, d, h - 7, min, 0, 0))
}

async function verifyAdmin() {
  const user = await getUser()
  if (!user) return null
  const admin = createAdminClient()
  const { data: profile } = await admin.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return null
  return { user, admin }
}

export async function createSession(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  const classId = formData.get('class_id') as string
  const tutorId = formData.get('tutor_id') as string
  const subjectId = (formData.get('subject_id') as string) || null
  const date = formData.get('date') as string
  const time = formData.get('time') as string
  const duration = Number(formData.get('duration_minutes') ?? 90)
  const location = (formData.get('location') as string)?.trim() || null
  const topic = (formData.get('topic') as string)?.trim() || null
  const curriculumTopicId = (formData.get('curriculum_topic_id') as string) || null
  const recurrencePattern = (formData.get('recurrence_pattern') as string) || 'none'
  const recurrenceCount = Math.min(Math.max(Number(formData.get('recurrence_count') ?? 1), 1), 52)
  const redirectTo = (formData.get('redirect_to') as string) || null

  if (!classId) return { error: 'Kelas wajib dipilih' }
  if (!tutorId) return { error: 'Tutor wajib dipilih' }
  if (!date || !time) return { error: 'Tanggal dan waktu wajib diisi' }

  const baseDate = wibToUtcDate(date, time)
  const count = recurrencePattern === 'none' ? 1 : recurrenceCount

  const semua = Array.from({ length: count }, (_, i) => {
    const d = new Date(baseDate)
    if (i > 0) {
      if (recurrencePattern === 'weekly') d.setUTCDate(d.getUTCDate() + i * 7)
      else if (recurrencePattern === 'biweekly') d.setUTCDate(d.getUTCDate() + i * 14)
      else if (recurrencePattern === 'monthly') d.setUTCMonth(d.getUTCMonth() + i)
    }
    return {
      class_id: classId,
      tutor_id: tutorId,
      subject_id: subjectId || null,
      curriculum_topic_id: curriculumTopicId || null,
      topic: topic || null,
      scheduled_at: d.toISOString(),
      duration_minutes: duration,
      location,
      status: 'scheduled' as const,
    }
  })

  // Pengulangan mingguan bisa melempar sampai 52 sesi ke depan sekaligus, dan
  // tanpa penyaringan sebagian di antaranya mendarat di hari libur atau di
  // tanggal yang kelas ini sudah punya sesinya — dua hal yang sesudahnya harus
  // dibereskan satu per satu secara manual.
  //
  // Sesi pertama tidak pernah disaring: tanggalnya diketik admin sendiri, jadi
  // itu keputusan sadar (sesi pengganti di hari libur, misalnya). Yang disaring
  // hanya salinan yang dilahirkan pola pengulangan.
  const tanggalKunci = (iso: string) =>
    new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
  const kunciSemua = semua.map(x => tanggalKunci(x.scheduled_at))

  const [{ data: hariLibur }, { data: sesiSekelas }] = await Promise.all([
    ctx.admin
      .from('holidays')
      .select('holiday_date')
      .gte('holiday_date', kunciSemua[0])
      .lte('holiday_date', kunciSemua[kunciSemua.length - 1]),
    ctx.admin
      .from('sessions')
      .select('scheduled_at')
      .eq('class_id', classId)
      .neq('status', 'cancelled'),
  ])
  const liburSet = new Set(
    (hariLibur ?? []).map((h: { holiday_date: string }) => h.holiday_date),
  )
  const sudahTerisi = new Set(
    (sesiSekelas ?? []).map((s: { scheduled_at: string }) => tanggalKunci(s.scheduled_at)),
  )

  const dilewati: string[] = []
  const sessionsToInsert = semua.filter((s, i) => {
    if (i === 0) return true
    const kunci = tanggalKunci(s.scheduled_at)
    if (liburSet.has(kunci)) { dilewati.push(kunci); return false }
    if (sudahTerisi.has(kunci)) { dilewati.push(kunci); return false }
    sudahTerisi.add(kunci)
    return true
  })

  if (count === 1) {
    const { data, error } = await ctx.admin
      .from('sessions')
      .insert(sessionsToInsert[0])
      .select('id')
      .single()

    if (error) return { error: error.message }
    await syncPrivateClassDraftInvoices(classId, ctx.admin)
    revalidatePath('/admin/sessions')
    revalidatePath(`/admin/classes/${classId}`)
    redirect(redirectTo || `/admin/sessions/${data.id}`)
  } else {
    const { error } = await ctx.admin.from('sessions').insert(sessionsToInsert)
    if (error) return { error: error.message }
    await syncPrivateClassDraftInvoices(classId, ctx.admin)
    revalidatePath('/admin/sessions')
    revalidatePath(`/admin/classes/${classId}`)
    // Sesi yang dilewati harus disebut, kalau tidak admin memesan 12 pertemuan,
    // mendapat 10, dan tidak pernah tahu dua sisanya ke mana.
    const tujuan = redirectTo || `/admin/classes/${classId}`
    redirect(
      dilewati.length > 0
        ? `${tujuan}${tujuan.includes('?') ? '&' : '?'}sesiDilewati=${dilewati.length}`
        : tujuan,
    )
  }
}

export async function updateSession(sessionId: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  const tutorId = formData.get('tutor_id') as string
  const subjectId = (formData.get('subject_id') as string) || null
  const date = formData.get('date') as string
  const time = formData.get('time') as string
  const duration = Number(formData.get('duration_minutes') ?? 90)
  const location = (formData.get('location') as string)?.trim() || null
  const hasTopicField = formData.has('topic')
  const topic = (formData.get('topic') as string)?.trim() || null

  if (!date || !time) return { error: 'Tanggal dan waktu wajib diisi' }
  if (!tutorId) return { error: 'Tutor wajib dipilih' }

  // Sesi yang gajinya sudah disetujui tidak boleh berubah lagi — nilainya sudah
  // ikut terhitung. Selama masih pending/ditolak, admin bebas mengoreksi.
  const { data: current } = await ctx.admin
    .from('sessions')
    .select('status, payroll_status')
    .eq('id', sessionId)
    .single()
  if (!current) return { error: 'Sesi tidak ditemukan' }
  if (current.status === 'cancelled') return { error: 'Sesi yang dibatalkan tidak bisa diubah' }
  if (current.payroll_status === 'approved') {
    return { error: 'Gaji sesi ini sudah disetujui — tolak dulu reviewnya sebelum mengubah detail sesi.' }
  }

  const scheduledAt = wibToUtcDate(date, time).toISOString()

  const updatePayload: Record<string, unknown> = {
    tutor_id: tutorId,
    subject_id: subjectId,
    scheduled_at: scheduledAt,
    duration_minutes: duration,
    location,
    updated_at: new Date().toISOString(),
  }
  if (hasTopicField) {
    updatePayload.topic = topic
    updatePayload.curriculum_topic_id = (formData.get('curriculum_topic_id') as string) || null
  }

  const { error } = await ctx.admin
    .from('sessions')
    .update(updatePayload)
    .eq('id', sessionId)

  if (error) return { error: error.message }
  revalidatePath(`/admin/sessions/${sessionId}`)
  revalidatePath('/admin/sessions')
  redirect(`/admin/sessions/${sessionId}`)
}

export async function updateSessionTopic(sessionId: string, topic: string): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  const { error } = await ctx.admin
    .from('sessions')
    .update({ topic: topic.trim() || null, updated_at: new Date().toISOString() })
    .eq('id', sessionId)

  if (error) return { error: error.message }
  revalidatePath(`/admin/sessions/${sessionId}`)
  return null
}

export async function updateSessionStatus(
  sessionId: string,
  newStatus: string,
  cancellationReason?: string,
): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  const { data: awal } = await ctx.admin.from('sessions').select('class_id').eq('id', sessionId).single()

  // Alasan hanya melekat pada status 'cancelled'. Kalau sesi dikembalikan ke
  // terjadwal atau ditandai selesai, alasan lama harus ikut hilang — kalau
  // tidak, sesi yang berjalan normal tetap membawa keterangan "siswa sakit"
  // dari pembatalan yang sudah dianulir.
  const { error } = await ctx.admin
    .from('sessions')
    .update({
      status: newStatus,
      cancellation_reason: newStatus === 'cancelled' ? (cancellationReason?.trim() || null) : null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId)

  if (error) return { error: error.message }

  // Penghitung invoice mengabaikan sesi batal, jadi membatalkan (atau
  // membatalkan pembatalan) mengubah jumlah pertemuan. Invoice draf kelas
  // privat harus ikut dihitung ulang; yang sudah terkirim sengaja dibiarkan.
  if (awal?.class_id) await syncPrivateClassDraftInvoices(awal.class_id, ctx.admin)

  // When session completes, create payment record (fallback if edge function not deployed)
  if (newStatus === 'completed') {
    const { data: session } = await ctx.admin
      .from('sessions')
      .select('class_id, tutor_id')
      .eq('id', sessionId)
      .single()

    if (session) {
      const { data: scheme } = await ctx.admin
        .from('salary_schemes')
        .select('*')
        .eq('class_id', session.class_id)
        .eq('tutor_id', session.tutor_id)
        .single()

      if (scheme) {
        const { count: presentCount } = await ctx.admin
          .from('attendances')
          .select('*', { count: 'exact', head: true })
          .eq('session_id', sessionId)
          .in('status', ['present', 'late'])

        let bonusAmount = 0
        if (scheme.bonus_type === 'student_count' && scheme.bonus_threshold !== null && (presentCount ?? 0) >= scheme.bonus_threshold) {
          bonusAmount = scheme.bonus_amount
        }

        await ctx.admin.from('session_payments').upsert({
          session_id: sessionId,
          tutor_id: session.tutor_id,
          base_amount: scheme.base_amount,
          bonus_amount: bonusAmount,
          status: 'pending',
        }, { onConflict: 'session_id,tutor_id' })
      }
    }
  }

  revalidatePath(`/admin/sessions/${sessionId}`)
  revalidatePath('/admin/sessions')
  revalidatePath('/admin/payments')
  revalidatePath('/admin/classes', 'layout')
  return null
}

export async function rescheduleSession(sessionId: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  const date = formData.get('date') as string
  const time = formData.get('time') as string
  if (!date || !time) return { error: 'Tanggal dan waktu wajib diisi.' }

  const scheduledAt = wibToUtcDate(date, time).toISOString()
  if (new Date(scheduledAt) < new Date()) return { error: 'Jadwal baru harus di masa depan.' }

  const { data: session } = await ctx.admin.from('sessions').select('status, class_id').eq('id', sessionId).single()
  if (!session) return { error: 'Sesi tidak ditemukan.' }
  if (session.status === 'completed') return { error: 'Sesi yang sudah selesai tidak dapat dijadwalkan ulang.' }

  const { error } = await ctx.admin
    .from('sessions')
    .update({
      scheduled_at: scheduledAt,
      status: 'scheduled',
      updated_at: new Date().toISOString(),
    })
    .eq('id', sessionId)

  if (error) return { error: error.message }
  // Memindah sesi ke bulan lain mengubah hitungan per bulan di invoice draf, dan
  // sesi yang dulu batal lalu dijadwalkan ulang kembali ikut dihitung.
  await syncPrivateClassDraftInvoices(session.class_id, ctx.admin)
  revalidatePath(`/admin/sessions/${sessionId}`)
  revalidatePath('/admin/sessions')
  return null
}

export async function deleteSession(sessionId: string): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  const { data: session } = await ctx.admin
    .from('sessions')
    .select('status, class_id')
    .eq('id', sessionId)
    .single()

  if (!session) return { error: 'Sesi tidak ditemukan' }
  if (session.status === 'completed') return { error: 'Sesi yang sudah selesai tidak dapat dihapus.' }

  const { error } = await ctx.admin.from('sessions').delete().eq('id', sessionId)
  if (error) return { error: error.message }

  await syncPrivateClassDraftInvoices(session.class_id, ctx.admin)

  revalidatePath('/admin/sessions')
  return null
}
