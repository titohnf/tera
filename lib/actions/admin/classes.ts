'use server'

import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUser } from '@/lib/supabase/get-user'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { syncPrivateClassDraftInvoices } from './invoices'
import { dayToIso } from '@/lib/enrollment'
import type { SupabaseClient } from '@supabase/supabase-js'

export type ActionState = { error: string } | null

export type TutorWithMeta = {
  id: string
  full_name: string
  subjects: { subjectId: string; level: string }[]
  availability: { day_of_week: number; start_time: string; end_time: string }[]
}

async function verifyAdmin() {
  const user = await getUser()
  if (!user) return null
  const admin = createAdminClient()
  const { data: profile } = await admin.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return null
  return { user, admin }
}

export async function getTutorsWithMeta(): Promise<TutorWithMeta[]> {
  const ctx = await verifyAdmin()
  if (!ctx) return []

  const [
    { data: tutorRows },
    { data: tutorSubjectRows },
    { data: availabilityRows },
  ] = await Promise.all([
    ctx.admin.from('profiles').select('id, full_name').eq('role', 'tutor').order('full_name'),
    ctx.admin.from('tutor_subjects').select('tutor_id, subject_id, level'),
    ctx.admin.from('tutor_availability').select('tutor_id, day_of_week, start_time, end_time'),
  ])

  const subjectsByTutor = new Map<string, { subjectId: string; level: string }[]>()
  for (const ts of tutorSubjectRows ?? []) {
    const tid = (ts as any).tutor_id
    if (!subjectsByTutor.has(tid)) subjectsByTutor.set(tid, [])
    subjectsByTutor.get(tid)!.push({ subjectId: (ts as any).subject_id, level: (ts as any).level ?? '' })
  }

  const availByTutor = new Map<string, { day_of_week: number; start_time: string; end_time: string }[]>()
  for (const a of availabilityRows ?? []) {
    const tid = (a as any).tutor_id
    if (!availByTutor.has(tid)) availByTutor.set(tid, [])
    availByTutor.get(tid)!.push({ day_of_week: (a as any).day_of_week, start_time: (a as any).start_time, end_time: (a as any).end_time })
  }

  return (tutorRows ?? []).map(t => ({
    id: t.id,
    full_name: t.full_name,
    subjects: subjectsByTutor.get(t.id) ?? [],
    availability: availByTutor.get(t.id) ?? [],
  }))
}

