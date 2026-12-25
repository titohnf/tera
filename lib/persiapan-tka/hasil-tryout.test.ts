import test from 'node:test'
import assert from 'node:assert/strict'
import { arahNilai, BIDANG_TRYOUT, daftarHasil, hasilPerBidang, hasilPerTopik, kalimatBenar, menujuKategori, namaDiKalimat, nasionalDari, topikLulusDiTryout, ulanganSesudahTryout } from './hasil-tryout.ts'
import type { StatusTopik } from './tipe.ts'

/** 30 soal; `benar`: nomor yang benar penuh, `sebagian`: setengah skor. */
const paket = (benar: number[], sebagian: number[] = []) => Array.from({ length: 30 }, (_, i) => ({ nomor: i + 1, bobot: 2, skor: benar.includes(i + 1) ? 2 : sebagian.includes(i + 1) ? 1 : 0 }))
const semua = Array.from({ length: 30 }, (_, i) => i + 1)

test('ke-30 nomor masuk tepat satu topik, dan 15 topik teruji', () => {
  const nomor = BIDANG_TRYOUT.flatMap((b) => b.topik.flatMap(([, n]) => n))
  assert.deepEqual([...nomor].sort((a, b) => a - b), semua)
  assert.equal(hasilPerTopik(paket(semua)).size, 15)
})

test('jawaban sebagian ikut persen bidang, tetapi bukan "benar"', () => {
  const [bilangan] = hasilPerBidang(paket([4], [7]))
  assert.deepEqual(bilangan.topik[0], { topikId: 'AC-22', benar: 1, soal: 2 })
  assert.equal(bilangan.persen, Math.round((3 / 24) * 100))
})

test('ragam hasil: nol, rendah, sempurna, dan daftar yang didahulukan', () => {
  assert.equal(daftarHasil(paket([]), []).ragam, 'nol')
  assert.equal(daftarHasil(paket([], [1]), []).ragam, 'rendah')
  assert.deepEqual([daftarHasil(paket(semua), []).ragam, daftarHasil(paket(semua), []).latih], ['sempurna', []])
  const h = daftarHasil(paket([1, 2, 4, 7]), ['AC-31', 'AC-16'])
  assert.equal(h.ragam, 'biasa')
  assert.equal(h.benar[0], 'AC-22', 'soal terbanyak dulu')
  assert.deepEqual(h.latih.slice(0, 2), ['AC-31', 'AC-16'])
})

test('jarak ke kategori berikutnya dan arah nilai', () => {
  assert.deepEqual([54, 55, 84, 85].map(menujuKategori), ['1 poin lagi menuju Memadai', '15 poin lagi menuju Baik', '1 poin lagi menuju Istimewa', 'Kategori Istimewa'])
  assert.deepEqual([arahNilai(49, 52), arahNilai(49, 51), arahNilai(49, 46)], ['naik', 'tetap', 'turun'])
})

test('topik lulus di try out: minimal delapan soal; yang di bawah setengah dicek lagi', () => {
  const status = (ids: string[], s: StatusTopik = 'kuat') => new Map(ids.map((id): [string, StatusTopik] => [id, s]))
  assert.equal(topikLulusDiTryout(paket(semua), status(['AC-22', 'AC-24'])), null, 'baru 7 soal')
  const lulus = status(['AC-15', 'AC-31'])
  const h = topikLulusDiTryout(paket([16, 27, 28, 29, 30]), lulus)
  assert.deepEqual(h, { benar: 5, soal: 8, cekLagi: [{ topikId: 'AC-15', benar: 1, soal: 4 }] })
  const isi = { soal: paket([16, 27, 28, 29, 30]), soalSesudah: new Map<string, number>() }
  assert.deepEqual(ulanganSesudahTryout({ ...isi, statusSaatItu: lulus }), ['AC-15'])
  assert.deepEqual(ulanganSesudahTryout({ ...isi, statusSaatItu: status(['AC-15', 'AC-31'], 'lulus') }), [], 'cek ingatannya sudah terjadwal')
  assert.deepEqual(ulanganSesudahTryout({ ...isi, statusSaatItu: lulus, soalSesudah: new Map([['AC-15', 3]]) }), [], 'sekali saja')
})

test('patokan nasional hanya bila datanya mencakup separuh bobot', () => {
  const soal = (nasional: number | null, bobot = 1) => ({ nomor: 1, bobot, skor: 0, kompetensi: { indikator: { nasional } } })
  assert.equal(nasionalDari([soal(40), soal(60), soal(null)]), 50)
  assert.equal(nasionalDari([soal(40), soal(null), soal(null)]), null)
  assert.equal(nasionalDari([]), null)
})

test('kalimat jumlah benar dan nama di tengah kalimat', () => {
  assert.equal(kalimatBenar(paket([1, 2], [3])), '2 dari 30 soal benar, 1 benar sebagian')
  assert.equal(kalimatBenar(paket([1])), '1 dari 30 soal benar')
  assert.deepEqual(['Try Out 2', 'Try out terakhir'].map(namaDiKalimat), ['Try Out 2', 'try out terakhir'])
})
