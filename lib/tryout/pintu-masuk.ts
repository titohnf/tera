/**
 * Try Out 1 Matematika SD adalah pintu masuk Persiapan TKA, jadi ia punya jadwal sendiri yang terbuka sampai menjelang
 * TKA (nama jadwalnya persis `JADWAL_PINTU_MASUK`, diatur di /admin/jadwal-tryout). Tanpa jadwal itu peserta baru tidak
 * bisa mulai: jadwal bersama 22 November sudah tutup. Fungsi MURNI.
 *
 * - Yang sudah mengirim paket itu di jadwal lain tidak ditawari lagi (soalnya sama; nilai awalnya tidak boleh tercampur).
 * - Yang belum: jadwal lama yang tidak ia ikuti disembunyikan, supaya paketnya tampil satu kali saja.
 */
export const JADWAL_PINTU_MASUK = 'Persiapan TKA Matematika SD'

export function saringPintuMasuk<T extends { id: string; jadwalPaketId?: string; jadwalNama?: string }>(paket: readonly T[], dikirim: ReadonlySet<string>): T[] {
  const pintu = new Map(paket.filter((p) => p.jadwalNama === JADWAL_PINTU_MASUK).map((p) => [p.id, p]))
  return paket.filter((p) => {
    if (!pintu.has(p.id) || !p.jadwalPaketId) return true
    if (dikirim.has(p.jadwalPaketId)) return true
    const sudahDiLain = paket.some((q) => q.id === p.id && q !== p && !!q.jadwalPaketId && dikirim.has(q.jadwalPaketId))
    return p === pintu.get(p.id) ? !sudahDiLain : false
  })
}
