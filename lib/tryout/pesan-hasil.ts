import { panggilanAnak } from '../panggilan.ts'

/** Pesan WhatsApp berisi nilai try out untuk orang tua peserta — fungsi MURNI. Susunannya dari pemilik, 26 Des 2026. */
export interface NilaiTryOut {
  judul: string
  dikirim: string
  nilai: number | null
}

/** "Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)" → "Matematika"; "Try Out 2 Matematika SD" → "Matematika". */
export function mapelDariJudul(judul: string): string {
  const inti = judul.replace(/^Try ?Out\s*(\d+\s*)?(TKA\s*)?/i, '').replace(/\s*\(.*\)\s*$/, '').replace(/\s+(SD|SMP|SMA|SMK|MA)(\s.*)?$/i, '').trim()
  return inti.replace(/^Bahasa /, 'B. ') || judul
}

/** Nomor try out dihitung per mapel menurut waktunya, sama dengan yang dibaca orang tua di halaman hasil. */
export function susunPesanHasil(m: { nama: string; namaWali: string | null; tautan: string; tryOut: NilaiTryOut[] }): string {
  const perNomor: string[][] = []
  const kali = new Map<string, number>()
  for (const t of [...m.tryOut].sort((a, b) => a.dikirim.localeCompare(b.dikirim))) {
    if (t.nilai === null) continue
    const mapel = mapelDariJudul(t.judul)
    const n = kali.get(mapel) ?? 0
    kali.set(mapel, n + 1)
    ;(perNomor[n] ??= []).push(`${mapel}: ${t.nilai}`)
  }
  // Matematika dulu, lalu menurut abjad.
  const urut = (b: string[]) => b.sort((x, y) => Number(y.startsWith('Matematika')) - Number(x.startsWith('Matematika')) || x.localeCompare(y))
  return [
    `Assalamu'alaikum Bapak/Ibu${m.namaWali ? ` ${m.namaWali}` : ''}.`,
    `Terima kasih sudah mengikutkan Ananda ${panggilanAnak(m.nama)} di Try Out TKA gratis Bimbel Tera.${perNomor.length > 0 ? ' Berikut nilainya:' : ''}`,
    ...perNomor.map((b, i) => `*Try Out ${i + 1}*\n${urut(b).join('\n')}`),
    perNomor.length > 1 ? 'Soal setiap try out berbeda, jadi nilai yang naik atau turun masih wajar.' : null,
    `Jawaban benar dan salah di setiap topik bisa dilihat di sini:\n${m.tautan}`,
    'Kalau ada yang ingin ditanyakan, silakan balas pesan ini. Terima kasih atas kepercayaannya.',
  ].filter(Boolean).join('\n\n')
}
