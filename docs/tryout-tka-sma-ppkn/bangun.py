# Menyusun butir try out TKA PPKn SMA dari soal-mentah.json (halaman daya serap, kode APKNP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-ppkn/bangun.py
# Urutan soal = urutan halaman Kementerian (mengikuti hierarki). Nomor indikator disimpan di peta kompetensi.
# Teks soal apa adanya dari situs. Kunci dibuat Claude; situs tidak menampilkan kunci.
import json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
data = {o['urutan']: o for o in json.load(open('soal-mentah.json'))}
T, F = True, False
# urutan: (idx 0-based | daftar idx untuk MCMA | grid [bool] untuk Benar/Salah, periksa, alasan)
K = {
 1: (2, T, 'Soal bertanya peran Pancasila memastikan semua orang punya akses sama terhadap keadilan; C memuat kebersamaan, rasa keadilan, dan keseimbangan hak-kewajiban. PERIKSA: E hampir sama (harmoni sosial, keseimbangan hak dan kewajiban).'),
 2: (1, F, 'Sila keempat menekankan musyawarah dan penghormatan perbedaan; perilaku hak asasi yang sesuai adalah menghormati perbedaan pendapat dan pilihan politik.'),
 3: (2, F, 'Warga berbeda agama, budaya, latar belakang tetapi hidup rukun dan harmonis: nilai persatuan. D salah karena kegiatan tidak dibagi menurut kelompok budaya.'),
 4: (0, F, 'Pancasila menjadi dasar menimbang perubahan UUD agar kedaulatan rakyat dan keadilan sosial tetap terjaga. Pilihan lain keliru tentang fungsi Pancasila (bukan alat hukum teknis lembaga).'),
 5: (3, F, 'Sila kedua (kemanusiaan) dan keempat (musyawarah) terpadu pada bantuan korban banjir yang diputuskan lewat musyawarah warga.'),
 6: ([T, F, T], T, 'Pernyataan 1 (hubungan internasional harmonis dan berkeadilan) dan 3 (role model) sesuai teks. Pernyataan 2 memakai "efektif", bukan nilai Pancasila. PERIKSA: pernyataan 1 dan 2 hampir kembar, sehingga kunci bergantung penafsiran.'),
 7: (0, T, 'Misi perdamaian dunia mencerminkan solidaritas kemanusiaan (sila kedua) dan politik luar negeri bebas aktif. PERIKSA: C (keadilan sosial dan perdamaian, sesuai Pembukaan UUD) juga bisa dipertahankan.'),
 8: (1, F, 'Pancasila sebagai ideologi pemersatu mendorong dialog dan kebersamaan antarumat beragama untuk menekan rasa curiga.'),
 9: (4, F, 'Pasal 27 ayat (3) tentang pembelaan negara: hak memperoleh perlindungan negara disertai kewajiban menjaga keamanan dan kedaulatan.'),
 10: (1, F, 'Tantangan pasal 27 ayat (2): akses pekerjaan terbatas akibat ketidaksetaraan dan infrastruktur. Pilihan C dan lainnya berlawanan dengan masalah nyata (tingkat keterampilan "merata").'),
 11: (0, F, 'Kerja sama pusat-daerah: pusat menyusun kebijakan/program dan daerah melaksanakannya, seperti pelatihan kerja, bansos, dan ekonomi lokal.'),
 12: (1, F, 'Sengketa hasil pilkada diputus Mahkamah Konstitusi (Pasal 24C UUD NRI 1945 dan ketentuan perselisihan hasil pemilihan).'),
 13: ([T, F, F], F, 'MK memutus pendapat DPR atas dugaan pelanggaran Presiden/Wapres (Benar). Menguji peraturan di bawah UU terhadap UU adalah wewenang Mahkamah Agung (Salah). MK tidak mengganti dan melantik Presiden (Salah).'),
 14: (2, F, 'Pelanggaran hak dan kewajiban dua pihak yang berbeda kepentingan paling tepat diselesaikan dengan mediasi agar kedua pihak memahami hak dan kewajibannya.'),
 15: (2, F, 'Proses hukum lambat dan ada "uang pelicin": tantangannya adalah pengaruh kekuasaan dan praktik suap.'),
 16: ([0, 2, 3], T, 'Pertukaran budaya (A), menghormati simbol adat dan agama (C), dan berbagi pengalaman lintas budaya sebagai inspirasi (D) menunjukkan sikap positif. PERIKSA: B juga mungkin benar; E (agar keputusan segera terwujud) dianggap keliru.'),
 17: (2, T, 'Budaya sebagai identitas bangsa yang menjaga jati diri pembangunan di tengah arus budaya asing: modal sosial. PERIKSA: B dan E menekankan pengakuan internasional, bisa jadi kunci.'),
 18: ([1, 2, 4], T, 'Pernyataan yang berkaitan langsung dengan interaksi dan kerja sama antarbudaya: B, C, E. PERIKSA: A dan D umum (pembangunan dan tanggung jawab), tidak khusus kebinekaan.'),
 19: ([0, 3, 4], T, 'Tujuan integrasi nasional: persatuan dan harmoni (A), kerja sama antaragama/suku (D), identitas nasional dan cinta tanah air (E). B dan C adalah akibat/tujuan pembangunan lain. PERIKSA.'),
 20: ([T, T, F], F, 'Pernyataan 1 (HAM tanpa diskriminasi) dan 2 (menangani konflik) benar. Pernyataan 3 salah: persatuan tidak dicapai dengan "menyesuaikan perkembangan budaya lain".'),
 21: (1, F, 'Banyaknya suku bangsa menantang integrasi lewat munculnya sikap sukuisme (mengutamakan suku sendiri).'),
 22: (4, T, 'Diskriminasi diatasi dengan menghormati harkat dan martabat semua manusia. PERIKSA: C (dialog mencegah prasangka) juga masuk akal.'),
 23: (1, F, 'Menghadapi radikalisme di media sosial: pendidikan Pancasila, literasi digital, dan melibatkan tokoh agama.'),
 24: (3, T, 'Demokrasi ekonomi dalam wawasan nusantara: melibatkan potensi dan partisipasi seluruh masyarakat. PERIKSA: A (pemerataan pendapatan) juga dekat.'),
 25: (0, F, 'Wawasan nusantara menekankan persatuan: konflik lahan diselesaikan dengan musyawarah warga.'),
 26: (1, F, 'Mengatasi disintegrasi akibat hoaks dan diskriminasi: menyebarkan informasi benar dan membangun dialog antarkelompok.'),
 27: ([T, T, F], F, 'Mendukung produk dalam negeri dan ikut kegiatan ekonomi berdaya saing adalah peran warga negara (Benar). Alasan "karena harganya lebih murah" bukan alasan kebangsaan (Salah).'),
 28: ([F, T, T], F, 'Bhinneka Tunggal Ika menghargai perbedaan, bukan menghilangkannya: pernyataan 1 salah; 2 dan 3 benar.'),
 29: (1, F, 'Festival budaya memperkukuh persatuan karena mengedepankan keberagaman yang mempererat hubungan antarwarga. Pilihan lain bertema ekonomi/pariwisata.'),
 30: ([0, 1, 2, 4], T, 'Tujuan partisipasi pemilih pemula: memilih pemimpin berkualitas (A), tanggung jawab pelajar (B), membangun kesadaran pemilih (C), memilih sesuai hati nurani (E). D salah karena "berdasarkan kepentingan kelompok". PERIKSA: B bisa dianggap bukan tujuan.'),
}
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA PPKn 2025/2026 (nasional)'
baris = [l.strip() for l in open('hierarki-mentah.txt').read().split('\n') if l.strip()]
pct = lambda s: float(s.replace('%', '').strip())
el = sub = kom = None; peta = {}; i = 0
while i < len(baris):
    b = baris[i]
    if re.fullmatch(r'\d\.', b): el = (baris[i + 1], pct(baris[i + 2])); i += 3; continue
    if b == '•':
        m = re.match(r'(.*)\((\d+)\)\s*$', baris[i + 1]); nm = m.group(1).strip(); no = int(m.group(2))
        peta[no] = {'elemen': {'nama': el[0], 'nasional': el[1]}, 'subelemen': {'nama': sub[0], 'nasional': sub[1]},
                    'kompetensi': {'nama': kom[0], 'nasional': kom[1]}, 'indikator': {'nama': nm, 'nomor': no, 'nasional': pct(baris[i + 2].split('\t')[0])}, 'sumber': SUMBER_PETA}
        i += 3; continue
    if b.startswith('Kemampuan'): kom = (b, pct(baris[i + 1])); i += 2; continue
    if i + 1 < len(baris) and re.fullmatch(r'[\d.]+%', baris[i + 1]) and el is not None and not b.startswith(('Nasional', 'Total', 'HIERARKI')):
        sub = (b, pct(baris[i + 1])); i += 2; continue
    i += 1
