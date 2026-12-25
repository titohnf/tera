/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { akhirTrial, bisaRacik, pesanSekarang, susunPesanTrial, trialHabis, masihBisaTrial } from './trial.ts'

const m = { nama: 'Rani', namaWali: null, kode: 'ABC123', alamatMasuk: 'https://contoh.test', dibuat: '2026-12-31', mulai: '2027-01-01', sampai: '2027-01-14', tanggalTka: '2027-04-05', nilaiTryout: 67, topik: ['Pecahan'], sesi: 9, soal: 72, contoh: { bisa: 'Pecahan', belum: 'Satuan' } }
const kunci = (p) => p.map((x) => x.kunci)
const semuaRagam = [m, { ...m, sampai: null }, { ...m, siswaBimbel: true }, { ...m, berhentiBimbel: '2027-01-01' }, { ...m, mulai: '2027-03-09', sampai: '2027-03-22' }]

test('trial 14 hari kalender: hari mulai dihitung, hari terakhir masih boleh', () => {
  assert.equal(akhirTrial('2027-01-01'), '2027-01-14')
  assert.equal(akhirTrial('2026-12-25'), '2027-01-07')
  assert.equal(trialHabis('2027-01-14', '2027-01-14'), false)
  assert.equal(trialHabis('2027-01-14', '2027-01-15'), true)
  assert.equal(trialHabis(null, '2030-01-01'), false)
})
test('masa gratis berjalan: hari ke-4, 8, 11, 14 sejak latihan pertama', () => {
  const p = susunPesanTrial(m)
  assert.deepEqual(p.map((x) => [x.kunci, x.tanggal]), [['hari4', '2027-01-04'], ['hari8', '2027-01-08'], ['tawaran', '2027-01-11'], ['akhir', '2027-01-14']])
  assert.deepEqual(p.map((x) => x.teks.includes('7253105202')), [false, false, true, true])
})
test('belum mulai: rencana siap, lalu dua pengingat saja; masa gratis tidak diberi tanggal', () => {
  const p = susunPesanTrial({ ...m, sampai: null })
  assert.deepEqual(p.map((x) => [x.kunci, x.tanggal]), [['siap', '2026-12-31'], ['belum2', '2027-01-02'], ['belum7', '2027-01-07']])
  assert.match(p[0].teks, /gratis 14 hari sejak latihan pertamanya/)
  assert.match(p[0].teks, /mulai besok/)
  assert.match(p[0].teks, /https:\/\/contoh\.test\/privasi/)
  assert.match(susunPesanTrial({ ...m, sampai: null, dibuat: m.mulai })[0].teks, /mulai hari ini/)
  assert.deepEqual(['2026-12-30', '2026-12-31', '2027-01-02', '2027-02-01'].map((t) => pesanSekarang(p, t)?.kunci ?? null), [null, 'siap', 'belum2', 'belum7'])
})
test('siswa bimbel: satu pesan, tanpa harga dan tanpa masa coba', () => {
  const p = susunPesanTrial({ ...m, siswaBimbel: true })
  assert.deepEqual(kunci(p), ['bimbel'])
  assert.doesNotMatch(p[0].teks, /Rp|14 hari|kode/)
})
test('berhenti bimbel: 14 hari sejak dicabut, lalu tawaran; dekat TKA tanpa harga sama sekali', () => {
  const p = susunPesanTrial({ ...m, mulai: '2026-12-20', berhentiBimbel: '2027-01-01' })
  assert.deepEqual(kunci(p), ['berhenti', 'tawaran', 'akhir'])
  assert.match(p[0].teks, /sampai 14 Januari/)
  const dekat = susunPesanTrial({ ...m, mulai: '2026-12-20', sampai: '2027-04-06', berhentiBimbel: '2027-03-24' })
  assert.deepEqual(kunci(dekat), ['berhenti'])
  assert.doesNotMatch(dekat[0].teks, /Rp/)
  assert.match(dekat[0].teks, /cukup sampai TKA 5 April/)
})
test('mulai dekat TKA: Try Out 2 tidak dijanjikan', () => {
  const t = susunPesanTrial({ ...m, mulai: '2027-03-09', sampai: '2027-03-22' }).find((x) => x.kunci === 'tawaran')
  assert.match(t.teks, /satu try out terakhir/)
  assert.doesNotMatch(t.teks, /termasuk Try Out 2/)
  const tawaran = (mulai) => susunPesanTrial({ ...m, mulai, sampai: akhirTrial(mulai) }).find((x) => x.kunci === 'tawaran').teks
  assert.match(tawaran('2027-02-20'), /termasuk Try Out 2/, 'H-44')
  assert.match(tawaran('2027-02-21'), /satu try out terakhir/, 'H-43')
})
test('harga hanya di pesan yang ditandai, di semua ragam', () => {
  for (const x of semuaRagam) {
    for (const p of susunPesanTrial(x, 150000)) assert.equal(/Rp150\.000/.test(p.teks), p.butuhHarga, p.kunci)
    for (const p of susunPesanTrial(x, null)) assert.equal(p.teks.includes('[HARGA BELUM DIISI]'), p.butuhHarga, p.kunci)
  }
})
test('tidak ada klaim kenaikan, angka nol, atau isian kosong', () => {
  for (const x of semuaRagam) for (const p of susunPesanTrial({ ...x, sesi: 0, soal: 0, contoh: { bisa: null, belum: null } })) assert.doesNotMatch(p.teks, /\d+%|naik \d+|→|\b0 (sesi|soal)|null|undefined/)
})
test('siapa yang boleh meracik: umum sampai H-14, siswa bimbel sampai H-4', () => {
  assert.deepEqual([bisaRacik(14, false), bisaRacik(13, false), bisaRacik(4, true), bisaRacik(3, true)], [true, false, true, false])
})

test('masa gratis ditawarkan sampai 14 hari sebelum TKA, menurut tanggal WIB', () => {
  assert.equal(masihBisaTrial(new Date('2027-03-22T10:00:00Z')), true) // 14 hari lagi
  assert.equal(masihBisaTrial(new Date('2027-03-22T17:30:00Z')), false) // sudah 23 Maret di WIB
})
