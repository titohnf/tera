/** Panel di dasar layar: tombol selalu di tempat yang sama. Isi halamannya perlu jarak bawah supaya tidak tertutup. */
export default function PanelBawah({ warna = 'border-slate-200 bg-white', children }: { warna?: string; children: React.ReactNode }) {
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t-2 pb-[env(safe-area-inset-bottom)] ${warna}`}>
      <div className="mx-auto max-w-xl space-y-3 px-4 pb-4 pt-3">{children}</div>
    </div>
  )
}
