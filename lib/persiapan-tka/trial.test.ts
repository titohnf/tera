/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { akhirTrial, pesanSekarang, susunPesanTrial, trialHabis, masihBisaTrial } from './trial.ts'

const m = { nama: 'Rani', namaWali: null, kode: 'ABC123', alamatMasuk: 'https://contoh.test/login', mulai: '2027-01-01', sampai: '2027-01-14', tanggalTka: '2027-04-05', nilaiTryout: 67, topik: ['Pecahan'], sesi: 9, soal: 72, contoh: { bisa: 'Pecahan', belum: 'Satuan' } }

test('trial 14 hari kalender: hari mulai dihitung, hari terakhir masih boleh', () => {
  assert.equal(akhirTrial('2027-01-01'), '2027-01-14')
  assert.equal(akhirTrial('2026-12-25'), '2027-01-07')
  assert.equal(trialHabis('2027-01-14', '2027-01-14'), false)
  assert.equal(trialHabis('2027-01-14', '2027-01-15'), true)
  assert.equal(trialHabis(null, '2030-01-01'), false)
})
test('lima pesan: tanggal akhir sejak awal, harga hanya di pesan yang ditandai', () => {
  const p = susunPesanTrial(m, 150000)
  assert.deepEqual(p.map((x) => x.hari), [0, 3, 7, 10, 13])
  assert.match(p[0].teks, /gratis sampai 14 Januari/)
  for (const x of p) assert.equal(/Rp150\.000/.test(x.teks), x.butuhHarga, x.judul)
  for (const x of susunPesanTrial(m, null)) assert.equal(x.teks.includes('[HARGA BELUM DIISI]'), x.butuhHarga)
})
test('tidak ada klaim kenaikan; contoh selalu memuat yang belum tepat', () => {
  const p = susunPesanTrial(m, 150000)
  for (const x of p) assert.doesNotMatch(x.teks, /\d+%|naik \d+|→|tanpa disuruh/)
  for (const i of [2, 3]) assert.match(p[i].teks, /benar tentang Pecahan, yang terakhir belum tepat tentang Satuan/)
})
test('anak yang belum mulai: tidak ada angka nol yang dipamerkan', () => {
  const p = susunPesanTrial({ ...m, sesi: 0, soal: 0, contoh: { bisa: null, belum: null } }, 150000)
  assert.match(p[1].teks, /Apakah ada kendala/)
  for (const x of p) assert.doesNotMatch(x.teks, /\b0 (sesi|soal)|null|undefined/)
})
test('pesan yang jatuh tempo mengikuti kalender', () => {
  const p = susunPesanTrial(m, 1)
  const h = (t) => pesanSekarang(p, m.mulai, t).hari
  assert.deepEqual(['2027-01-01', '2027-01-03', '2027-01-04', '2027-01-08', '2027-01-11', '2027-01-14', '2027-01-20'].map(h), [0, 0, 3, 7, 10, 13, 13])
})
test('cara bayar hanya di pesan tawaran dan hari terakhir; izin data di pesan pertama', () => {
  const p = susunPesanTrial(m, 99000)
  assert.deepEqual(p.map((x) => x.teks.includes('7253105202')), [false, false, false, true, true])
  assert.match(p[0].teks, /https:\/\/contoh\.test\/privasi/)
})

test('masa gratis ditawarkan sampai 14 hari sebelum TKA, menurut tanggal WIB', () => {
  assert.equal(masihBisaTrial(new Date('2027-03-22T10:00:00Z')), true) // 14 hari lagi
  assert.equal(masihBisaTrial(new Date('2027-03-22T17:30:00Z')), false) // sudah 23 Maret di WIB
})
