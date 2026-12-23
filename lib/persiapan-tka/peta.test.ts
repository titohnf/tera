/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import test from 'node:test'
import assert from 'node:assert/strict'
import { faseSekarang, kelompokkanTopik, susunFase } from './peta.ts'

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
