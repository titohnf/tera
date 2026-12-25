import test from 'node:test'
import assert from 'node:assert/strict'
import type { BarisJawab } from './dasar.ts'
import { giliran, keadaanTopik, perluDibantu, statusTopik, susunTopik } from './putaran.ts'

const hari = (n: number) => new Date(Date.UTC(2027, 0, 1 + n, 5)).toISOString()
const tgl = (n: number) => hari(n).slice(0, 10)
let nomor = 0
/** "1" benar, "0" salah; semua soal berbeda, dijawab pada hari `n`. */
const seri = (isi: string, n: number, tambahan: Partial<BarisJawab> = {}): BarisJawab[] =>
  [...isi].map((x) => ({ sesi_id: `s${n}`, butir_id: `b${nomor++}`, benar: x === '1', alasan_salah: null, dijawab_pada: hari(n), topik_id: 'AC-13', ...tambahan }))
const topik = (...jawab: BarisJawab[][]) => keadaanTopik(jawab.flat(), new Map()).get('AC-13')!
const LULUS = '1111111100'

test('8 benar sebelum soal ke-10: putaran belum selesai dan belum lulus', () => {
  assert.equal(statusTopik(topik(seri('11111111', 0))), 'sedang')
  assert.equal(statusTopik(topik(seri('111111110', 0))), 'sedang')
  const t = topik(seri(LULUS, 0))
  assert.equal(statusTopik(t), 'lulus')
  assert.deepEqual(t.putaran, [{ nomor: 1, benar: 8, soal: 10, selesai: tgl(0) }])
})

test('gagal lalu lulus: tiap putaran dihitung dari 0', () => {
  assert.equal(statusTopik(topik(seri('1111111000', 0), seri('1', 1))), 'sedang', '7 + 1 tidak dijumlahkan')
  const t = topik(seri('1111111000', 0), seri(LULUS, 1))
  assert.deepEqual([statusTopik(t), t.lulusPada, t.putaran.map((p) => p.benar)], ['lulus', tgl(1), [7, 8]])
})

test('cek ingatan baru dihitung mulai hari ke-7 sesudah lulus', () => {
  const enam = topik(seri(LULUS, 0), seri('111', 6))
  assert.deepEqual([statusTopik(enam), enam.cek.soal], ['lulus', 0])
  assert.equal(giliran(enam, tgl(6)).jenis, 'ulasan')
  assert.equal(giliran(enam, tgl(7)).jenis, 'cek')
  const tujuh = topik(seri(LULUS, 0), seri('101', 7))
  assert.deepEqual([statusTopik(tujuh), tujuh.kuatPada], ['kuat', tgl(7)])
})

test('cek gagal sekali: latihan 5 soal lalu cek lagi', () => {
  const t = topik(seri(LULUS, 0), seri('100', 7))
  assert.deepEqual([t.fase, statusTopik(t)], ['latihan', 'lulus'])
  assert.equal(statusTopik(topik(seri(LULUS, 0), seri('100', 7), seri('00000', 8), seri('110', 9))), 'kuat')
})

test('cek gagal dua kali: putaran baru, status tetap lulus, dan sesudah lulus lagi menunggu 7 hari', () => {
  const awal = [seri(LULUS, 0), seri('100', 7), seri('11111', 8), seri('001', 9)]
  const t = topik(...awal)
  assert.deepEqual([t.fase, statusTopik(t), giliran(t, tgl(10)).jenis], ['putaran', 'lulus', 'putaran'])
  assert.equal(statusTopik(topik(...awal, seri('0000000000', 10))), 'lulus', 'lulus tidak dicabut')
  const lagi = topik(...awal, seri(LULUS, 10))
  assert.deepEqual([giliran(lagi, tgl(16)).jenis, giliran(lagi, tgl(17)).jenis, lagi.lulusPada], ['ulasan', 'cek', tgl(0)])
})

