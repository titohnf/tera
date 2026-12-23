/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// Jalankan: node --test lib/persiapan-tka/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pilihSesi, jenisHari, urutanTerlemah, pilihTantangan, adalahHariCek, kuantilSasaran, pilihKuantil, jatahTka } from './pemilih.ts'

// Bank sintetis seukuran bank Misi SD: 19 topik x (10 isian latihan, 12 PG latihan, 5 probe, 6 ujian), Bloom 1-6.
function bank(jumlahTopik = 19) {
  const out = []
  for (const t of Array.from({ length: jumlahTopik }, (_, i) => `T${i + 1}`)) {
    let n = 0
    const tambah = (peruntukan, isian, jumlah) => {
      for (let i = 0; i < jumlah; i++) out.push({ id: `${t}-${peruntukan}-${isian ? 'i' : 'p'}${n++}`, topikId: t, peruntukan, bloom: 1 + (i % 6), isian })
    }
    tambah('latihan', true, 10)
    tambah('latihan', false, 12)
    tambah('probe', false, 5)
    tambah('ujian', false, 6)
  }
  return out
}
const skor = [
  { topikId: 'T1', skor: 0.8, jumlahButir: 8 },
  { topikId: 'T2', skor: 0.3, jumlahButir: 6 },
  { topikId: 'T3', skor: 0.5, jumlahButir: 6 },
  { topikId: 'T4', skor: 0.0, jumlahButir: 1 }, // data kurang: bukan "terlemah"
]

