import { BUTIR_SESI_PENDEK, tesSelesaiHariIni } from './absen.ts'
import { bagianDari, CATATAN_TES, hariTes, JUDUL_TRYOUT_1, KATA_SUMBER, lanjutanDari, selisihTanggal, tanggalSelesaiTerakhir, tanggalWibIso, type BarisJawab, type BarisSesi, type IsiSoal, type SesiBaru, type Statik, type Sumber } from './dasar.ts'
import { hitungWaktu, modeMenjelangTka, selisihHari } from './jadwal.ts'
import { nomorTesDari } from './judul-tes.ts'
import { nilaiPaket, type PaketNilai } from './nilai-paket.ts'
import { susunRingkasan } from './ringkasan.ts'
import { skorPerTopik } from './skor-topik.ts'
import { bankUntukAnak } from './soal-simulasi.ts'
import { contohTertunda, sesiBerat, type PintuContoh } from './layar-hasil.ts'
import { masihBerlaku, ulanganSesudahTryout, type SoalBernilai } from './hasil-tryout.ts'
import { giliran, keadaanTopik, SOAL_CEK, statusTopik } from './putaran.ts'
import { susunSesiBaru } from './susun-sesi.ts'
import { tesMenahanLatihan, tesPantas } from './tes.ts'
import type { ButirTampil, CekAkhirTampil, Keadaan, ModeAbsen } from './tipe.ts'
import { masihPerluTawaran, trialHabis } from './trial.ts'

/** Sejak hari ke berapa sesudah tanggal mulai sesi pertama dipendekkan. */
export const HARI_MULAI_PENDEK = 6

/**
 * Try Out 2 dan 3 yang waktunya sudah tiba (jadwalnya di `tes.ts`) dan sudah diterbitkan admin. Nilai Try Out 1 di sini
 * dihitung dari SEMUA soalnya, sama dengan yang dilihat anak dan orang tua di layar lain.
 */
export async function susunCekAkhir(sumber: Pick<Sumber, 'kuisTes' | 'persenKuis'>, learnerId: string, r: { hariKe: number; mulai: string; tanggalTka: string | null; hariIni: string }): Promise<CekAkhirTampil[]> {
  const pantas = tesPantas(r.hariKe, hitungWaktu(r.mulai, r.tanggalTka, r.hariIni).hariLagi, r.tanggalTka ? selisihHari(r.mulai, r.tanggalTka) : null)
  if (pantas.length === 0) return []
  const kuis = await sumber.kuisTes()
  const ada = pantas.flatMap((nomor) => {
    const k = kuis.tes.get(nomor)
    return k ? [{ nomor, ...k }] : []
  })
  if (ada.length === 0) return []
  const [persenTryout, ...persen] = await Promise.all([
    kuis.tryout1 ? sumber.persenKuis(kuis.tryout1, learnerId) : null,
    ...ada.map((k) => sumber.persenKuis(k.id, learnerId)),
  ])
  const hasil = ada.map((k, i) => {
    const selesai = persen[i] !== null
    return { nomor: k.nomor, kode: k.kode, quizId: k.id, selesai, persenCek: persen[i], persenTryout: selesai ? persenTryout : null }
  })
  // Tes 1 yang terlewat tidak ditagih lagi begitu Tes 2 tiba: dua tes 75 menit berturut-turut menjelang TKA terlalu berat.
  return hasil.some((c) => c.nomor === 2) ? hasil.filter((c) => c.nomor === 2 || c.selesai) : hasil
}

/**
 * Keadaan Persiapan TKA hari ini. Semua data anak dibaca SEKALI di awal; tulisan yang dibuat di sini (menutup sesi,
 * menyusun sesi baru) langsung dicatat di salinan `sesi`, jadi tidak ada yang dibaca ulang.
 */
