import { wajibAdmin } from '@/lib/wajib-admin'
import { createAdminClient } from '@/lib/supabase/server-admin'
import Link from 'next/link'
import SessionCalendar from '@/components/sessions/SessionCalendar'
import { getTutorGroupsForDate, buildDailyMessageText, buildWhatsappShareUrl, formatDateLabel, todayWib } from '@/lib/daily-message'

export default async function SessionsPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string; month?: string }>
}) {
  await wajibAdmin()
  const params = await searchParams
  const now = new Date()
  const year  = params.year  ? parseInt(params.year)  : now.getFullYear()
  const month = params.month ? parseInt(params.month) : now.getMonth() // 0-indexed

  const startOfMonth = new Date(year, month, 1).toISOString()
  const endOfMonth   = new Date(year, month + 1, 0, 23, 59, 59).toISOString()

  const admin = createAdminClient()
  const { data: sessions } = await admin
    .from('sessions')
    .select('id, scheduled_at, status, classes(id, name), profiles!tutor_id(full_name)')
    .gte('scheduled_at', startOfMonth)
    .lte('scheduled_at', endOfMonth)
    .order('scheduled_at', { ascending: true }) as unknown as {
      data: {
        id: string
        scheduled_at: string
        status: string
        classes: { id: string; name: string } | null
        profiles: { full_name: string } | null
      }[] | null
    }

  const sessionIds = (sessions ?? []).map(s => s.id)
  const { data: pendingRequests } = sessionIds.length > 0
    ? await admin
        .from('session_change_requests')
        .select('session_id')
        .in('session_id', sessionIds)
        .eq('status', 'pending') as unknown as { data: { session_id: string }[] | null }
    : { data: [] as { session_id: string }[] }
  const pendingSessionIds = new Set((pendingRequests ?? []).map(r => r.session_id))

  const today = todayWib()
  const todayGroups = await getTutorGroupsForDate(admin, today)
  const todayMessage = buildDailyMessageText(formatDateLabel(today), todayGroups)
  const whatsappHref = buildWhatsappShareUrl(todayMessage)

  const events = (sessions ?? []).map(s => ({
    id: s.id,
    scheduled_at: s.scheduled_at,
    status: s.status,
    classId: s.classes?.id ?? null,
    className: s.classes?.name ?? 'Kelas',
    tutorName: s.profiles?.full_name ?? null,
    hasPendingChangeRequest: pendingSessionIds.has(s.id),
  }))

  return (
    <div>
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/admin/classes" className="hover:text-blue-600">Kelas</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Kalender Sesi</span>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Kalender Sesi</h1>
        <div className="flex items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-4 4v-4z" />
            </svg>
            Pesan Jadwal Harian
          </a>
          <Link
            href="/admin/sessions/new"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Buat Sesi
          </Link>
        </div>
      </div>

      <SessionCalendar sessions={events} year={year} month={month} />
    </div>
  )
}