export async function createClass(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  type SlotInput = { subjectIds: string[]; tutorIds: string[]; day: number | null; time: string; effectiveFrom?: string | null }

  const name = (formData.get('name') as string)?.trim()
  const level = (formData.get('level') as string)?.trim() || null
  const classType = (formData.get('class_type') as string) || null
  const jenis = (formData.get('jenis') as string)?.trim() || null
  const studentIds = formData.getAll('student_ids') as string[]
  const slotsJson = (formData.get('slots_json') as string) || '[]'
  const fokusTypesJson = (formData.get('fokus_types') as string) || '[]'
  const startDate = (formData.get('start_date') as string) || null
  const endDate = (formData.get('end_date') as string) || null
  const durationMinutes = Number(formData.get('duration_minutes') ?? 90)
  const semester = Number(formData.get('semester')) || null
  const academicYear = (formData.get('academic_year') as string)?.trim() || null

  let slots: SlotInput[] = []
  try { slots = JSON.parse(slotsJson) } catch { return { error: 'Data slot tidak valid' } }
  let fokusTypes: string[] = []
  try { fokusTypes = JSON.parse(fokusTypesJson) } catch { fokusTypes = [] }

  if (!name) return { error: 'Nama kelas wajib diisi' }
  if (slots.length === 0) return { error: 'Minimal 1 pertemuan per minggu harus diisi' }
  if (slots.some(s => !s.subjectIds || s.subjectIds.length === 0)) return { error: 'Setiap sesi harus memiliki mata pelajaran' }
  if (slots.some(s => s.subjectIds.some((_, i) => !s.tutorIds[i]))) return { error: 'Setiap mata pelajaran harus memiliki tutor' }
  if (!startDate || !endDate) return { error: 'Tanggal kelas pertama dan terakhir wajib diisi' }
  if (endDate < startDate) return { error: 'Tanggal terakhir harus setelah tanggal pertama' }
  // Tanggal berlaku slot (opsional): dipakai untuk mengubah mapel/tutor sebuah
  // hari mulai tanggal tertentu tanpa menulis ulang sesi sebelum tanggal itu.
  if (slots.some(s => s.effectiveFrom && !DAY_RE.test(s.effectiveFrom))) {
    return { error: 'Tanggal berlaku slot tidak valid' }
  }
  if (slots.some(s => s.effectiveFrom && s.effectiveFrom > endDate)) {
    return { error: 'Tanggal berlaku slot tidak boleh melewati tanggal terakhir kelas' }
  }
  // jenis (Reguler/Fokus) drives the billing_rates lookup for both parent
  // invoices and tutor payroll — without it, invoices/payslips silently
  // compute a Rp0 rate instead of erroring. Yayasan classes skip parent
  // invoicing entirely, so they're exempt.
  if (classType !== 'yayasan' && jenis !== 'reguler' && jenis !== 'fokus') {
    return { error: 'Jenis kelas (Reguler/Fokus) wajib dipilih' }
  }

  const primaryTutorId = slots[0].tutorIds[0]
  const allSubjectIds = [...new Set(slots.flatMap(s => s.subjectIds))]
  const scheduleDays = [...new Set(slots.map(s => s.day).filter((d): d is number => d !== null))]

  // Catch the class-creation duplicate the availability page kept surfacing:
  // same student(s), same subject, an active class, and an overlapping date
  // range already exists — almost always means the admin meant to edit that
  // class (e.g. change its schedule time) but created a brand new one
  // instead. Block it up front rather than silently double-booking the tutor
  // and student with two near-identical classes.
  if (studentIds.length > 0) {
    const { data: existingEnrollments } = await ctx.admin
      .from('class_students')
      .select('class_id, classes!inner(id, name, is_active, start_date, end_date, class_subjects(subject_id))')
      .in('student_id', studentIds)
      .eq('is_active', true)
      .eq('classes.is_active', true) as unknown as {
        data: {
          class_id: string
          classes: { id: string; name: string; is_active: boolean; start_date: string | null; end_date: string | null; class_subjects: { subject_id: string }[] } | null
        }[] | null
      }

    const conflict = (existingEnrollments ?? []).find(e => {
      const c = e.classes
      if (!c) return false
      const subjectOverlap = (c.class_subjects ?? []).some(cs => allSubjectIds.includes(cs.subject_id))
      if (!subjectOverlap) return false
      const dateOverlap = (!c.start_date || !endDate || c.start_date <= endDate) && (!c.end_date || !startDate || c.end_date >= startDate)
      return dateOverlap
    })

    if (conflict?.classes) {
      return { error: `Siswa ini sudah terdaftar di kelas aktif "${conflict.classes.name}" dengan mata pelajaran dan periode yang tumpang tindih. Edit kelas itu kalau maksudnya ubah jadwal, atau sesuaikan tanggal/mapel kalau memang kelas baru.` }
    }
  }

  const { data, error } = await ctx.admin
    .from('classes')
    .insert({
      name,
      tutor_id: primaryTutorId,
      level,
      class_type: classType,
      jenis,
      fokus_types: fokusTypes,
      base_price_per_session: 0,
      is_active: true,
      schedule_days: scheduleDays,
      schedule_time: slots[0].time || null,
      start_date: startDate,
      end_date: endDate,
      duration_minutes: durationMinutes,
      semester,
      academic_year: academicYear,
    })
    .select('id')
    .single()

  if (error) return { error: error.message }

  if (allSubjectIds.length > 0) {
    await ctx.admin.from('class_subjects').insert(
      allSubjectIds.map(sid => ({ class_id: data.id, subject_id: sid }))
    )
  }

  await ctx.admin.from('class_slots').insert(
    slots.map((s, i) => ({
      class_id: data.id,
      slot_index: i,
      day_of_week: s.day,
      start_time: s.time || null,
      tutor_id: s.tutorIds[0] ?? null,
      tutor_ids: s.tutorIds,
      subject_ids: s.subjectIds,
      effective_from: s.effectiveFrom || null,
    }))
  )

  // Auto-generate sessions for the date range
  const holidayDates = await fetchHolidayDates(ctx.admin, startDate, endDate)
  const generatedSessions = generateSessionsFromSlots(slots, startDate, endDate, data.id, durationMinutes, holidayDates)
  if (generatedSessions.length > 0) {
    const { error: sessionError } = await ctx.admin.from('sessions').insert(generatedSessions)
    if (sessionError) return { error: `Kelas berhasil dibuat tapi jadwal gagal di-generate: ${sessionError.message}` }
  }

  if (studentIds.length > 0) {
    await ctx.admin.from('class_students').insert(
      studentIds.map(sid => ({
        class_id: data.id,
        student_id: sid,
        // Siswa yang ikut sejak kelas dibentuk mulai dari tanggal mulai kelas,
        // bukan dari jam kelas ini dibuat di sistem — kalau tidak, sesi-sesi
        // awal kelas jatuh di luar rentang keanggotaannya sendiri.
        enrolled_at: startDate ? dayToIso(startDate) : new Date().toISOString(),
        is_active: true,
      }))
    )
  }

  // Invoices are generated on demand from the student's invoice page
  // (lump-sum or monthly, whichever the parent wants) instead of
  // auto-created here, so a class isn't forced onto the lump-sum model
  // before that decision is made.
  redirect(`/admin/classes/${data.id}`)
}