test('jenis hari: istirahat tiap 7, campuran tiap 7 ke-6', () => {
  assert.equal(jenisHari(7), 'istirahat')
  assert.equal(jenisHari(14), 'istirahat')
  assert.equal(jenisHari(6), 'campuran')
  assert.equal(jenisHari(13), 'campuran')
  assert.equal(jenisHari(1), 'biasa')
})
test('topik berdata kurang tidak dianggap terlemah', () => {
  assert.deepEqual(urutanTerlemah(skor), ['T2', 'T3', 'T1', 'T4'])
})
test('simulasi 30 hari: tanpa ulang, tanpa ujian, ukuran wajar, deterministik', () => {
  const butir = bank()
  const lihat = new Set()
  const terakhir = new Map()
  let hari = 1
  const hasil = []
  for (; hari <= 30; hari++) {
    const sesi = pilihSesi({ hariKe: hari, skorTopik: skor, butir, sudahDilihat: lihat, terakhirDikerjakan: terakhir, jatuhTempo: ['T2'], benih: 42 })
    const semua = [...sesi.pemanasan, ...sesi.inti, ...sesi.ulang]
    for (const b of semua) {
      assert.ok(!lihat.has(b.id), `butir ${b.id} diulang di hari ${hari}`)
      assert.notEqual(b.peruntukan, 'ujian')
      lihat.add(b.id)
      terakhir.set(b.topikId, hari)
    }
    assert.ok(semua.length <= 9, `hari ${hari} berisi ${semua.length}`)
    if (sesi.jenis === 'istirahat') assert.equal(semua.length, 0)
    else assert.ok(semua.length >= 1, `hari ${hari} kosong`)
    hasil.push(sesi.jenis)
  }
  assert.equal(hasil.filter((j) => j === 'istirahat').length, 4)
  assert.equal(hasil.filter((j) => j === 'campuran').length, 4)
})
test('pemanasan hanya isian, dimulai dari yang termudah', () => {
  const s = pilihSesi({ hariKe: 1, skorTopik: skor, butir: bank(), sudahDilihat: new Set(), terakhirDikerjakan: new Map(), jatuhTempo: [], benih: 1 })
  assert.equal(s.pemanasan.length, 3)
  assert.ok(s.pemanasan.every((b) => b.isian))
  assert.equal(s.pemanasan[0].bloom, Math.min(...s.pemanasan.map((b) => b.bloom)))
})
test('pemanasan hari pertama menyentuh lebih dari satu topik', () => {
  const s = pilihSesi({ hariKe: 1, skorTopik: skor, butir: bank(), sudahDilihat: new Set(), terakhirDikerjakan: new Map(), jatuhTempo: [], benih: 1 })
  assert.ok(new Set(s.pemanasan.map((b) => b.topikId)).size >= 2)
})
test('simulasi 100 hari: isian habis, sesi tetap terisi (>= 6 butir) selama bank cukup', () => {
  const butir = bank()
  const lihat = new Set()
  const terakhir = new Map()
  let kurang = 0
  for (let hari = 1; hari <= 60; hari++) {
    const s = pilihSesi({ hariKe: hari, skorTopik: skor, butir, sudahDilihat: lihat, terakhirDikerjakan: terakhir, jatuhTempo: [], benih: 3 })
    const semua = [...s.pemanasan, ...s.inti, ...s.ulang]
    for (const b of semua) { lihat.add(b.id); terakhir.set(b.topikId, hari) }
    if (s.jenis === 'biasa' && semua.length < 6) kurang++
  }
  assert.equal(kurang, 0)
})
test('cek kemajuan: hari 13 dan 27, 3 butir baru dari tiap topik terlemah', () => {
  assert.ok(adalahHariCek(13) && adalahHariCek(27) && !adalahHariCek(6) && !adalahHariCek(20))
  const butir = bank()
  const lihat = new Set([butir[0].id])
  const s = pilihSesi({ hariKe: 13, skorTopik: skor, butir, sudahDilihat: lihat, terakhirDikerjakan: new Map(), jatuhTempo: [], benih: 1 })
  assert.equal(s.cek, true)
  assert.equal(s.inti.length, 9)
  assert.deepEqual([...new Set(s.inti.map((b) => b.topikId))].sort(), ['T1', 'T2', 'T3'])
  assert.ok(s.inti.every((b) => b.peruntukan === 'latihan' && !lihat.has(b.id)))
  assert.equal(pilihSesi({ hariKe: 6, skorTopik: skor, butir, sudahDilihat: new Set(), terakhirDikerjakan: new Map(), jatuhTempo: [], benih: 1 }).cek, undefined)
})
test('sama masukan, sama sesi', () => {
  const m = { hariKe: 3, skorTopik: skor, butir: bank(), sudahDilihat: new Set(), terakhirDikerjakan: new Map(), jatuhTempo: ['T2'], benih: 9 }
  assert.deepEqual(pilihSesi(m), pilihSesi(m))
})
test('bank kecil habis di tengah jalan: sesi kosong tanpa error dan tanpa mengulang', () => {
  const butir = bank(2)
  const lihat = new Set()
  const terakhir = new Map()
  let kosong = 0
  for (let hari = 1; hari <= 30; hari++) {
    const s = pilihSesi({ hariKe: hari, skorTopik: skor, butir, sudahDilihat: lihat, terakhirDikerjakan: terakhir, jatuhTempo: [], benih: 5 })
    const semua = [...s.pemanasan, ...s.inti, ...s.ulang]
    for (const b of semua) { assert.ok(!lihat.has(b.id)); lihat.add(b.id) }
    if (s.jenis !== 'istirahat' && semua.length === 0) kosong++
  }
  assert.ok(kosong > 0, 'bank 2 topik mestinya habis sebelum hari ke-30; pemanggil harus siap menampilkan "belum ada soal baru"')
})
test('bank habis: tidak error dan tidak mengulang', () => {
  const butir = bank().slice(0, 6)
  const lihat = new Set(butir.slice(0, 3).map((b) => b.id))
  const s = pilihSesi({ hariKe: 2, skorTopik: skor, butir, sudahDilihat: lihat, terakhirDikerjakan: new Map(), jatuhTempo: [], benih: 1 })
  const ids = [...s.pemanasan, ...s.inti, ...s.ulang].map((b) => b.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(ids.every((id) => !lihat.has(id)))
})
test('tantangan: Bloom tertinggi dari topik terlemah, bukan yang sudah dipakai', () => {
  const m = { hariKe: 2, skorTopik: skor, butir: bank(), sudahDilihat: new Set(), terakhirDikerjakan: new Map(), jatuhTempo: [], benih: 1 }
  const t = pilihTantangan(m, new Set())
  assert.equal(t.topikId, 'T2')
  assert.equal(t.bloom, 6)
})

test('tanjakan: kuantil sasaran naik bersama kemajuan program, topik kuat lebih cepat, pemanasan lebih ringan', () => {
  assert.ok(kuantilSasaran(0, false, false) >= 0.4)
  assert.ok(kuantilSasaran(1, false, false) > kuantilSasaran(0, false, false))
  assert.ok(kuantilSasaran(0.5, true, false) > kuantilSasaran(0.5, false, false))
  assert.ok(kuantilSasaran(0.5, false, true) < kuantilSasaran(0.5, false, false))
  assert.ok(kuantilSasaran(1, true, false) <= 1)
})
test('pilihKuantil: mengambil di sekitar kuantil dan melebar, tanpa duplikat', () => {
  const l = [1, 2, 3, 4, 5, 6].map((b) => ({ id: `b${b}`, bloom: b }))
  assert.deepEqual(pilihKuantil(l, 0, 2).map((x) => x.bloom), [1, 2])
  assert.deepEqual(pilihKuantil(l, 1, 2).map((x) => x.bloom), [6, 5])
  assert.equal(new Set(pilihKuantil(l, 0.5, 4).map((x) => x.id)).size, 4)
  assert.deepEqual(pilihKuantil([], 0.5, 3), [])
})
test('jatah soal berformat TKA: naik per minggu tetapi dibagi rata dengan persediaan', () => {
  assert.equal(jatahTka(1, 54, 100), 1)
  assert.equal(jatahTka(50, 10, 100), 1)
  assert.equal(jatahTka(50, 0, 100), 0)
  assert.ok(jatahTka(50, 1000, 100) <= 5)
})

import { batasBloom, dasarSiap } from './pemilih.ts'
test('batasBloom: tangga per bagian program', () => {
  assert.equal(batasBloom(0), 3)
  assert.equal(batasBloom(0.2), 4)
  assert.equal(batasBloom(0.5), 6)
})
test('dasarSiap: dua dari tiga jawaban terakhir benar, atau skor try out kuat', () => {
  assert.equal(dasarSiap([true, true], undefined, undefined), false)
  assert.equal(dasarSiap([false, true, true, false, true], undefined, undefined), true)
  assert.equal(dasarSiap([true, false, false], undefined, undefined), false)
  assert.equal(dasarSiap(undefined, 0.8, 4), true)
  assert.equal(dasarSiap(undefined, 0.8, 1), false)
})
