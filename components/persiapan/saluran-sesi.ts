import { SALURAN_TIM, saluranDari, type Kejadian } from '@/lib/persiapan-tka/kunjungan'

const KUNCI = 'siaptka-saluran'
const KUNCI_TIM = 'siaptka-tim'

/**
 * Saluran kunjungan ini. Diingat selama tab terbuka (sessionStorage, bukan cookie) supaya masih diketahui saat orang tua
 * pindah dari halaman depan ke formulir. Peramban tim ditandai sekali lewat ?utm_source=tim dan seterusnya tidak dihitung.
 */
export function saluranSesi(): string {
  const baru = saluranDari(location.search, document.referrer, location.hostname)
  try {
    if (baru.split('/')[0] === SALURAN_TIM) localStorage.setItem(KUNCI_TIM, '1')
    if (localStorage.getItem(KUNCI_TIM)) return SALURAN_TIM
    const lama = sessionStorage.getItem(KUNCI)
    if (lama) return lama
    sessionStorage.setItem(KUNCI, baru)
  } catch {}
  return baru
}

const KUNCI_CONTOH = 'siaptka-contoh'

/** Halaman contoh soal terakhir di tab ini, supaya pendaftarannya bisa dirunut ke topiknya. */
export function contohTerakhir(): string {
  try {
    return sessionStorage.getItem(KUNCI_CONTOH) ?? ''
  } catch {
    return ''
  }
}
export function ingatContoh(topik: string) {
  try {
    sessionStorage.setItem(KUNCI_CONTOH, topik)
  } catch {}
}

/** Mengirim satu kejadian, sekali saja per tab (per topik untuk halaman contoh soal). */
export function catatSekali(kejadian: Kejadian, topik = '') {
  const saluran = saluranSesi()
  if (saluran === SALURAN_TIM) return
  try {
    if (sessionStorage.getItem(`siaptka-${kejadian}${topik}`)) return
    sessionStorage.setItem(`siaptka-${kejadian}${topik}`, '1')
  } catch {}
  navigator.sendBeacon?.('/api/kunjungan', JSON.stringify({ kejadian, saluran, ...(topik && { topik }) }))
}
