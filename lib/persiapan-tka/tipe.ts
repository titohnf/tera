import type { ModeAbsen } from './absen.ts'
import type { JenisKabar } from './kabar.ts'
import type { Tahap } from './kemajuan.ts'
import type { LayarHasil, PintuContoh } from './layar-hasil.ts'
import type { Peristiwa } from './putaran.ts'

/** Bentuk data Persiapan TKA yang dipakai halaman, komponen, dan aksi. Tanpa logika. */

export type { ModeAbsen }

export type Bagian = 'pemanasan' | 'inti' | 'ulang' | 'tantangan'

export interface ButirTampil {
  id: string
  tipe: string
  prompt: string
  opsi: unknown
  sumber: string | null
  bagian: Bagian
  /** Soal ini bagian dari cek ingatan topiknya. */
  cek?: boolean
  /** Nama topik soal, supaya anak tahu sedang melatih apa. */
  topik: string | null
  topikId: string | null
  /** Nama topik yang bergantung pada topik soal ini (rantai prasyarat): untuk "kenapa soal ini penting" dan "berikutnya". */
  lanjutan: string[]
}

export interface TopikLemah {
  nama: string
  persen: number
}

export interface KemajuanTampil {
  nama: string
  persenTryout: number | null
  persenLatihan: number | null
  tahap: Tahap | null
  terlatih: number
}

/** Topik yang sedang dilatih beserta (paling banyak) lima jawaban terakhirnya, terlama dulu. */
export interface TopikDilatih {
  nama: string
  terakhir: boolean[]
}

/** Status topik yang tampil. Aturannya di `putaran.ts`; try out tidak ikut menentukan. */
export type StatusTopik = 'belum' | 'sedang' | 'lulus' | 'kuat'

export interface TopikTampil {
  topikId: string
  nama: string
  status: StatusTopik
  /** Garis kemajuan: 10 bagian untuk putaran, 3 untuk cek ingatan, 5 untuk latihan sesudah cek gagal. */
  garis: { jenis: 'putaran' | 'cek' | 'latihan'; benar: number; soal: number; dari: number; /** Hasil tiap soal, hanya untuk cek dan latihan. */ tanda: boolean[] } | null
  /** Semua putaran, terlama dulu; `selesai` null berarti masih berjalan. */
  putaran: { nomor: number; benar: number; soal: number; selesai: string | null }[]
  /** Tanggal WIB terakhir dilatih. */
  terakhir: string | null
  /** Soal hari ini yang masuk putaran, cek ingatan, atau latihan sesudah cek (tanpa ulangan). */
  tambahHariIni: number
  /** Yang berakhir di topik ini hari ini. */
  hasilHariIni: Peristiwa | null
  lulusHariIni: boolean
  kuatHariIni: boolean
  /** Untuk admin: terakhir kali topiknya diganti karena putarannya gagal dan belum membaik, dan sudah berapa kali. */
  digantiPada: string | null
  kaliDiganti: number
}

export interface KabarTampil {
  jenis: JenisKabar
  nama: string
}

export interface CekAkhirTampil {
  /** 1 atau 2. */
  nomor: number
  /** Kode kuis untuk tautan mulai (/tryout/q/<kode>). */
  kode: string
  /** Id kuis untuk tautan pembahasan (/umum/tryout/<id>). */
  quizId: string
  selesai: boolean
  /** Persen benar di Tes Perkembangan; null bila belum dikerjakan. */
  persenCek: number | null
  /** Persen benar di Try Out 1 pada indikator yang sama (tanpa indikator 7 dan 18). */
  persenTryout: number | null
}

export type StatusHariPekan = 'selesai' | 'istirahat' | 'hariIni' | 'lewat' | 'depan'

/** Hasil soal pada satu tanggal, urut, dan rinciannya per topik. */
export interface HasilHari {
  tanda: boolean[]
  topik: { nama: string; benar: number; soal: number }[]
}

export interface HariPekan {
  /** Tanggal WIB (YYYY-MM-DD). */
  tanggal: string
  /** Singkatan hari: Sen, Sel, ... */
  nama: string
  /** Tanggal dalam bulan, untuk lingkaran. */
  angka: number
  status: StatusHariPekan
  /** Hari ini, apa pun statusnya. */
  ini: boolean
  /** Hasil latihannya; null bila tidak ada soal yang dijawab. */
  hasil: HasilHari | null
  /** Hari yang diisi try out, tanpa latihan. */
  tryOut: boolean
}

