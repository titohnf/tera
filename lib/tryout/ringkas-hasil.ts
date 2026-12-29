import type { RingkasanPaket } from "@/components/tryout/hasil/HasilView";
import { sisipkanPembanding, susunPohon, type PetaKompetensi, type Simpul, type SkorAnalisis, type SoalAnalisis } from "@/lib/reports/kompetensi-tryout";

/** Menyusun ringkasan hasil peserta luar dari keluaran RPC `hasil_peserta_tryout`. Murni, tanpa akses database. */

export interface SoalHasil {
  id: string;
  nomor: number;
  bobot: number;
  kompetensi: PetaKompetensi | null;
  skor: number;
  skor_rata: number | null;
  tipe: string;
  prompt: string;
  opsi: unknown;
  jawaban: unknown;
  kunci: unknown;
  kunci_ditinjau: boolean;
  kunci_resmi?: boolean;
}
export interface PaketHasil {
  quiz_id: string;
  judul: string;
  sumber?: string;
  dikirim: string;
  /** Nama jadwal try out tempat paket ini dikerjakan; null bila tanpa jadwal. */
  jadwal_nama?: string | null;
  skor: number | null;
  jumlah_peserta: number;
  soal: SoalHasil[];
}
export interface HasilPesertaRpc {
  nama: string;
  paket: PaketHasil[];
  menunggu: { judul: string }[];
}

const MIN_PEMBANDING = 3;

/** Semua indikator (daun pohon) yang punya capaian. */
function daunIndikator(pohon: Simpul[]): Simpul[] {
  const daun: Simpul[] = [];
  const telusuri = (s: Simpul[]) => {
    for (const x of s) {
      if (x.tingkat === "indikator") daun.push(x);
      else telusuri(x.anak);
    }
  };
  telusuri(pohon);
  // Indikator bernama sama yang muncul di beberapa kompetensi digabung jadi satu baris:
  // nomor soal disatukan, capaian dirata-rata menurut jumlah soalnya.
  const gabung = new Map<string, Simpul>();
  for (const d of daun) {
    if (d.persen === null) continue;
    const ada = gabung.get(d.nama);
    if (!ada) {
      gabung.set(d.nama, { ...d, anak: [] });
      continue;
    }
    const total = ada.jumlahSoal + d.jumlahSoal;
    ada.persen = ((ada.persen as number) * ada.jumlahSoal + d.persen * d.jumlahSoal) / total;
    ada.jumlahSoal = total;
    ada.nomorSoal = [...new Set([...ada.nomorSoal, ...d.nomorSoal])].sort((x, y) => x - y);
  }
  return [...gabung.values()];
}

/** Semua indikator mentah (tanpa digabung) dengan capaiannya, untuk membandingkan antar-try out di layar. */
function indikatorMentah(pohon: Simpul[]) {
  const hasil: { nama: string; persen: number; nomorSoal: number[]; jumlahSoal: number }[] = [];
  const telusuri = (s: Simpul[]) => {
    for (const x of s) {
      if (x.tingkat === "indikator") {
        if (x.persen !== null) hasil.push({ nama: x.nama, persen: x.persen, nomorSoal: x.nomorSoal, jumlahSoal: x.jumlahSoal });
      } else telusuri(x.anak);
    }
  };
  telusuri(pohon);
  return hasil;
}

