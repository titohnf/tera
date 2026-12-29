import TabHalaman from '@/components/admin/TabHalaman'

// Kelompok rute (tanpa awalan di alamat): try out bersama yang dijadwalkan. Urutan tab = urutan kerjanya.
// Program latihan SiapTKA punya menu sendiri di `(siaptka)`.
const TAB = [
  { href: '/admin/jadwal-tryout', label: 'Jadwal' },
  { href: '/admin/peserta-tryout', label: 'Peserta dan Kode' },
  { href: '/admin/rekap-tryout', label: 'Nilai' },
  { href: '/admin/hasil-tryout', label: 'Analisis per Paket' },
]

export default function TryOutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TabHalaman label="Try Out" tab={TAB} />
      {children}
    </>
  )
}
