import test from 'node:test'
import assert from 'node:assert/strict'
import { bannerTampil } from './banner.ts'

const r = { trialSampai: '2027-01-14', buktiDikirim: false, soalDikerjakan: 24, hariLatihan: 3, hariLagi: 80 }

test('hari biasa: hanya sesudah latihan selesai, mulai hari latihan ke-3', () => {
  assert.equal(bannerTampil(r, '2027-01-05', false), false)
  assert.equal(bannerTampil(r, '2027-01-05', true), true)
  assert.equal(bannerTampil({ ...r, hariLatihan: 2 }, '2027-01-05', true), false)
})

test('empat hari terakhir masa gratis: tampil juga sebelum latihan, lalu berhenti', () => {
  assert.equal(bannerTampil(r, '2027-01-10', false), false)
  assert.equal(bannerTampil({ ...r, hariLatihan: 1 }, '2027-01-11', false), true)
  assert.equal(bannerTampil(r, '2027-01-14', false), true)
  assert.equal(bannerTampil(r, '2027-01-15', true), false)
})

test('tidak pernah: belum latihan, bukti sudah dikirim, paket penuh, menjelang TKA', () => {
  for (const x of [{ soalDikerjakan: 0 }, { buktiDikirim: true }, { trialSampai: null }, { hariLagi: 3 }]) assert.equal(bannerTampil({ ...r, ...x }, '2027-01-14', true), false)
})
