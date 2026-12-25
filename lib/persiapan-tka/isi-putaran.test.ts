import test from 'node:test'
import assert from 'node:assert/strict'
import type { BarisJawab, BarisSesi } from './dasar.ts'
import { MAKS_TERBUKA, rapikanIsi, soalLamaBoleh, type MasukanIsi } from './isi-putaran.ts'
import { jalurDasar } from './jalur-dasar.ts'
import type { Butir } from './pemilih.ts'
import { catatJawaban, topikBaru, type KeadaanTopik } from './putaran.ts'

const HARI = '2027-02-01'
const TOPIK = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
/** Per topik: 20 mudah, 18 sedang (2 benar/salah, 8 berformat TKA), 10 sulit. */
const bank: Butir[] = TOPIK.flatMap((topikId) =>
  Array.from({ length: 48 }, (_, i): Butir => ({ id: `${topikId}${String(i).padStart(2, '0')}`, topikId, peruntukan: 'latihan', bloom: i < 20 ? 1 + (i % 2) : i < 38 ? 3 + (i % 2) : 5, isian: false, tka: i >= 30 && i < 42, benarSalah: i === 20 || i === 21 })))
const dari = (t: string, n = 1) => bank.filter((b) => b.topikId === t && b.bloom >= 5).slice(0, n)
const setelah = (isi: string, tanggal = '2027-01-31', t: KeadaanTopik = topikBaru()) => {
  for (const x of isi) catatJawaban(t, x === '1', tanggal)
  return t
}
const rapikan = (m: Partial<MasukanIsi>) =>
  rapikanIsi({ pilihan: [], bank, sudahDilihat: new Set(), soalLama: new Set(), topik: new Map(), riwayat: new Map([['A', [true, true, true]]]), hariIni: HARI, progres: 0.5, batasiTerbuka: true, benih: 7, ...m })
const tingkat = (b: Butir) => (b.bloom <= 2 ? 'mudah' : b.bloom <= 4 ? 'sedang' : 'sulit')

test('satu putaran berisi 5 mudah, 4 sedang, 1 sulit, tanpa soal ganda', () => {
  const { butir } = rapikan({ pilihan: dari('A', 10) })
  assert.deepEqual(butir.map(tingkat), [...Array(5).fill('mudah'), ...Array(4).fill('sedang'), 'sulit'])
  assert.equal(new Set(butir.map((b) => b.id)).size, 10)
})

test('dasarnya belum siap: soal ke-10 tetap sedang', () => {
  assert.equal(tingkat(rapikan({ pilihan: dari('A'), topik: new Map([['A', setelah('000000000')]]), riwayat: new Map() }).butir[0]), 'sedang')
})

test('cek ingatan: soal sedang, bukan benar/salah, satu berformat TKA', () => {
  const { butir } = rapikan({ pilihan: dari('A', 3), topik: new Map([['A', setelah('1111111111', '2027-01-20')]]) })
  assert.ok(butir.every((b) => tingkat(b) === 'sedang' && !b.benarSalah))
  assert.equal(butir.filter((b) => b.tka).length, 1)
})

test('soal sedang habis: tidak diganti soal sulit, tempatnya diisi topik lain yang sedang berjalan', () => {
  const sudahDilihat = new Set(bank.filter((b) => b.topikId === 'A' && tingkat(b) === 'sedang').map((b) => b.id))
  const topik = new Map([['A', setelah('11111')], ['B', setelah('11')]])
  assert.equal(rapikan({ pilihan: dari('A'), sudahDilihat, topik }).butir[0].topikId, 'B')
  const sendiri = rapikan({ pilihan: dari('A'), sudahDilihat, topik: new Map([['A', setelah('11111')]]) }).butir[0]
  assert.ok(sudahDilihat.has(sendiri.id), 'tanpa topik lain: ulangan, bukan soal sulit')
})

test('paling banyak lima putaran berjalan, kecuali hari campuran dan jalur dasar', () => {
  const topik = new Map(TOPIK.slice(0, MAKS_TERBUKA).map((t, i) => [t, setelah('1'.repeat(i + 1))]))
  assert.equal(rapikan({ pilihan: dari('G'), topik }).butir[0].topikId, 'E', 'dialihkan ke putaran yang paling maju')
  assert.equal(rapikan({ pilihan: dari('G'), topik, batasiTerbuka: false }).butir[0].topikId, 'G')
})

