/**
 * Tes alur Persiapan TKA dari ujung ke ujung dengan database tiruan di memori: apa yang dilihat anak pada tiap keadaan,
 * dan apa yang ditulis. Aturan pemilihan soalnya sendiri diuji di `pemilih.test.ts`.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { JUDUL_TRYOUT_1, KATA_SUMBER, type BarisJawab, type BarisSesi, type HasilTryout, type KuisTes, type Rencana, type Sumber } from './dasar.ts'
import { susunKeadaan } from './keadaan.ts'
import type { Butir } from './pemilih.ts'
import type { Keadaan } from './tipe.ts'
import { trialHabis } from './trial.ts'
import { tanggalWib } from '../tryout/paket.ts'

const KINI = Date.parse('2027-01-20T03:00:00Z') // Rabu 10.00 WIB
const lalu = (hari: number, jam = 0) => new Date(KINI - hari * 86400000 - jam * 3600000).toISOString()
const TOPIK = ['AC-13', 'AC-14', 'AC-15', 'AC-16']

const bank: Butir[] = TOPIK.flatMap((topikId) =>
  Array.from({ length: 30 }, (_, i) => ({ id: `${topikId}-${i}`, topikId, peruntukan: i % 5 === 0 ? 'probe' : 'latihan', bloom: 1 + (i % 4), isian: false, tka: i % 3 === 0 }) as Butir))

const paket = (judul: string, skor: number, dikirim: string) => ({
  judul,
  dikirim,
  soal: TOPIK.map((_, i) => ({ bobot: 1, skor, kompetensi: { indikator: { nomor: i + 1 }, sumber: KATA_SUMBER } })),
})
const hasilTo1 = { paket: [paket(JUDUL_TRYOUT_1, 0, lalu(40))] } as unknown as HasilTryout

interface Atur {
  rencana?: Partial<Rencana> | null
  hasil?: HasilTryout
  kuis?: KuisTes
  persen?: Record<string, number>
  ditarik?: string[]
  /** Bank pengganti. */
  bank?: Butir[]
  bimbel?: boolean
  /** Isi sesi yang ternyata sudah disimpan layar lain lebih dulu. */
  sesiLayarLain?: string[]
}

function tiruan(a: Atur = {}) {
  const catat = { baca: { anak: 0, hasil: 0, statik: 0 }, simpan: [] as { jenis: string; butirIds: string[] }[], tutup: [] as { id: string; pada?: string }[], ubah: [] as string[][], ganti: [] as { id: string; jenis: string; butirIds: string[] }[] }
  const rencana: Rencana = { id: 'r1', status: 'aktif', hari_ke: 1, mulai: '2027-01-10', tanggal_tka: '2027-04-10', trial_sampai: null, dibuat_pada: lalu(10), menunggu_mulai: false, bukti_dikirim_pada: null, berhenti_bimbel_pada: null, sesi: [], jawab: [], ...a.rencana }
  let tersimpan: BarisSesi | null = null
  const sumber: Sumber = {
    anak: async (kode) => (catat.baca.anak++, a.rencana === null ? { learnerId: 'abcdef12', nama: 'Anak', kode, siswaBimbel: !!a.bimbel, rencana: [] } : { learnerId: 'abcdef12', nama: 'Anak', kode, siswaBimbel: !!a.bimbel, rencana: [rencana] }),
    statik: async () => (catat.baca.statik++, {
      bank: a.bank ?? bank,
      topikDari: new Map((a.bank ?? bank).map((b) => [b.id, b.topikId])),
      peta: TOPIK.map((topikId, i) => ({ indikator: i + 1, topikId, kekuatan: 'langsung' as const })),
      prasyarat: new Map(),
      nama: new Map(TOPIK.map((t) => [t, `Topik ${t}`])),
    }),
    hasil: async () => (catat.baca.hasil++, a.hasil === undefined ? hasilTo1 : a.hasil),
    kuisTes: async () => a.kuis ?? { tes: new Map(), tryout1: null },
    persenKuis: async (id) => a.persen?.[id] ?? null,
    isiSoal: async (ids) => ids.filter((id) => !a.ditarik?.includes(id)).map((id) => ({ id, type: 'mcq_single', prompt: `Soal ${id}`, options: ['1', '2'], sumber_soal: null, topik_id: id.slice(0, 5), correct_answer: 'RAHASIA' })),
    simpanSesi: async (_, s) => {
      catat.simpan.push({ jenis: s.jenis, butirIds: s.butirIds })
      tersimpan = { id: 'baru', hari_ke: s.hariKe, jenis: s.jenis, butir_ids: a.sesiLayarLain ?? s.butirIds, alasan: s.alasan, selesai_pada: null }
      return 'baru'
    },
    gantiSesi: async (id, _, s) => {
      catat.ganti.push({ id, jenis: s.jenis, butirIds: s.butirIds })
      tersimpan = { id, hari_ke: rencana.hari_ke, jenis: s.jenis, butir_ids: s.butirIds, alasan: s.alasan, selesai_pada: null, dibuat_pada: new Date(KINI).toISOString() }
    },
    bacaSesi: async () => tersimpan,
    ubahSesi: async (_, ids) => void catat.ubah.push(ids),
    tutupSesi: async (_, id, pada) => void catat.tutup.push({ id, pada }),
  }
  return { sumber, catat, rencana }
}

