import test from 'node:test'
import assert from 'node:assert/strict'
import type { BarisJawab } from './dasar.ts'
import { contohCara } from './contoh-cara.ts'
import { contohTertunda, pilihLayarHasil } from './layar-hasil.ts'
import { keadaanTopik } from './putaran.ts'

// Hari ke-0 = Senin, 4 Jan 2027.
const hari = (n: number) => new Date(Date.UTC(2027, 0, 4 + n, 5)).toISOString()
const tgl = (n: number) => hari(n).slice(0, 10)
let nomor = 0
const seri = (topik: string, isi: string, n: number): BarisJawab[] => [...isi].map((x) => ({ sesi_id: `s${n}`, butir_id: `b${nomor++}`, benar: x === '1', alasan_salah: null, dijawab_pada: hari(n), topik_id: topik }))
const p = (topik: string, benar: number, n: number) => seri(topik, '1'.repeat(benar) + '0'.repeat(10 - benar), n)
const keadaan = (...j: BarisJawab[][]) => keadaanTopik(j.flat().sort((a, b) => (a.dijawab_pada < b.dijawab_pada ? -1 : a.dijawab_pada > b.dijawab_pada ? 1 : 0)), new Map())
const layar = (n: number, aktif: string[], ...j: BarisJawab[][]) => pilihLayarHasil({ topik: keadaan(...j), hariIni: tgl(n), nama: new Map(), aktif })

test('tanpa yang berakhir hari ini: tidak ada layar', () => {
  assert.equal(layar(1, [], p('A', 9, 0)), null)
  assert.equal(layar(0, [], seri('A', '111', 0)), null)
})

test('belum lulus: putaran pertama langsung contoh, yang naik menyebut kedua angkanya', () => {
  assert.deepEqual(layar(0, [], p('A', 3, 0)), { jenis: 'contoh', topikId: 'A', nama: 'A', ke: 1 })
  assert.deepEqual(layar(1, [], p('A', 3, 0), p('A', 5, 1)), { jenis: 'naik', benar: 5, sebelumnya: 3, topikId: 'A', nama: 'A', ke: 2 })
  assert.equal(layar(9, [], p('A', 3, 0), p('A', 3, 1), p('A', 5, 9))?.jenis, 'contoh', 'putaran pertama sesudah istirahat tidak dibandingkan')
})

test('satu layar per hari, menurut urutan; hasil yang sama digabung', () => {
  const lulus = [p('A', 8, 0), p('B', 9, 0)]
  assert.deepEqual(layar(0, [], ...lulus, p('C', 2, 0)), { jenis: 'lulus', topik: [{ nama: 'A', benar: 8 }, { nama: 'B', benar: 9 }] })
  assert.deepEqual(layar(7, [], ...lulus, seri('A', '101', 7), p('C', 8, 7)), { jenis: 'kuat', ke: 1, topik: [{ nama: 'A', tanda: [true, false, true] }] })
  assert.deepEqual(layar(7, [], p('A', 8, 0), seri('A', '100', 7), p('C', 1, 7)), { jenis: 'lupa', ke: 1, topik: [{ nama: 'A', tanda: [true, false, false] }] })
})

test('topik diganti: berikutnya bukan topik yang istirahat atau sudah lulus; dua kali sepekan saja', () => {
  const ganti = (t: string, n: number) => [...p(t, 2, n - 1), ...p(t, 2, n)]
  assert.deepEqual(layar(1, ['A', 'B', 'C'], ganti('A', 1), p('B', 8, 0)), { jenis: 'ganti', istirahat: ['A'], berikut: ['C'] })
  const tiga = [ganti('A', 1), ganti('B', 2), ganti('C', 3)]
  assert.equal(layar(2, [], ...tiga)?.jenis, 'ganti')
  assert.equal(layar(3, [], ...tiga), null, 'yang ketiga pekan itu tanpa layar')
  assert.equal(layar(8, [], ganti('A', 1), ganti('B', 2), ganti('C', 8))?.jenis, 'ganti', 'pekan berikutnya mulai lagi')
})

test('contoh yang kalah urutan ditampilkan sebelum soal berikutnya, sekali saja', () => {
  const kalah = [p('A', 3, 0), p('B', 9, 0)]
  assert.equal(contohTertunda(keadaan(...kalah), 'A'), 1)
  assert.equal(contohTertunda(keadaan(...kalah, seri('A', '1', 1)), 'A'), null, 'putaran berikutnya sudah mulai')
  assert.equal(contohTertunda(keadaan(p('A', 3, 0)), 'A'), null, 'sudah tampil di akhir sesi')
  assert.deepEqual(['A', 'C'].map((t) => contohTertunda(keadaan(p('A', 3, 0), p('C', 4, 0)), t)), [null, 1], 'satu contoh per hari')
})

test('contoh cara: enam topik, bergantian, dan tiap langkahnya terisi', () => {
  for (const id of ['AC-13', 'AC-15', 'AC-16', 'AC-17', 'AC-18', 'AC-22']) {
    const [a, b] = [contohCara(id, 0), contohCara(id, 1)]
    assert.ok(a && b && a.soal !== b.soal && contohCara(id, 2) === a)
    for (const x of [a, b]) assert.ok(x.langkah.length === 3 && x.simpulan.startsWith('Jadi, ') && x.langkah.every((l) => l.judul && l.isi))
  }
  assert.equal(contohCara('AC-25', 0), null)
  assert.equal(contohCara(null, 0), null)
})
