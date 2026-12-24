import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUser } from '@/lib/supabase/get-user'
import Link from 'next/link'
import MetricCard from '@/components/dashboard/MetricCard'
import ClassFilters from '@/components/tutor/ClassFilters'
import TeachingScheduleFilters from '@/components/tutor/TeachingScheduleFilters'
import type { SessionCounts } from '@/components/sessions/SessionStatusChips'
import { getSessionDisplayStatus } from '@/lib/session-status'
import { sudahDibayar, type PayslipPaidRow } from '@/lib/payslip-bayar'
import { getSessionCompletionStatus } from '@/lib/actions/session-completion'
import { splitClassName, splitClassPrefix } from '@/lib/format-class-name'
import { sesiBermateriKurikulum } from '@/lib/materi-sesi'
import { sesiMilikTutor } from '@/lib/sesi-tutor'
import { semuaHalaman } from '@/lib/curriculum-topics-semua'

type ClassRow = {
  id: string
  name: string
  level: string | null
  is_active: boolean
  class_type: string | null
  status: string
  start_date: string | null
  end_date: string | null
}

type CountRow = [{ count: number }]

type TeachingSessionRow = {
  id: string
  class_id: string
  scheduled_at: string
  duration_minutes: number
  location: string | null
  status: string
  topic: string | null
  payroll_status: string
  curriculum_topic_id: string | null
  selected_cp_ids: string[] | null
  classes: { name: string; level: string | null } | null
  subjects: { name: string } | null
  materials: CountRow
  assessments: CountRow
  attendances: CountRow
  performance_notes: CountRow
}

const PAYROLL_BADGE: Record<string, { label: string; cls: string }> = {
  unavailable: { label: 'Belum Tersedia', cls: 'bg-gray-100 text-gray-500' },
  incomplete: { label: 'Belum Lengkap', cls: 'bg-orange-100 text-orange-700' },
  pending: { label: 'Menunggu Review', cls: 'bg-yellow-100 text-yellow-700' },
  approved: { label: 'Disetujui', cls: 'bg-green-100 text-green-700' },
  rejected: { label: 'Ditolak', cls: 'bg-red-100 text-red-700' },
  paid: { label: 'Dibayar', cls: 'bg-blue-100 text-blue-700' },
}

const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

const TEACHING_PAGE_SIZE = 10