const jalankan = async (a: Atur = {}, kini = KINI) => {
  const t = tiruan(a)
  return { k: await susunKeadaan('KODE01', t.sumber, kini), ...t }
}
function pasti<J extends Keadaan['jenis']>(k: Keadaan, jenis: J): Extract<Keadaan, { jenis: J }> {
  assert.equal(k.jenis, jenis)
  return k as Extract<Keadaan, { jenis: J }>
}
const sesi = (hari: number, butir: string[], selesai: string | null, tambahan: Partial<BarisSesi> = {}): BarisSesi => ({ id: `s${hari}`, hari_ke: hari, jenis: 'biasa', butir_ids: butir, alasan: { bagian: {}, mode: null }, selesai_pada: selesai, ...tambahan })
const jawab = (hari: number, butir: string[], pada: string, benar = true): BarisJawab[] => butir.map((butir_id) => ({ sesi_id: `s${hari}`, butir_id, benar, alasan_salah: null, dijawab_pada: pada }))
const DUA = ['AC-13-1', 'AC-13-2']

test('tanpa paket, paket dijeda, dan belum punya hasil try out dibedakan', async () => {
  pasti((await jalankan({ rencana: null })).k, 'tanpa_rencana')
  pasti((await jalankan({ rencana: { status: 'jeda' } })).k, 'jeda')
  const { k, catat } = await jalankan({ hasil: null })
  pasti(k, 'belum_ada_hasil')
  assert.equal(catat.simpan.length, 0)
})

test('hari pertama: sesi disusun, disimpan sekali, data anak dibaca sekali, kunci jawaban tidak ikut', async () => {
  const { k, catat } = await jalankan()
  const s = pasti(k, 'sesi')
  assert.ok(s.butir.length > 0)
  assert.deepEqual(s.butir.map((b) => b.id), catat.simpan[0].butirIds)
  assert.equal(catat.simpan.length, 1)
  assert.deepEqual(catat.baca, { anak: 1, hasil: 1, statik: 1 })
  assert.equal(JSON.stringify(k).includes('RAHASIA'), false)
  assert.equal(s.butir[0].topik, `Topik ${s.butir[0].topikId}`)
})

test('dua layar bersamaan: yang tampil adalah sesi yang tersimpan, bukan pilihan layar kedua', async () => {
  const { k } = await jalankan({ sesiLayarLain: DUA })
  assert.deepEqual(pasti(k, 'sesi').butir.map((b) => b.id), DUA)
})

