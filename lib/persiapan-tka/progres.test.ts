import test from 'node:test'
import assert from 'node:assert/strict'
import type { BarisJawab } from './dasar.ts'
import { hasilHari, soalPerPutaran, topikBerstatus } from './progres.ts'
import { susunTopik } from './putaran.ts'
import { rentangTanggal, hariTanggal } from './tanggal.ts'

const hari = (n: number) => new Date(Date.UTC(2026, 11, 28 + n, 5)).toISOString()
let nomor = 0
const seri = (isi: string, n: number, topik_id = 'AC-13', tambahan: Partial<BarisJawab> = {}): BarisJawab[] =>
  [...isi].map((x) => ({ sesi_id: `s${n}`, butir_id: `b${nomor++}`, benar: x === '1', alasan_salah: null, dijawab_pada: hari(n), topik_id, ...tambahan }))
const kosong = { topikDari: new Map<string, string>(), nama: new Map([['AC-13', 'Ciri'], ['AC-14', 'Volume']]) }

test('soal dikelompokkan per putaran, terbaru dulu; cek ingatan sendiri; ulangan tidak ikut', () => {
  const jawab = [...seri('111100', 0), ...seri('1111', 1), ...seri('11', 3), ...seri('1', 5, 'AC-14'), ...seri('101', 8), ...seri('1', 20)]
  const k = soalPerPutaran(jawab, new Map(), 'AC-13')
  assert.deepEqual(k.map((x) => [x.jenis, x.nomor, x.benar, x.jawab.length, x.dari, x.sampai]), [
    ['cek', 0, 2, 3, '2027-01-05', '2027-01-05'],
    ['putaran', 1, 8, 10, '2026-12-28', '2026-12-29'],
  ])
  const dua = soalPerPutaran([...seri('1111100000', 0), ...seri('111', 2)], new Map(), 'AC-13')
  assert.deepEqual(dua.map((x) => [x.nomor, x.jawab.length]), [[2, 3], [1, 10]])
})

test('hasil per tanggal: rincian per topik, null bila tidak latihan', () => {
  const jawab = [...seri('11', 0), ...seri('100', 0, 'AC-14')]
  assert.deepEqual(hasilHari(jawab, '2026-12-28', kosong.topikDari, kosong.nama), { tanda: [true, true, true, false, false], topik: [{ nama: 'Ciri', benar: 2, soal: 2 }, { nama: 'Volume', benar: 1, soal: 3 }] })
  assert.equal(hasilHari(jawab, '2026-12-29', kosong.topikDari, kosong.nama), null)
})

test('urutan topik: belum menurut giliran, sedang menurut terakhir dilatih atau terbanyak benar', () => {
  const topik = susunTopik({ jawab: [...seri('111', 0), ...seri('1', 2, 'AC-14')], statik: kosong, hariIni: '2026-12-31' })
  assert.deepEqual(topikBerstatus(topik, 'belum', ['AC-20', 'AC-15'], false).map((t) => t.topikId), ['AC-20', 'AC-15', 'AC-16'])
  assert.deepEqual(topikBerstatus(topik, 'sedang', [], false).map((t) => t.topikId), ['AC-14', 'AC-13'])
  assert.deepEqual(topikBerstatus(topik, 'sedang', [], true).map((t) => t.topikId), ['AC-13', 'AC-14'])
  assert.equal(topikBerstatus(topik, 'belum', [], true).length, 17)
})

test('teks tanggal', () => {
  assert.equal(hariTanggal('2026-12-28'), 'Senin, 28 Des')
  assert.deepEqual([rentangTanggal('2026-12-28', '2026-12-31'), rentangTanggal('2026-12-30', '2027-01-02'), rentangTanggal('2027-01-01', '2027-01-01')], ['28 sampai 31 Des', '30 Des sampai 2 Jan', '1 Jan'])
})
