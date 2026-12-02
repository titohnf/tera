'use server'

import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUser } from '@/lib/supabase/get-user'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { akhirHariWib } from '@/lib/tryout/paket'

/**
 * Jadwal Try Out (migrasi 238): sebuah try out bersama berisi paket-paket mapel, tiap paket punya
 * jam buka/tutup sendiri di dalam jadwal itu. Paket yang sama boleh dipakai di banyak jadwal.
 * Semua aksi di sini hanya untuk admin. Jam diisi dalam WIB.
 */

async function verifyAdmin() {
  const user = await getUser()
  if (!user) return null
  const admin = createAdminClient()
  const { data: profile } = await admin.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return null
  return { user, admin }
}

/** "2026-12-05T10:00" (WIB) -> ISO UTC; kosong -> null; tidak valid -> undefined. */
function keIso(v: FormDataEntryValue | null): string | null | undefined {
  const t = String(v ?? '').trim()
  if (!t) return null
  const d = new Date(`${t.length === 16 ? t + ':00' : t}+07:00`)
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString()
}

function segarkan(id?: string) {
  revalidatePath('/admin/jadwal-tryout')
  if (id) revalidatePath(`/admin/jadwal-tryout/${id}`)
  revalidatePath('/umum/tryout')
  revalidatePath('/mandiri/tryout')
}

/**
 * Membuat jadwal baru. Bila `salin_dari` diisi, paket jadwal itu ikut disalin; jam buka/tutupnya
 * digeser ke `tanggal` (hari pertama jadwal lama menjadi `tanggal`, jam dan selisih hari antarpaket
 * dipertahankan). Tanpa `tanggal`, paket disalin tanpa jam supaya admin mengisinya sendiri.
 */
export async function buatJadwal(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const nama = String(formData.get('nama') ?? '').trim().replace(/\s+/g, ' ')
  if (!nama) return
  const catatan = String(formData.get('catatan') ?? '').trim() || null
  const salinDari = String(formData.get('salin_dari') ?? '').trim()
  const tanggal = String(formData.get('tanggal') ?? '').trim() // yyyy-mm-dd

  const { data: baru, error } = await ctx.admin
    .from('jadwal_tryout')
    .insert({ nama, catatan, created_by: ctx.user.id })
    .select('id')
    .single()
  if (error || !baru) return
  const id = (baru as { id: string }).id

  if (salinDari) {
    const { data: lama } = await ctx.admin
      .from('jadwal_tryout_paket')
      .select('quiz_id, urutan, opens_at, closes_at')
      .eq('jadwal_id', salinDari)
    const baris = (lama ?? []) as { quiz_id: string; urutan: number; opens_at: string | null; closes_at: string | null }[]
    const bukaAwal = baris.map((b) => b.opens_at).filter((x): x is string => !!x).sort()[0]
    let geser = 0
    let pakai = false
    if (/^\d{4}-\d{2}-\d{2}$/.test(tanggal) && bukaAwal) {
      const hariLama = new Date(`${new Date(bukaAwal).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })}T00:00:00+07:00`).getTime()
      const hariBaru = new Date(`${tanggal}T00:00:00+07:00`).getTime()
      geser = hariBaru - hariLama
      pakai = !Number.isNaN(geser)
    }
    if (baris.length) {
      await ctx.admin.from('jadwal_tryout_paket').insert(
        baris.map((b) => ({
          jadwal_id: id,
          quiz_id: b.quiz_id,
          urutan: b.urutan,
          opens_at: pakai && b.opens_at ? new Date(new Date(b.opens_at).getTime() + geser).toISOString() : null,
          closes_at: pakai && b.closes_at ? new Date(new Date(b.closes_at).getTime() + geser).toISOString() : null,
        })),
      )
    }
  }
  segarkan(id)
  redirect(`/admin/jadwal-tryout/${id}`)
}

