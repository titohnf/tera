/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hitungLabaSiapTka, muatLabaSiapTka } from './laba-siaptka.ts'
const bayar = [
  { nama: 'A', nominal: 49000, tanggal: '2027-01-31' },
  { nama: 'B', nominal: 49000, tanggal: '2027-02-01' },
]
const biaya = [
  { id: '1', incurred_on: '2027-01-05', category: 'marketing', description: 'Iklan', amount: 60000, notes: null },
  { id: '2', incurred_on: '2027-03-05', category: 'internet', description: 'Hosting', amount: 10000, notes: null },
]
test('satu bulan: rugi tampil sebagai angka negatif, bulan lain tidak ikut', () => {
  const h = hitungLabaSiapTka(bayar, biaya, { kind: 'month', month: '2027-01' })
  assert.deepEqual([h.masuk, h.biaya, h.laba, h.bayar.length], [49000, 60000, -11000, 1])
})
test('semua waktu: total sama dengan jumlah baris per bulan, terbaru dulu', () => {
  const h = hitungLabaSiapTka(bayar, biaya, { kind: 'all' })
  assert.equal(h.laba, 28000)
  assert.equal(h.perBulan.reduce((n, b) => n + b.laba, 0), h.laba)
  assert.deepEqual(h.perBulan.map((b) => b.bulan), ['2027-03', '2027-02', '2027-01'])
})
const palsu = (isi) => ({ from: (t) => ({ select: () => ({ order: () => ({ range: async () => isi[t] }) }) }) })
const p = (name, penguji) => ({ nominal: 49000, dibayar_pada: '2027-01-02', learners: { name, penguji } })
test('akun penguji tidak dihitung, dan tabel biaya yang belum ada dibedakan dari nol', async () => {
  const h = await muatLabaSiapTka(palsu({ tka_pembayaran: { data: [p('A', false), p('Uji', true)], error: null }, tka_biaya: { data: null, error: { code: 'PGRST205', message: 'x' } } }))
  assert.deepEqual(h.bayar.map((b) => b.nama), ['A'])
  assert.equal(h.biaya, null)
})
test('galat lain tidak ditelan menjadi nol', async () => {
  await assert.rejects(muatLabaSiapTka(palsu({ tka_pembayaran: { data: null, error: { message: 'putus' } }, tka_biaya: { data: [], error: null } })))
  await assert.rejects(muatLabaSiapTka(palsu({ tka_pembayaran: { data: [], error: null }, tka_biaya: { data: null, error: { message: 'putus' } } })))
})
