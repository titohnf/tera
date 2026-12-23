/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pilihFakta } from './fakta.ts'

const dasar = { hariKe: 5, hariLagi: 90, tenang: false, ujian: false, istirahat: false, sesiPendek: false, salahBeruntun: 0, kemajuan: [], intiTopik: null }

test('Hari-H dan hari tenang memakai strategi / tidur, mengalahkan pola lain', () => {
  assert.match(pilihFakta({ ...dasar, ujian: true, tenang: true, salahBeruntun: 9 }).isi, /dilewati dulu/)
  assert.match(pilihFakta({ ...dasar, tenang: true }).isi, /Tidur cukup/)
})
test('salah berturut-turut ≥3 menenangkan', () => {
  assert.match(pilihFakta({ ...dasar, salahBeruntun: 3 }).isi, /Salah pada soal baru itu normal/)
  assert.doesNotMatch(pilihFakta({ ...dasar, salahBeruntun: 2 }).isi, /normal/)
})
test('kemajuan hanya bila naik ≥15 poin dan angkanya nyata', () => {
  const k = [{ nama: 'Pecahan senilai', persenTryout: 40, persenLatihan: 65 }]
  assert.match(pilihFakta({ ...dasar, kemajuan: k }).isi, /baru benar 40%.*65%/)
  assert.doesNotMatch(pilihFakta({ ...dasar, kemajuan: [{ nama: 'X', persenTryout: 50, persenLatihan: 60 }] }).isi, /baru benar/)
  assert.doesNotMatch(pilihFakta({ ...dasar, kemajuan: [{ nama: 'X', persenTryout: null, persenLatihan: 90 }] }).isi, /baru benar/)
})
test('mulai H-30 strategi; istirahat/pendek kebiasaan; kaitan hanya bila ada lanjutan', () => {
  assert.match(pilihFakta({ ...dasar, hariLagi: 30 }).isi, /dilewati dulu/)
  assert.match(pilihFakta({ ...dasar, istirahat: true }).isi, /Belajar sedikit tiap hari/)
  assert.match(pilihFakta({ ...dasar, sesiPendek: true }).isi, /Belajar sedikit tiap hari/)
  assert.match(pilihFakta({ ...dasar, intiTopik: { nama: 'Keliling', lanjutan: ['Luas'] } }).isi, /mantap di Keliling.*Luas/)
  assert.doesNotMatch(pilihFakta({ ...dasar, intiTopik: { nama: 'Keliling', lanjutan: [] } }).isi, /mantap di/)
})
test('tanpa data khusus: berputar menurut hari ke', () => {
  assert.notEqual(pilihFakta({ ...dasar, hariKe: 3 }).isi, pilihFakta({ ...dasar, hariKe: 4 }).isi)
})