assert sorted(peta) == list(range(1, 31)), sorted(peta)
butir, tinjau, petaU = [], [], {}
for u in range(1, 31):
    o = data[u]; k = o['kartu'][0]; kunci, periksa, alasan = K[u]
    bagian = bersih(k['stem']).rsplit('\n\n', 1)
    assert len(bagian) == 2, u
    prompt = bagian[0].strip() + '\n\n[pertanyaan]\n\n' + bagian[1].strip()
    bentuk = k['bentuk']
    if 'Kategori' in bentuk:
        pern = [re.sub(r'^\|\s*|\s*\|$', '', r).split(' | ')[0].strip() for r in k['tabel'].split('\n')[1:]]
        assert len(pern) == 3 and len(kunci) == 3, u
        tipe = 'statement_grid'; opt = {'statements': pern, 'answer_labels': ['Benar', 'Salah'], 'statement_label': 'Pernyataan'}
        benar = {'answers': kunci, 'grading_mode': 'proportional'}; jawab = ['Benar' if a else 'Salah' for a in kunci]
    else:
        pil = [bersih(x['teks']) for x in k['opsi']]
        assert len(pil) == 5 and len(set(pil)) == 5, (u, pil)
        opt = {'choices': pil}
        if 'MCMA' in bentuk:
            tipe = 'mcq_multi'; benar = [pil[j] for j in kunci]; jawab = benar
        else:
            tipe = 'mcq_single'; benar = pil[kunci]; jawab = benar
    expl = alasan + (' [Kunci buatan Claude; PERIKSA.]' if periksa else ' [Kunci buatan Claude.]')
    butir.append({'type': tipe, 'prompt': prompt, 'options': opt, 'correct_answer': benar, 'weight': 1, 'sumber_pembuatan': 'manual', 'status_verifikasi': 'draf', 'explanation': expl})
    petaU[str(u)] = peta[o['nomor']]
    tinjau.append((u, o['nomor'], tipe, jawab, alasan, periksa, bagian[1].strip().split('\n')[0]))
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA PPKn SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, PPKn SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru PPKn.', 'butir': butir},
          open('butir-impor-tryout-sma-ppkn-final.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA PPKn SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru PPKn.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