export async function updateClass(classId: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  type SlotInput = { subjectIds: string[]; tutorIds: string[]; day: number | null; time: string; effectiveFrom?: string | null }

  const name = (formData.get('name') as string)?.trim()
  const level = (formData.get('level') as string)?.trim() || null
  const classType = (formData.get('class_type') as string) || null
  const jenis = (formData.get('jenis') as string)?.trim() || null
  const status = (formData.get('status') as string) || 'aktif'
  const isActive = status === 'aktif'
  const slotsJson = (formData.get('slots_json') as string) || '[]'
  const fokusTypesJson = (formData.get('fokus_types') as string) || '[]'
  const startDate = (formData.get('start_date') as string) || null
  const endDate = (formData.get('end_date') as string) || null
  const durationMinutes = Number(formData.get('duration_minutes') ?? 90)
  const semester = Number(formData.get('semester')) || null
  const academicYear = (formData.get('academic_year') as string)?.trim() || null

  let slots: SlotInput[] = []
  try { slots = JSON.parse(slotsJson) } catch { return { error: 'Data slot tidak valid' } }
  let fokusTypes: string[] = []
  try { fokusTypes = JSON.parse(fokusTypesJson) } catch { fokusTypes = [] }

  if (!name) return { error: 'Nama kelas wajib diisi' }
  if (slots.length === 0) return { error: 'Minimal 1 pertemuan per minggu harus diisi' }
  if (slots.some(s => !s.subjectIds || s.subjectIds.length === 0)) return { error: 'Setiap sesi harus memiliki mata pelajaran' }
  if (slots.some(s => s.subjectIds.some((_, i) => !s.tutorIds[i]))) return { error: 'Setiap mata pelajaran harus memiliki tutor' }
  if (!startDate || !endDate) return { error: 'Tanggal kelas pertama dan terakhir wajib diisi' }
  if (endDate < startDate) return { error: 'Tanggal terakhir harus setelah tanggal pertama' }
  // Tanggal berlaku slot (opsional): dipakai untuk mengubah mapel/tutor sebuah
  // hari mulai tanggal tertentu tanpa menulis ulang sesi sebelum tanggal itu.
  if (slots.some(s => s.effectiveFrom && !DAY_RE.test(s.effectiveFrom))) {
    return { error: 'Tanggal berlaku slot tidak valid' }
  }
  if (slots.some(s => s.effectiveFrom && s.effectiveFrom > endDate)) {
    return { error: 'Tanggal berlaku slot tidak boleh melewati tanggal terakhir kelas' }
  }
  // jenis (Reguler/Fokus) drives the billing_rates lookup for both parent
  // invoices and tutor payroll — without it, invoices/payslips silently
  // compute a Rp0 rate instead of erroring. Yayasan classes skip parent
  // invoicing entirely, so they're exempt.
  if (classType !== 'yayasan' && jenis !== 'reguler' && jenis !== 'fokus') {
    return { error: 'Jenis kelas (Reguler/Fokus) wajib dipilih' }
  }

  const primaryTutorId = slots[0].tutorIds[0]
  const allSubjectIds = [...new Set(slots.flatMap(s => s.subjectIds))]
  const scheduleDays = [...new Set(slots.map(s => s.day).filter((d): d is number => d !== null))]

  const { error } = await ctx.admin
    .from('classes')
    .update({
      name,
      tutor_id: primaryTutorId,
      level,
      class_type: classType,
      jenis,
      fokus_types: fokusTypes,
      is_active: isActive,
      status,
      schedule_days: scheduleDays,
      schedule_time: slots[0].time || null,
      start_date: startDate,
      end_date: endDate,
      duration_minutes: durationMinutes,
      semester,
      academic_year: academicYear,
      updated_at: new Date().toISOString(),
    })
    .eq('id', classId)

  if (error) return { error: error.message }

  await ctx.admin.from('class_subjects').delete().eq('class_id', classId)
  if (allSubjectIds.length > 0) {
    await ctx.admin.from('class_subjects').insert(
      allSubjectIds.map(sid => ({ class_id: classId, subject_id: sid }))
    )
  }

  await ctx.admin.from('class_slots').delete().eq('class_id', classId)
  await ctx.admin.from('class_slots').insert(
    slots.map((s, i) => ({
      class_id: classId,
      slot_index: i,
      day_of_week: s.day,
      start_time: s.time || null,
      tutor_id: s.tutorIds[0] ?? null,
      tutor_ids: s.tutorIds,
      subject_ids: s.subjectIds,
      effective_from: s.effectiveFrom || null,
    }))
  )

  // Completed/cancelled sessions are always preserved. Among the remaining
  // "scheduled" sessions, also preserve any the tutor has already started
  // filling in (topic, attendance, notes, materials, or assessments) even
  // though they aren't marked complete yet — only untouched ones get wiped
  // and regenerated, and generation is now allowed to reach into the past.
  //
  // Yang diambil semua status, bukan cuma 'scheduled': sesi yang sudah selesai
  // atau dibatalkan memang tidak ikut dihapus, tapi tanggalnya tetap harus
  // terhitung di bawah supaya tidak ditimpa sesi baru.
  const { data: existingSessions } = await ctx.admin
    .from('sessions')
    .select('id, scheduled_at, status, topic')
    .eq('class_id', classId)

  const allSessions = existingSessions ?? []
  const scheduledSessions = allSessions.filter(s => s.status === 'scheduled')
  const scheduledIds = scheduledSessions.map(s => s.id)

  const filledSessionIds = new Set<string>()
  for (const s of scheduledSessions) {
    if (s.topic?.trim()) filledSessionIds.add(s.id)
  }
  if (scheduledIds.length > 0) {
    const [{ data: attendanceRows }, { data: materialRows }, { data: assessmentRows }, { data: noteRows }] = await Promise.all([
      ctx.admin.from('attendances').select('session_id').in('session_id', scheduledIds),
      ctx.admin.from('materials').select('session_id').in('session_id', scheduledIds),
      ctx.admin.from('assessments').select('session_id').in('session_id', scheduledIds),
      ctx.admin.from('performance_notes').select('session_id').in('session_id', scheduledIds),
    ])
    for (const rows of [attendanceRows, materialRows, assessmentRows, noteRows]) {
      for (const r of rows ?? []) filledSessionIds.add(r.session_id)
    }
  }

  // Compare dates in WIB regardless of the server's local timezone.
  const localDateKey = (iso: string) =>
    new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })

  // Earliest date each weekday may be rebuilt from. A slot without an
  // effective date still governs its weekday from the start of the class, so
  // one such slot lifts the protection for that day entirely ('' below).
  // A weekday with no slot at all is absent from the map, and its leftover
  // sessions are deleted as before — the class no longer meets that day.
  const rebuildFromByDay = new Map<number, string>()
  for (const slot of slots) {
    if (slot.day === null) continue
    const current = rebuildFromByDay.get(slot.day)
    if (current === '') continue
    if (!slot.effectiveFrom) { rebuildFromByDay.set(slot.day, ''); continue }
    if (current === undefined || slot.effectiveFrom < current) {
      rebuildFromByDay.set(slot.day, slot.effectiveFrom)
    }
  }

  // Sessions dated before their weekday's rebuild date are left exactly as
  // they are — mapel, tutor, and all — whether or not the tutor ever filled
  // them in. That is what makes "ubah mapel Selasa mulai Agustus" leave the
  // Selasa sessions of earlier months untouched.
  const isBeforeRebuild = (iso: string) => {
    const dateKey = localDateKey(iso)
    const dow = new Date(`${dateKey}T00:00:00Z`).getUTCDay()
    const from = rebuildFromByDay.get(dow)
    return from !== undefined && from !== '' && dateKey < from
  }

  // Sesi yang tanggalnya sudah lewat tidak pernah dihapus. Sesi yang belum
  // ditutup tutor masih berstatus 'scheduled' tanpa kehadiran, jadi tampak
  // "belum disentuh" — padahal pertemuannya sudah terjadi. Menghapusnya sama
  // dengan menghilangkan pertemuan yang sudah berlangsung: yang tampak saat
  // pergantian tutor, ketika Rabu dicabut dari slot dan seluruh sesi Rabu
  // Oktober yang belum ditutup ikut lenyap, lalu invoice yang sudah terkirim
  // tidak cocok lagi dengan kalender. Yang perlu diubah di masa lalu dikerjakan
  // lewat tanggal berlaku slot atau hapus sesi satu per satu.
  const hariIni = localDateKey(new Date().toISOString())
  const sudahLewat = (iso: string) => localDateKey(iso) < hariIni

  const idsToDelete = scheduledSessions
    .filter(s => !filledSessionIds.has(s.id) && !isBeforeRebuild(s.scheduled_at) && !sudahLewat(s.scheduled_at))
    .map(s => s.id)
  const deletedIds = new Set(idsToDelete)
  // Berapa sesi yang masih dipegang tiap tanggal — termasuk yang sudah selesai
  // dan yang dibatalkan, bukan cuma yang 'scheduled'. Kalau yang selesai tidak
  // ikut dihitung, tiap kali kelas disunting sesi yang sudah berlangsung
  // dibuatkan kembarannya, dan tanggal itu muncul dua kali dengan mapel sama.
  //
  // Dihitung, bukan sekadar ditandai ada: kelas yang punya dua slot di hari
  // yang sama tetap berhak atas pertemuan keduanya kalau baru satu yang
  // tersisa di tanggal itu.
  const preservedPerDate = new Map<string, number>()
  for (const s of allSessions) {
    if (deletedIds.has(s.id)) continue
    const key = localDateKey(s.scheduled_at)
    preservedPerDate.set(key, (preservedPerDate.get(key) ?? 0) + 1)
  }

  if (idsToDelete.length > 0) {
    await ctx.admin.from('sessions').delete().in('id', idsToDelete)
  }

  // Re-generate sessions across the full new date range (including dates in
  // the past), dropping as many per date as were preserved there so we don't
  // double-book it.
  //
  // Sesi untuk tanggal yang sudah lewat sengaja ikut dibuat (kelas bisa saja
  // sudah berjalan sebelum admin mengaturnya), tetapi tanggalnya dicatat dan
  // diberitahukan di halaman kelas. Tanpa itu, menyimpan ulang kelas bisa
  // menumbuhkan sesi di bulan yang slip gajinya sudah terkirim tanpa ada yang
  // tahu (kasus 13 Nov 2026: 25 Sep dan 16 Okt).
  let sesiLampau: string[] = []
  if (startDate! <= endDate!) {
    const holidayDates = await fetchHolidayDates(ctx.admin, startDate!, endDate!)
    const sisaPerTanggal = new Map(preservedPerDate)
    const newSessions = generateSessionsFromSlots(slots, startDate!, endDate!, classId, durationMinutes, holidayDates)
      .filter(s => {
        const key = localDateKey(s.scheduled_at)
        const sisa = sisaPerTanggal.get(key) ?? 0
        if (sisa === 0) return true
        sisaPerTanggal.set(key, sisa - 1)
        return false
      })
    if (newSessions.length > 0) {
      await ctx.admin.from('sessions').insert(newSessions)
      sesiLampau = newSessions
        .filter(s => sudahLewat(s.scheduled_at))
        .map(s => localDateKey(s.scheduled_at))
        .sort()
    }
  }

  await syncPrivateClassDraftInvoices(classId, ctx.admin)

  revalidatePath(`/admin/classes/${classId}`)
  redirect(
    sesiLampau.length > 0
      ? `/admin/classes/${classId}?sesiLampau=${sesiLampau.join(',')}`
      : `/admin/classes/${classId}`,
  )
}

