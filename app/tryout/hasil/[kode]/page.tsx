import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PitaBiru from "@/components/tryout/hasil/PitaBiru";
import { NOMOR_WA_ADMIN } from "@/lib/kontak";
import HasilView from "@/components/tryout/hasil/HasilView";
import { ringkas, type HasilPesertaRpc } from "@/lib/tryout/ringkas-hasil";

export const metadata = { title: "Hasil Try Out" };
export const dynamic = "force-dynamic";

export default async function HasilKodePage({ params }: { params: Promise<{ kode: string }> }) {
  const { kode } = await params;
  const supabase = await createClient();
  const { data } = await supabase.rpc("hasil_peserta_tryout", { p_kode: decodeURIComponent(kode) });
  const hasil = (data as HasilPesertaRpc | null) ?? null;

  return (
    <div className="flex min-h-screen flex-col bg-[#eef3f8]">
      <PitaBiru subjudul="HASIL TRY OUT" kanan={hasil ? <span className="text-sm font-medium">{hasil.nama}</span> : undefined} />
      <main className="mx-auto w-full max-w-3xl flex-1 p-4 py-8">
        {!hasil ? (
          <div className="rounded-lg bg-white p-6 text-center shadow">
            <p className="font-medium text-gray-900">Kode tidak dikenal.</p>
            <p className="mt-1 text-sm text-gray-500">Periksa lagi kodenya, atau tanya tutor.</p>
            <Link href="/tryout/hasil" className="mt-4 inline-block text-sm font-medium text-[#1b4f94] underline">
              Coba lagi
            </Link>
          </div>
        ) : hasil.paket.length === 0 ? (
          <div className="rounded-lg bg-white p-6 text-center shadow">
            <p className="font-medium text-gray-900">Halo, {hasil.nama}!</p>
            <p className="mt-2 text-sm text-gray-600">
              {hasil.menunggu.length > 0
                ? "Jawabanmu sudah kami terima. Hasil akan dibuka setelah seluruh sesi try out selesai. Simpan kode pesertamu dan buka halaman ini lagi nanti."
                : "Belum ada try out yang selesai dikerjakan dengan kode ini."}
            </p>
          </div>
        ) : (
          <HasilView
            nama={hasil.nama}
            kode={decodeURIComponent(kode).toUpperCase()}
            waAdmin={NOMOR_WA_ADMIN}
            hrefPerkembangan={`/tryout/hasil/${encodeURIComponent(decodeURIComponent(kode).toUpperCase())}/perkembangan`}
            paket={hasil.paket.map((p) => ringkas(p, hasil.nama, decodeURIComponent(kode).toUpperCase()))}
          />
        )}
      </main>
      <footer className="pb-4 text-center">
        <span className="rounded-full bg-white px-4 py-1.5 text-sm text-gray-600 shadow">© Bimbel Tera</span>
      </footer>
    </div>
  );
}