export default async function TutorClassesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; type?: string; q?: string; range?: string; from?: string; to?: string; page?: string; compliance?: string; sessionStatus?: string; payrollStatus?: string }>
}) {
  const {
    status: statusFilter = '', type: typeFilter = '', q = '',
    range: teachingRange = '', from: teachingFrom = '', to: teachingTo = '',
    page: pageParam = '1', compliance: teachingCompliance = '', sessionStatus: sessionStatusFilter = '',
    payrollStatus: payrollStatusFilter = '',
  } = await searchParams
  const user = await getUser()
  if (!user) return null
  const admin = createAdminClient()

  const now = new Date()
  let rangeStart: Date | null = null
  let rangeEnd: Date | null = null

  if (teachingRange === 'upcoming') {
    rangeStart = now
  } else if (teachingRange === 'past') {
    rangeEnd = now
  } else if (teachingRange === 'custom' && teachingFrom && teachingTo) {
    rangeStart = new Date(`${teachingFrom}T00:00:00`)
    rangeEnd = new Date(`${teachingTo}T23:59:59`)
  }
  // Default (no range): show all sessions, no date bound

  const page = Math.max(1, parseInt(pageParam) || 1)

  const sessionFields = `
    id, class_id, scheduled_at, duration_minutes, location, status, topic, payroll_status,
    curriculum_topic_id, selected_cp_ids,
    classes(name, level),
    subjects(name),
    materials(count),
    assessments(count),
    attendances(count),
    performance_notes(count)
  `

  let teachingQuery = admin
    .from('sessions')
    .select(sessionFields)
    .eq('tutor_id', user.id)
    .order('scheduled_at', { ascending: teachingRange !== 'past' })

  if (rangeStart) teachingQuery = teachingQuery.gte('scheduled_at', rangeStart.toISOString())
  if (rangeEnd) teachingQuery = teachingQuery.lte('scheduled_at', rangeEnd.toISOString())

  const classFields = 'id, name, level, is_active, class_type, status, start_date, end_date'

  // Batch 1: everything that only depends on user.id / searchParams — no
  // dependency on each other, so fetch them all at once instead of serially.
  const [
    { data: ownSessions },
    { data: pendingSwapRequests },
    { data: ownedClassesRaw },
    { data: paidPayslips },
    // Classes where this tutor is officially assigned to teach a subject via
    // class_slots but isn't classes.tutor_id (co-tutors on multi-subject
    // classes, e.g. one tutor for Bahasa Indonesia, another for Matematika —
    // classes.tutor_id is just whichever slot was entered first).
    { data: assignedSlots },
  ] = await Promise.all([
    teachingQuery.limit(500) as unknown as Promise<{ data: TeachingSessionRow[] | null }>,
    // Sessions this tutor has agreed to take over but admin hasn't approved yet —
    // still surfaced here (as "Menunggu Verifikasi Admin") so the tutor can track them.
    admin
      .from('session_change_requests')
      .select('session_id')
      .eq('new_tutor_id', user.id)
      .eq('request_type', 'change_tutor')
      .eq('status', 'pending')
      .eq('new_tutor_confirmed', true) as unknown as Promise<{ data: { session_id: string }[] | null }>,
    admin
      .from('classes')
      .select(classFields)
      .eq('tutor_id', user.id)
      .order('name') as unknown as Promise<{ data: ClassRow[] | null }>,
    // A session counts as "Dibayar" once it's part of a payslip the admin has
    // marked paid — payroll_status alone only reflects admin approval, not payout.
    //
    // Disaring lewat sudahDibayar, bukan status: slip yang sudah dibayar lalu
    // dikirim berstatus 'sent', dan kalau itu terlewat gaji yang sudah cair
    // terbaca "belum dibayar" di layar tutornya.
    admin
      .from('payslips')
      .select('line_items, status, paid_at')
      .eq('tutor_id', user.id)
      .neq('status', 'draft') as unknown as Promise<{ data: PayslipPaidRow[] | null }>,
    admin
      .from('class_slots')
      .select('class_id')
      .contains('tutor_ids', [user.id]) as unknown as Promise<{ data: { class_id: string }[] | null }>,
  ])

  const ownedClasses = ownedClassesRaw ?? []
  const ownedClassIds = new Set(ownedClasses.map(c => c.id))
  const assignedClassIds = [...new Set((assignedSlots ?? []).map(s => s.class_id))]
    .filter(id => !ownedClassIds.has(id))

  const { data: assignedClassesRaw } = assignedClassIds.length > 0
    ? await admin.from('classes').select(classFields).in('id', assignedClassIds) as unknown as { data: ClassRow[] | null }
    : { data: [] as ClassRow[] }

  const pendingSwapSessionIds = (pendingSwapRequests ?? []).map(r => r.session_id)
  const ownSessionIds = new Set((ownSessions ?? []).map(s => s.id))
  const newSwapIds = pendingSwapSessionIds.filter(id => !ownSessionIds.has(id))
  const paidSessionIds = new Set(
    (paidPayslips ?? []).filter(sudahDibayar).flatMap(p => (p.line_items ?? []).map(li => li.sessionId))
  )

  const mainClasses = [...ownedClasses, ...(assignedClassesRaw ?? [])]
  const mainClassIds = new Set(mainClasses.map(c => c.id))

  // A session is a "Pengganti" session when it belongs to a class this tutor
  // doesn't own as main tutor — covers both approved swaps and classes where
  // they were assigned as a session-level substitute from the start. Those
  // classes aren't listed in segmen Kelas (see allClasses below) — the tutor
  // reaches class context (roster, session history) via this session instead.
  function isSwappedSession(session: { class_id: string }): boolean {
    return !mainClassIds.has(session.class_id)
  }

  // Batch 2: depends on batch 1's results.
  let swapQuery = admin.from('sessions').select(sessionFields).in('id', newSwapIds.length > 0 ? newSwapIds : [''])
  if (rangeStart) swapQuery = swapQuery.gte('scheduled_at', rangeStart.toISOString())
  if (rangeEnd) swapQuery = swapQuery.lte('scheduled_at', rangeEnd.toISOString())

  const { data: pendingSwapSessionsRaw } = newSwapIds.length > 0
    ? await (swapQuery as unknown as Promise<{ data: TeachingSessionRow[] | null }>)
    : { data: [] as TeachingSessionRow[] }
  const pendingSwapSessions = pendingSwapSessionsRaw ?? []

  const teachingSessionsRaw = [...(ownSessions ?? []), ...pendingSwapSessions].sort((a, b) =>
    teachingRange === 'past'
      ? b.scheduled_at.localeCompare(a.scheduled_at)
      : a.scheduled_at.localeCompare(b.scheduled_at)
  )

  const teachingSessionIds = teachingSessionsRaw.map(s => s.id)

  // Segmen Kelas only lists classes this tutor owns as main tutor — classes
  // where they're only a session-level substitute don't count toward the
  // Grup/Privat counters or show up as a row here.
  const allClasses: ClassRow[] = mainClasses
  const classIds = allClasses.map(c => c.id)

  type StudentCountRow = { class_id: string; profiles: { nickname: string | null; full_name: string } | null }
  type SessionRow = { class_id: string; subject_id: string | null; tutor_id: string; status: string }
  type SlotRow = { class_id: string; day_of_week: number | null; subject_ids: string[] }

  // Batch 3: depends on teachingSessionIds/classIds from batches 1-2, but
  // none of these queries depend on each other — one round trip for all.
  const [
    { data: teachingGradedData },
    { data: pendingRequestsRaw },
    { data: students },
    { data: sesiKelas },
    { data: slotsData },
    { data: tutorSlotsData },
    { data: subjectsData },
  ] = await Promise.all([
    teachingSessionIds.length > 0
      ? admin
          .from('assessments')
          .select('session_id, assessment_results(count)')
          .in('session_id', teachingSessionIds) as unknown as Promise<{
            data: { session_id: string; assessment_results: CountRow }[] | null
          }>
      : Promise.resolve({ data: null as { session_id: string; assessment_results: CountRow }[] | null }),
    teachingSessionIds.length > 0
      ? admin
          .from('session_change_requests')
          .select('session_id')
          .in('session_id', teachingSessionIds)
          .eq('status', 'pending') as unknown as Promise<{ data: { session_id: string }[] | null }>
      : Promise.resolve({ data: [] as { session_id: string }[] }),
    classIds.length > 0
      ? admin
          .from('class_students')
          .select('class_id, profiles!student_id(nickname, full_name)')
          .in('class_id', classIds)
          .eq('is_active', true) as unknown as Promise<{ data: StudentCountRow[] | null }>
      : Promise.resolve({ data: [] as StudentCountRow[] }),
    classIds.length > 0
      ? semuaHalaman((dari, sampai) => admin
          .from('sessions')
          .select('class_id, subject_id, tutor_id, status')
          .in('class_id', classIds)
          .neq('status', 'cancelled')
          .order('id')
          .range(dari, sampai)) as unknown as Promise<{ data: SessionRow[] | null }>
      : Promise.resolve({ data: [] as SessionRow[] }),
    classIds.length > 0
      ? admin
          .from('class_slots')
          .select('class_id, day_of_week, subject_ids')
          .in('class_id', classIds)
          .order('slot_index', { ascending: true }) as unknown as Promise<{ data: SlotRow[] | null }>
      : Promise.resolve({ data: [] as SlotRow[] }),
    classIds.length > 0
      ? admin
          .from('class_slots')
          .select('class_id, day_of_week, subject_ids')
          .in('class_id', classIds)
          .contains('tutor_ids', [user.id]) as unknown as Promise<{ data: SlotRow[] | null }>
      : Promise.resolve({ data: [] as SlotRow[] }),
    classIds.length > 0
      ? admin
          .from('subjects')
          .select('id, name') as unknown as Promise<{ data: { id: string; name: string }[] | null }>
      : Promise.resolve({ data: [] as { id: string; name: string }[] }),
  ])

  const teachingGradedSessionIds = new Set(
    (teachingGradedData ?? [])
      .filter(a => (a.assessment_results[0]?.count ?? 0) > 0)
      .map(a => a.session_id)
  )

  // Materi kurikulum tidak pernah menjadi baris `materials` — topik yang sudah
  // bermateri justru MENGUNCI kolom lampiran tutor. Menghitung lampiran saja di
  // sini menandai sesi itu belum lengkap sampai kapan pun, dan berselisih dengan
  // halaman sesinya sendiri yang sudah menghitungnya.
  const sesiBermateri = await sesiBermateriKurikulum(admin, teachingSessionsRaw)

  function getTeachingCounts(session: TeachingSessionRow): SessionCounts {
    return {
      topic: session.topic,
      hasMaterials: (session.materials[0]?.count ?? 0) > 0 || sesiBermateri.has(session.id),
      hasAssessments: (session.assessments[0]?.count ?? 0) > 0,
      hasAttendance: (session.attendances[0]?.count ?? 0) > 0,
      hasNotes: (session.performance_notes[0]?.count ?? 0) > 0,
      hasGradedAssessments: teachingGradedSessionIds.has(session.id),
    }
  }

  function isTeachingSessionComplete(session: TeachingSessionRow): boolean {
    if (session.status === 'cancelled') return true
    const counts = getTeachingCounts(session)
    const hasTopic = !!counts.topic
    const baseComplete = hasTopic && counts.hasMaterials && counts.hasGradedAssessments
    if (session.status !== 'completed') return baseComplete
    return baseComplete && counts.hasAttendance && counts.hasNotes
  }

  const pendingRequestSessionIds = new Set((pendingRequestsRaw ?? []).map(r => r.session_id))

  let teachingSessionsFiltered = teachingSessionsRaw ?? []
  if (teachingCompliance === 'complete') {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(isTeachingSessionComplete)
  } else if (teachingCompliance === 'incomplete') {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(s => !isTeachingSessionComplete(s))
  }
  if (sessionStatusFilter === 'on_schedule') {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(s => s.status !== 'cancelled' && !pendingRequestSessionIds.has(s.id))
  } else if (sessionStatusFilter === 'awaiting_admin') {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(s => s.status !== 'cancelled' && pendingRequestSessionIds.has(s.id))
  } else if (sessionStatusFilter === 'cancelled') {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(s => s.status === 'cancelled')
  }
  if (payrollStatusFilter === 'unavailable') {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(s => s.status !== 'completed')
  } else if (payrollStatusFilter === 'paid') {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(
      s => s.status === 'completed' && s.payroll_status === 'approved' && paidSessionIds.has(s.id)
    )
  } else if (payrollStatusFilter === 'approved') {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(
      s => s.status === 'completed' && s.payroll_status === 'approved' && !paidSessionIds.has(s.id)
    )
  } else if (payrollStatusFilter) {
    teachingSessionsFiltered = teachingSessionsFiltered.filter(
      s => s.status === 'completed' && s.payroll_status === payrollStatusFilter
    )
  }

  const teachingTotalCount = teachingSessionsFiltered.length
  const teachingTotalPages = Math.max(1, Math.ceil(teachingTotalCount / TEACHING_PAGE_SIZE))
  const teachingSessions = teachingSessionsFiltered.slice((page - 1) * TEACHING_PAGE_SIZE, page * TEACHING_PAGE_SIZE)

  // Re-verify completeness for pending-review sessions — payroll_status alone
  // can be stale if data changed after the session was auto-completed.
  const pendingReviewIds = teachingSessions.filter(s => s.status === 'completed' && s.payroll_status === 'pending').map(s => s.id)
  const pendingReviewChecks = await Promise.all(pendingReviewIds.map(id => getSessionCompletionStatus(id)))
  const stillCompleteMap = new Map(pendingReviewIds.map((id, i) => [id, pendingReviewChecks[i]?.canComplete ?? false]))

  const studentCounts = students ?? []
  const slots: SlotRow[] = slotsData ?? []
  const tutorSlots: SlotRow[] = tutorSlotsData ?? []
  const subjects = subjectsData ?? []

  const studentNamesByClass = new Map<string, string[]>()
  for (const s of studentCounts) {
    const label = s.profiles?.nickname || s.profiles?.full_name
    if (label) {
      const arr = studentNamesByClass.get(s.class_id) ?? []
      arr.push(label)
      studentNamesByClass.set(s.class_id, arr)
    }
  }

  // Kemajuan dihitung dari sesi yang benar-benar dijadwalkan, bukan perkiraan
  // slot per minggu x jumlah minggu. Aturannya sama dengan halaman detail
  // kelas (`sesiMilikTutor`), tanpa sesi yang dibatalkan.
  const mapelTutorPerKelas = new Map<string, Set<string>>()
  for (const slot of tutorSlots) {
    const mapel = mapelTutorPerKelas.get(slot.class_id) ?? new Set<string>()
    for (const id of slot.subject_ids ?? []) mapel.add(id)
    mapelTutorPerKelas.set(slot.class_id, mapel)
  }
  const kemajuanPerKelas = new Map<string, { completed: number; target: number }>()
  for (const s of sesiKelas ?? []) {
    if (!sesiMilikTutor(s, mapelTutorPerKelas.get(s.class_id), user.id)) continue
    const k = kemajuanPerKelas.get(s.class_id) ?? { completed: 0, target: 0 }
    k.target += 1
    if (s.status === 'completed') k.completed += 1
    kemajuanPerKelas.set(s.class_id, k)
  }

  const subjectNameMap = new Map(subjects.map(s => [s.id, s.name]))
  const jadwalMap = new Map<string, { day: string; subject: string }[]>()
  for (const slot of slots) {
    if (slot.day_of_week == null) continue
    const dayLabel = DAYS[slot.day_of_week] ?? ''
    const subjectLabel = (slot.subject_ids ?? []).map(id => subjectNameMap.get(id)).filter(Boolean).join(', ') || '—'
    const existing = jadwalMap.get(slot.class_id) ?? []
    existing.push({ day: dayLabel, subject: subjectLabel })
    jadwalMap.set(slot.class_id, existing)
  }

  function getProgress(cls: ClassRow): { completed: number; target: number | null; pct: number | null } {
    const k = kemajuanPerKelas.get(cls.id)
    if (!k) return { completed: 0, target: null, pct: null }
    return { ...k, pct: Math.round((k.completed / k.target) * 100) }
  }

  let filtered = allClasses
  if (q) {
    const lq = q.toLowerCase()
    filtered = filtered.filter(c => c.name.toLowerCase().includes(lq))
  }
  if (statusFilter) filtered = filtered.filter(c => c.status === statusFilter)
  if (typeFilter === 'group') filtered = filtered.filter(c => c.class_type === 'group')
  else if (typeFilter === 'private') filtered = filtered.filter(c => c.class_type === 'private')

  const regularCount = allClasses.filter(c => c.class_type === 'group').length
  const privateCount = allClasses.filter(c => c.class_type === 'private').length
  const completedSessionsCount = teachingSessionsRaw.filter(s => s.status === 'completed').length
  const hasFilter = !!(q || statusFilter || typeFilter)
  const tableTitle = hasFilter
    ? `Menampilkan ${filtered.length} dari ${allClasses.length} kelas`
    : `${allClasses.length} Kelas`

  function teachingPageUrl(targetPage: number) {
    const params: Record<string, string> = {
      ...(q ? { q } : {}),
      ...(statusFilter ? { status: statusFilter } : {}),
      ...(typeFilter ? { type: typeFilter } : {}),
      ...(teachingRange ? { range: teachingRange } : {}),
      ...(teachingFrom ? { from: teachingFrom } : {}),
      ...(teachingTo ? { to: teachingTo } : {}),
      ...(teachingCompliance ? { compliance: teachingCompliance } : {}),
      ...(sessionStatusFilter ? { sessionStatus: sessionStatusFilter } : {}),
      ...(payrollStatusFilter ? { payrollStatus: payrollStatusFilter } : {}),
      ...(targetPage > 1 ? { page: String(targetPage) } : {}),
    }
    const qs = new URLSearchParams(params).toString()
    return qs ? `/tutor/classes?${qs}` : '/tutor/classes'
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Sesi Kelas</h1>
          <p className="text-sm text-gray-500 mt-1">Daftar kelas yang kamu ampu.</p>
        </div>
        <Link
          href="/tutor/schedule"
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-blue-50/50 transition-colors shrink-0"
        >
          <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Kalender
        </Link>
      </div>

      {(allClasses.length > 0 || completedSessionsCount > 0) && (
        <div className="grid grid-cols-3 gap-3">
          <MetricCard label="Grup" value={regularCount} />
          <MetricCard label="Privat" value={privateCount} />
          <MetricCard label="Sesi Selesai" value={completedSessionsCount} />
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="px-5 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{tableTitle}</h2>
          {allClasses.length > 0 && (
            <ClassFilters
              q={q}
              type={typeFilter}
              status={statusFilter}
            />
          )}
        </div>

        {allClasses.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-10 px-5">
            Kamu belum ditugaskan ke kelas manapun.
          </p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-10 px-5">
            Tidak ada kelas yang sesuai filter.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-t border-gray-100 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  <th className="pl-5 pr-4 py-3 text-left">Nama Kelas</th>
                  <th className="px-4 py-3 text-left">Siswa</th>
                  <th className="px-4 py-3 text-left hidden md:table-cell">Jadwal</th>
                  <th className="px-4 py-3 text-left hidden sm:table-cell">Sesi</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(cls => {
                  const studentNames = studentNamesByClass.get(cls.id) ?? []
                  const progress = getProgress(cls)
                  const { prefix, rest } = splitClassPrefix(cls.name)

                  return (
                    <tr key={cls.id} className="hover:bg-gray-50 transition-colors cursor-pointer">
                      <td className="pl-5 pr-4 py-3">
                        <Link href={`/tutor/classes/${cls.id}`} className="block">
                          {prefix ? (
                            <>
                              <p className="font-semibold text-gray-900">{prefix}</p>
                              {rest && <p className="text-xs text-gray-400 mt-0.5">{rest}</p>}
                            </>
                          ) : (
                            <p className="font-medium text-gray-900">{cls.name}</p>
                          )}
                        </Link>
                      </td>

                      <td className="px-4 py-3">
                        <Link href={`/tutor/classes/${cls.id}`} className="block text-gray-700">
                          {studentNames.length === 0 ? (
                            <span className="text-gray-400">—</span>
                          ) : (
                            studentNames.join(', ')
                          )}
                        </Link>
                      </td>

                      <td className="px-4 py-3 hidden md:table-cell">
                        <Link href={`/tutor/classes/${cls.id}`} className="block">
                          {(jadwalMap.get(cls.id) ?? []).length === 0 ? (
                            <span className="text-sm text-gray-400">—</span>
                          ) : (
                            (jadwalMap.get(cls.id) ?? []).slice(0, 3).map((j, i) => (
                              <span key={i} className="block text-sm text-gray-600 leading-snug">
                                <span className="font-medium text-gray-700">{j.day}:</span> {j.subject}
                              </span>
                            ))
                          )}
                        </Link>
                      </td>

                      <td className="px-4 py-3 hidden sm:table-cell">
                        <Link href={`/tutor/classes/${cls.id}`} className="block space-y-1.5">
                          {progress.target !== null && progress.pct !== null ? (
                            <div className="w-36">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-gray-600">{progress.completed}/{progress.target} sesi</span>
                                <span className={`text-sm font-semibold ${
                                  progress.pct >= 100 ? 'text-green-600' : 'text-blue-600'
                                }`}>{progress.pct}%</span>
                              </div>
                              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    progress.pct >= 100 ? 'bg-green-500' : 'bg-blue-500'
                                  }`}
                                  style={{ width: `${progress.pct}%` }}
                                />
                              </div>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-600">{progress.completed} sesi selesai</span>
                          )}
                        </Link>
                      </td>

                      <td className="px-4 py-3">
                        <Link href={`/tutor/classes/${cls.id}`} className="block">
                          <span className={`inline-flex text-sm font-medium px-2 py-0.5 rounded-full ${
                            cls.status === 'selesai' ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-700'
                          }`}>
                            {cls.status === 'selesai' ? 'Selesai' : 'Aktif'}
                          </span>
                        </Link>
                      </td>

                      <td className="px-4 py-3 text-right">
                        <Link href={`/tutor/classes/${cls.id}`} className="inline-block">
                          <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="px-5 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Informasi Sesi</h2>
          <TeachingScheduleFilters
            range={teachingRange}
            from={teachingFrom}
            to={teachingTo}
            compliance={teachingCompliance}
            sessionStatus={sessionStatusFilter}
            payrollStatus={payrollStatusFilter}
          />
        </div>

        {!teachingSessions || teachingSessions.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-10 px-5">
            Tidak ada sesi ditemukan.
          </p>
        ) : (
          <div className="px-5 pb-5 space-y-2">
            {teachingSessions.map(session => {
              const date = new Date(session.scheduled_at)
              const isComplete = isTeachingSessionComplete(session)
              const displayStatus = getSessionDisplayStatus(session.status, pendingRequestSessionIds.has(session.id))
              return (
                <Link
                  key={session.id}
                  href={`/tutor/sessions/${session.id}`}
                  className="flex items-stretch rounded-xl ring-1 ring-gray-900/5 px-5 py-4 hover:bg-blue-50/50 transition-colors"
                >
                  <div className="text-center w-12 shrink-0 flex flex-col justify-center">
                    <p className="text-xs text-gray-500">
                      {date.toLocaleDateString('id-ID', { month: 'short', timeZone: 'Asia/Jakarta' })}
                    </p>
                    <p className="text-xl font-bold text-gray-900">{date.getDate()}</p>
                    <p className="text-xs text-gray-500">
                      {date.toLocaleDateString('id-ID', { weekday: 'short', timeZone: 'Asia/Jakarta' })}
                    </p>
                  </div>

                  <div className="w-px bg-gray-100 mx-4 shrink-0" />

                  <div className="min-w-0 flex-1 flex flex-col justify-center">
                    {(() => {
                      const { semesterLabel, title } = splitClassName(session.classes?.name ?? 'Kelas')
                      return (
                        <>
                          {semesterLabel && (
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{semesterLabel}</p>
                          )}
                          <p className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                            {title}
                            {isSwappedSession(session) && (
                              <span className="text-xs font-medium text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
                                Pengganti
                              </span>
                            )}
                          </p>
                        </>
                      )
                    })()}
                    <p className="text-xs text-gray-500 mt-1">
                      {date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' })}
                      {session.subjects?.name ? ` • ${session.subjects.name}` : ''}
                      {session.location ? ` • ${session.location}` : ''}
                      {session.topic ? ` • ${session.topic}` : ''}
                    </p>
                  </div>

                  <div className="w-px bg-gray-100 mx-4 shrink-0" />

                  <div className="w-32 shrink-0 flex flex-col items-start justify-center px-1">
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Jadwal</p>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${displayStatus.color}`}>
                      {displayStatus.label}
                    </span>
                  </div>

                  <div className="w-px bg-gray-100 mx-4 shrink-0" />

                  <div className="w-32 shrink-0 flex flex-col items-start justify-center px-1">
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Kelengkapan</p>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${
                      isComplete ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {isComplete ? 'Lengkap' : 'Belum Lengkap'}
                    </span>
                  </div>

                  {(() => {
                    const key = session.status !== 'completed'
                      ? 'unavailable'
                      : session.payroll_status === 'pending' && stillCompleteMap.get(session.id) === false
                      ? 'incomplete'
                      : session.payroll_status === 'approved' && paidSessionIds.has(session.id)
                      ? 'paid'
                      : session.payroll_status
                    const badge = PAYROLL_BADGE[key] ?? PAYROLL_BADGE.pending
                    return (
                      <>
                        <div className="w-px bg-gray-100 mx-4 shrink-0" />
                        <div className="w-32 shrink-0 flex flex-col items-start justify-center px-1">
                          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Payroll</p>
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${badge.cls}`}>
                            {badge.label}
                          </span>
                        </div>
                      </>
                    )
                  })()}

                  <div className="shrink-0 flex items-center pl-4">
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {teachingTotalPages > 1 && (
          <div className="flex items-center justify-between px-5 pb-5 pt-1">
            <p className="text-sm text-gray-500">Halaman {page} dari {teachingTotalPages}</p>
            <div className="flex gap-2">
              <Link
                href={teachingPageUrl(page - 1)}
                aria-disabled={page <= 1}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                  page <= 1
                    ? 'border-gray-100 text-gray-300 pointer-events-none'
                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Sebelumnya
              </Link>
              <Link
                href={teachingPageUrl(page + 1)}
                aria-disabled={page >= teachingTotalPages}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                  page >= teachingTotalPages
                    ? 'border-gray-100 text-gray-300 pointer-events-none'
                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Berikutnya
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