test('sesi yang ditinggal di tengah dilanjutkan, bukan diganti', async () => {
  const { k, catat } = await jalankan({ rencana: { sesi: [sesi(1, DUA, null)], jawab: jawab(1, ['AC-13-1'], lalu(0, 1)) } })
  const s = pasti(k, 'sesi')
  assert.deepEqual(s.butir.map((b) => b.id), ['AC-13-2'])
  assert.deepEqual([s.sudahDijawab, s.total], [1, 2])
  assert.equal(catat.simpan.length, 0)
})

test('lupa menekan Selesai kemarin: ditutup pada waktu jawaban terakhir dan hari ini dapat sesi baru', async () => {
  const kemarin = lalu(1)
  const { k, catat, rencana } = await jalankan({ rencana: { sesi: [sesi(1, DUA, null)], jawab: jawab(1, DUA, kemarin) } })
  assert.deepEqual(catat.tutup, [{ id: 's1', pada: kemarin }])
  assert.equal(pasti(k, 'sesi').ringkasan.hariKe, 2)
  assert.equal(rencana.sesi[0].selesai_pada, null, 'data yang dibagi antar bagian halaman tidak boleh diubah di tempat')
})

test('lupa menekan Selesai hari ini: langsung selesai, tanpa sesi kedua', async () => {
  const { k, catat } = await jalankan({ rencana: { sesi: [sesi(1, DUA, null)], jawab: jawab(1, DUA, lalu(0, 1)) } })
  const s = pasti(k, 'selesai_hari_ini')
  assert.deepEqual([s.benar, s.total, s.ringkasan.hariLatihan], [2, 2, 1])
  assert.equal(catat.simpan.length, 0)
})

test('hari berganti menurut WIB, bukan UTC', async () => {
  const rencana = { hari_ke: 2, sesi: [sesi(1, DUA, '2027-01-20T16:30:00Z')], jawab: jawab(1, DUA, '2027-01-20T16:20:00Z') }
  pasti((await jalankan({ rencana }, Date.parse('2027-01-20T16:50:00Z'))).k, 'selesai_hari_ini') // 23.50 WIB
  pasti((await jalankan({ rencana }, Date.parse('2027-01-20T17:10:00Z'))).k, 'sesi') // 00.10 WIB besoknya
})

test('masa gratis: hari terakhir masih berlatih, besoknya berhenti, dan TKA yang lewat menang atas masa gratis', async () => {
  pasti((await jalankan({ rencana: { trial_sampai: '2027-01-20' } })).k, 'sesi')
  const { k, catat } = await jalankan({ rencana: { trial_sampai: '2027-01-19' } })
  pasti(k, 'trial_habis')
  assert.equal(catat.simpan.length, 0)
  pasti((await jalankan({ rencana: { trial_sampai: '2027-01-19', tanggal_tka: '2027-01-10', mulai: '2026-12-01' } })).k, 'tamat')
})

test('halaman orang tua: masa gratis dihitung dengan tanggal yang bisa dibandingkan', () => {
  assert.equal(tanggalWib(new Date(KINI)), '2027-01-20')
  assert.equal(trialHabis('2027-01-20', tanggalWib(new Date(KINI))), false)
  assert.equal(trialHabis('2027-01-19', tanggalWib(new Date(KINI))), true)
})

const kuis: KuisTes = { tes: new Map([[1, { id: 'q1', kode: 'TES1' }]]), tryout1: 'to1' }
const hari28 = (selesaiLalu: number) => ({ hari_ke: 28, mulai: '2026-12-10', sesi: [sesi(27, DUA, lalu(selesaiLalu))], jawab: jawab(27, DUA, lalu(selesaiLalu)) })

test('Tes Perkembangan 1: menahan latihan paling lama lima hari, lalu hanya ditawarkan', async () => {
  const tahan = await jalankan({ rencana: hari28(1), kuis })
  assert.equal(pasti(tahan.k, 'tes_menunggu').ringkasan.cekAkhir[0].kode, 'TES1')
  assert.equal(tahan.catat.simpan.length, 0)
  const lepas = await jalankan({ rencana: hari28(6), kuis })
  assert.equal(pasti(lepas.k, 'sesi').ringkasan.cekAkhir[0].selesai, false)
})