export async function susunKeadaan(kode: string, sumber: Sumber, kini: number = Date.now()): Promise<Keadaan> {
  const [anak, statik, hasil] = await Promise.all([sumber.anak(kode), sumber.statik(), sumber.hasil(kode)])
  const rencana = anak?.rencana.find((r) => r.status === 'aktif')
  const ditahan = !(hasil?.paket ?? []).some((p) => p.judul === JUDUL_TRYOUT_1) && (hasil?.menunggu ?? []).some((p) => p.judul === JUDUL_TRYOUT_1)
  if (!anak || !rencana) return { jenis: anak?.rencana.some((r) => r.status === 'jeda') ? 'jeda' : ditahan ? 'hasil_ditahan' : 'tanpa_rencana' }

  const { mulai, tanggal_tka: tanggalTka, jawab, menunggu_mulai: belumMulai } = rencana
  // Selama masih siswa bimbel tidak ada masa coba, walaupun rencananya dulu dibuat sebagai peserta umum.
  const trialSampai = anak.siswaBimbel ? null : rencana.trial_sampai
  const sesi: BarisSesi[] = rencana.sesi.map((s) => ({ ...s }))
  const hariIni = tanggalWibIso(kini)
  const waktu = hitungWaktu(mulai, tanggalTka, hariIni)
  const sekarang = new Date(kini).toISOString()
  let hariKe = rencana.hari_ke
  const cekAkhir = () => susunCekAkhir(sumber, anak.learnerId, { hariKe, mulai, tanggalTka, hariIni })
  const ringkas = (cek: CekAkhirTampil[]) => susunRingkasan({ hariKe, mulai, tanggalTka, trialSampai, belumMulai, siswaBimbel: anak.siswaBimbel, buktiDikirim: !!rencana.bukti_dikirim_pada, sesi, jawab, hasil, statik, cekAkhir: cek, hariIni })
  const ringkasan = async () => ringkas(await cekAkhir())
  const jawabanSesi = (id: string) => jawab.filter((j) => j.sesi_id === id)

  // Semua soal sudah dijawab tetapi anak menutup aplikasi sebelum menekan "Selesai": sesinya ditutup di sini. Tanpa ini
  // layar soal kosong dan harinya tidak pernah maju. Dicatat pada waktu jawaban terakhir, supaya sesi kemarin tidak
  // menghabiskan jatah hari ini.
  const terbuka = sesi.find((s) => s.hari_ke === hariKe && !s.selesai_pada && s.butir_ids.length > 0)
  if (terbuka) {
    const punya = jawabanSesi(terbuka.id)
    const terjawab = new Set(punya.map((j) => j.butir_id))
    // Menjelang TKA tidak ada soal lagi: sesi yang baru dikerjakan sebagian juga ditutup.
    if (terbuka.butir_ids.every((id) => terjawab.has(id)) || (terjawab.size > 0 && modeMenjelangTka(waktu.hariLagi) === 'tenang')) {
      const waktuAkhir = punya.map((j) => j.dijawab_pada).sort().pop() as string
      await sumber.tutupSesi(kode, terbuka.id, waktuAkhir)
      terbuka.selesai_pada = waktuAkhir
      hariKe += 1
    }
  }

  // TKA sudah lewat: penutup, juga bagi yang masa gratisnya habis (jangan menawarkan paket sesudah ujiannya selesai).
  if (waktu.selesai) return { jenis: 'tamat', ringkasan: await ringkasan() }
  // Masa gratis lewat dan belum lanjut: latihan baru berhenti, kemajuan tetap bisa dilihat.
  // Tiga hari terakhir memang tanpa latihan: tidak ada yang perlu ditawarkan lagi, jadi anak melihat layar "tenang".
  if (trialHabis(trialSampai, hariIni) && masihPerluTawaran(waktu.hariLagi)) return { jenis: 'trial_habis', ringkasan: await ringkasan() }
  // Sesi yang selesai HARI INI (WIB): satu sesi per hari, sisanya menunggu besok.
  const selesaiHariIni = sesi.find((s) => s.selesai_pada && tanggalWibIso(s.selesai_pada) === hariIni)
  if (selesaiHariIni) {
    const istirahat = selesaiHariIni.jenis === 'istirahat'
    return {
      jenis: 'selesai_hari_ini',
      ringkasan: await ringkasan(),
      istirahat,
      hasilTes: hariTes(selesaiHariIni.alasan),
      tenang: istirahat && modeMenjelangTka(waktu.hariLagi) === 'tenang',
      benar: jawabanSesi(selesaiHariIni.id).filter((x) => x.benar).length,
      total: selesaiHariIni.butir_ids.length,
    }
  }

  // Rencana yang dibuka dari hasil Simulasi saja: Try Out 1 dulu, supaya ada nilai awal untuk dibandingkan dengan Try Out 2
  // dan 3. Rencana dan jawabannya tetap tersimpan. Seminggu terakhir sebelum TKA tidak diminta lagi.
  const tryOut1 = ((hasil?.paket ?? []) as { judul: string; dikirim: string | null }[]).find((p) => p.judul === JUDUL_TRYOUT_1)
  const menjelang = modeMenjelangTka(waktu.hariLagi)
  if (!tryOut1 && menjelang === 'biasa') return { jenis: ditahan ? 'hasil_ditahan' : 'belum_ada_hasil' }
  // Try Out 1 dikerjakan hari ini padahal latihannya sudah boleh dibuka: hari ini cukup, latihan lanjut besok. Sesinya tidak
  // disentuh, jadi yang baru dikerjakan sebagian tetap bisa dilanjutkan.
  if (tryOut1?.dikirim && tanggalWibIso(tryOut1.dikirim) === hariIni && menjelang !== 'tenang' && !(belumMulai && hariIni < mulai)) {
    return { jenis: 'selesai_hari_ini', ringkasan: await ringkasan(), istirahat: true, hasilTes: true, tryOut1: true, benar: 0, total: 0 }
  }

  let sesiIni = sesi.find((s) => s.hari_ke === hariKe && !s.selesai_pada)
  const tesHariIni = tesSelesaiHariIni((hasil?.paket ?? []) as { judul: string; dikirim: string | null }[], hariIni, tanggalWibIso)
  // Sesi tersimpan begitu Beranda dibuka. Yang belum disentuh dan disusun di hari lain sudah tidak cocok (anak absen,
  // masa tenang, waktunya try out), jadi disusun ulang. Begitu juga bila hari ini anak mengerjakan Try Out 2 atau 3.
  const usang = sesiIni && jawabanSesi(sesiIni.id).length === 0 && (tesHariIni || (!!sesiIni.dibuat_pada && tanggalWibIso(sesiIni.dibuat_pada) < hariIni)) ? sesiIni : null
  if (usang) {
    sesi.splice(sesi.indexOf(usang), 1)
    sesiIni = undefined
  }
  const simpan = async (baru: Pick<SesiBaru, 'jenis' | 'butirIds' | 'alasan'>): Promise<string> => {
    if (!usang) return sumber.simpanSesi(kode, { rencanaId: rencana.id, hariKe, ...baru })
    await sumber.gantiSesi(usang.id, usang.butir_ids, baru)
    return usang.id
  }
  if (!sesiIni) {
    // Tes Perkembangan yang sudah diterbitkan dan belum dikerjakan menggantikan latihan (paling lama
    // BATAS_TES_TERKUNCI_HARI hari). Sesi yang sudah dimulai boleh diselesaikan.
    const cek = await cekAkhir()
    const selesaiTerakhir = tanggalSelesaiTerakhir(sesi)
    const tes1 = ((hasil?.paket ?? []) as { judul: string; dikirim: string | null }[]).find((p) => nomorTesDari(p.judul) === 1 && p.dikirim)
    const hariSejakTes1 = tes1?.dikirim ? selisihTanggal(tanggalWibIso(tes1.dikirim), hariIni) : null
    const hariTertunda = selesaiTerakhir ? selisihTanggal(selesaiTerakhir, hariIni) : 0
    if (cek.some((c) => !c.selesai && tesMenahanLatihan(c.nomor, { hariKe, hariLagi: waktu.hariLagi, hariTertunda, hariSejakTes1 }))) return { jenis: 'tes_menunggu', ringkasan: ringkas(cek) }

    // Tes Perkembangan yang selesai HARI INI mengisi hari itu: tanpa latihan lain (dicatat sebagai hari istirahat supaya hari ke maju).
    if (tesHariIni) {
      const alasan = { catatan: [`${CATATAN_TES}: tanpa latihan lain`], bagian: {}, mode: null }
      const id = await simpan({ jenis: 'istirahat', butirIds: [], alasan })
      await sumber.tutupSesi(kode, id)
      sesi.push({ id, hari_ke: hariKe, jenis: 'istirahat', butir_ids: [], alasan, selesai_pada: sekarang })
      hariKe += 1
      return { jenis: 'selesai_hari_ini', ringkasan: await ringkasan(), istirahat: true, hasilTes: true, benar: 0, total: 0 }
    }
    const skor = skorPerTopik(hasil?.paket ?? [], statik.peta, KATA_SUMBER)
    if (!hasil || skor.length === 0) return { jenis: ditahan ? 'hasil_ditahan' : 'belum_ada_hasil' }

    const nilaiAwal = nilaiPaket(((hasil.paket ?? []) as (PaketNilai & { judul: string })[]).find((p) => p.judul === JUDUL_TRYOUT_1) ?? null)
    const ulangTryout = ulanganDari((hasil.paket ?? []) as PaketUlangan[], jawab, statik, hariIni)
    const baru = susunSesiBaru({ ulangTryout, learnerId: anak.learnerId, hariKe, hariIni, mulai, tanggalTka, sesi, jawab, skor, nilaiAwal, statik: { ...statik, bank: bankUntukAnak(statik.bank, hasil, KATA_SUMBER) } })
    if (!baru) return { jenis: 'habis', ringkasan: ringkas(cek) }
    const alasan = { catatan: baru.catatan, bagian: baru.bagian, mode: baru.mode }
    const id = await simpan({ jenis: baru.jenis, butirIds: baru.butirIds, alasan })
    const rancangan: BarisSesi = { id, hari_ke: hariKe, jenis: baru.jenis, butir_ids: baru.butirIds, alasan, selesai_pada: null }
    if (baru.jenis === 'istirahat') {
      await sumber.tutupSesi(kode, id)
      sesi.push({ ...rancangan, selesai_pada: sekarang })
      hariKe += 1
      return { jenis: 'selesai_hari_ini', ringkasan: await ringkasan(), istirahat: true, tenang: baru.tenang, benar: 0, total: 0 }
    }
    // Dibaca lagi dari database: bila dua layar membuka hari yang sama bersamaan, yang tersimpan adalah pilihan layar
    // pertama, dan soal di luar pilihan itu akan ditolak saat dijawab.
    sesiIni = (await sumber.bacaSesi(id)) ?? rancangan
    sesi.push(sesiIni)
  }

  // Seminggu lebih belum memulai: sesi pertamanya dipendekkan supaya langkah awalnya ringan.
  if (belumMulai && jawab.length === 0 && hariIni > mulai && selisihTanggal(mulai, hariIni) >= HARI_MULAI_PENDEK && sesiIni.butir_ids.length > BUTIR_SESI_PENDEK) {
    const lama = (sesiIni.alasan ?? {}) as { catatan?: string[] }
    const pendek = sesiIni.butir_ids.slice(0, BUTIR_SESI_PENDEK)
    const alasan = { catatan: [...(lama.catatan ?? []), `belum mulai ${selisihTanggal(mulai, hariIni)} hari: sesi pertama ${pendek.length} butir`], bagian: bagianDari(sesiIni.alasan), mode: null }
    await sumber.ubahSesi(sesiIni.id, pendek, alasan)
    sesiIni.butir_ids = pendek
    sesiIni.alasan = alasan
  }

  const ini = sesiIni
  const punya = jawabanSesi(ini.id)
  const dijawab = new Set(punya.map((j) => j.butir_id))
  const belum = ini.butir_ids.filter((id) => !dijawab.has(id))
  const [isi, cek] = await Promise.all([sumber.isiSoal(belum), cekAkhir()])
  const soal = new Map(isi.map((x) => [x.id, x]))
  const bagian = bagianDari(ini.alasan)
  const butir = belum.flatMap((id) => {
    const x = soal.get(id)
    return x ? [tampilkanButir(x, bagian[id] ?? 'inti', statik)] : []
  })
  // Soal yang tersisa sudah ditarik dari bank: tutup sesinya daripada menampilkan layar soal kosong.
  if (butir.length === 0) {
    await sumber.tutupSesi(kode, ini.id)
    ini.selesai_pada = sekarang
    hariKe += 1
    return { jenis: 'selesai_hari_ini', ringkasan: await ringkasan(), istirahat: false, benar: punya.filter((x) => x.benar).length, total: punya.length }
  }
  if (belumMulai && hariIni < mulai) return { jenis: 'menunggu_besok', ringkasan: ringkas(cek), butir }
  const ringkasanSesi = ringkas(cek)
  const { contoh, idCek } = bantuanSesi({ butir, jawab, sesi, sesiIni: ini.id, statik, hariIni, jalurDasar: ringkasanSesi.jalurDasar })
  return {
    jenis: 'sesi',
    contoh,
    ringkasan: ringkasanSesi,
    sesiId: ini.id,
    jenisHari: ini.jenis,
    mode: ((ini.alasan as { mode?: ModeAbsen | null } | null)?.mode ?? null) as ModeAbsen | null,
    butir: butir.map((b) => (idCek.has(b.id) ? { ...b, cek: true } : b)),
    sudahDijawab: dijawab.size,
    tanda: ini.butir_ids.flatMap((id) => punya.find((j) => j.butir_id === id)?.benar ?? []),
    // Soal yang ditarik dari bank di tengah sesi tidak ikut dihitung, supaya "Soal 5 dari 8" berakhir di angka yang benar.
    total: dijawab.size + butir.length,
    sisaAlasan: Math.max(0, 2 - punya.filter((j) => j.alasan_salah).length),
  }
}