export function ringkas(p: PaketHasil, nama: string, kode: string): RingkasanPaket {
  // Persentase nasional hanya ada untuk soal yang diambil dari portal TKA (bukan Simulasi): untuk paket
  // Simulasi angka nasional per indikator tidak boleh dipakai sebagai acuan.
  const dariPortal = !/simulasi/i.test(p.judul);
  if (!dariPortal) {
    p = {
      ...p,
      soal: p.soal.map((s) =>
        s.kompetensi
          ? {
              ...s,
              kompetensi: {
                ...s.kompetensi,
                elemen: { ...s.kompetensi.elemen, nasional: null },
                subelemen: { ...s.kompetensi.subelemen, nasional: null },
                kompetensi: { ...s.kompetensi.kompetensi, nasional: null },
                indikator: { ...s.kompetensi.indikator, nasional: null },
              },
            }
          : s,
      ),
    };
  }
  const soal: SoalAnalisis[] = p.soal.map((s) => ({ id: s.id, nomor: s.nomor, bobot: s.bobot, kompetensi: s.kompetensi }));
  const skorSaya: SkorAnalisis[] = p.soal.map((s) => ({ attemptId: "saya", questionId: s.id, skor: s.skor }));
  let pohon: Simpul[] = susunPohon(soal, skorSaya, ["saya"]);

  const bobotTotal = p.soal.reduce((a, s) => a + s.bobot, 0);
  const skor = p.skor ?? p.soal.reduce((a, s) => a + s.skor, 0);
  const nilai = bobotTotal > 0 ? (skor / bobotTotal) * 100 : 0;

  let rataNilai: number | null = null;
  if (p.jumlah_peserta >= MIN_PEMBANDING && p.soal.every((s) => s.skor_rata !== null)) {
    const skorRata: SkorAnalisis[] = p.soal.map((s) => ({ attemptId: "rata", questionId: s.id, skor: s.skor_rata as number }));
    pohon = sisipkanPembanding(pohon, susunPohon(soal, skorRata, ["rata"]));
    rataNilai = bobotTotal > 0 ? (p.soal.reduce((a, s) => a + (s.skor_rata as number), 0) / bobotTotal) * 100 : null;
  }

  // Perkiraan nilai nasional: persentase nasional tiap indikator, dibobotkan per soal. Hanya dipakai bila
  // soal yang punya data nasional mencakup minimal separuh bobot (SMK, misalnya, tidak punya data nasional).
  const bobotNasional = p.soal.reduce((a, s) => a + (s.kompetensi?.indikator.nasional != null ? s.bobot : 0), 0);
  const nasionalNilai =
    bobotTotal > 0 && bobotNasional / bobotTotal >= 0.5
      ? p.soal.reduce((a, s) => a + (s.kompetensi?.indikator.nasional != null ? s.bobot * (s.kompetensi.indikator.nasional as number) : 0), 0) / bobotNasional
      : null;

  const daun = daunIndikator(pohon);
  // Hanya yang benar-benar lemah (<75%) disebut "perlu diperkuat"; hanya yang benar-benar kuat (>=75%) disebut "kuat".
  const terlemah = [...daun].sort((a, b) => (a.persen as number) - (b.persen as number)).filter((d) => (d.persen as number) < 75).slice(0, 3);
  const terkuat = [...daun].sort((a, b) => (b.persen as number) - (a.persen as number)).filter((d) => (d.persen as number) >= 75).slice(0, 3);

  const pesanWa = encodeURIComponent(
    `Halo Bimbel Tera, saya orang tua ${nama} (kode peserta ${kode}). Setelah melihat hasil ${p.judul}, saya ingin tahu info berlangganan Tera untuk latihan yang sesuai.`,
  );

  return {
    id: p.quiz_id,
    judul: p.judul,
    dikirim: p.dikirim,
    jadwalNama: p.jadwal_nama ?? null,
    tanggal: p.dikirim
      ? new Date(p.dikirim).toLocaleDateString("id-ID", { day: "numeric", month: "short", timeZone: "Asia/Jakarta" })
      : "",
    nilai,
    skor,
    skorMaks: bobotTotal,
    jumlahPeserta: p.jumlah_peserta,
    soalDitinjau: p.soal.filter((s) => s.kunci_ditinjau).length,
    rataNilai,
    nasionalNilai,
    indikator: indikatorMentah(pohon),
    butir: p.soal.map((s) => ({
      nomor: s.nomor,
      tipe: s.tipe,
      prompt: s.prompt,
      opsi: s.opsi,
      jawaban: s.jawaban,
      kunci: s.kunci,
      ditinjau: s.kunci_ditinjau,
      kunciResmi: s.kunci_resmi === true,
      sumber: p.sumber ?? null,
      skor: s.skor,
      bobot: s.bobot,
    })),
    pohon,
    terlemah,
    terkuat,
    jumlahSoal: p.soal.length,
    jumlahBerpeta: p.soal.filter((s) => s.kompetensi).length,
    pesanWa,
  };
}

