import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mapelDariJudul, susunPesanHasil } from './pesan-hasil.ts'

const t = (judul: string, nilai: number | null, dikirim: string) => ({ judul, nilai, dikirim })
const dasar = { nama: 'Rani Putri', namaWali: 'Nina', tautan: 'https://contoh.test/hasil/ABC123' }

test('mapel dibaca dari judul try out', () => {
  assert.deepEqual(['Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)', 'Try Out TKA Bahasa Indonesia SMP Kelas 9', 'Try Out 2 Matematika SD', 'Try Out TKA Matematika Lanjut SMA'].map(mapelDariJudul), ['Matematika', 'B. Indonesia', 'Matematika', 'Matematika Lanjut'])
})
test('nilai dikelompokkan per try out, Matematika dulu', () => {
  const p = susunPesanHasil({ ...dasar, tryOut: [
    t('Try Out TKA Bahasa Indonesia SD Kelas 6 (Simulasi Paket 1)', 78, '2026-12-13T05:00:00Z'), t('Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)', 31, '2026-12-13T03:00:00Z'),
    t('Try Out TKA Bahasa Indonesia SD Kelas 6', 82, '2026-11-22T03:00:00Z'), t('Try Out TKA Matematika SD Kelas 6', 40, '2026-11-22T05:00:00Z')] })
  assert.match(p, /\*Try Out 1\*\nMatematika: 40\nB\. Indonesia: 82\n\n\*Try Out 2\*\nMatematika: 31\nB\. Indonesia: 78\n\nSoal setiap/)
  assert.match(p, /Bapak\/Ibu Nina\.\n\n.*Ananda Rani di/)
})
test('satu try out: tanpa bagian Try Out 2 dan tanpa kalimat naik turun', () => {
  const p = susunPesanHasil({ ...dasar, namaWali: null, tryOut: [t('Try Out TKA Matematika SD Kelas 6', 58, '2026-11-22T05:00:00Z')] })
  assert.doesNotMatch(p, /Try Out 2|naik|null/)
  assert.doesNotMatch(susunPesanHasil({ ...dasar, tryOut: [] }), /nilainya|undefined/)
})
