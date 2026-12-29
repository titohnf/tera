'use server'

import { revalidatePath } from 'next/cache'
import { getUser } from '@/lib/supabase/get-user'
import { createAdminClient } from '@/lib/supabase/server-admin'

const KUNCI = /^[a-z0-9-]{1,30}$/
const UUID = /^[0-9a-f-]{36}$/i

async function verifyAdmin() {
  const user = await getUser()
  if (!user) return null
  const admin = createAdminClient()
  const { data: profil } = await admin.from('profiles').select('role').eq('id', user.id).single()
  return profil?.role === 'admin' ? { user, admin } : null
}

const sah = (learnerId: string, kunci: string) => UUID.test(learnerId) && KUNCI.test(kunci)

async function tandaTerakhir(admin: ReturnType<typeof createAdminClient>, learnerId: string, kunci: string) {
  const { data } = await admin.from('pesan_wa_dibuka').select('id,dibuka_pada').eq('learner_id', learnerId).eq('kunci', kunci).order('dibuka_pada', { ascending: false }).limit(1).maybeSingle()
  return data as { id: string; dibuka_pada: string } | null
}

/** Mencatat tombol WhatsApp yang diklik admin. Klik ganda dalam satu menit dihitung sekali. */
export async function tandaiPesanDibuka(learnerId: string, kunci: string): Promise<void> {
  const c = await verifyAdmin()
  if (!c || !sah(learnerId, kunci)) return
  const terakhir = await tandaTerakhir(c.admin, learnerId, kunci)
  if (!terakhir || Date.now() - Date.parse(terakhir.dibuka_pada) > 60_000) {
    const { error } = await c.admin.from('pesan_wa_dibuka').insert({ learner_id: learnerId, kunci, oleh: c.user.id })
    if (error) console.error('Tanda pesan gagal disimpan:', error.message)
  }
  revalidatePath('/admin/peserta-tryout')
  revalidatePath('/admin/siaptka')
}

/** WhatsApp sudah terbuka tetapi pesannya tidak jadi dikirim: tanda terakhir dihapus, tanda sebelumnya (bila ada) muncul lagi. */
export async function batalkanTandaPesan(learnerId: string, kunci: string): Promise<void> {
  const c = await verifyAdmin()
  if (!c || !sah(learnerId, kunci)) return
  const terakhir = await tandaTerakhir(c.admin, learnerId, kunci)
  if (terakhir) await c.admin.from('pesan_wa_dibuka').delete().eq('id', terakhir.id)
  revalidatePath('/admin/peserta-tryout')
  revalidatePath('/admin/siaptka')
}