test('Tes Perkembangan yang dikerjakan hari ini mengisi hari itu dan tercatat sebagai hari belajar', async () => {
  const hasil = { paket: [paket('Tes Perkembangan 1 Matematika SD', 1, lalu(0, 1)), paket(JUDUL_TRYOUT_1, 0, lalu(40))] } as unknown as HasilTryout
  const { k, catat } = await jalankan({ rencana: hari28(1), kuis, hasil, persen: { q1: 80, to1: 50 } })
  const s = pasti(k, 'selesai_hari_ini')
  assert.equal(s.hasilTes, true)
  assert.deepEqual(catat.simpan, [{ jenis: 'istirahat', butirIds: [] }])
  assert.deepEqual(catat.tutup, [{ id: 'baru', pada: undefined }])
  assert.deepEqual([s.ringkasan.cekAkhir[0].persenCek, s.ringkasan.cekAkhir[0].persenTryout], [80, 50])
  assert.equal(s.ringkasan.pekan.find((h) => h.tanggal === '2027-01-20')?.status, 'selesai')
  assert.equal(s.ringkasan.hariLatihan, 2)
})

test('tiga hari terakhir sebelum TKA: tanpa soal, dan pekan langsung menandai hari istirahat', async () => {
  const { k } = await jalankan({ rencana: { hari_ke: 5, tanggal_tka: '2027-01-22', sesi: [sesi(4, DUA, lalu(1))], jawab: jawab(4, DUA, lalu(1)) } })
  const s = pasti(k, 'selesai_hari_ini')
  assert.deepEqual([s.istirahat, s.tenang], [true, true])
  assert.equal(s.ringkasan.pekan.find((h) => h.tanggal === '2027-01-20')?.status, 'istirahat')
  assert.equal(s.ringkasan.hariTerlewat, 0)
})

test('soal ditarik dari bank di tengah sesi: dilewati, dan sesi ditutup bila tidak ada yang tersisa', async () => {
  const rencana = { sesi: [sesi(1, DUA, null)] }
  const sebagian = pasti((await jalankan({ rencana, ditarik: ['AC-13-1'] })).k, 'sesi')
  assert.deepEqual([sebagian.butir.length, sebagian.total], [1, 1])
  const habis = await jalankan({ rencana, ditarik: DUA })
  pasti(habis.k, 'selesai_hari_ini')
  assert.equal(habis.catat.tutup.length, 1)
})

test('semua soal baru sudah pernah dikerjakan: mengulang soal lama, didahului yang dulu salah', async () => {
  const semua = bank.map((b) => b.id)
  const salah = semua.slice(0, 3)
  const { k } = await jalankan({ rencana: { hari_ke: 3, sesi: [sesi(2, semua, lalu(1))], jawab: [...jawab(2, semua.slice(3), lalu(1)), ...jawab(2, salah, lalu(1), false)] } })
  const s = pasti(k, 'sesi')
  assert.ok(s.butir.length > 0)
  assert.ok(s.butir.some((b) => salah.includes(b.id)))
})

test('gagal membaca data anak: dilempar sebagai galat, bukan "paket belum aktif"', async () => {
  const { sumber } = tiruan()
  await assert.rejects(susunKeadaan('KODE01', { ...sumber, anak: async () => { throw new Error('Peserta gagal dibaca') } }, KINI), /gagal dibaca/)
})

const menunggu = (mulai: string, r: Partial<Rencana> = {}) => ({ mulai, menunggu_mulai: true, ...r })

test('baru diracik sesudah Try Out 1: latihannya sudah tersusun, tetapi baru dibuka besok', async () => {
  const { k, catat } = await jalankan({ rencana: menunggu('2027-01-21') })
  const s = pasti(k, 'menunggu_besok')
  assert.ok(s.butir.length > 5)
  assert.equal(s.ringkasan.belumMulai, true)
  assert.equal(catat.simpan.length, 1)
  pasti((await jalankan({ rencana: menunggu('2027-01-20') })).k, 'sesi')
})

