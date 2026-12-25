/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { susunPesanKemajuan } from './kemajuan.ts'

test('pesan WhatsApp: hanya fakta latihan, tanpa persen per topik', () => {
  const dasar = { nama: 'Rani', hariLatihan: 9, soal: 72, hariLagi: 80, topik: ['Pecahan'], contoh: 'Contoh soal: X.' }
  const teks = susunPesanKemajuan(dasar)
  assert.match(teks, /9 hari dan mengerjakan 72 soal, 80 hari lagi/)
  assert.doesNotMatch(teks, /%|naik \d|Tes Perkembangan/)
  const tes = susunPesanKemajuan({ ...dasar, tes: [{ nomor: 1, persenTes: 70, persenTryout: 50 }] })
  assert.match(tes, /70 dari 100, Try Out 1: 50\. Satu tes bisa naik atau turun/)
})
