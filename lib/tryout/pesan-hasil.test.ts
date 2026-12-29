import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mapelDariJudul, susunPesanHasil } from './pesan-hasil.ts'

const t = (judul: string, nilai: number | null, dikirim: string, jadwalNama: string | null = null) => ({ judul, nilai, dikirim, jadwalNama })
const NOV = 'Try Out Bersama November 2026'
const DES = 'Try Out Bersama Desember 2026'
const dasar = { nama: 'Rani Putri', namaWali: 'Nina', tautan: 'https://contoh.test/hasil/ABC123' }

test('mapel dibaca dari judul try out', () => {
  assert.deepEqual(['Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)', 'Try Out TKA Bahasa Indonesia SMP Kelas 9', 'Try Out 2 Matematika SD', 'Try Out TKA Matematika Lanjut SMA'].map(mapelDariJudul), ['Matematika', 'B. Indonesia', 'Matematika', 'Matematika Lanjut'])
})
const bersama = [
  t('Try Out TKA Bahasa Indonesia SD Kelas 6 (Simulasi Paket 1)', 78, '2026-12-13T05:00:00Z', DES), t('Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)', 31, '2026-12-13T03:00:00Z', DES),
  t('Try Out TKA Bahasa Indonesia SD Kelas 6', 82, '2026-11-22T03:00:00Z', NOV), t('Try Out TKA Matematika SD Kelas 6', 40, '2026-11-22T05:00:00Z', NOV)]
test('nilai dikelompokkan per try out bersama, Matematika dulu', () => {
  const p = susunPesanHasil({ ...dasar, tryOut: bersama })
  assert.match(p, /\*Try Out Bersama November\*\nMatematika: 40\nB\. Indonesia: 82\n\n\*Try Out Bersama Desember\*\nMatematika: 31\nB\. Indonesia: 78\n\nSoal setiap/)
  assert.match(p, /Bapak\/Ibu Nina\.\n\n.*Ananda Rani di/)
})
test('Try Out 2 SiapTKA tetap bernomor 2 walaupun anak ikut dua try out bersama', () => {
  const p = susunPesanHasil({ ...dasar, tryOut: [...bersama, t('Try Out 2 Matematika SD', 60, '2027-01-20T03:00:00Z')] })
  assert.match(p, /Matematika: 40 \(Try Out 1 di SiapTKA\)\n/)
  assert.match(p, /\*Try Out 2\*\nMatematika: 60\n/)
  assert.doesNotMatch(p, /Try Out 3/)
})
test('satu try out: tanpa bagian Try Out 2 dan tanpa kalimat naik turun', () => {
  const p = susunPesanHasil({ ...dasar, namaWali: null, tryOut: [t('Try Out TKA Matematika SD Kelas 6', 58, '2026-11-22T05:00:00Z')] })
  assert.doesNotMatch(p, /Try Out 2|naik|null/)
  assert.doesNotMatch(susunPesanHasil({ ...dasar, tryOut: [] }), /nilainya|undefined/)
})