test('belum mulai: sesi utuh sampai hari ke-6, sesudah itu dipendekkan jadi 5 soal', async () => {
  const biasa = await jalankan({ rencana: menunggu('2027-01-15') })
  assert.ok(pasti(biasa.k, 'sesi').butir.length > 5)
  assert.deepEqual(biasa.catat.ubah, [])
  const lama = await jalankan({ rencana: menunggu('2027-01-14') })
  const s = pasti(lama.k, 'sesi')
  assert.deepEqual([s.butir.length, s.total, lama.catat.ubah.length], [5, 5, 1])
  // Sudah lima soal: tidak ditulis ulang setiap kali halamannya dibuka.
  const lagi = await jalankan({ rencana: menunggu('2027-01-10', { sesi: [sesi(1, lama.catat.ubah[0], null)] }) })
  assert.deepEqual(lagi.catat.ubah, [])
})

test('siswa bimbel: masa coba yang tersisa dari dulu diabaikan', async () => {
  const k = pasti((await jalankan({ bimbel: true, rencana: { trial_sampai: '2027-01-01' } })).k, 'sesi')
  assert.deepEqual([k.ringkasan.trialSampai, k.ringkasan.siswaBimbel], [null, true])
})

test('masa gratis habis tiga hari atau kurang sebelum TKA: layar tenang, bukan tawaran bayar', async () => {
  const r = { trial_sampai: '2027-01-19', sesi: [sesi(1, DUA, lalu(2))], jawab: jawab(1, DUA, lalu(2)), hari_ke: 2 }
  assert.equal(pasti((await jalankan({ rencana: { ...r, tanggal_tka: '2027-01-23' } })).k, 'selesai_hari_ini').tenang, true)
  pasti((await jalankan({ rencana: { ...r, tanggal_tka: '2027-01-24' } })).k, 'trial_habis')
})

test('bukti bayar yang sudah dikirim ikut terbaca di layar masa gratis habis', async () => {
  const k = pasti((await jalankan({ rencana: { trial_sampai: '2027-01-19', bukti_dikirim_pada: lalu(0, 1) } })).k, 'trial_habis')
  assert.equal(k.ringkasan.buktiDikirim, true)
})

test('Try Out 1 sudah dikirim tetapi hasilnya belum dibuka: tidak disuruh mengerjakan lagi', async () => {
  const hasil = { paket: [], menunggu: [{ judul: JUDUL_TRYOUT_1 }] } as unknown as HasilTryout
  assert.equal((await jalankan({ rencana: null, hasil })).k.jenis, 'hasil_ditahan')
  assert.equal((await jalankan({ rencana: null })).k.jenis, 'tanpa_rencana')
})

test('status topik tidak berubah karena try out, walau nilainya sempurna', async () => {
  const semua = (skor: number) => ({ paket: [paket(JUDUL_TRYOUT_1, skor, lalu(40))] }) as unknown as HasilTryout
  const rencana = { hari_ke: 2, sesi: [sesi(1, DUA, lalu(1))], jawab: jawab(1, DUA, lalu(1)) }
  const status = async (skor: number) => pasti((await jalankan({ rencana, hasil: semua(skor) })).k, 'sesi').ringkasan.topik.map((t) => t.status)
  const nol = await status(0)
  assert.deepEqual(await status(1), nol)
  assert.deepEqual([nol.length, nol.filter((x) => x === 'belum').length, nol.filter((x) => x === 'sedang').length], [19, 18, 1])
})

test('soal dari simulasi yang sudah dikerjakan anak tidak masuk latihannya', async () => {
  // Separuh tiap topik berasal dari Simulasi Paket 1.
  const campur = bank.map((b, i) => ({ ...b, simulasi: i % 2 === 0 ? 1 : undefined }))
  const dariSimulasi = new Set(campur.filter((b) => b.simulasi).map((b) => b.id))
  const ikut = { paket: [paket(JUDUL_TRYOUT_1, 0, lalu(40)), paket('Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)', 0, lalu(20))] } as unknown as HasilTryout
  const tanpa = await jalankan({ bank: campur })
  const dengan = await jalankan({ bank: campur, hasil: ikut })
  assert.ok(tanpa.catat.simpan[0].butirIds.some((id) => dariSimulasi.has(id)))
  assert.ok(dengan.catat.simpan[0].butirIds.length > 0)
  assert.equal(dengan.catat.simpan[0].butirIds.some((id) => dariSimulasi.has(id)), false)
})