test('soal lama dihitung mulai 21 hari sesudah terakhir dikerjakan', () => {
  const awal = seri('1100000000', 0)
  const ulang = (n: number) => awal.slice(0, 1).map((j) => ({ ...j, sesi_id: `s${n}`, dijawab_pada: hari(n) }))
  assert.equal(topik(awal, ulang(20)).putaran.length, 1)
  assert.equal(topik(awal, ulang(21)).putaran.length, 2)
  assert.equal(topik(awal, ulang(20), ulang(40)).putaran.length, 1, 'dihitung dari terakhir dikerjakan, bukan dari pertama')
})

test('ganti topik: gagal dua kali tanpa naik, atau gagal tiga kali', () => {
  const p = (benar: number, n: number) => seri('1'.repeat(benar) + '0'.repeat(10 - benar), n)
  assert.equal(topik(p(3, 0)).digantiPada, null)
  assert.equal(topik(p(3, 0), p(3, 1)).digantiPada, tgl(1))
  assert.equal(topik(p(3, 0), p(5, 1)).digantiPada, null, 'naik: dapat putaran ketiga')
  assert.equal(topik(p(3, 0), p(5, 1), p(6, 2)).digantiPada, tgl(2))
  assert.equal(topik(p(3, 0), p(3, 1), p(4, 9)).kaliDiganti, 1, 'sesudah diganti hitungannya mulai lagi')
})

test('soal tantangan tidak dihitung, soal yang ditarik dari bank tetap dihitung', () => {
  assert.equal(topik(seri('111111111', 0), seri('1', 0, { bagian: 'tantangan' })).putaran[0].soal, 9)
  assert.equal(keadaanTopik(seri('1', 0, { topik_id: null }), new Map()).size, 0)
  assert.equal(topik(seri(LULUS, 0)).putaran[0].soal, 10, 'topik dibaca dari baris jawabannya, bukan dari bank')
})

test('daftar topik selalu 19, dengan tambahan hari ini', () => {
  const jawab = [...seri('11111', 0), ...seri('11100', 1)]
  const semua = susunTopik({ jawab, statik: { topikDari: new Map(), nama: new Map([['AC-13', 'Ciri']]) }, hariIni: tgl(1) })
  assert.equal(semua.length, 19)
  assert.equal(semua.filter((t) => t.status === 'belum').length, 18)
  const t = semua.find((x) => x.topikId === 'AC-13')!
  assert.deepEqual([t.status, t.tambahHariIni, t.lulusHariIni, t.garis], ['lulus', 5, true, { jenis: 'putaran', benar: 8, soal: 10, dari: 10, tanda: [] }])
})

test('soal lama tidak pernah dihitung sebagai cek ingatan, dan soal ulangan tidak masuk putaran', () => {
  const lulus = seri(LULUS, 0)
  const lagi = (asal: BarisJawab[], n: number, tambahan: Partial<BarisJawab> = {}) => asal.map((j) => ({ ...j, sesi_id: `s${n}`, dijawab_pada: hari(n), ...tambahan }))
  const t = topik(lulus, lagi(lulus.slice(0, 3), 30))
  assert.deepEqual([statusTopik(t), t.cek.soal], ['lulus', 0])
  const gagal = seri('1100000000', 0)
  assert.equal(topik(gagal, lagi(gagal.slice(0, 1), 30, { bagian: 'ulang' })).putaran.length, 1)
})

test('kabar untuk admin: topik yang diganti, dua minggu, hilang begitu lulus', () => {
  const gagal = [...seri('0000000000', 0), ...seri('0000000000', 1)]
  const kabar = (jawab: BarisJawab[], n: number) => perluDibantu(susunTopik({ jawab, statik: { topikDari: new Map(), nama: new Map([['AC-13', 'Ciri']]) }, hariIni: tgl(n) }), tgl(n))
  assert.deepEqual(kabar(gagal, 2), [{ nama: 'Ciri', pada: tgl(1) }])
  assert.equal(kabar(gagal.slice(0, 10), 2).length, 0, 'baru gagal sekali')
  assert.deepEqual([14, 15].map((n) => kabar(gagal, n).length), [1, 0])
  assert.equal(kabar([...gagal, ...seri(LULUS, 9)], 10).length, 0)
})