type PaketUlangan = { judul: string; dikirim: string | null; soal: SoalBernilai[] }

/** Topik kuat yang diulang karena hasilnya di Try Out 2 atau 3 terbaru di bawah setengah (aturannya di `hasil-tryout.ts`). */
function ulanganDari(paket: readonly PaketUlangan[], jawab: readonly BarisJawab[], statik: Statik, hariIni: string): string[] {
  const [t] = paket.flatMap((p) => (p.dikirim && nomorTesDari(p.judul) !== null ? [{ soal: p.soal, tanggal: tanggalWibIso(p.dikirim) }] : [])).sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1))
  if (!t || !masihBerlaku(t.tanggal, hariIni)) return []
  const hariItu = keadaanTopik(jawab.filter((j) => tanggalWibIso(j.dijawab_pada) <= t.tanggal), statik.topikDari)
  const soalSesudah = new Map<string, number>()
  for (const j of jawab) {
    const id = tanggalWibIso(j.dijawab_pada) > t.tanggal ? (j.topik_id ?? statik.topikDari.get(j.butir_id)) : null
    if (id) soalSesudah.set(id, (soalSesudah.get(id) ?? 0) + 1)
  }
  return ulanganSesudahTryout({ soal: t.soal, statusSaatItu: new Map([...hariItu].map(([id, k]) => [id, statusTopik(k)])), soalSesudah })
}