/** Sesi hari ke-2 berisi 8 soal yang tersimpan `umur` hari lalu saat Beranda dibuka; latihan terakhir selesai `terakhir` hari lalu. */
const DELAPAN = Array.from({ length: 8 }, (_, i) => `AC-13-${i + 1}`)
const terbuka = (umur: number, terakhir: number, r: Partial<Rencana> = {}): Partial<Rencana> => ({ hari_ke: 2, sesi: [sesi(1, ['AC-14-1'], lalu(terakhir)), sesi(2, DELAPAN, null, { dibuat_pada: lalu(umur) })], jawab: jawab(1, ['AC-14-1'], lalu(terakhir)), ...r })

test('sesi hari ini yang belum disentuh tetap sama setiap kali Beranda dibuka', async () => {
  const { k, catat } = await jalankan({ rencana: terbuka(0, 1) })
  assert.deepEqual(pasti(k, 'sesi').butir.map((b) => b.id), DELAPAN)
  assert.deepEqual([catat.ganti.length, catat.simpan.length], [0, 0])
})

test('sesi lama yang belum disentuh disusun ulang: absen 4 hari dapat sesi pendek', async () => {
  const { k, catat } = await jalankan({ rencana: terbuka(3, 4) })
  const s = pasti(k, 'sesi')
  assert.deepEqual([s.mode, s.butir.length, s.sesiId], ['pendek', 5, 's2'])
  assert.deepEqual([catat.ganti.length, catat.simpan.length], [1, 0], 'baris yang sama dipakai lagi')
})

test('masa tenang dan hari TKA: tanpa soal, juga bila ada sesi yang belum atau baru sebagian dikerjakan', async () => {
  for (const tanggal_tka of ['2027-01-23', '2027-01-20', '2027-01-18']) {
    const utuh = await jalankan({ rencana: terbuka(3, 4, { tanggal_tka }) })
    assert.equal(pasti(utuh.k, 'selesai_hari_ini').tenang, true, tanggal_tka)
    assert.deepEqual(utuh.catat.tutup.map((x) => x.id), ['s2'])
    const r = terbuka(3, 4, { tanggal_tka })
    const sebagian = await jalankan({ rencana: { ...r, jawab: [...r.jawab!, ...jawab(2, ['AC-13-1'], lalu(2))] } })
    assert.equal(pasti(sebagian.k, 'selesai_hari_ini').tenang, true, tanggal_tka)
    assert.deepEqual(sebagian.catat.tutup[0], { id: 's2', pada: lalu(2) })
  }
})

test('Try Out 2 dikerjakan hari ini: tidak ada latihan lagi, walau sesinya sudah tersusun tadi pagi', async () => {
  const hasil = { paket: [paket('Tes Perkembangan 1 Matematika SD', 1, lalu(0, 1)), paket(JUDUL_TRYOUT_1, 0, lalu(40))] } as unknown as HasilTryout
  const { k, catat } = await jalankan({ hasil, kuis, persen: { q1: 80, to1: 50 }, rencana: terbuka(0, 1) })
  assert.equal(pasti(k, 'selesai_hari_ini').hasilTes, true)
  assert.deepEqual([catat.ganti[0].jenis, catat.tutup.length], ['istirahat', 1])
})

test('absen 25 hari lalu mengulang soal lama: ulangannya berlabel ulangan, jadi tidak menaikkan status', async () => {
  const ids = Array.from({ length: 10 }, (_, i) => `AC-13-${i}`)
  const { k } = await jalankan({ rencana: { hari_ke: 2, sesi: [sesi(1, ids, lalu(25))], jawab: jawab(1, ids, lalu(25)) } })
  const s = pasti(k, 'sesi')
  assert.equal(s.mode, 'ulang')
  assert.ok(s.butir.length > 0 && s.butir.every((b) => b.bagian === 'ulang'))
})

