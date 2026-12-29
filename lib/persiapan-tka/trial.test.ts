/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { akhirTrial, bisaRacik, gratisMuat, isiTanpaGratis, pesanSekarang, susunPesanTrial, tanpaMasaGratis, tawaranPendaftar, trialHabis } from './trial.ts'
import { jadwalTes } from './tes.ts'

const m = { nama: 'Rani', namaWali: null, kode: 'ABC123', alamatMasuk: 'https://contoh.test', alamatOrangTua: 'https://contoh.test/ortu', dibuat: '2026-12-31', mulai: '2027-01-01', sampai: '2027-01-14', tanggalTka: '2027-04-05', nilaiTryout: 67, topik: ['Pecahan'], sesi: 9, soal: 72, contoh: { bisa: 'Pecahan', belum: 'Satuan' } }
const kunci = (p) => p.map((x) => x.kunci)
const semuaRagam = [m, { ...m, mulai: '2027-03-29', sampai: '2027-03-28' }, { ...m, sampai: null }, { ...m, siswaBimbel: true }, { ...m, berhentiBimbel: '2027-01-01' }, { ...m, mulai: '2027-03-09', sampai: '2027-03-22' }, { ...m, mulai: '2027-03-16', sampai: '2027-03-15' }]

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
  assert.match(p[0].teks, /Gratis 14 hari/)
  assert.ok(p[0].teks.length < 520, 'pesan pertama harus pendek')
  assert.match(p[0].teks, /mulai besok/)
  assert.match(p[0].teks, /contoh\.test\/privasi/)
  assert.doesNotMatch(susunPesanTrial({ ...m, sampai: null, dibuat: m.mulai })[0].teks, /besok/)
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
test('mulai dekat TKA: kedua try out tetap disebut, dengan jarak yang dirapatkan', () => {
  const tawaran = (mulai) => susunPesanTrial({ ...m, mulai, sampai: akhirTrial(mulai) }).find((x) => x.kunci === 'tawaran').teks
  assert.match(tawaran('2027-02-20'), /termasuk Try Out 2 dan Try Out 3/, 'H-44')
  for (const mulai of ['2027-02-21', '2027-03-09']) {
    assert.match(tawaran(mulai), /Try Out 2 dan Try Out 3 kalau belum dikerjakan/)
    assert.match(tawaran(mulai), /kami rapatkan/)
  }
})
test('mulai kurang dari 27 hari: tanpa masa gratis, satu pesan bayar', () => {
  const isi = isiTanpaGratis('2027-03-29')
  assert.deepEqual(isi, { mulai: '2027-03-29', trial_sampai: '2027-03-28', menunggu_mulai: false })
  assert.equal(trialHabis(isi.trial_sampai, isi.mulai), true)
  assert.equal(tanpaMasaGratis(isi.mulai, isi.trial_sampai), true)
  assert.deepEqual([null, '2027-04-11'].map((s) => tanpaMasaGratis(isi.mulai, s)), [false, false])
  const p = susunPesanTrial({ ...m, dibuat: isi.mulai, mulai: isi.mulai, sampai: isi.trial_sampai })
  assert.deepEqual(kunci(p), ['bayar'])
  assert.match(p[0].teks, /Try Out 2, Try Out 3, dan latihan hariannya/)
  assert.match(p[0].teks, /privasi/)
  assert.doesNotMatch(p[0].teks, /cocok/) // tidak punya masa mencoba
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
test('meracik boleh sampai H-4, masa gratis sampai H-27', () => {
  assert.deepEqual([4, 3].map(bisaRacik), [true, false])
  assert.deepEqual([27, 26].map(gratisMuat), [true, false])
})
test('tawaran di halaman depan menurut tanggal WIB', () => {
  const t = (x) => tawaranPendaftar(new Date(x))
  assert.equal(t('2027-03-09T10:00:00Z'), 'gratis') // 27 hari lagi
  assert.equal(t('2027-03-09T17:30:00Z'), 'bayar') // sudah 10 Maret di WIB
  assert.equal(t('2027-04-01T10:00:00Z'), 'bayar') // 4 hari lagi
  assert.equal(t('2027-04-01T17:30:00Z'), 'tryout')
})

test('pesan yang menyuruh melihat kemajuan atau membayar memuat tautan halaman orang tua sekali saja', () => {
  const p = [...susunPesanTrial(m), ...susunPesanTrial({ ...m, mulai: '2027-03-29', sampai: '2027-03-28' })]
  for (const x of p) assert.equal(x.teks.split('/ortu\nKalau diminta kode: *ABC123*').length - 1, x.kunci === 'hari4' ? 0 : 1, x.kunci)
  for (const x of p) assert.doesNotMatch(x.teks, /Profil/)
})

test('siapa pun yang mendapat masa gratis: Try Out 3 baru terbuka sesudah masa gratisnya habis', () => {
  for (let lama = 4; lama <= 120; lama++) if (gratisMuat(lama)) assert.ok(jadwalTes(lama).tiga < lama - 13, `mulai H-${lama}`)
})

test('pesan pertama menyapa dengan nama panggilan', () => {
  const teks = (nama) => susunPesanTrial({ ...m, nama, sampai: null })[0].teks
  assert.match(teks('Rani Putri Utami'), /Terima kasih, Rani sudah/)
  for (const n of ['Muhammad Rafi Akbar', 'M. Rafi Akbar', 'Mohamad Rafi Akbar', 'Siti Aminah Zahra']) assert.match(teks(n), new RegExp(`Terima kasih, ${n.split(' ').slice(0, 2).join(' ')} sudah`))
})

test('peserta try out bimbel diperkenalkan ke programnya, yang mendaftar sendiri tidak', () => {
  const teks = susunPesanTrial({ ...m, sampai: null, daftarSendiri: false, hariLagi: 100 })[0].teks
  assert.match(teks, /TKA tinggal 100 hari lagi\. Supaya Rani lebih siap/)
  assert.match(teks, /khusus Matematika SD/)
  assert.match(teks, /Coba gratis 14 hari\*\nBuka: https:\/\/contoh\.test\nKode Rani: \*ABC123\*/)
  assert.match(teks, /Rp49\.000/)
  assert.match(teks, /privasi/)
  assert.doesNotMatch(teks, /Nilai Matematikanya/)
  assert.doesNotMatch(susunPesanTrial({ ...m, sampai: null, daftarSendiri: true, hariLagi: 100 })[0].teks, /program baru/)
})