export async function deleteClass(classId: string): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }

  // Get all session IDs for this class so we can delete payments first
  const { data: sessionRows } = await ctx.admin
    .from('sessions')
    .select('id')
    .eq('class_id', classId)

  if (sessionRows && sessionRows.length > 0) {
    const sessionIds = sessionRows.map(s => s.id)
    // Delete session_payments (may not cascade automatically)
    await ctx.admin.from('session_payments').delete().in('session_id', sessionIds)
  }

  const { error } = await ctx.admin.from('classes').delete().eq('id', classId)
  if (error) return { error: error.message }

  revalidatePath('/admin/classes')
  redirect('/admin/classes')
}

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/

/**
 * `enrolledAt` adalah tanggal (YYYY-MM-DD) siswa mulai ikut kelas — dipakai
 * untuk siswa yang bergabung setelah kelasnya berjalan. Kalau kosong, dipakai
 * tanggal mulai kelas supaya siswa dianggap ikut sejak awal.
 */
export async function enrollStudent(
  classId: string,
  studentId: string,
  enrolledAt?: string,
): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }
  if (enrolledAt && !DAY_RE.test(enrolledAt)) return { error: 'Tanggal mulai tidak valid' }

  let startDay = enrolledAt
  if (!startDay) {
    const { data: cls } = await ctx.admin.from('classes').select('start_date').eq('id', classId).single()
    startDay = (cls as { start_date: string | null } | null)?.start_date ?? undefined
  }

  const { error } = await ctx.admin.from('class_students').upsert(
    {
      class_id: classId,
      student_id: studentId,
      is_active: true,
      enrolled_at: startDay ? dayToIso(startDay) : new Date().toISOString(),
      // Mendaftar ulang siswa yang pernah keluar membuka lagi rentangnya.
      unenrolled_at: null,
    },
    { onConflict: 'class_id,student_id' }
  )

  if (error) return { error: error.message }
  await syncPrivateClassDraftInvoices(classId, ctx.admin)
  revalidatePath(`/admin/classes/${classId}`)
  revalidatePath(`/admin/classes/${classId}/edit`)
  return null
}

