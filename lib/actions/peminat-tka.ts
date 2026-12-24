'use server'

import { createAdminClient } from '@/lib/supabase/server-admin'
import { alamatPengunjung } from '@/lib/tryout/batas-kode'
import { bacaPeminat, type HasilPeminat } from '@/lib/persiapan-tka/peminat'

// Pembatas sebisanya per jaringan (memori instance), ditambah batas harian yang dihitung dari database.
const JENDELA_MS = 60 * 60 * 1000
const MAKS_PER_IP = 20
const MAKS_PER_HARI = 500
const catatPerIp = new Map<string, number[]>()

const GAGAL = 'Nomornya belum tersimpan. Coba lagi, atau tanya admin lewat WhatsApp.'

/** Mencatat nomor WhatsApp orang tua yang menunggu pelajaran lain. Nomor yang sama untuk jenjang yang sama tidak digandakan. */
export async function catatPeminat(m: { jenjang: string; wa: string; situs: string }): Promise<HasilPeminat> {
  // Kolom jebakan: tersembunyi dari manusia, sering diisi robot.
  if (m.situs) return { galat: GAGAL }
  const d = bacaPeminat({ jenjang: String(m.jenjang).slice(0, 10), wa: String(m.wa).slice(0, 40) })
  if ('galat' in d) return d

  const ip = await alamatPengunjung()
  const kini = Date.now()
  const baruIni = (catatPerIp.get(ip) ?? []).filter((t) => kini - t < JENDELA_MS)
  if (baruIni.length >= MAKS_PER_IP) return { galat: 'Terlalu banyak kiriman dari jaringan ini. Coba lagi satu jam lagi.' }

  const admin = createAdminClient()
  const { count, error } = await admin.from('tka_peminat').select('id', { count: 'exact', head: true }).gte('dibuat_pada', new Date(kini - 86400e3).toISOString())
  if (error || (count ?? 0) >= MAKS_PER_HARI) {
    if (error) console.error('Peminat TKA gagal dihitung:', error.code, error.message)
    return { galat: GAGAL }
  }
  const { error: gagal } = await admin.from('tka_peminat').upsert({ jenjang: d.jenjang, wa: d.wa }, { onConflict: 'wa,jenjang', ignoreDuplicates: true })
  if (gagal) {
    console.error('Peminat TKA gagal disimpan:', gagal.code, gagal.message)
    return { galat: GAGAL }
  }
  catatPerIp.set(ip, [...baruIni, kini])
  return { galat: null }
}
