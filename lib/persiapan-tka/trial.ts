/**
 * Masa gratis 14 hari KALENDER, dihitung sejak latihan harian PERTAMA dikerjakan, dan pesan WhatsApp-nya — fungsi MURNI. Aturan (council 24 Des 2026):
 * - tanggal akhir dan harga disebut sejak pesan pertama;
 * - yang disampaikan hanya fakta latihan, TIDAK ada klaim "naik sekian poin" (angka per topik dari 1–3 soal
 *   hampir selalu tampak naik walaupun kemampuan tetap);
 * - contoh soal selalu berpasangan: yang terbaru benar dan yang terbaru belum tepat, bukan yang terbaik.
 */
import { selisihHari, TANGGAL_TKA_SD_2027 } from './jadwal.ts'
import { REKENING } from './pembayaran.ts'
import { NAMA_PRODUK } from './merek.ts'
import { namaTes } from './judul-tes.ts'
import { rencanaRingkas } from './peta.ts'
import { panggilanAnak } from '../panggilan.ts'

export const LAMA_TRIAL_HARI = 14
/**
 * Masa gratis hanya untuk yang mulai sekian hari atau lebih sebelum TKA (keputusan pemilik 26 Des 2026). Di bawah ini jarak try out
 * dirapatkan sampai ketiganya jatuh di dalam 14 hari gratis: Try Out 1 gratis, sisanya dibuka dengan membayar.
 */
export const HARI_MINIMAL_TRIAL = 27
/** Harga sekali bayar sampai TKA, dalam rupiah (keputusan pemilik 24 Des 2026: Rp49.000 per pelajaran, turun dari Rp99.000). null = pesan yang menyebut harga ditahan. */
export const HARGA_PAKET: number | null = 49000

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

