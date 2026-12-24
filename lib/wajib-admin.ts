import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUser, getUserCepat } from '@/lib/supabase/get-user'

/**
 * Penjaga halaman admin. WAJIB dipanggil di baris pertama SETIAP halaman `app/admin`, bukan hanya di rangkanya
 * (`layout.tsx`): Next.js bisa merender halaman tanpa menjalankan rangkanya, jadi pemeriksaan di rangka saja bisa
 * dilewati oleh pengguna lain yang sudah login. `lib/penjaga.test.ts` menggagalkan build bila ada yang lupa.
 *
 * `cache`: rangka dan halaman berbagi satu pemeriksaan per tampilan, jadi tidak menambah waktu.
 */
export const wajibAdmin = cache(async () => {
  const user = await getUserCepat()
  if (!user) redirect('/login')
  const { data } = await createAdminClient().from('profiles').select('full_name, role, avatar_url').eq('id', user.id).single()
  const profil = data as { full_name: string | null; role: string; avatar_url: string | null } | null
  if (profil?.role !== 'admin') redirect('/unauthorized')
  return { user, profil }
})

/** Untuk aksi dan rute unduhan: sesi diperiksa ke layanan auth (`getUser`), dan jawabannya null, bukan pengalihan. */
export async function adminAtauNull(): Promise<{ id: string } | null> {
  const user = await getUser()
  if (!user) return null
  const { data } = await createAdminClient().from('profiles').select('role').eq('id', user.id).single()
  return (data as { role: string } | null)?.role === 'admin' ? { id: user.id } : null
}
