/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import test from 'node:test'
import assert from 'node:assert/strict'
import { faseSekarang, kelompokkanTopik, rencanaRingkas, susunFase, tambahHari } from './peta.ts'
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

test('kelompokkanTopik: menunggu dipilah menurut prasyarat', () => {
  const t = (id, status) => ({ topikId: id, nama: id, awal: 10, sekarang: null, target: null, status })
  const topik = [t('A', 'dilatih'), t('B', 'menunggu'), t('C', 'menunggu'), t('D', 'tercapai'), t('E', 'menunggu')]
  const pras = new Map([['B', ['A']], ['C', ['B']], ['E', ['D']]])
  const k = kelompokkanTopik(topik, pras)
  assert.deepEqual(k.kuat.map((x) => x.topikId), ['D'])
  assert.deepEqual(k.fase2.map((x) => x.topik.topikId).sort(), ['B', 'E'])
  assert.deepEqual(k.fase3.map((x) => x.topik.topikId), ['C'])
})

test('rencana ringkas: TKA 28 hari lagi menjadi tiga langkah', () => {
  const f = susunFase('2027-03-08', '2027-04-05')
  assert.deepEqual(f.map((x) => [x.no, x.rentang]), [[1, '10 hari pertama'], [2, '1 minggu berikutnya'], [3, 'Sekitar 10 hari terakhir']])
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

test('rencana empat langkah menjanjikan Try Out 2 tepat bila memang dibuka, pada hari dibukanya', () => {
  const tka = '2027-04-05'
  for (let sisa = 14; sisa <= 120; sisa++) {
    const mulai = tambahHari(tka, -sisa)
    const dua = susunFase(mulai, tka).find((f) => f.tes === 1)
    const buka = Array.from({ length: sisa }, (_, d) => d).find((d) => tesPantas(d + 1, sisa - d, sisa).includes(1))
    assert.equal(!!dua, buka !== undefined, `H-${sisa}`)
    if (dua) assert.ok(Math.abs((Date.parse(dua.sampai) - Date.parse(mulai)) / 86400000 - buka) <= 1, `H-${sisa}`)
  }
})
