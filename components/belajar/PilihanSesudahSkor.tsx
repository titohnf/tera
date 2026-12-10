'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { mulaiLangkahTopik, mulaiPaket, ulangiPaket } from '@/app/belajar/actions'
import TombolKunciJawaban from '@/components/belajar/TombolKunciJawaban'

/**
 * Jalan keluar sesudah satu putaran — dan di sinilah taruhan seluruh alurnya.
 *
 * Dua pilihan yang saling meniadakan: mengerjakan lagi soal yang masih salah,
 * ATAU melihat kuncinya. Yang kedua MENGUNCI paketnya; sesudah itu nilainya
 * berhenti di angka yang sekarang, selamanya. Kalau keduanya bisa diambil
 * berurutan, "lihat kunci lalu ulangi" jadi jalan pintas menuju seratus persen
 * yang tidak mengajarkan apa pun — jadi harganya disebutkan di tombolnya, bukan
 * disembunyikan di dialog yang muncul sesudah ditekan.
 *
 * Komponen browser karena kedua tombolnya memanggil server action yang bisa
 * gagal. Kegagalan seperti itu bukan layar rusak, jadi yang muncul kalimat.
 *
 * HANYA LANGKAH, BUKAN NAVIGASI. "Pilih Paket Lain" dan "Pilih Latihan Lain"
 * pernah berdiri paling bawah di sini, dan keduanya sudah pergi: lima tombol
 * bertumpuk membuat anak membaca daftar alih-alih memilih, dan yang paling
 * mahal justru yang paling penting — "Kerjakan Lagi" di puncaknya kehilangan
 * bobotnya begitu ia cuma satu dari lima kotak seukuran.
 *
 * Keduanya juga bukan jenis yang sama dengan tetangganya. Sisa tombol di sini
 * MELAKUKAN sesuatu pada paket yang barusan dikerjakan — mengulang, melangkah,
 * membuka kunci. Dua itu cuma berpindah tempat, dan kendali navigasi yang
 * menyamar jadi isi halaman adalah pola yang sudah lama ditolak permukaan ini
 * (lihat `Kepala.tsx`: tombol kembali tinggal di header). Arah pulangnya
 * sekarang dipasang halaman hasil lewat `PulangKe` — panah kembali di header
 * mendarat di halaman topiknya, bukan di beranda.
 */
