import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUserCepat } from '@/lib/supabase/get-user'
import { redirect } from 'next/navigation'
import AdminSidebar from '@/components/layout/AdminSidebar'
import HeaderUser from '@/components/layout/HeaderUser'
import HeaderNotifications from '@/components/layout/HeaderNotifications'
import { getAdminNotifications } from '@/lib/notifications'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Klaim token diperiksa lokal (tanpa perjalanan ke layanan auth); peran admin tetap
  // diputuskan dari tabel profiles di bawah, dan aksi yang mengubah data memakai getUser().
  const user = await getUserCepat()
  if (!user) redirect('/login')

  const admin = createAdminClient()
  // Notifikasi tidak bergantung pada profil, jadi dijalankan bersamaan.
  const [{ data: profile }, notifications] = await Promise.all([
    admin.from('profiles').select('full_name, role, avatar_url').eq('id', user.id).single(),
    getAdminNotifications(),
  ])

  if (profile?.role !== 'admin') redirect('/unauthorized')

  const userData = { email: user.email ?? '', fullName: profile?.full_name ?? '', avatarUrl: profile?.avatar_url ?? null }

  return (
    <div className="flex h-screen bg-slate-100">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        <header className="h-14 bg-white border-b border-gray-100 shadow-sm flex items-center justify-end gap-2 px-6 shrink-0">
          <HeaderNotifications items={notifications} />
          <HeaderUser user={userData} profileHref="/admin/profile" />
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
