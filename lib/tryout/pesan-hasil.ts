import { panggilanAnak } from '../panggilan.ts'
import { nomorTesDari } from '../persiapan-tka/judul-tes.ts'
import { adalahTryOut1, labelTryOut } from './label.ts'

/** Pesan WhatsApp berisi nilai try out untuk orang tua peserta — fungsi MURNI. Susunannya dari pemilik, 26 Des 2026. */
export interface NilaiTryOut {
  judul: string
  dikirim: string
  jadwalNama?: string | null
  nilai: number | null
}

/** "Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)" → "Matematika"; "Try Out 2 Matematika SD" → "Matematika". */
export function mapelDariJudul(judul: string): string {
  const inti = judul.replace(/^Try ?Out\s*(\d+\s*)?(TKA\s*)?/i, '').replace(/\s*\(.*\)\s*$/, '').replace(/\s+(SD|SMP|SMA|SMK|MA)(\s.*)?$/i, '').trim()
  return inti.replace(/^Bahasa /, 'B. ') || judul
}

/** Tiap kelompok memakai sebutan yang sama dengan halaman hasil (`label.ts`), diurut menurut waktu pengerjaannya. */
export function susunPesanHasil(m: { nama: string; namaWali: string | null; tautan: string; tryOut: NilaiTryOut[] }): string {
  const kelompok = new Map<string, string[]>()
  const adaLanjutan = m.tryOut.some((t) => t.nilai !== null && nomorTesDari(t.judul))
  for (const t of [...m.tryOut].sort((a, b) => a.dikirim.localeCompare(b.dikirim))) {
    if (t.nilai === null) continue
    const label = labelTryOut(t)
    // Tanpa catatan ini, orang tua melihat Try Out 2 SiapTKA tanpa tahu mana Try Out 1-nya.
    const catatan = adaLanjutan && adalahTryOut1(t.judul) && label !== 'Try Out 1' ? ' (Try Out 1 di SiapTKA)' : ''
    kelompok.set(label, [...(kelompok.get(label) ?? []), `${mapelDariJudul(t.judul)}: ${t.nilai}${catatan}`])
  }
  // Matematika dulu, lalu menurut abjad.
  const urut = (b: string[]) => b.sort((x, y) => Number(y.startsWith('Matematika')) - Number(x.startsWith('Matematika')) || x.localeCompare(y))
  return [
    `Assalamu'alaikum Bapak/Ibu${m.namaWali ? ` ${m.namaWali}` : ''}.`,
    `Terima kasih sudah mengikutkan Ananda ${panggilanAnak(m.nama)} di Try Out TKA gratis Bimbel Tera.${kelompok.size > 0 ? ' Berikut nilainya:' : ''}`,
    ...[...kelompok].map(([label, b]) => `*${label}*\n${urut(b).join('\n')}`),
    kelompok.size > 1 ? 'Soal setiap try out berbeda, jadi nilai yang naik atau turun masih wajar.' : null,
    `Jawaban benar dan salah di setiap topik bisa dilihat di sini:\n${m.tautan}`,
    'Kalau ada yang ingin ditanyakan, silakan balas pesan ini. Terima kasih atas kepercayaannya.',
  ].filter(Boolean).join('\n\n')
}
