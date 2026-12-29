import test from 'node:test'
import assert from 'node:assert/strict'
import { pilihTryOutBersama, type PaketBersama } from './bersama.ts'
import { JADWAL_PINTU_MASUK } from './pintu-masuk.ts'

const p = (id: string, x: Partial<PaketBersama> = {}): PaketBersama => ({ jadwalPaketId: id, jadwalId: 'j1', jadwalNama: 'Try Out Januari', quizId: `q-${id}`, mapel: 'Matematika', jenjang: 'SD', bukaPada: '2027-01-17T03:00:00Z', tutupPada: '2027-01-17T05:00:00Z', ...x })
const pilih = (semua: PaketBersama[], sekarang: string, dikirim: string[] = []) => pilihTryOutBersama(semua, { jenjang: 'SD', dikirim: new Set(dikirim), sekarang: Date.parse(sekarang) })
const dua = [p('b', { mapel: 'Bahasa Indonesia' }), p('a')]

test('akan datang: mapel satu hari digabung, Matematika dulu', () => {
  assert.deepEqual(pilih(dua, '2027-01-10T03:00:00Z'), { terbuka: false, label: 'Akan datang', mapel: 'Matematika dan Bahasa Indonesia', waktu: ['Minggu, 17 Januari', 'Pukul 10.00 sampai 12.00 WIB'] })
  assert.equal(pilih(dua, '2027-01-16T03:00:00Z')?.label, 'Besok')
  assert.equal(pilih(dua, '2027-01-17T02:00:00Z')?.label, 'Hari ini')
})

test('sedang dibuka: yang sudah dikirim tidak disebut lagi, lalu kartunya hilang', () => {
  const s = '2027-01-17T04:00:00Z'
  assert.deepEqual(pilih(dua, s, ['a']), { terbuka: true, label: 'Sedang dibuka', mapel: 'Bahasa Indonesia', waktu: ['Sampai hari ini pukul 12.00 WIB'] })
  assert.equal(pilih(dua, s, ['a', 'b']), null)
  assert.equal(pilih(dua, '2027-01-17T05:00:00Z'), null)
})

test('jam tutup kosong berarti akhir hari itu, dan beda hari menyebut tanggalnya', () => {
  assert.deepEqual(pilih([p('a', { tutupPada: null })], '2027-01-17T04:00:00Z')?.waktu, ['Sampai hari ini pukul 23.59 WIB'])
  assert.deepEqual(pilih([p('a', { tutupPada: '2027-01-18T05:00:00Z' })], '2027-01-17T04:00:00Z')?.waktu, ['Sampai Senin, 18 Januari', 'Pukul 12.00 WIB'])
  assert.deepEqual(pilih([p('a', { tutupPada: '2027-01-18T05:00:00Z' })], '2027-01-10T04:00:00Z')?.waktu, ['Minggu, 17 Januari', 'Mulai pukul 10.00 WIB'])
})

test('jenjang lain, paket tanpa jam buka, dan paket Try Out 1 tidak ditawarkan', () => {
  const s = '2027-01-10T03:00:00Z'
  assert.equal(pilih([p('a', { jenjang: 'SMP' })], s), null)
  assert.equal(pilih([p('a', { bukaPada: null })], s), null)
  assert.equal(pilih([p('pintu', { quizId: 'q1', jadwalId: 'j0', jadwalNama: JADWAL_PINTU_MASUK, bukaPada: '2026-12-01T00:00:00Z', tutupPada: '2027-04-01T00:00:00Z' }), p('a', { quizId: 'q1' })], s), null)
})