export default function PilihanSesudahSkor({
  sesiId,
  sisa,
  terkunci,
  kunciTerbuka,
  materi,
  materiLanjut = null,
  probe = false,
  lanjut = null,
  paketLanjut = null,
  menuBelajar = null,
  ujian = null,
  namaPaket = null,
  kunciDiKartu = false,
}: {
  sesiId: string
  /** Soal paket ini yang masih salah. Nol berarti paketnya sudah benar semua. */
  sisa: number
  /** Kuncinya sudah pernah dibuka, jadi paket ini tidak bisa dikerjakan lagi. */
  terkunci: boolean
  /** Layar ini sedang menampilkan kuncinya, jadi tombolnya tidak perlu lagi. */
  kunciTerbuka: boolean
  /** Materi topik yang barusan dikerjakan, kalau topiknya punya materi. */
  materi: string | null
  /** Materi topik berikutnya (jenjang yang sama), kalau ada. */
  materiLanjut?: { judul: string; href: string } | null
  /**
   * Sesi ini probe retest (FR11), jadi tidak ada yang bisa diulang dan tidak
   * ada kunci yang boleh dibuka. Bukan karena pelit: kolam probe sebuah topik
   * kecil dan dipakai berkali-kali sepanjang berbulan-bulan, dan butir yang
   * kuncinya pernah terlihat berhenti mengukur apa pun selamanya.
   */
  probe?: boolean
  /**
   * Langkah berikutnya topik ini (migrasi 190), atau null kalau tidak ada.
   *
   * NULL PUNYA DUA ARTI YANG SENGAJA TIDAK DIBEDAKAN di sini: sesi ini bukan
   * paket peta, atau paket barusan belum lolos ambang sehingga langkahnya masih
   * paket yang sama. Keduanya berujung pada layar yang sama — tanpa tombol
   * lanjut — dan membedakannya berarti menyeberangkan kabar "nilaimu kurang"
   * yang tidak diminta siapa pun. Yang kurang sudah punya kalimatnya sendiri:
   * "Kerjakan Lagi N Soal yang Salah".
   */
  lanjut?: {
    topikId: string
    anak: string | null
    label: string
    /** Diisi untuk ujian: dilewatkan halaman topik dulu, tidak dibuka langsung. */
    alamatTopik: string | null
  } | null
  /**
   * Tantangan Akhir sebagai pilihan KEDUA, saat yang direkomendasikan pengayaan
   * (migrasi 220). Selalu lewat halaman topik, yang menyebut bahwa ujian hanya
   * sekali sebelum tombol pembukanya ada.
   */
  ujian?: { alamatTopik: string } | null
  /** Paket berikutnya di topik yang sama (jalur paket biasa), kalau ada yang belum terkunci dan belum benar semua. */
  /** Alamat menu Belajar (daftar mapel dan topik), untuk tombol pulang di dasar halaman. */
  menuBelajar?: string | null
  paketLanjut?: { groupId: string; nomor: number; anak: string | null } | null
  /** Nama paket yang barusan dikerjakan (mis. "Level 2"), supaya tombol kuncinya menyebut kunci yang mana. */
  namaPaket?: string | null
  /** Tombol kunci jawabannya sudah dipasang di kartu paket, jadi jangan dobel di sini. */
  kunciDiKartu?: boolean
}) {
  const [galat, setGalat] = useState<string | null>(null)
  const [sibuk, mulai] = useTransition()

  function jalankan(aksi: () => Promise<{ error: string } | void>) {
    setGalat(null)
    mulai(async () => {
      const hasil = await aksi()
      if (hasil && 'error' in hasil) setGalat(hasil.error)
    })
  }

  const utama =
    'block w-full rounded-full bg-[#3b6fd8] px-4 py-3 text-center text-base font-bold text-white transition active:bg-[#2f5ec0] disabled:bg-gray-300'
  const barisGaya =
    'flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-base font-medium text-gray-800 transition active:bg-gray-50 disabled:text-gray-400'
  const panah = (
    <svg className="h-4 w-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )

  const bisaDiulang = !probe && sisa > 0 && !terkunci
  // SATU tombol utama, sisanya daftar baris di satu kartu. Empat tombol
  // sederajat membuat anak membaca daftar alih-alih memilih. Yang utama:
  // memperbaiki yang salah; kalau tidak ada, melangkah maju; kalau semua
  // sudah benar dan tak ada langkah, materi berikutnya.
  const utamaLangkah = !bisaDiulang && !!lanjut
  const utamaPaket = !bisaDiulang && !lanjut && !!paketLanjut
  const utamaMateri = !bisaDiulang && !lanjut && !paketLanjut && sisa === 0 && !!materiLanjut

  const barisLanjut =
    lanjut &&
    !utamaLangkah &&
    (lanjut.alamatTopik ? (
      <Link href={lanjut.alamatTopik} className={barisGaya}>
        <span>{lanjut.label}</span>
        {panah}
      </Link>
    ) : (
      <button
        type="button"
        disabled={sibuk}
        onClick={() => jalankan(() => mulaiLangkahTopik(lanjut.anak ?? undefined, lanjut.topikId))}
        className={barisGaya}
      >
        <span>{lanjut.label}</span>
        {panah}
      </button>
    ))

  const barisPaket =
    paketLanjut && !utamaPaket ? (
      <button
        type="button"
        disabled={sibuk}
        onClick={() => jalankan(() => mulaiPaket(paketLanjut.anak ?? undefined, paketLanjut.groupId, paketLanjut.nomor))}
        className={barisGaya}
      >
        <span>Lanjut ke Paket {paketLanjut.nomor}</span>
        {panah}
      </button>
    ) : null

  const adaKunci = !probe && !kunciTerbuka && !kunciDiKartu
  const barisMateri = materi ? (
    <Link href={materi} className={barisGaya}>
      <span>{sisa > 0 ? 'Baca ulang materinya' : 'Baca materinya dulu'}</span>
      {panah}
    </Link>
  ) : null
  const barisMateriLanjut =
    materiLanjut && !utamaMateri ? (
      <Link href={materiLanjut.href} className={barisGaya}>
        <span>Materi berikutnya: {materiLanjut.judul}</span>
        {panah}
      </Link>
    ) : null
  const barisUjian = ujian ? (
    <Link href={ujian.alamatTopik} className={barisGaya}>
      <span>Lanjut ke Tantangan Akhir</span>
      {panah}
    </Link>
  ) : null

  const adaDaftarPelajari = !!(adaKunci || barisMateri)
  const adaDaftarLanjut = !!(barisPaket || barisLanjut || barisUjian || barisMateriLanjut)

  return (
    <div className="space-y-3">
      {galat && (
        <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800 ring-1 ring-amber-100">
          {galat}
        </p>
      )}

      {bisaDiulang && (
        <button
          type="button"
          disabled={sibuk}
          onClick={() => jalankan(() => ulangiPaket(sesiId))}
          className={utama}
        >
          Kerjakan Lagi {sisa} Soal yang Salah
        </button>
      )}

      {utamaLangkah &&
        lanjut &&
        (lanjut.alamatTopik ? (
          <Link href={lanjut.alamatTopik} className={utama}>
            {lanjut.label}
          </Link>
        ) : (
          <button
            type="button"
            disabled={sibuk}
            onClick={() => jalankan(() => mulaiLangkahTopik(lanjut.anak ?? undefined, lanjut.topikId))}
            className={utama}
          >
            {lanjut.label}
          </button>
        ))}

      {utamaPaket && paketLanjut && (
        <button
          type="button"
          disabled={sibuk}
          onClick={() => jalankan(() => mulaiPaket(paketLanjut.anak ?? undefined, paketLanjut.groupId, paketLanjut.nomor))}
          className={utama}
        >
          Lanjut ke Paket {paketLanjut.nomor}
        </button>
      )}

      {utamaMateri && materiLanjut && (
        <Link href={materiLanjut.href} className={utama}>
          Materi berikutnya: {materiLanjut.judul}
        </Link>
      )}

      {ujian && (
        <p className="text-center text-sm text-gray-600">Sudah siap untuk menghadapi Tantangan Akhir?</p>
      )}

      {adaDaftarPelajari && (
        <div>
          <p className="mb-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-gray-500">Pelajari dulu</p>
          <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl bg-white shadow-kartu">
            {barisMateri}
            {adaKunci && (
              <TombolKunciJawaban sesiId={sesiId} terkunci={terkunci} namaPaket={namaPaket} baris />
            )}
          </div>
        </div>
      )}

      {adaDaftarLanjut && (
        <div>
          <p className="mb-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-gray-500">Lanjut belajar</p>
          <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl bg-white shadow-kartu">
            {barisPaket}
            {barisLanjut}
            {barisUjian}
            {barisMateriLanjut}
          </div>
        </div>
      )}

      {menuBelajar && (
        <Link
          href={menuBelajar}
          className="block w-full rounded-full bg-white px-4 py-3 text-center text-base font-semibold text-gray-700 ring-1 ring-gray-200 transition active:bg-gray-50"
        >
          Kembali ke Menu Belajar
        </Link>
      )}
    </div>
  )
}