export async function ubahJadwal(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const id = String(formData.get('id') ?? '')
  const nama = String(formData.get('nama') ?? '').trim().replace(/\s+/g, ' ')
  const status = String(formData.get('status') ?? 'aktif')
  if (!id || !nama || !['aktif', 'arsip'].includes(status)) return
  await ctx.admin.from('jadwal_tryout').update({ nama, status, catatan: String(formData.get('catatan') ?? '').trim() || null }).eq('id', id)
  segarkan(id)
}

/** Menghapus jadwal hanya bila belum ada percobaan di dalamnya; selain itu arsipkan. */
export async function hapusJadwal(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const id = String(formData.get('id') ?? '')
  if (!id) return
  const { data: paket } = await ctx.admin.from('jadwal_tryout_paket').select('id').eq('jadwal_id', id)
  const ids = ((paket ?? []) as { id: string }[]).map((p) => p.id)
  if (ids.length) {
    const { count } = await ctx.admin.from('attempts').select('id', { count: 'exact', head: true }).in('jadwal_paket_id', ids)
    if ((count ?? 0) > 0) return
  }
  await ctx.admin.from('jadwal_tryout').delete().eq('id', id)
  segarkan()
  redirect('/admin/jadwal-tryout')
}

/** Memasukkan satu atau beberapa paket (kolom `quiz_id`, boleh banyak) ke jadwal. */
export async function tambahPaketKeJadwal(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const jadwalId = String(formData.get('jadwal_id') ?? '')
  const quizIds = formData.getAll('quiz_id').map(String).filter(Boolean)
  if (!jadwalId || quizIds.length === 0) return
  // Hanya paket try out yang sudah terbit.
  const { data: sah } = await ctx.admin.from('quizzes').select('id').in('id', quizIds).eq('kind', 'tryout').eq('status', 'published')
  const valid = ((sah ?? []) as { id: string }[]).map((q) => q.id)
  if (valid.length === 0) return
  const { data: ada } = await ctx.admin.from('jadwal_tryout_paket').select('quiz_id, urutan').eq('jadwal_id', jadwalId)
  const sudah = new Set(((ada ?? []) as { quiz_id: string }[]).map((a) => a.quiz_id))
  let urutan = Math.max(-1, ...((ada ?? []) as { urutan: number }[]).map((a) => a.urutan)) + 1
  const baru = valid.filter((q) => !sudah.has(q)).map((quiz_id) => ({ jadwal_id: jadwalId, quiz_id, urutan: urutan++ }))
  if (baru.length) await ctx.admin.from('jadwal_tryout_paket').insert(baru)
  segarkan(jadwalId)
}

/** Jam buka/tutup satu paket di dalam jadwal. Jam tutup kosong = 23.59 WIB di hari jam buka. */
export async function aturJamPaketJadwal(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const id = String(formData.get('id') ?? '')
  const buka = keIso(formData.get('opens_at'))
  const tutupIsi = keIso(formData.get('closes_at'))
  if (!id || buka === undefined || tutupIsi === undefined) return
  const tutup = tutupIsi ?? (buka ? akhirHariWib(buka) : null)
  if (buka && tutup && new Date(tutup) <= new Date(buka)) return
  const { data } = await ctx.admin.from('jadwal_tryout_paket').update({ opens_at: buka, closes_at: tutup }).eq('id', id).select('jadwal_id').maybeSingle()
  segarkan((data as { jadwal_id: string } | null)?.jadwal_id)
}

/** Mengeluarkan paket dari jadwal; ditolak bila sudah ada percobaan murid di jadwal itu. */
export async function keluarkanPaketDariJadwal(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const id = String(formData.get('id') ?? '')
  if (!id) return
  const { count } = await ctx.admin.from('attempts').select('id', { count: 'exact', head: true }).eq('jadwal_paket_id', id)
  if ((count ?? 0) > 0) return
  const { data } = await ctx.admin.from('jadwal_tryout_paket').delete().eq('id', id).select('jadwal_id').maybeSingle()
  segarkan((data as { jadwal_id: string } | null)?.jadwal_id)
}
