import { createAdminClient } from '@/lib/supabase/server-admin'

/**
 * Jadwal Try Out (migrasi 238) untuk sisi siswa. Semua fungsi di sini GAGAL DIAM: bila tabel jadwal
 * belum ada atau bacaannya gagal, hasilnya kosong dan menu memakai perilaku lama (jam di paket).
 */

export interface EntriJadwal {
  jadwalPaketId: string
  jadwalId: string
  jadwalNama: string
  quizId: string
  bukaPada: string | null
  tutupPada: string | null
}

/** Paket-paket yang ada di jadwal berstatus 'aktif'. Satu paket bisa muncul di beberapa jadwal. */
export async function entriJadwalAktif(): Promise<EntriJadwal[]> {
  try {
    const { data, error } = await createAdminClient()
      .from('jadwal_tryout_paket')
      .select('id, jadwal_id, quiz_id, opens_at, closes_at, jadwal_tryout!inner(nama, status)')
      .eq('jadwal_tryout.status', 'aktif')
    if (error) return []
    return ((data ?? []) as unknown as { id: string; jadwal_id: string; quiz_id: string; opens_at: string | null; closes_at: string | null; jadwal_tryout: { nama: string } }[]).map((r) => ({
      jadwalPaketId: r.id,
      jadwalId: r.jadwal_id,
      jadwalNama: r.jadwal_tryout.nama,
      quizId: r.quiz_id,
      bukaPada: r.opens_at,
      tutupPada: r.closes_at,
    }))
  } catch {
    return []
  }
}

export interface JadwalDikirim {
  /** Id paket-di-jadwal. */
  id: string
  /** Hasilnya sudah dibuka admin untuk jadwal itu (bendera jadwal, migrasi 239). */
  hasilDibuka: boolean
}

/** Paket-di-jadwal yang sudah DIKIRIM seorang learner. Kosong bila learner tidak diketahui. */
export async function jadwalSudahDikirim(learnerId: string | null | undefined): Promise<JadwalDikirim[]> {
  if (!learnerId) return []
  try {
    const { data, error } = await createAdminClient()
      .from('attempts')
      .select('jadwal_paket_id, jadwal_tryout_paket(hasil_dibuka)')
      .eq('learner_id', learnerId)
      .not('jadwal_paket_id', 'is', null)
      .not('submitted_at', 'is', null)
    if (error) return []
    const peta = new Map<string, boolean>()
    for (const r of (data ?? []) as unknown as { jadwal_paket_id: string; jadwal_tryout_paket: { hasil_dibuka: boolean } | null }[]) {
      peta.set(r.jadwal_paket_id, peta.get(r.jadwal_paket_id) === true || r.jadwal_tryout_paket?.hasil_dibuka === true)
    }
    return [...peta].map(([id, hasilDibuka]) => ({ id, hasilDibuka }))
  } catch {
    return []
  }
}

export async function learnerDariKode(kode: string): Promise<string | null> {
  const { data } = await createAdminClient().from('learners').select('id').eq('access_code', kode).maybeSingle()
  return (data as { id: string } | null)?.id ?? null
}

export async function learnerDariProfil(profileId: string): Promise<string | null> {
  const { data } = await createAdminClient().from('learners').select('id').eq('profile_id', profileId).maybeSingle()
  return (data as { id: string } | null)?.id ?? null
}