test('rencana aktif tetapi baru ikut Simulasi: Try Out 1 dulu, tanpa mengubah latihan yang tersimpan', async () => {
  const simulasi = paket('Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)', 0, lalu(20))
  const rencana = { sesi: [sesi(1, DUA, null)], jawab: jawab(1, ['AC-13-1'], lalu(2)) }
  const { k, catat } = await jalankan({ rencana, hasil: { paket: [simulasi] } as unknown as HasilTryout })
  pasti(k, 'belum_ada_hasil')
  assert.deepEqual([catat.simpan.length, catat.ganti.length, catat.tutup.length], [0, 0, 0])
  const sudah = await jalankan({ rencana, hasil: { paket: [simulasi, paket(JUDUL_TRYOUT_1, 0, lalu(1))] } as unknown as HasilTryout })
  assert.deepEqual(pasti(sudah.k, 'sesi').butir.map((b) => b.id), ['AC-13-2'], 'dilanjutkan dari soal berikutnya')
  pasti((await jalankan({ rencana: { ...rencana, tanggal_tka: '2027-01-26' }, hasil: { paket: [simulasi] } as unknown as HasilTryout })).k, 'sesi')
})

test('Try Out 1 dikerjakan hari ini saat rencananya sudah aktif: latihan lanjut besok, sesinya tidak disentuh', async () => {
  const rencana = { sesi: [sesi(1, DUA, null, { dibuat_pada: lalu(3) })], jawab: jawab(1, ['AC-13-1'], lalu(2)) }
  const hasil = (dikirim: string) => ({ paket: [paket(JUDUL_TRYOUT_1, 0, dikirim)] }) as unknown as HasilTryout
  const { k, catat } = await jalankan({ rencana, hasil: hasil(lalu(0, 1)) })
  assert.equal(pasti(k, 'selesai_hari_ini').tryOut1, true)
  assert.deepEqual([catat.simpan.length, catat.ganti.length, catat.tutup.length], [0, 0, 0])
  assert.deepEqual(pasti((await jalankan({ rencana, hasil: hasil(lalu(1)) })).k, 'sesi').butir.map((b) => b.id), ['AC-13-2'])
  // Anak baru: rencananya baru diracik sesudah Try Out 1, layarnya tetap "besok mulai".
  pasti((await jalankan({ rencana: menunggu('2027-01-21'), hasil: hasil(lalu(0, 1)) })).k, 'menunggu_besok')
})

test('sesi: hasil yang sudah dijawab, tanda cek ingatan, dan contoh sesudah sesi yang berat', async () => {
  const ids = (t: string, a: number, b: number) => Array.from({ length: b - a }, (_, i) => `${t}-${a + i}`)
  // Hari ke-1: lulus di AC-13 delapan hari lalu. Sesi hari ini berisi satu soal terjawab, tiga cek, dan satu soal sesudahnya.
  const isi = [...ids('AC-14', 0, 1), ...ids('AC-13', 10, 14)]
  const lulus = { sesi: [sesi(1, ids('AC-13', 0, 10), lalu(8)), sesi(2, isi, null, { dibuat_pada: lalu(0, 1) })], hari_ke: 2 }
  const s = pasti((await jalankan({ rencana: { ...lulus, jawab: [...jawab(1, ids('AC-13', 0, 10), lalu(8)), ...jawab(2, isi.slice(0, 1), lalu(0, 1), false)] } })).k, 'sesi')
  assert.deepEqual([s.tanda, s.butir.map((b) => !!b.cek)], [[false], [true, true, true, false]])
  // Kemarin 1 dari 8 benar: topik yang belum tepat dibuka dengan contoh, topik yang benar tidak.
  const kemarin = ids('AC-13', 0, 7)
  const berat = pasti((await jalankan({ rencana: { hari_ke: 2, sesi: [sesi(1, [...kemarin, 'AC-14-0'], lalu(1)), sesi(2, ['AC-13-10', 'AC-13-11', 'AC-14-10'], null, { dibuat_pada: lalu(0, 1) })], jawab: [...jawab(1, kemarin, lalu(1), false), ...jawab(1, ['AC-14-0'], lalu(1))] } })).k, 'sesi')
  assert.deepEqual(berat.contoh, [{ topikId: 'AC-13', nama: 'Topik AC-13', ke: 0 }])
})

