'use client'

import Link from 'next/link'
import { useState, useTransition } from 'react'
import {
  createSessionChangeRequest,
  withdrawSessionChangeRequest,
  type SessionRequestType,
} from '@/lib/actions/tutor/session-requests'

type PendingRequest = {
  id: string
  request_type: SessionRequestType
  reason: string
  new_scheduled_at: string | null
  new_tutor_id: string | null
  new_tutor_name: string | null
  new_tutor_confirmed: boolean | null
  new_subject_id: string | null
  new_subject_name: string | null
}

const REQUEST_LABEL: Record<SessionRequestType, string> = {
  cancel: 'Pembatalan Sesi',
  reschedule: 'Reschedule Sesi',
  change_tutor: 'Ganti Tutor',
  change_subject: 'Ganti Mapel',
}

export default function SessionChangeRequestPanel({
  sessionId,
  classId,
  existingRequest,
  tutors,
  subjects = [],
  currentTutorName,
  currentSubjectName,
  allowSubjectChange = false,
  isPast = false,
}: {
  sessionId: string
  classId: string
  existingRequest: PendingRequest | null
  tutors: { id: string; full_name: string }[]
  subjects?: { id: string; name: string }[]
  currentTutorName: string | null
  currentSubjectName?: string | null
  allowSubjectChange?: boolean
  isPast?: boolean
}) {
  const [mode, setMode] = useState<SessionRequestType | null>(null)
  const [reason, setReason] = useState('')
  const [newScheduledAt, setNewScheduledAt] = useState('')
  const [newTutorId, setNewTutorId] = useState('')
  const [newSubjectId, setNewSubjectId] = useState('')
  const [error, setError] = useState('')
  const [pending, startTransition] = useTransition()

  if (isPast && !existingRequest) return null

  function reset() {
    setMode(null)
    setReason('')
    setNewScheduledAt('')
    setNewTutorId('')
    setNewSubjectId('')
    setError('')
  }

  function submit() {
    if (!mode) return
    setError('')
    startTransition(async () => {
      const result = await createSessionChangeRequest(sessionId, mode, reason, {
        newScheduledAt: newScheduledAt ? new Date(newScheduledAt).toISOString() : undefined,
        newTutorId: newTutorId || undefined,
        newSubjectId: newSubjectId || undefined,
      })
      if (result.error) setError(result.error)
      else reset()
    })
  }

  function withdraw() {
    if (!existingRequest) return
    startTransition(() => { void withdrawSessionChangeRequest(existingRequest.id, sessionId) })
  }

  const isAcceptedSwap = existingRequest?.request_type === 'change_tutor' && existingRequest.new_tutor_confirmed === true

  if (existingRequest && isAcceptedSwap) {
    return (
      <div className="bg-white rounded-xl shadow ring-1 ring-gray-900/5 p-5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Pengajuan Perubahan
        </p>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 space-y-2">
          <p className="text-sm font-medium text-yellow-800">
            Pergantian tutor disetujui, saat ini sedang menunggu verifikasi dari admin.
          </p>
          <div className="bg-white/70 border border-yellow-200/70 rounded-lg px-3 py-2">
            <p className="text-xs text-gray-600">
              Dari: {currentTutorName ?? '—'} → Ke: {existingRequest.new_tutor_name ?? '—'}
            </p>
          </div>
        </div>
        <Link
          href={`/tutor/classes/${classId}?previewSwap=${existingRequest.id}`}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800 mt-3"
        >
          Lihat detail & riwayat kelas ini
          <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    )
  }

  if (existingRequest) {
    return (
      <div className="bg-white rounded-xl shadow ring-1 ring-gray-900/5 p-5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Pengajuan Perubahan
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-amber-800">{REQUEST_LABEL[existingRequest.request_type]}</span>
            <span className="text-xs font-medium text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
              {existingRequest.request_type === 'change_tutor' && existingRequest.new_tutor_confirmed !== true
                ? 'Menunggu Tutor Pengganti'
                : 'Menunggu Admin'}
            </span>
          </div>
          {existingRequest.request_type === 'reschedule' && existingRequest.new_scheduled_at && (
            <p className="text-xs text-gray-600">
              Ke: {new Date(existingRequest.new_scheduled_at).toLocaleString('id-ID', {
                dateStyle: 'long', timeStyle: 'short',
                timeZone: 'Asia/Jakarta',
              })}
            </p>
          )}
          {existingRequest.request_type === 'change_tutor' && existingRequest.new_tutor_name && (
            <p className="text-xs text-gray-600">
              Dari: {currentTutorName ?? '—'} → Ke: {existingRequest.new_tutor_name}
            </p>
          )}
          {existingRequest.request_type === 'change_subject' && existingRequest.new_subject_name && (
            <p className="text-xs text-gray-600">
              Dari: {currentSubjectName ?? '—'} → Ke: {existingRequest.new_subject_name}
            </p>
          )}
          <p className="text-xs text-gray-600">Alasan: {existingRequest.reason}</p>
        </div>
        <button
          type="button"
          disabled={pending}
          onClick={withdraw}
          className="flex items-center gap-1 mt-3 text-xs text-red-600 hover:underline disabled:opacity-50"
        >
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          {pending ? 'Membatalkan...' : 'Batalkan pengajuan ini'}
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow ring-1 ring-gray-900/5 p-5">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
        Pengajuan Perubahan
      </p>

      {isPast ? (
        <p className="text-xs text-gray-400">
          Jadwal sesi ini sudah lewat — pengajuan perubahan tidak dapat diajukan lagi.
        </p>
      ) : !mode ? (
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setMode('reschedule')}
            className="flex items-center gap-2 text-left text-sm px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <svg className="w-4 h-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0" />
            </svg>
            Ajukan Reschedule
          </button>
          <button
            type="button"
            onClick={() => setMode('change_tutor')}
            className="flex items-center gap-2 text-left text-sm px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <svg className="w-4 h-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4M16 17H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Ajukan Ganti Tutor
          </button>
          {allowSubjectChange && (
            <button
              type="button"
              onClick={() => setMode('change_subject')}
              className="flex items-center gap-2 text-left text-sm px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Ajukan Ganti Mapel
            </button>
          )}
          <button
            type="button"
            onClick={() => setMode('cancel')}
            className="flex items-center gap-2 text-left text-sm px-3 py-2 rounded-lg border border-gray-200 hover:bg-red-50 hover:text-red-700 transition-colors"
          >
            <svg className="w-4 h-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 9l-6 6m0-6l6 6M21 12a9 9 0 11-18 0 9 9 0 0118 0" />
            </svg>
            Ajukan Pembatalan Sesi
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-800">{REQUEST_LABEL[mode]}</p>

          {mode === 'reschedule' && (
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tanggal & waktu baru</label>
              <input
                type="datetime-local"
                value={newScheduledAt}
                onChange={e => setNewScheduledAt(e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {mode === 'change_tutor' && (
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tutor pengganti</label>
              <select
                value={newTutorId}
                onChange={e => setNewTutorId(e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Pilih tutor...</option>
                {tutors.map(t => <option key={t.id} value={t.id}>{t.full_name}</option>)}
              </select>
            </div>
          )}

          {mode === 'change_subject' && (
            <div>
              <label className="block text-xs text-gray-500 mb-1">Mapel baru</label>
              <select
                value={newSubjectId}
                onChange={e => setNewSubjectId(e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Pilih mapel...</option>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs text-gray-500 mb-1">Alasan</label>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              rows={3}
              placeholder="Jelaskan alasan pengajuan ini..."
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

          <div className="flex gap-2">
            <button
              type="button"
              disabled={pending}
              onClick={submit}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:text-gray-500 disabled:hover:bg-gray-300"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              {pending ? 'Mengirim...' : 'Kirim Pengajuan'}
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={reset}
              className="flex items-center gap-2 px-4 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Batal
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
