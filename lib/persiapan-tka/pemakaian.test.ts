/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hitungPemakaian, muatPemakaian } from './pemakaian.ts'

const a = (id, lain = {}) => ({ id, nama: `Anak ${id}`, jenjang: 'SD', bimbel: false, daftarSendiri: false, ...lain })

test('yang dihitung anak, bukan percobaan, dan id di luar daftar (penguji) tidak ikut', () => {
  const h = hitungPemakaian({
    anak: [a('1'), a('2', { jenjang: 'SMP', bimbel: true }), a('3', { daftarSendiri: true })],
    tryOut: ['1', '1', '2', 'penguji'],
    rencana: ['1', '3', 'penguji'],
    sesi: [{ anak: '1', selesai: true, adaJawaban: true }, { anak: '1', selesai: false, adaJawaban: true }, { anak: 'penguji', selesai: true, adaJawaban: true }],
    bayar: ['penguji'],
  })
  assert.deepEqual([h.tryOut, h.tryOutBimbel, h.daftarSendiri, h.punyaRencana, h.mulaiLatihan, h.selesaiSesi, h.membayar], [2, 1, 1, 2, 1, 1, 0])
  assert.deepEqual(h.tryOutPerJenjang, [{ jenjang: 'SD', anak: 1 }, { jenjang: 'SMP', anak: 1 }])
  assert.deepEqual([h.belumTryOut, h.belumLatihan], [['Anak 3'], ['Anak 3']])
})

test('hari istirahat yang selesai tanpa jawaban bukan latihan', () => {
  const h = hitungPemakaian({ anak: [a('1')], tryOut: [], rencana: ['1'], sesi: [{ anak: '1', selesai: true, adaJawaban: false }], bayar: [] })
  assert.deepEqual([h.mulaiLatihan, h.selesaiSesi, h.belumLatihan], [0, 0, ['Anak 1']])
})

test('galat baca tidak ditelan menjadi nol', async () => {
  const q = { then: (f) => f({ data: null, error: { message: 'putus' } }) }
  for (const m of ['select', 'eq', 'not', 'in', 'limit', 'order', 'range']) q[m] = () => q
  await assert.rejects(muatPemakaian({ from: () => q }), /putus/)
})