/**
 * Untuk soal yang belum dijawab di sesi ini: topik yang contohnya ditampilkan tepat sebelum soal pertamanya, dan soal mana
 * yang termasuk cek ingatan. Contoh tampil di jalur dasar untuk topik yang belum pernah dilatih, dan untuk siapa pun bila
 * contoh sesudah putaran terakhirnya tidak sempat tampil, atau bila sesi sebelumnya hampir semuanya belum tepat (layar
 * penutupnya menjanjikan "Besok kita ulang dari sini, dengan contoh").
 */
function bantuanSesi(m: { butir: readonly ButirTampil[]; jawab: readonly BarisJawab[]; sesi: readonly BarisSesi[]; sesiIni: string; statik: Statik; hariIni: string; jalurDasar: boolean }): { contoh: PintuContoh[]; idCek: Set<string> } {
  const topik = keadaanTopik(m.jawab, m.statik.topikDari)
  const sesiLalu = m.sesi.findLast((s) => s.selesai_pada && s.butir_ids.length > 0)
  const topikSesi = (id: string | undefined, salahSaja: boolean) => new Set(m.jawab.filter((j) => j.sesi_id === id && !(salahSaja && j.benar)).map((j) => j.topik_id ?? m.statik.topikDari.get(j.butir_id)))
  const jawabLalu = m.jawab.filter((j) => j.sesi_id === sesiLalu?.id)
  const dijanjikan = sesiBerat(jawabLalu.filter((j) => j.benar).length, jawabLalu.length) ? topikSesi(sesiLalu?.id, true) : new Set<string | undefined>()
  const sudahDiSini = topikSesi(m.sesiIni, false)
  const contoh = new Map<string, PintuContoh>()
  const idCek = new Set<string>()
  const sisaCek = new Map<string, number>()
  for (const { id, topikId, bagian, topik: nama } of m.butir) {
    if (!topikId || bagian === 'ulang' || bagian === 'tantangan') continue
    const t = topik.get(topikId)
    const ke = contohTertunda(topik, topikId) ?? (m.jalurDasar && !t ? 0 : dijanjikan.has(topikId) && !sudahDiSini.has(topikId) ? (t?.putaran.filter((p) => p.selesai).length ?? 0) : null)
    if (ke !== null && !contoh.has(topikId)) contoh.set(topikId, { topikId, nama: nama ?? topikId, ke })
    if (!t || giliran(t, m.hariIni).jenis !== 'cek') continue
    const sisa = sisaCek.get(topikId) ?? SOAL_CEK - t.cek.soal
    if (sisa > 0) idCek.add(id)
    sisaCek.set(topikId, sisa - 1)
  }
  return { contoh: [...contoh.values()], idCek }
}

export function tampilkanButir(x: IsiSoal, bagian: ButirTampil['bagian'], statik: { nama: Map<string, string>; prasyarat: Map<string, string[]> }): ButirTampil {
  return {
    id: x.id,
    tipe: x.type,
    prompt: x.prompt,
    opsi: x.options,
    sumber: x.sumber_soal,
    bagian,
    topikId: x.topik_id,
    topik: x.topik_id ? (statik.nama.get(x.topik_id) ?? null) : null,
    lanjutan: lanjutanDari(x.topik_id, statik.prasyarat, statik.nama),
  }
}