export interface RingkasanRencana {
  /** Hari pertama rencana (YYYY-MM-DD) dan hari pertama TKA, untuk bilah "Menuju TKA". */
  mulai: string
  tanggalTka: string | null
  /** Senin sampai Minggu pekan ini (WIB) dengan status tiap hari. */
  pekan: HariPekan[]
  /** Hari kalender sejak sesi terakhir selesai (0 bila hari ini; null bila belum pernah selesai). */
  hariTerlewat: number | null
  /** Jumlah hari latihan (bukan istirahat) yang selesai dan jumlah soal yang pernah dijawab. */
  hariLatihan: number
  soalDikerjakan: number
  /** Jawaban salah berturut-turut yang paling akhir (0 bila jawaban terakhir benar). */
  salahBeruntun: number
  hariKe: number
  /** Hari menuju hari pertama TKA; null bila tanggal TKA belum diisi. */
  hariLagi: number | null
  /** Bagian waktu rencana yang sudah lewat (0–1), untuk bilah kemajuan; null bila tanggal TKA belum diisi. */
  bagianLewat: number | null
  topikLemah: TopikLemah[]
  kemajuan: KemajuanTampil[]
  /** Semua 19 topik dengan status latihannya. */
  topik: TopikTampil[]
  /** Id topik menurut giliran dilatihnya. */
  urutanTopik: string[]
  /** Layar hasil untuk soal yang dijawab hari ini; null bila tidak ada yang berakhir. */
  layarHasil: LayarHasil | null
  /** Soal hari ini yang tidak masuk putaran mana pun (ulangan). */
  ulanganHariIni: number
  /** Hasil awalnya sangat rendah: tampilan bantuannya berbeda. Namanya jangan ditampilkan. */
  jalurDasar: boolean
  dilatih: TopikDilatih[]
  /** Banyak topik yang sudah kuat (aturan yang sama dengan pemilih soal), dari `jumlahTopik`. */
  jumlahKuat: number
  jumlahTopik: number
  soalBenar: number
  /** Yang bertambah hari ini; kosong bila hari ini belum ada jawaban atau tidak ada yang berubah. */
  kabar: KabarTampil[]
  /** Hari terakhir masa gratis (YYYY-MM-DD); null bila paket penuh, siswa bimbel, atau latihan pertamanya belum dikerjakan. */
  trialSampai: string | null
  /** Latihan pertama belum dikerjakan: 14 hari gratisnya belum dihitung. */
  belumMulai: boolean
  siswaBimbel: boolean
  /** Bukti bayar sudah dikirim, menunggu diperiksa admin. */
  buktiDikirim: boolean
  /** Tes Perkembangan (soal baru paralel Try Out 1) yang sedang waktunya dan sudah diterbitkan admin. */
  cekAkhir: CekAkhirTampil[]
}

export type Keadaan =
  | { jenis: 'tanpa_rencana' }
  | { jenis: 'belum_ada_hasil' }
  | { jenis: 'jeda' }
  /** Try Out 1 sudah dikirim, tetapi hasilnya belum dibuka admin. */
  | { jenis: 'hasil_ditahan' }
  /** Rencana sudah diracik dan latihan pertamanya baru dibuka besok. */
  | { jenis: 'menunggu_besok'; ringkasan: RingkasanRencana; butir: ButirTampil[] }
  | { jenis: 'tes_menunggu'; ringkasan: RingkasanRencana }
  | { jenis: 'habis'; ringkasan: RingkasanRencana }
  | { jenis: 'tamat'; ringkasan: RingkasanRencana }
  | { jenis: 'trial_habis'; ringkasan: RingkasanRencana }
  | { jenis: 'selesai_hari_ini'; ringkasan: RingkasanRencana; istirahat: boolean; tenang?: boolean; /** Hari ini diisi Tes Perkembangan: tanpa latihan lain. */ hasilTes?: boolean; tryOut1?: boolean; benar: number; total: number }
  | { jenis: 'sesi'; ringkasan: RingkasanRencana; sesiId: string; jenisHari: string; /** Topik yang contoh caranya tampil sebelum soal pertamanya. */ contoh: PintuContoh[]; /** Hasil soal yang sudah dijawab di sesi ini, urut. */ tanda: boolean[]; /** Sesi khusus sesudah anak lama tidak hadir. */ mode: ModeAbsen | null; butir: ButirTampil[]; sudahDijawab: number; total: number; sisaAlasan: number }

export interface HasilJawaban {
  benar: boolean
  /** Soal berjawaban lebih dari satu yang sebagian sudah tepat; null bila benar semua atau belum ada yang tepat. */
  sebagian: { tepat: number; dari: number } | null
  kunci: string
  /** Kunci mentah untuk menandai pilihan yang benar; baru dikirim SESUDAH anak menjawab. */
  kunciAsli: unknown
  pembahasan: string | null
}

export interface ContohSoal {
  prompt: string
  topik: string
}