test('topik kuat yang meleset di Try Out 2 mendapat 3 soal ulangan di sesi berikutnya, sekali saja', async () => {
  const sepuluh = (t: string) => Array.from({ length: 10 }, (_, i) => `${t}-${i}`)
  const riwayat = [
    ...['AC-13', 'AC-15', 'AC-16'].flatMap((t) => jawab(1, sepuluh(t), lalu(20))),
    ...jawab(2, ['AC-13-10', 'AC-13-11', 'AC-13-12'], lalu(10)),
  ]
  const soal = Array.from({ length: 30 }, (_, i) => ({ nomor: i + 1, bobot: 1, skor: [13, 14, 23].includes(i + 1) ? 0 : 1, kompetensi: null }))
  const hasil = { paket: [...(hasilTo1 as { paket: unknown[] }).paket, { judul: 'Try Out 2 Matematika SD', dikirim: lalu(1), soal }] } as unknown as HasilTryout
  const sesiLama = [sesi(1, [...new Set(riwayat.filter((j) => j.sesi_id === 's1').map((j) => j.butir_id))], lalu(20)), sesi(2, ['AC-13-10', 'AC-13-11', 'AC-13-12'], lalu(1))]
  const besar: Butir[] = TOPIK.flatMap((topikId) => Array.from({ length: 60 }, (_, i) => ({ id: `${topikId}-${i}`, topikId, peruntukan: 'latihan', bloom: 1 + (i % 4), isian: false, tka: i % 3 === 0 }) as Butir))
  const atur = (tambahan: BarisJawab[] = []) => ({ bank: besar, hasil, rencana: { hari_ke: 3, sesi: sesiLama, jawab: [...riwayat, ...tambahan] } })

  const { catat } = await jalankan(atur())
  const ulang = catat.simpan[0].butirIds.filter((id) => id.startsWith('AC-13'))
  assert.equal(catat.simpan[0].butirIds.length, 8)
  assert.equal(ulang.length, 3)
  assert.ok(ulang.every((id) => Number(id.slice(6)) > 12), 'soalnya belum pernah dilihat')

  const sesudah = (await jalankan(atur(jawab(2, ulang, lalu(0, 30 / 60))))).catat
  assert.equal(sesudah.simpan[0].butirIds.filter((id) => id.startsWith('AC-13')).length < 3, true)
})

const dekat = (hariLagi: number, r: Partial<Rencana> = {}): Partial<Rencana> => ({ mulai: '2027-01-20', tanggal_tka: new Date(KINI + 7 * 3600e3 + hariLagi * 86400000).toISOString().slice(0, 10), ...r })
const kuisDua: KuisTes = { tes: new Map([[1, { id: 'q1', kode: 'TES1' }], [2, { id: 'q2', kode: 'TES2' }]]), tryout1: 'to1' }

test('mulai seminggu sebelum TKA: terkunci sampai dibayar, sesudah itu latihan jalan dan kedua try out ditawarkan', async () => {
  const kunci = await jalankan({ kuis: kuisDua, rencana: dekat(7, { trial_sampai: '2027-01-19' }) })
  pasti(kunci.k, 'trial_habis')
  assert.equal(kunci.catat.simpan.length, 0)
  const { ringkasan } = pasti((await jalankan({ kuis: kuisDua, rencana: dekat(7) })).k, 'sesi')
  assert.equal(ringkasan.hariLagi, 7)
  assert.deepEqual(ringkasan.cekAkhir.map((c) => [c.nomor, c.selesai]), [[1, false], [2, false]])
})
