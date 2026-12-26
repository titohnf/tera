/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import test from 'node:test'
import assert from 'node:assert/strict'
import { faseSekarang, perkiraanTryOut2, rencanaRingkas, susunFase, tambahHari } from './peta.ts'
import { tesPantas } from './tes.ts'

test('susunFase: tanggal mengikuti rencana 24 Des 2026 - TKA 5 April 2027', () => {
  const f = susunFase('2026-12-24', '2027-04-05')
  assert.deepEqual(f.map((x) => [x.dari, x.sampai]), [
    ['2026-12-24', '2027-01-06'],
    ['2027-01-07', '2027-01-20'],
    ['2027-01-21', '2027-03-24'],
    ['2027-03-25', '2027-04-04'],
  ])
  assert.equal(faseSekarang(f, '2026-12-30'), 1)
  assert.equal(faseSekarang(f, '2027-01-20'), 2)
  assert.equal(faseSekarang(f, '2027-02-01'), 3)
  assert.equal(faseSekarang(f, '2027-04-03'), 4)
})

test('rencana ringkas: TKA 28 hari lagi menjadi tiga langkah', () => {
  const f = susunFase('2027-03-08', '2027-04-05')
  assert.deepEqual(f.map((x) => [x.no, x.rentang]), [[1, '1 minggu pertama'], [2, '1 minggu berikutnya'], [3, 'Sekitar 10 hari terakhir']])
})
test('berapa pun sisa harinya, fase bersambung tanpa celah dan berakhir sehari sebelum TKA', () => {
  const tka = '2027-04-05'
  for (let sisa = 1; sisa <= 120; sisa++) {
    const mulai = tambahHari(tka, -sisa)
    const f = susunFase(mulai, tka)
    assert.equal(f[0].dari, mulai, `H-${sisa}`)
    assert.equal(f[f.length - 1].sampai, '2027-04-04', `H-${sisa}`)
    f.forEach((x, i) => {
      assert.ok(x.dari <= x.sampai, `H-${sisa} fase ${x.no}`)
      if (i > 0) assert.equal(x.dari, tambahHari(f[i - 1].sampai, 1), `H-${sisa} fase ${x.no}`)
    })
    assert.equal(f.length === 4, !rencanaRingkas(mulai, tka))
  }
})

test('kapan pun mulainya, langkah-langkahnya memuat Try Out 2 lalu Try Out 3', () => {
  const tka = '2027-04-05'
  for (let sisa = 14; sisa <= 120; sisa++) {
    const mulai = tambahHari(tka, -sisa)
    const f = susunFase(mulai, tka)
    assert.deepEqual(f.map((x) => x.tes).filter(Boolean), [1, 2], `H-${sisa}`)
    const buka = Array.from({ length: sisa }, (_, d) => d).find((d) => tesPantas(d + 1, sisa - d, sisa).includes(1))!
    if (sisa >= 14) assert.ok(Math.abs((Date.parse(f.find((x) => x.tes === 1)!.sampai) - Date.parse(mulai)) / 86400000 - buka) <= 1, `H-${sisa}`)
  }
})

test('perkiraan Try Out 2 mundur bila anak absen, paling lambat H-30, dan fasenya mengikuti', () => {
  const a = { mulai: '2026-12-28', tanggalTka: '2027-04-05' }
  assert.equal(perkiraanTryOut2({ ...a, hariIni: '2026-12-28', hariKe: 1, selesaiHariIni: false }), '2027-01-24')
  assert.equal(perkiraanTryOut2({ ...a, hariIni: '2026-12-28', hariKe: 2, selesaiHariIni: true }), '2027-01-24', 'tidak bergeser sesudah latihan')
  assert.equal(perkiraanTryOut2({ ...a, hariIni: '2027-01-05', hariKe: 2, selesaiHariIni: false }), '2027-01-31')
  assert.equal(perkiraanTryOut2({ ...a, hariIni: '2027-03-01', hariKe: 2, selesaiHariIni: false }), '2027-03-06')
  assert.equal(perkiraanTryOut2({ ...a, hariIni: '2027-02-10', hariKe: 28, selesaiHariIni: false }), '2027-02-10', 'sudah terbuka')
  assert.equal(susunFase(a.mulai, a.tanggalTka, '2027-01-31')[1].sampai, '2027-01-31')
  for (let n = 0; n < 95; n++) {
    const f = susunFase(a.mulai, a.tanggalTka, tambahHari(a.mulai, n))
    assert.ok(f.every((x, i) => x.dari <= x.sampai && (i === 0 || x.dari === tambahHari(f[i - 1].sampai, 1))), `hari ${n}`)
  }
})

test('lama fase sebelum mulai ditulis dibulatkan', () => {
  assert.deepEqual(susunFase('2027-02-20', '2027-04-05').slice(0, 2).map((f) => f.rentang), ['1 minggu pertama', '1 minggu berikutnya'])
  assert.deepEqual(susunFase('2027-02-14', '2027-04-05').slice(0, 2).map((f) => f.rentang), ['10 hari pertama', '10 hari berikutnya'])
})