export function tanggalPanjang(iso: string): string {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${BULAN[m - 1]}`
}

export function tambahHari(iso: string, n: number): string {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10)
}

/** Hari terakhir gratis: hari mulai dihitung sebagai hari pertama. Angka yang sama dipakai `tka_mulai_gratis` (migrasi 293). */
export const akhirTrial = (mulai: string) => tambahHari(mulai, LAMA_TRIAL_HARI - 1)

export const trialHabis = (sampai: string | null, hariIni: string) => sampai !== null && hariIni > sampai

export interface ContohTopik {
  bisa: string | null
  belum: string | null
}

/** Boleh meracik rencana baru? Selama masih ada hari berlatih (H-4 ke atas). */
export const bisaRacik = (hariLagi: number) => hariLagi >= 4

/** Masih mendapat masa gratis? Kalau tidak, peserta umum mendapat Try Out 1 gratis lalu membayar untuk sisanya. */
export const gratisMuat = (hariLagi: number) => hariLagi >= HARI_MINIMAL_TRIAL

/**
 * Rencana tanpa masa gratis (diracik kurang dari `HARI_MINIMAL_TRIAL` hari sebelum TKA): `trial_sampai` disimpan sehari SEBELUM mulai, jadi
 * latihannya terkunci sampai admin mencatat pembayaran, lewat jalan yang sama dengan masa gratis yang habis.
 */
export const tanpaMasaGratis = (mulai: string, trialSampai: string | null) => trialSampai !== null && trialSampai < mulai
export const isiTanpaGratis = (hariIni: string) => ({ mulai: hariIni, trial_sampai: tambahHari(hariIni, -1), menunggu_mulai: false })

/** Di bawah tombol "Racik Latihan", supaya anak tidak kaget saat latihannya belum terbuka. */
export const CATATAN_BAYAR_DULU = 'TKA sudah dekat, jadi latihannya perlu dibuka orang tuamu dulu.'

/** Masa gratis yang berakhir tiga hari atau kurang sebelum TKA tidak perlu dilanjutkan: latihannya memang sudah selesai. */
export const masihPerluTawaran = (hariLagi: number | null) => hariLagi === null || hariLagi > 3

export interface MasukanTrial {
  nama: string
  namaWali: string | null
  kode: string
  /** Tautan masuk SiapTKA, dari `tautanMasuk`. */
  alamatMasuk: string
  /** Tanggal rencananya diracik. */
  dibuat: string
  /** Tanggal latihan pertamanya dibuka; setelah dikerjakan = tanggal ia mulai. */
  mulai: string
  /** Hari terakhir gratis; null bila latihan pertamanya belum dikerjakan. */
  sampai: string | null
  tanggalTka: string | null
  nilaiTryout: number | null
  topik: string[]
  sesi: number
  soal: number
  contoh: ContohTopik
  /** Banyak soal sesi pertamanya. */
  soalPertama?: number
  siswaBimbel?: boolean
  /** Orang tuanya mendaftar lewat /coba; false = peserta try out bimbel yang baru diperkenalkan ke programnya. */
  daftarSendiri?: boolean
  /** Hari menuju TKA saat pesannya dibuka. */
  hariLagi?: number | null
  /** Hari status siswa bimbelnya dicabut. Masa gratisnya dihitung dari hari itu. */
  berhentiBimbel?: string | null
}

export interface PesanTrial {
  kunci: string
  judul: string
  tanggal: string
  teks: string
  /** Teksnya menyebut harga: ditahan selama harga belum ditetapkan. */
  butuhHarga: boolean
}

export const rupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`

/** `letak` false: pesannya sudah menyebut letak halaman orang tua di kalimat lain. */
export function kalimatContoh(c: ContohTopik, letak = true): string | null {
  const isi = [c.bisa ? `yang terakhir dijawab benar tentang ${c.bisa}` : null, c.belum ? `yang terakhir belum tepat tentang ${c.belum}` : null].filter(Boolean)
  return isi.length > 0 ? `Contoh soal: ${isi.join(', ')}.${letak ? ' Soal lengkapnya ada di menu Profil, "Kemajuan untuk orang tua".' : ''}` : null
}

/**
 * Pesan WhatsApp untuk orang tua menurut keadaan anaknya:
 * - belum memulai: rencana siap, lalu pengingat hari ke-2 dan ke-7 (sesudah itu berhenti mengingatkan);
 * - sedang masa gratis: hari ke-4, 8, 11, dan 14 sejak latihan PERTAMA;
 * - siswa bimbel: satu pesan tanpa harga;
 * - baru berhenti bimbel: 14 hari gratis sejak statusnya dicabut, lalu tawaran seperti biasa.
 * Pesan yang menyebut harga tidak dikirim bila masa gratisnya berakhir tiga hari atau kurang sebelum TKA.
 */
export function susunPesanTrial(m: MasukanTrial, harga: number | null = HARGA_PAKET): PesanTrial[] {
  const salam = `Assalamu'alaikum Bapak/Ibu${m.namaWali ? ` ${m.namaWali}` : ''}.`
  const tka = m.tanggalTka ? `TKA ${tanggalPanjang(m.tanggalTka)}` : 'TKA'
  const rp = harga === null ? '[HARGA BELUM DIISI]' : rupiah(harga)
  const biaya = `${rp}, sekali bayar sampai ${tka}`
  const tulis = (...b: (string | null)[]) => b.filter(Boolean).join('\n\n')
  const pesan = (kunci: string, judul: string, tanggal: string, butuhHarga: boolean, teks: string): PesanTrial => ({ kunci, judul, tanggal, teks, butuhHarga })
  const hasil =
    m.nilaiTryout !== null
      ? `Hasil Try Out 1: ${m.nilaiTryout} dari 100.${m.topik.length > 0 ? ` Yang dilatih lebih dulu: ${m.topik.join('; ')}. Ini petunjuk awal, karena tiap topik hanya diuji beberapa soal.` : ''}`
      : null
  const privasi = new URL('/privasi', m.alamatMasuk).href
  const masuk = `Masuk di ${m.alamatMasuk} dengan kode ${m.kode}. Bisa di HP mana saja, termasuk HP anak.`

  if (m.siswaBimbel) {
    return [
      pesan('bimbel', 'Rencananya siap', m.dibuat, false, tulis(
        `${salam} Selama menjadi siswa Bimbel Tera, ${m.nama} bisa memakai latihan ${NAMA_PRODUK} gratis. Khusus Matematika SD, sekitar 15 menit sehari.`,
        hasil,
        `Caranya: buka Sora seperti biasa, lalu pilih kartu ${NAMA_PRODUK}. Tidak perlu mendaftar lagi.`,
        `Dengan memakai ${NAMA_PRODUK}, Bapak/Ibu mengizinkan kami menyimpan data latihan ${m.nama}. Penjelasannya di ${privasi}.`,
      )),
    ]
  }

  if (m.sampai === null) {
    // Masa gratis paling cepat berakhir 13 hari sesudah latihan pertamanya dibuka.
    const adaTawaran = m.tanggalTka === null || masihPerluTawaran(selisihHari(akhirTrial(m.mulai), m.tanggalTka))
    const soal = m.soalPertama ?? 8
    const panggilan = panggilanAnak(m.nama)
    // Yang mendaftar sendiri sudah mengenal programnya; peserta try out bimbel baru diperkenalkan.
    const kenalkan = m.daftarSendiri === false
    return [
      // Pesan pertama ke orang tua: sengaja pendek (permintaan pemilik 26 Des 2026).
      pesan('siap', kenalkan ? 'Pesan 2: tawaran SiapTKA' : 'Rencananya siap', m.dibuat, adaTawaran, tulis(
        salam,
        ...(kenalkan
          ? [
              `${m.hariLagi ? `TKA tinggal ${m.hariLagi} hari lagi. ` : ''}Supaya ${panggilan} lebih siap, Bimbel Tera membuka program baru: *${NAMA_PRODUK}*, khusus Matematika SD.`,
              `${panggilan} cukup latihan 15 menit sehari. Soalnya dipilih dari topik yang masih perlu ia kuatkan, lengkap dengan pembahasan dan laporan untuk orang tua.`,
              `*Coba gratis ${LAMA_TRIAL_HARI} hari*\nBuka: ${m.alamatMasuk}\nKode ${panggilan}: *${m.kode}*`,
            ]
          : [
              m.nilaiTryout !== null ? `Terima kasih, ${panggilan} sudah ikut try out di Bimbel Tera. Nilai Matematikanya ${m.nilaiTryout} dari 100.` : null,
              `Supaya lebih siap TKA, ${panggilan} bisa latihan di ${NAMA_PRODUK}, 15 menit sehari${m.mulai > m.dibuat ? ', mulai besok' : ''}. *Gratis ${LAMA_TRIAL_HARI} hari.*`,
              `Buka: ${m.alamatMasuk}\nKode: *${m.kode}*`,
            ]),
        adaTawaran ? `Kalau cocok, lanjut ${rp} sekali bayar sampai TKA. Kalau tidak, tidak ada tagihan.` : null,
        `Dengan masuk, Bapak/Ibu setuju data latihannya kami simpan (${privasi.replace('https://', '')}).`,
        kenalkan ? `Semoga ${panggilan} makin percaya diri menghadapi TKA.` : null,
      )),
      pesan('belum2', 'Belum mulai, hari ke-2', tambahHari(m.mulai, 1), false, tulis(
        `${salam} Rencana latihan ${m.nama} sudah siap, tetapi latihan pertamanya belum dikerjakan. Tidak apa-apa. Gratis ${LAMA_TRIAL_HARI} harinya baru dihitung saat ${m.nama} mulai.`,
        `Latihan pertamanya ${soal} soal, sekitar 15 menit. Pilih jam yang sama setiap hari supaya mudah diingat.`,
        masuk,
      )),
      pesan('belum7', 'Belum mulai, hari ke-7', tambahHari(m.mulai, 6), false, tulis(
        `${salam} ${m.nama} belum sempat memulai latihan ${NAMA_PRODUK}. Boleh kami tahu kendalanya? Misalnya kodenya hilang, HP dipakai bergantian, atau waktunya belum cocok. Balas pesan ini, kami bantu.`,
        `Kalau ${m.nama} siap, sesi pertamanya kami buat lebih singkat: 5 soal, sekitar 10 menit. Rencananya masih tersimpan, dan gratis ${LAMA_TRIAL_HARI} harinya belum berjalan.`,
        masuk,
        `Kami tidak akan mengingatkan lagi soal ini, jadi ${m.nama} bisa mulai kapan pun ia siap.`,
      )),
    ]
  }

  const awal = tambahHari(m.sampai, 1 - LAMA_TRIAL_HARI)
  const akhir = tanggalPanjang(m.sampai)
  const adaTawaran = m.tanggalTka === null || masihPerluTawaran(selisihHari(m.sampai, m.tanggalTka))
  // Mulai mendekati TKA: sebagian try out bisa sudah dikerjakan di masa gratis, jadi tidak disebut "termasuk".
  const mepet = m.tanggalTka !== null && rencanaRingkas(m.mulai, m.tanggalTka)
  const sejak = `Sejak ${tanggalPanjang(m.mulai)}, ${m.nama}`
  const fakta = m.sesi > 0 ? `${sejak} menyelesaikan ${m.sesi} sesi latihan dan mengerjakan ${m.soal} soal.` : `${sejak} belum sempat menyelesaikan latihan.`
  const contoh = kalimatContoh(m.contoh)
  const bayarDulu = tanpaMasaGratis(m.mulai, m.sampai)
  const caraBayar = `Pembayaran lewat transfer ${REKENING.bank} ${REKENING.nomor} a.n. ${REKENING.atasNama}, atau QRIS di aplikasi: Profil > Kemajuan untuk orang tua. Setelah itu kirim buktinya ke nomor ini. Pembayaran tidak dapat dikembalikan${bayarDulu ? '' : `, jadi pastikan ${m.nama} memang cocok dengan latihannya`}.`
  if (bayarDulu) {
    return [
      pesan('bayar', 'Daftar dekat TKA: bayar untuk membuka', m.dibuat, true, tulis(
        `${salam} Rencana latihan ${m.nama} menuju ${tka} sudah siap.`,
        hasil,
        `Karena TKA sudah dekat, masa gratis ${LAMA_TRIAL_HARI} hari tidak tersedia. Untuk membuka ${namaTes(1)}, ${namaTes(2)}, dan latihan hariannya, biayanya ${biaya}.`,
        caraBayar,
        `Kalau tidak lanjut, tidak ada tagihan. Hasil dan pembahasan Try Out 1 tetap bisa dibuka. ${masuk}`,
        `Dengan masuk memakai kode ini, Bapak/Ibu mengizinkan kami menyimpan data latihan ${m.nama}. Penjelasannya di ${privasi}.`,
      )),
    ]
  }
  const tawaran: PesanTrial[] = adaTawaran
    ? [
        pesan('tawaran', 'Hari ke-11: Tawaran lanjut', tambahHari(awal, 10), true, tulis(
          `${salam} ${fakta}`,
          contoh,
          mepet
            ? `Masa gratisnya sampai ${akhir}. Apakah ${m.nama} ingin lanjut sampai ${tka}? Biayanya ${rp}, sekali bayar.`
            : `Masa gratisnya sampai ${akhir}. Apakah ${m.nama} ingin lanjut sampai ${tka}? Biayanya ${rp}, sekali bayar, termasuk ${namaTes(1)} dan ${namaTes(2)}, masing-masing 30 soal baru. Hasilnya bisa naik atau turun, dan dipakai untuk mengatur latihan berikutnya.`,
          mepet ? `Yang didapat sampai TKA: latihan harian, serta ${namaTes(1)} dan ${namaTes(2)} kalau belum dikerjakan. Karena mulainya sudah dekat TKA, jarak antar try out-nya kami rapatkan.` : null,
          caraBayar,
        )),
        pesan('akhir', 'Hari ke-14: Hari terakhir', m.sampai, true, tulis(
          `${salam} Hari ini hari terakhir masa gratis ${NAMA_PRODUK} ${m.nama}. ${fakta}`,
          `Untuk lanjut, biayanya ${biaya}.`,
          caraBayar,
          'Kalau belum, tidak apa-apa. Latihannya berhenti, tidak ada tagihan, dan catatan kemajuannya tetap bisa dibuka.',
        )),
      ]
    : []

  if (m.berhentiBimbel) {
    return [
      pesan('berhenti', 'Berhenti bimbel: latihannya bisa lanjut', m.berhentiBimbel, adaTawaran, tulis(
        `${salam} Terima kasih, ${m.nama} sudah belajar bersama Bimbel Tera.`,
        `Walaupun ${m.nama} sudah tidak ikut bimbel, latihan ${NAMA_PRODUK}-nya tetap bisa dilanjutkan. Nilai, catatan, dan rencana latihannya tersimpan, jadi tidak mengulang dari awal.`,
        `Mulai hari ini ${m.nama} mendapat ${LAMA_TRIAL_HARI} hari gratis, ${adaTawaran ? `sampai ${akhir}` : `cukup sampai ${tka}`}. Masuknya sekarang di ${m.alamatMasuk} dengan kode yang sama: ${m.kode}.`,
        adaTawaran ? `Kalau ingin lanjut sampai ${tka}, biayanya ${rp}, sekali bayar. Kalau tidak, latihannya berhenti sendiri dan tidak ada tagihan.` : `Semoga ${m.nama} mengerjakan TKA dengan tenang.`,
      )),
      ...tawaran,
    ]
  }

  return [
    pesan('hari4', 'Hari ke-4: Bantu mulai', tambahHari(awal, 3), false, tulis(
      `${salam} ${fakta}`,
      m.sesi > 0 ? 'Awal yang baik. Kalau ada kendala, balas pesan ini, kami bantu.' : `Apakah ada kendala? Balas pesan ini, kami bantu. ${masuk}`,
    )),
    pesan('hari8', 'Hari ke-8: Kabar pekan pertama', tambahHari(awal, 7), false, tulis(
      `${salam} Kabar pekan pertama. ${fakta}`,
      kalimatContoh(m.contoh, false),
      `Boleh kami tahu pendapat ${m.nama}: latihannya terlalu mudah, pas, atau terlalu sulit?`,
      `${contoh ? 'Soal contoh dan kemajuan lengkapnya' : 'Kemajuan lengkapnya'} bisa dilihat di aplikasi: Profil > Kemajuan untuk orang tua.`,
    )),
    ...tawaran,
  ]
}

/** Balasan admin bila bukti sudah dikirim tetapi uangnya belum terlihat di rekening. */
export function pesanBelumMasuk(m: { nama: string; namaWali: string | null }): string {
  return [
    `Assalamu'alaikum Bapak/Ibu${m.namaWali ? ` ${m.namaWali}` : ''}. Terima kasih sudah mengirim bukti pembayaran ${NAMA_PRODUK} ${m.nama}. Kami sudah memeriksa, tetapi uangnya belum terlihat masuk.`,
    'Boleh kirim ulang foto buktinya, yang terlihat tanggal, jumlah, dan nama penerimanya? Mohon jangan membayar lagi dulu, supaya tidak terbayar dua kali.',
    'Kami periksa lagi begitu fotonya kami terima.',
  ].join('\n\n')
}

/** Pesan yang waktunya paling baru tiba (hari ini atau sebelumnya); null bila belum ada yang jatuh tempo. */
export function pesanSekarang(daftar: readonly PesanTrial[], hariIni: string): PesanTrial | null {
  return [...daftar].reverse().find((p) => p.tanggal <= hariIni) ?? null
}

/** Yang ditawarkan kepada pendaftar baru: masa gratis penuh, bayar dulu (H-26 sampai H-4), atau Try Out 1 saja. */
export type Tawaran = 'gratis' | 'bayar' | 'tryout'
export function tawaranPendaftar(kini: Date): Tawaran {
  const sisa = selisihHari(new Date(kini.getTime() + 7 * 3600e3).toISOString().slice(0, 10), TANGGAL_TKA_SD_2027)
  return gratisMuat(sisa) ? 'gratis' : bisaRacik(sisa) && HARGA_PAKET !== null ? 'bayar' : 'tryout'
}
