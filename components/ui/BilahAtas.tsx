'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { GAYA_KEMBALI, ISI_BILAH, JudulBilah, KELAS_BILAH, PanahKiri } from './BilahJudul'
import { kembaliHasil, layarPenuh } from '@/lib/persiapan-tka/alur'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

/** Judul layar dari segmen rute di bawah beranda rangka. */
function judulLayar(segmen: string[]): string {
  const [utama, ...sisa] = segmen
  switch (utama) {
    case 'misi':
      return 'Misi'
    case 'materi':
      return 'Materi'
    case 'tryout':
      if (sisa[0] === 'laporan') return sisa.length > 1 ? 'Perkembangan per topik' : 'Laporan Try Out TKA'
      return sisa.length > 0 ? 'Pembahasan' : 'Try Out'
    case 'mulai':
      return 'Kode peserta'
    case 'persiapan':
      return sisa[0] === 'perjalanan' ? (sisa.length > 1 ? 'Soal yang sudah kamu kerjakan' : 'Detail Progres') : sisa[0] === 'hari' ? 'Soal yang belum tepat' : sisa[0] === 'hasil' ? 'Hasil Try Out' : sisa[0] === 'laporan' ? 'Laporan Try Out TKA' : sisa[0] === 'orang-tua' ? 'Untuk orang tua' : sisa[0] === 'bayar' ? 'Cara bayar' : NAMA_PRODUK
    case 'akun':
      return 'Akun'
    case 'langganan':
      return 'Langganan'
    default:
      return 'Tera'
  }
}

/**
 * Bilah atas rangka siswa/pelanggan/umum.
 *
 * Di beranda: `beranda` (header berlogo, dirender server oleh layout). Di layar
 * lain: bilah judul berpanah kembali, sama bentuknya dengan header permukaan
 * belajar — pengganti remah roti yang di ponsel memakan baris dan sulit
 * disentuh. Judul dan tujuan kembali dihitung dari alamat (sinkron, tanpa
 * kedipan): kembali selalu satu tingkat ke atas, kecuali di layar Misi yang
 * mapelnya sudah dipilih (`?mapel=`), yang kembali ke pilihan mapel.
 */
export default function BilahAtas({
  dasar,
  beranda,
  akar = {},
}: {
  dasar: string
  beranda: React.ReactNode
  /** Tab di bilah bawah (segmen rute → judul): berjudul tanpa panah kembali. */
  akar?: Record<string, string>
}) {
  const pathname = usePathname()
  const params = useSearchParams()
  const sisa = pathname.startsWith(dasar) ? pathname.slice(dasar.length).split('/').filter(Boolean) : []
  if (layarPenuh(pathname, params.get('lihat') === '1')) return null
  // Layar soal Persiapan TKA hidup di `?mulai=1`: kembalinya ke halaman Persiapan, bukan melompat ke Beranda.
  const diSoal = sisa[0] === 'persiapan' && sisa.length === 1 && params.get('mulai') === '1'
  // Beranda SiapTKA adalah beranda rangkanya: berlogo, tanpa panah kembali.
  if (sisa.length === 0 || (sisa[0] === 'persiapan' && sisa.length === 1 && !diSoal)) return <>{beranda}</>
  if (sisa.length === 1 && akar[sisa[0]]) {
    return (
      <header className={KELAS_BILAH}>
        <div className={ISI_BILAH}>
          <JudulBilah>{akar[sisa[0]]}</JudulBilah>
        </div>
      </header>
    )
  }

  const induk = kembaliHasil(pathname, params) ?? (
    params.get('dari') === 'siaptka' || (sisa[0] === 'persiapan' && sisa[1] === 'hari') ? `${dasar}/persiapan` : diSoal || (sisa.length === 1 && params.get('mapel')) ? pathname : `${dasar}${sisa.length > 1 ? '/' + sisa.slice(0, -1).join('/') : ''}`)
  return (
    <header className={KELAS_BILAH}>
      <div className={ISI_BILAH}>
        <Link href={induk} aria-label="Kembali" className={GAYA_KEMBALI}>
          <PanahKiri />
        </Link>
        <JudulBilah>{diSoal ? 'Latihan hari ini' : judulLayar(sisa)}</JudulBilah>
      </div>
    </header>
  )
}
