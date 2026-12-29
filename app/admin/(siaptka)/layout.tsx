import TabHalaman from '@/components/admin/TabHalaman'

// Program latihan SiapTKA. Try out bersama yang dijadwalkan ada di kelompok `(tryout)`.
const TAB = [
  { href: '/admin/siaptka', label: 'Anak' },
  { href: '/admin/kehadiran-persiapan', label: 'Kehadiran Latihan' },
  { href: '/admin/peminat-tka', label: 'Peminat Pelajaran Lain' },
]

export default function SiapTkaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TabHalaman label="SiapTKA" tab={TAB} />
      {children}
    </>
  )
}