/**
 * Ubah rentang keanggotaan siswa yang sudah terdaftar. `unenrolledAt` kosong
 * berarti keanggotaannya masih berjalan.
 */
export async function updateEnrollmentWindow(
  classId: string,
  studentId: string,
  enrolledAt: string,
  unenrolledAt: string | null,
): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }
  if (!DAY_RE.test(enrolledAt)) return { error: 'Tanggal mulai tidak valid' }
  if (unenrolledAt && !DAY_RE.test(unenrolledAt)) return { error: 'Tanggal berhenti tidak valid' }
  if (unenrolledAt && unenrolledAt < enrolledAt) {
    return { error: 'Tanggal berhenti tidak boleh mendahului tanggal mulai' }
  }

  const { error } = await ctx.admin
    .from('class_students')
    .update({
      enrolled_at: dayToIso(enrolledAt),
      unenrolled_at: unenrolledAt ? dayToIso(unenrolledAt) : null,
    })
    .eq('class_id', classId)
    .eq('student_id', studentId)

  if (error) return { error: error.message }
  await syncPrivateClassDraftInvoices(classId, ctx.admin)
  revalidatePath(`/admin/classes/${classId}`)
  revalidatePath(`/admin/classes/${classId}/edit`)
  return null
}

/**
 * Tanggal libur dalam rentang kelas, sebagai kunci `YYYY-MM-DD`.
 *
 * Semua jenis libur ikut — nasional, cuti bersama, maupun libur bimbel —
 * karena halaman Kalender Libur pun memperlakukan ketiganya sama saat mencari
 * sesi yang bentrok. Kalau bimbel memang ingin tetap mengajar di salah satu
 * tanggal itu, sesinya ditambahkan manual; itu jauh lebih jarang daripada
 * membatalkan satu per satu sesi yang tidak seharusnya lahir.
 *
 * Kegagalannya sengaja tidak menggagalkan penyimpanan kelas: migrasi di proyek
 * ini dijalankan manual, jadi tabelnya bisa saja belum ada di satu lingkungan.
 * Yang hilang paling banter perlindungan hari libur, bukan jadwalnya.
 */
