/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hitungKemajuan, tentukanTahap, susunPesanKemajuan } from './kemajuan.ts'

const jw = (topikId, pola) => [...pola].map((c) => ({ topikId, benar: c === '1' }))

test('tahap: data kurang → null; ambang lancar dan kuat', () => {
  assert.equal(tentukanTahap(3, 4), null)
  assert.equal(tentukanTahap(2, 5), 'mulai')
  assert.equal(tentukanTahap(4, 5), 'lancar')
  assert.equal(tentukanTahap(5, 5), 'lancar') // 100% tapi baru 5 butir: belum "kuat"
  assert.equal(tentukanTahap(9, 10), 'kuat')
})
test('hanya jendela terakhir yang dihitung (anak yang membaik)', () => {
  const k = hitungKemajuan(jw('A', '0000000000' + '1111111111'), [{ topikId: 'A', skor: 0.2, jumlahButir: 5 }])[0]
  assert.equal(k.persenLatihan, 100)
  assert.equal(k.tahap, 'kuat')
  assert.equal(k.persenTryout, 20)
  assert.equal(k.terlatih, 20)
})
test('topik tanpa latihan tetap tampil dengan data try out', () => {
  const k = hitungKemajuan([], [{ topikId: 'B', skor: 0.4, jumlahButir: 4 }])[0]
  assert.equal(k.tahap, null)
  assert.equal(k.persenLatihan, null)
  assert.equal(k.persenTryout, 40)
})
test('pesan WhatsApp: hanya fakta latihan, tanpa persen per topik', () => {
  const dasar = { nama: 'Rani', hariLatihan: 9, soal: 72, hariLagi: 80, topik: ['Pecahan'], contoh: 'Contoh soal: X.' }
  const teks = susunPesanKemajuan(dasar)
  assert.match(teks, /9 hari dan mengerjakan 72 soal, 80 hari lagi/)
  assert.doesNotMatch(teks, /%|naik \d|Tes Perkembangan/)
  const tes = susunPesanKemajuan({ ...dasar, tes: [{ nomor: 1, persenTes: 70, persenTryout: 50 }] })
  assert.match(tes, /70 dari 100, Try Out 1: 50\. Satu tes bisa naik atau turun/)
})