test('topik yang diganti beristirahat 7 hari, juga di jalur dasar', () => {
  const macet = (tanggal: string) => new Map([['A', setelah('0'.repeat(20), tanggal)], ['B', setelah('1')]])
  assert.equal(rapikan({ pilihan: dari('A'), topik: macet('2027-01-26'), batasiTerbuka: false }).butir[0].topikId, 'B')
  assert.equal(rapikan({ pilihan: dari('A'), topik: macet('2027-01-25'), batasiTerbuka: false }).butir[0].topikId, 'A')
})

test('soal lama dibuka hanya bila soal baru setingkatnya habis dan sudah 21 hari', () => {
  const mudah = bank.filter((b) => b.topikId === 'A' && tingkat(b) === 'mudah').map((b) => b.id)
  const topik = new Map([['A', setelah('1')]])
  const boleh = (dilihat: string[], tanggal: string) =>
    soalLamaBoleh({ bank, topik, hariIni: HARI, sudahDilihat: new Set(dilihat), jawab: dilihat.map((butir_id): BarisJawab => ({ sesi_id: 's', butir_id, benar: false, alasan_salah: null, dijawab_pada: `${tanggal}T05:00:00Z` })) })
  assert.equal(boleh(mudah, '2027-01-11').size, mudah.length)
  assert.equal(boleh(mudah, '2027-01-12').size, 0)
  assert.equal(boleh(mudah.slice(1), '2027-01-01').size, 0, 'masih ada satu soal baru')
})

test('jalur dasar: masuk dari nilai atau tiga sesi pertama, keluar sesudah dua topik lulus', () => {
  const sesi = [1, 2, 3].map((n): BarisSesi => ({ id: `s${n}`, hari_ke: n, jenis: 'biasa', butir_ids: ['x'], alasan: null, selesai_pada: `2027-01-0${n}T05:00:00Z` }))
  const jawab = (benar: number) => Array.from({ length: 10 }, (_, i): BarisJawab => ({ sesi_id: `s${1 + (i % 3)}`, butir_id: `${i}`, benar: i < benar, alasan_salah: null, dijawab_pada: '2027-01-01T05:00:00Z' }))
  const m = { nilaiAwal: 50, sesi, jawab: jawab(4), topik: new Map<string, KeadaanTopik>() }
  assert.equal(jalurDasar(m), false)
  assert.equal(jalurDasar({ ...m, jawab: jawab(3) }), true)
  assert.equal(jalurDasar({ ...m, jawab: jawab(3), sesi: sesi.slice(0, 2) }), false)
  assert.equal(jalurDasar({ ...m, nilaiAwal: 19 }), true)
  assert.equal(jalurDasar({ ...m, nilaiAwal: 20 }), false)
  const lulus = setelah('1111111111')
  assert.equal(jalurDasar({ ...m, nilaiAwal: 0, topik: new Map([['A', lulus]]) }), true)
  assert.equal(jalurDasar({ ...m, nilaiAwal: 0, topik: new Map([['A', lulus], ['B', lulus]]) }), false)
})

test('cek ingatan yang jatuh tempo didahulukan sesudah satu soal pembuka, satu topik per sesi', () => {
  const topik = new Map([['A', setelah('1111111111', '2027-01-25')], ['B', setelah('1111111111', '2027-01-20')], ['C', setelah('1')]])
  const { butir } = rapikan({ pilihan: [...dari('C', 6)], topik })
  assert.deepEqual(butir.slice(0, 4).map((b) => b.topikId), ['C', 'B', 'B', 'B'], 'yang paling lama menunggu')
  assert.equal(butir.filter((b) => b.topikId === 'A').length, 0)
  const belum = rapikan({ pilihan: dari('C', 6), topik: new Map([['A', setelah('1111111111', '2027-01-26')]]) })
  assert.equal(belum.butir.some((b) => b.topikId === 'A'), false, 'hari ke-6: belum waktunya')
})

test('cek gagal: latihan 5 soal lebih dulu, ceknya di sesi berikutnya', () => {
  const t = setelah('100', '2027-01-31', setelah('1111111111', '2027-01-20'))
  assert.equal(rapikan({ pilihan: dari('C', 8), topik: new Map([['A', t]]) }).butir.filter((b) => b.topikId === 'A').length, 5)
})

test('putaran yang berakhir di sesi ini tidak disambung putaran baru di sesi yang sama', () => {
  const topik = new Map([['A', setelah('00000000')], ['B', setelah('1')]])
  const { butir } = rapikan({ pilihan: dari('A', 5), topik })
  assert.deepEqual(butir.map((b) => b.topikId), ['A', 'A', 'B', 'B', 'B'])
})