async function fetchHolidayDates(
  admin: SupabaseClient,
  startDate: string,
  endDate: string,
): Promise<Set<string>> {
  const { data, error } = await admin
    .from('holidays')
    .select('holiday_date')
    .gte('holiday_date', startDate)
    .lte('holiday_date', endDate)
  if (error) return new Set()
  return new Set((data ?? []).map((h: { holiday_date: string }) => h.holiday_date))
}

function generateSessionsFromSlots(
  slots: { subjectIds: string[]; tutorIds: string[]; day: number | null; time: string; effectiveFrom?: string | null }[],
  startDate: string,
  endDate: string,
  classId: string,
  durationMinutes: number,
  holidayDates: Set<string> = new Set(),
) {
  const sessions: {
    class_id: string
    tutor_id: string
    subject_id: string | null
    scheduled_at: string
    duration_minutes: number
    status: 'scheduled'
    location: null
    topic: null
  }[] = []

  // Parse date components directly to avoid UTC vs local timezone mismatch
  const [sy, sm, sd] = startDate.split('-').map(Number)
  const [ey, em, ed] = endDate.split('-').map(Number)

  // Use UTC midnight so getUTCDay() returns the correct weekday regardless
  // of the server process's local timezone (e.g. Netlify functions run in
  // UTC, not WIB, so relying on the local Date constructor here would shift
  // weekday matching by up to a day depending on where the code executes).
  const end = new Date(Date.UTC(ey, em - 1, ed))
  const current = new Date(Date.UTC(sy, sm - 1, sd))

  // Counts how many times each slot's weekday has occurred since startDate,
  // so a slot with multiple subjectIds rotates through them (and their
  // paired tutorIds at the same index) in order — occurrence 1 -> index 0,
  // occurrence 2 -> index 1, occurrence 3 -> index 0 again, etc. — e.g.
  // Selasa alternating Bahasa Inggris (Tutor A) / IPAS (Tutor B) week to
  // week while Senin stays fixed on Matematika.
  const occurrenceCounts = new Map<number, number>()

  while (current <= end) {
    const dow = current.getUTCDay() // 0=Sun..6=Sat
    const dayKey = current.toISOString().slice(0, 10)
    // Hari libur tidak melahirkan sesi sama sekali, dan dilewati sebelum
    // rotasi mapel dihitung — pertemuannya memang tidak terjadi, jadi mapel
    // yang seharusnya kebagian hari itu maju ke pertemuan berikutnya alih-alih
    // hangus.
    if (holidayDates.has(dayKey)) {
      current.setUTCDate(current.getUTCDate() + 1)
      continue
    }
    slots.forEach((slot, slotIndex) => {
      if (slot.day === null || slot.day !== dow) return
      // A slot that only takes effect from a given date generates nothing
      // before it — and its rotation starts counting there too, so the first
      // meeting under the new arrangement is the first subject in the list.
      if (slot.effectiveFrom && dayKey < slot.effectiveFrom) return
      const occurrence = occurrenceCounts.get(slotIndex) ?? 0
      occurrenceCounts.set(slotIndex, occurrence + 1)
      const rotationIndex = slot.subjectIds.length > 0 ? occurrence % slot.subjectIds.length : 0
      const subjectId = slot.subjectIds.length > 0 ? slot.subjectIds[rotationIndex] : null
      const tutorId = slot.tutorIds[rotationIndex] ?? slot.tutorIds[0]

      const [hStr, mStr] = (slot.time || '00:00').split(':')
      const h = Number(hStr)
      const m = Number(mStr ?? 0)
      // Slot times are entered in WIB (Asia/Jakarta, UTC+7, no DST); convert
      // explicitly instead of using the server's local timezone.
      const scheduled = new Date(Date.UTC(
        current.getUTCFullYear(),
        current.getUTCMonth(),
        current.getUTCDate(),
        h - 7, m, 0, 0,
      ))
      sessions.push({
        class_id: classId,
        tutor_id: tutorId,
        subject_id: subjectId,
        scheduled_at: scheduled.toISOString(),
        duration_minutes: durationMinutes,
        status: 'scheduled',
        location: null,
        topic: null,
      })
    })
    current.setUTCDate(current.getUTCDate() + 1)
  }

  return sessions
}

