import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PerkembanganHalaman } from "@/components/tryout/hasil/HasilView";
import { ringkas, type HasilPesertaRpc } from "@/lib/tryout/ringkas-hasil";

export const metadata = { title: "Perkembangan per topik" };
export const dynamic = "force-dynamic";

/** Perkembangan tiap topik di semua try out satu mapel, untuk peserta berkode. `?mapel=` memilih mapelnya. */
export default async function PerkembanganKodePage({ params, searchParams }: { params: Promise<{ kode: string }>; searchParams: Promise<{ mapel?: string }> }) {
  const { kode: mentah } = await params;
  const { mapel } = await searchParams;
  const kode = decodeURIComponent(mentah).toUpperCase();
  const { data } = await (await createClient()).rpc("hasil_peserta_tryout", { p_kode: kode });
  const hasil = (data as HasilPesertaRpc | null) ?? null;

  if (!hasil || hasil.paket.length === 0 || !mapel) {
    return (
      <div className="min-h-screen bg-[#eef3f8] p-4 py-8">
        <div className="mx-auto max-w-3xl rounded-lg bg-white p-6 text-center shadow">
          <p className="font-medium text-gray-900">Perkembangan belum bisa ditampilkan.</p>
          <Link href={`/tryout/hasil/${encodeURIComponent(kode)}`} className="mt-4 inline-block text-sm font-medium text-[#1b4f94] underline">
            Kembali ke laporan
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#eef3f8]">
      <PerkembanganHalaman bilahSendiri paket={hasil.paket.map((p) => ringkas(p, hasil.nama, kode))} mapel={mapel} kembali={`/tryout/hasil/${encodeURIComponent(kode)}`} />
    </div>
  );
}
