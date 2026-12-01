import type { SupabaseClient } from '@supabase/supabase-js'

/**
 * Penjagaan tautan latihan soal dan pembahasan di jurnal sesi.
 *
 * Kasus yang melahirkan berkas ini (Nov 2026): tutor menempelkan berkas Bank
 * Soal-nya sendiri ke kolom pembahasan. Penjagaan lama hanya membandingkan
 * TEKS tautan soal dengan tautan pembahasan pada topik yang sama, sehingga:
 *   - berkas yang sama dengan bentuk URL berbeda (`/view` vs `/edit?usp=…`)
 *     lolos;
 *   - pembahasan yang sama dengan Materi atau asesmen sesi itu (tempat tutor
 *     melampirkan Bank Soal) tidak pernah dibandingkan;
 *   - isian sembarang seperti `tes.com` dihitung "terisi".
 * Semua perbandingan di sini memakai ID berkas Drive/Docs/Forms, bukan teks.
 */

/** ID berkas Google (Drive, Docs, Sheets, Slides, Forms) dari tautannya, atau null. */
export function idBerkas(url: string | null | undefined): string | null {
  const u = url?.trim()
  if (!u) return null
  const m =
    u.match(/\/d\/(?:e\/)?([\w-]{10,})/) ??
    u.match(/[?&]id=([\w-]{10,})/) ??
    u.match(/forms\.gle\/([\w-]+)/)
  return m ? m[1] : null
}

/** Tautan yang bentuknya benar: http(s), host bertitik, dan ada jalur. `tes.com` bukan. */
export function tautanValid(url: string | null | undefined): boolean {
  const u = url?.trim()
  if (!u) return false
  try {
    const p = new URL(/^https?:\/\//i.test(u) ? u : `https://${u}`)
    return (p.protocol === 'http:' || p.protocol === 'https:') && p.hostname.includes('.') && p.pathname.length > 1
  } catch {
    return false
  }
}

/** Kunci perbandingan: ID berkas bila ada, kalau tidak URL tanpa query, fragmen, dan garis miring akhir. */
export function kunciTautan(url: string | null | undefined): string | null {
  const u = url?.trim()
  if (!u) return null
  const id = idBerkas(u)
  if (id) return id
  try {
    const p = new URL(/^https?:\/\//i.test(u) ? u : `https://${u}`)
    return `${p.hostname.toLowerCase()}${p.pathname.replace(/\/+$/, '')}`
  } catch {
    return u.toLowerCase()
  }
}

export function tautanSama(a: string | null | undefined, b: string | null | undefined): boolean {
  const ka = kunciTautan(a)
  const kb = kunciTautan(b)
  return !!ka && ka === kb
}

/** Tautan lain di sesi ini yang BUKAN pembahasan: lampiran Materi dan tautan soal asesmen. */
export interface TautanLainSesi {
  url: string
  /** Nama yang dibaca tutor, untuk pesan galat. */
  nama: string
}

export async function ambilTautanLainSesi(
  admin: SupabaseClient,
  sessionId: string,
): Promise<TautanLainSesi[]> {
  const [{ data: materi }, { data: asesmen }] = await Promise.all([
    admin.from('materials').select('title, link_url').eq('session_id', sessionId),
    admin.from('assessments').select('title, link_url').eq('session_id', sessionId),
  ])
  const hasil: TautanLainSesi[] = []
  for (const m of (materi ?? []) as { title: string | null; link_url: string | null }[]) {
    if (m.link_url?.trim()) hasil.push({ url: m.link_url, nama: `Materi "${m.title ?? 'tanpa judul'}"` })
  }
  for (const a of (asesmen ?? []) as { title: string | null; link_url: string | null }[]) {
    if (a.link_url?.trim()) hasil.push({ url: a.link_url, nama: `Asesmen "${a.title ?? 'tanpa judul'}"` })
  }
  return hasil
}

/** Satu pembahasan lolos bila berupa tautan benar yang bukan soalnya dan bukan lampiran lain sesi ini. */
export function pembahasanSah(
  pembahasan: string | null | undefined,
  soal: string | null | undefined,
  tautanLain: TautanLainSesi[],
): boolean {
  return galatPembahasan(pembahasan, soal, tautanLain) === null
}

/** Alasan sebuah pembahasan ditolak, atau null bila sah. Kosong dianggap sah di sini (belum diisi). */
export function galatPembahasan(
  pembahasan: string | null | undefined,
  soal: string | null | undefined,
  tautanLain: TautanLainSesi[],
): string | null {
  const p = pembahasan?.trim()
  if (!p) return null
  if (!tautanValid(p)) return `"${p.slice(0, 40)}" bukan tautan yang benar. Tempel tautan lengkap dokumen pembahasannya.`
  if (tautanSama(p, soal)) return 'Tautan pembahasan sama dengan tautan soalnya. Isi dengan dokumen pembahasan, bukan dokumen soal.'
  const sama = tautanLain.find(t => tautanSama(p, t.url))
  if (sama) return `Tautan pembahasan sama dengan ${sama.nama} di sesi ini. Pembahasan harus berkas tersendiri, bukan Bank Soal atau lampiran lain.`
  return null
}

/**
 * Galat pertama dari isian pembahasan yang BARU atau BERUBAH. Isian lama yang
 * tidak disentuh dilewati, supaya sisa isian usang (mis. topik yang sudah
 * diganti) tidak menghalangi tutor menyimpan hal lain.
 */
export function galatSimpanPembahasan(
  baru: Record<string, string>,
  lama: Record<string, string> | null | undefined,
  cpUrls: Record<string, string>,
  tautanLain: TautanLainSesi[],
): string | null {
  for (const [kunci, nilai] of Object.entries(baru)) {
    if ((lama?.[kunci] ?? '').trim() === (nilai ?? '').trim()) continue
    const galat = galatPembahasan(nilai, cpUrls[kunci], tautanLain)
    if (galat) return galat
  }
  return null
}
