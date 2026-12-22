import TabTryOut from '@/components/admin/tryout/TabTryOut'

// Kelompok rute (tanpa awalan di alamat): jadwal, peserta, hasil, dan rekap skor
// berbagi satu deretan tab, jadi sidebar cukup satu menu "Try Out".
export default function TryOutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TabTryOut />
      {children}
    </>
  )
}
