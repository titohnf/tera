import { wajibAdmin } from '@/lib/wajib-admin'
import AdminSidebar from '@/components/layout/AdminSidebar'
import HeaderUser from '@/components/layout/HeaderUser'
import HeaderNotifications from '@/components/layout/HeaderNotifications'
import { getAdminNotifications } from '@/lib/notifications'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Halamannya memeriksa sendiri juga (lihat `wajibAdmin`). Notifikasi tidak bergantung pada profil, jadi dijalankan bersamaan.
  const [{ user, profil: profile }, notifications] = await Promise.all([wajibAdmin(), getAdminNotifications()])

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
