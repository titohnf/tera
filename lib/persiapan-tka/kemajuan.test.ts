/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hitungKemajuan, hitungHasilCek, tentukanTahap, susunPesanKemajuan } from './kemajuan.ts'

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
test('hasil cek dibandingkan dengan try out', () => {
  const r = hitungHasilCek(jw('A', '110'), [{ topikId: 'A', skor: 0.24, jumlahButir: 5 }])
  assert.deepEqual(r, [{ topikId: 'A', persenTryout: 24, persenCek: 67, soal: 3 }])
})
test('pesan WhatsApp: jujur dan memuat cek', () => {
  const teks = susunPesanKemajuan({
    nama: 'Gervasius',
    hariKe: 15,
    hariLagi: 80,
    topik: [
      { nama: 'Pecahan campuran', kemajuan: { topikId: 'A', persenTryout: 8, terlatih: 12, persenLatihan: 75, tahap: 'lancar' } },
      { nama: 'Satuan baku', kemajuan: { topikId: 'B', persenTryout: 40, terlatih: 3, persenLatihan: null, tahap: null } },
    ],
    cek: { hari: 13, topik: [{ nama: 'Pecahan campuran', persenTryout: 8, persenCek: 67 }] },
  })
  assert.match(teks, /14 hari latihan, 80 hari lagi menuju TKA/)
  assert.match(teks, /Mulai lancar: Pecahan campuran/)
  assert.match(teks, /8% di try out → 67% di cek/)
  assert.match(teks, /bukan prediksi nilai TKA/)
})

test('pesan WhatsApp memuat Tes Perkembangan: naik, sama, dan turun dengan bahasa jujur', () => {
  const dasar = { nama: 'A', hariKe: 30, hariLagi: 60, topik: [], cek: null }
  const naik = susunPesanKemajuan({ ...dasar, tes: [{ nomor: 1, persenTes: 70, persenTryout: 50 }] })
  assert.match(naik, /Tes Perkembangan 1: soal baru dijawab benar 70%.*naik 20 poin/)
  const turun = susunPesanKemajuan({ ...dasar, tes: [{ nomor: 2, persenTes: 40, persenTryout: 50 }] })
  assert.match(turun, /Tes Perkembangan 2.*40%.*bisa bergerak naik turun/)
  assert.doesNotMatch(turun, /turun \d+ poin/)
  const sama = susunPesanKemajuan({ ...dasar, tes: [{ nomor: 1, persenTes: 50, persenTryout: 50 }] })
  assert.match(sama, /sama dengan try out pertama: 50%/)
  assert.doesNotMatch(susunPesanKemajuan(dasar), /Tes Perkembangan/)
})
