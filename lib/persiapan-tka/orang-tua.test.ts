/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { kalimatPutaran, palingPerluDitemani, perluDidampingi, topikTerakhir } from './orang-tua.ts'

const p = (nomor, benar, selesai = '2027-01-05') => ({ nomor, benar, soal: selesai ? 10 : 3, selesai })
const t = (topikId, putaran, status = 'sedang', terakhir = '2027-01-05') => ({ topikId, nama: topikId, status, putaran, terakhir })

test('kalimat putaran: persen, lulus, sedang berjalan', () => {
  assert.equal(kalimatPutaran(t('A', [p(1, 5), p(2, 8)], 'lulus')), 'Putaran 1: 50%. Putaran 2: 80%, lulus latihan.')
  assert.equal(kalimatPutaran(t('A', [p(1, 6), p(2, 1, null)])), 'Putaran 1: 60%. Putaran 2 sedang berjalan.')
  assert.equal(kalimatPutaran(t('A', [p(1, 3), p(2, 4), p(3, 5), p(4, 6)])), 'Putaran 2: 40%. Putaran 3: 50%. Putaran 4: 60%.')
  assert.equal(kalimatPutaran(t('A', [p(1, 9)], 'kuat')), 'Putaran 1: 90%, lulus latihan. Sesudah dicek lagi: kuat.')
})
test('topik terakhir: hanya yang punya putaran, terbaru dulu, paling banyak tiga', () => {
  const semua = [t('A', [p(1, 5)], 'sedang', '2027-01-01'), t('B', [], 'belum', null), t('C', [p(1, 5)], 'sedang', '2027-01-04'), t('D', [p(1, 5)], 'sedang', '2027-01-03'), t('E', [p(1, 5)], 'sedang', '2027-01-02')]
  assert.deepEqual(topikTerakhir(semua).map((x) => x.topikId), ['C', 'D', 'E'])
})
test('paling perlu ditemani: minimal dua putaran selesai, terakhirnya paling rendah', () => {
  assert.equal(palingPerluDitemani([t('A', [p(1, 3), p(2, 5)]), t('B', [p(1, 4), p(2, 4)]), t('C', [p(1, 0)])]), 'B')
  assert.equal(palingPerluDitemani([t('A', [p(1, 3), p(2, 2, null)])]), null)
})
test('perlu didampingi: jalur dasar tanpa topik lulus, sesudah 10 hari latihan atau masa gratis selesai', () => {
  const m = { jalurDasar: true, topik: [t('A', [p(1, 3)])], hariLatihan: 10, trialHabis: false }
  assert.equal(perluDidampingi(m), true)
  assert.equal(perluDidampingi({ ...m, hariLatihan: 9 }), false)
  assert.equal(perluDidampingi({ ...m, hariLatihan: 5, trialHabis: true }), true)
  assert.equal(perluDidampingi({ ...m, hariLatihan: 0, trialHabis: true }), false)
  assert.equal(perluDidampingi({ ...m, jalurDasar: false }), false)
  assert.equal(perluDidampingi({ ...m, topik: [t('A', [p(1, 8)], 'lulus')] }), false)
})