export async function completeClass(classId: string): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return

  // Batalkan semua sesi yang masih terjadwal
  await ctx.admin
    .from('sessions')
    .update({ status: 'cancelled' })
    .eq('class_id', classId)
    .in('status', ['scheduled', 'ongoing'])
  await syncPrivateClassDraftInvoices(classId, ctx.admin)

  await ctx.admin
    .from('classes')
    .update({ status: 'selesai', is_active: false })
    .eq('id', classId)

  revalidatePath(`/admin/classes/${classId}`)
  revalidatePath('/admin/classes')
  redirect(`/admin/classes/${classId}`)
}

/**
 * `unenrolledAt` adalah tanggal terakhir siswa ikut kelas (inklusif). Sesi
 * sampai tanggal itu tetap miliknya — presensi dan laporan bulan-bulan
 * sebelumnya tidak ikut hilang saat siswa dikeluarkan.
 */
export async function unenrollStudent(
  classId: string,
  studentId: string,
  unenrolledAt?: string,
): Promise<ActionState> {
  const ctx = await verifyAdmin()
  if (!ctx) return { error: 'Tidak diizinkan' }
  if (unenrolledAt && !DAY_RE.test(unenrolledAt)) return { error: 'Tanggal berhenti tidak valid' }

  const lastDay = unenrolledAt ?? new Date().toISOString().slice(0, 10)

  const { data: existing } = await ctx.admin
    .from('class_students')
    .select('enrolled_at')
    .eq('class_id', classId)
    .eq('student_id', studentId)
    .maybeSingle() as { data: { enrolled_at: string } | null }

  if (existing && lastDay < existing.enrolled_at.slice(0, 10)) {
    return { error: 'Tanggal berhenti tidak boleh mendahului tanggal mulai' }
  }

  const { error } = await ctx.admin
    .from('class_students')
    .update({ is_active: false, unenrolled_at: dayToIso(lastDay) })
    .eq('class_id', classId)
    .eq('student_id', studentId)

  if (error) return { error: error.message }
  await syncPrivateClassDraftInvoices(classId, ctx.admin)
  revalidatePath(`/admin/classes/${classId}`)
  revalidatePath(`/admin/classes/${classId}/edit`)
  // Halaman siswanya ikut, karena aksi ini juga dipanggil dari sana lewat
  // dialog "Nonaktifkan Siswa" (StudentStatusButton). Tanpa baris ini kelas
  // yang baru dilepas masih terpampang sebagai "Kelas Aktif" di halaman tempat
  // tombolnya ditekan — konvensi yang sama dengan setStudentIsActive().
  revalidatePath(`/admin/siswa/${studentId}`)
  revalidatePath('/admin/siswa')
  return null
}
