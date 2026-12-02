# Memecah hasil ekstraksi mentah (mentah-masuk.jsonl) menjadi satu folder per jenjang-mapel.
#   python3 docs/tka-kemendikdasmen/olah.py <berkas-mentah.jsonl> [folder-keluaran]
# TIDAK menghapus apa pun. Urutan soal = urutan di halaman Kementerian (hierarki), `nomor` = nomor indikator asli.
import json, os, re, sys, collections
src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.dirname(os.path.abspath(__file__))
rows = [json.loads(l) for l in open(src)]
mp = {}; so = collections.defaultdict(dict)
for r in rows:
    if r.get('tipe') == 'mapel': mp[(r['jenjang'], r['mapel'])] = r      # ulang -> yang terakhir menang
    elif r.get('tipe') == 'soal': so[(r['jenjang'], r['mapel'])][r['idx']] = r  # idx ganda -> yang terakhir menang
selesai = any(r.get('tipe') == 'selesai' for r in rows)
NAMA = {'ABINW':'Bahasa Indonesia','AMATW':'Matematika','ABIGW':'Bahasa Inggris','APKNP':'PPKn','AANTP':'Antropologi','KPKWP':'Projek Kreatif dan Kewirausahaan','ABINP':'Bahasa Indonesia Lanjut','AMATP':'Matematika Lanjut','ABIGP':'Bahasa Inggris Lanjut','ABIOP':'Biologi','ASOSP':'Sosiologi','AEKOP':'Ekonomi','AKIMP':'Kimia','ASEJP':'Sejarah','AFISP':'Fisika','AGEOP':'Geografi','AARBP':'Bahasa Arab','AJEPP':'Bahasa Jepang','AMANP':'Bahasa Mandarin','AJRMP':'Bahasa Jerman','AKORP':'Bahasa Korea','APRCP':'Bahasa Prancis','BINP':'Bahasa Indonesia','MATP':'Matematika','BIND':'Bahasa Indonesia','MATD':'Matematika'}
JJ = {'smasmk': 'SMA/SMK', 'smp': 'SMP', 'sd': 'SD'}
indeks = []; masalah = []
for (j, k), m in mp.items():
    d = os.path.join(out, f'{j}-{k}'); os.makedirs(d, exist_ok=True)
    open(f'{d}/hierarki-mentah.txt', 'w').write(m['hierarki'])
    L = [so[(j, k)][i] for i in sorted(so[(j, k)])]
    if [r['idx'] for r in L] != list(range(m['jumlahTombol'])): masalah.append(f'{j}-{k}: soal masuk {len(L)} dari {m["jumlahTombol"]} indikator'); lengkap = False
    else: lengkap = True
    hasil = []
    for r in L:
        mm = re.search(r'\((\d+)\)\s*([\d.]+)%\s*Lihat Soal$', r['baris'])
        if not r['r'] or not r['r']['kartu']: masalah.append(f'{j}-{k}: indikator ke-{r["idx"]+1} tanpa kartu'); continue
        hasil.append({'urutan': r['idx'] + 1, 'nomor': int(mm.group(1)), 'nasional': float(mm.group(2)), 'indikator': re.sub(r'^•\s*', '', r['baris'][:mm.start()]).strip(), 'hier': r['r']['hier'], 'kartu': r['r']['kartu']})
    nos = [h['nomor'] for h in hasil]
    if len(set(nos)) != len(nos): masalah.append(f'{j}-{k}: nomor indikator ganda')
    json.dump(hasil, open(f'{d}/soal-mentah.json', 'w'), ensure_ascii=False, indent=1)
    indeks.append({'folder': f'{j}-{k}', 'jenjang': JJ[j], 'mapel': NAMA[k], 'kode': k, 'indikator': len(hasil), 'kartu': sum(len(h['kartu']) for h in hasil), 'lengkap': lengkap})
json.dump({'sumber': 'https://tka.kemendikdasmen.go.id/hasiltka/daya-serap (tahun pelajaran 2025/2026, Wilayah Nasional, Jenjang Semua, Jenis Sekolah Semua)', 'diambil': '2026-12-02', 'catatan': 'Satu "Lihat Soal" = satu indikator; sebagian indikator punya lebih dari satu kartu soal. `urutan` = urutan di halaman (hierarki), `nomor` = nomor indikator. Gambar tidak diunduh (alamat ada di tiap kartu). Kunci tidak ditampilkan situs.', 'selesai': selesai, 'daftar': indeks}, open(os.path.join(out, 'indeks.json'), 'w'), ensure_ascii=False, indent=1)
print(len(indeks), 'mapel,', sum(i['indikator'] for i in indeks), 'indikator,', sum(i['kartu'] for i in indeks), 'kartu | selesai' if selesai else 'kartu | BELUM selesai')
for x in masalah: print('MASALAH', x)
