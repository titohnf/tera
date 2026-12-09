import sys;sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis_multi
from atp_lain import A
def cp(m): return lambda t:f'Siswa dapat memahami dan menerapkan "{t}" pada mata pelajaran {m} sesuai Capaian Pembelajaran Fase F (mata pelajaran pilihan), serta menyelesaikan masalah yang terkait.'
def lang(m,sem):
    return sem
S={
'Matematika Lanjut':{k:v for k,v in A['Matematika Lanjut'].items()},
'Antropologi':{(11,1):"Hakikat antropologi dan sejarah perkembangannya; Konsep budaya dan kebudayaan; Unsur-unsur kebudayaan universal; Metode penelitian antropologi (etnografi)",
(11,2):"Keragaman suku bangsa dan budaya Indonesia; Sistem kekerabatan dan organisasi sosial; Sistem religi dan kepercayaan; Perubahan sosial budaya",
(12,1):"Antropologi dan globalisasi; Kearifan lokal dan pelestarian budaya; Konflik dan integrasi sosial budaya; Migrasi dan multikulturalisme",
(12,2):"Penelitian etnografi lanjut; Antropologi terapan; Warisan budaya dan pariwisata; Persiapan TKA/UTBK"},
'Bahasa Indonesia Tingkat Lanjut':{(11,1):"Telaah teks sastra: puisi dan prosa; Teks argumentasi dan debat; Kritik dan esai; Retorika dan pidato",
(11,2):"Teks karya ilmiah dan sitasi; Penulisan artikel dan opini; Analisis wacana media; Apresiasi drama",
(12,1):"Sastra Indonesia modern dan kontemporer; Penulisan kreatif; Presentasi dan diskusi ilmiah; Teks sastra dan budaya",
(12,2):"Penulisan karya tulis ilmiah; Penyuntingan dan penyelarasan; Telaah teks lanjut; Persiapan TKA/UTBK"},
'Bahasa Inggris Tingkat Lanjut':{(11,1):"Argumentative texts; Literary texts: short stories and poems; Academic listening; Discussion and debate",
(11,2):"News items and media texts; Analytical writing; Public speaking; Reading advanced texts",
(12,1):"Academic essay writing; Literature and culture; Critical reading; Presentations",
(12,2):"Research summary writing; Advanced grammar in use; Listening and speaking practice; Persiapan TKA/UTBK"},
}
for m,a,b,c,d in [
('Bahasa Arab',"Perkenalan diri dan keluarga (taaruf)","Kegiatan sehari-hari (al-yaumiyyah)","Sekolah dan lingkungan (al-madrasah)","Hobi dan rumah (al-hiwayah, al-bait)"),
('Bahasa Jerman',"Perkenalan dan salam (Vorstellung)","Keluarga dan teman (Familie und Freunde)","Sekolah dan jadwal (Schule)","Makanan dan belanja (Essen und Einkaufen)"),
('Bahasa Jepang',"Perkenalan diri (jikoshokai)","Keluarga dan kegiatan harian","Sekolah dan benda di sekitar","Belanja dan makanan"),
('Bahasa Korea',"Perkenalan diri (jaegi sogae)","Keluarga dan kegiatan harian","Sekolah dan tempat","Belanja dan makanan"),
('Bahasa Mandarin',"Perkenalan diri (zìwǒ jièshào)","Keluarga dan kegiatan harian","Sekolah dan tempat","Belanja dan makanan"),
('Bahasa Prancis',"Perkenalan dan salam (se présenter)","Keluarga dan kegiatan harian","Sekolah dan tempat","Belanja dan makanan")]:
    S[m]={(11,1):f"{a}; {b}; Kosakata dan tata bahasa dasar; Menyimak dan berbicara sederhana",
          (11,2):f"{c}; {d}; Membaca teks pendek; Menulis kalimat dan paragraf sederhana",
          (12,1):"Hobi dan rutinitas; Perjalanan dan transportasi; Teks naratif dan deskriptif; Percakapan sehari-hari",
          (12,2):"Budaya dan kehidupan negara pengguna bahasa; Teks fungsional (pesan, surat, pengumuman); Presentasi sederhana; Persiapan TKA/UTBK"}
out={};
for m,d in S.items():
    r=[]
    for (k,s),txt in sorted(d.items()):
        for t in [x.strip() for x in txt.split(';')]: r.append((k,s,f'Fase F - Semester {s}',t,cp(m)(t)))
    out[m]=r
tulis_multi('supabase/migrations/253_topik_mapel_pilihan_sma.sql','Mapel pilihan SMA kelas 11-12 (Matematika Lanjut, Antropologi, BIN/BING Lanjut, bahasa asing) - usulan Tera, 9 Des 2026',out,sort0=600)
p='supabase/migrations/253_topik_mapel_pilihan_sma.sql'
b=open(p).read()
ins=["do $$","begin"]+[f"  if not exists (select 1 from subjects where name = '{m}') then\n    insert into subjects (name, description, level, curriculum) values ('{m}', 'Mata pelajaran pilihan SMA (Fase F)', array['SMA'], array['Kurikulum Merdeka']);\n  end if;" for m in out]+["end $$;\n"]
i=b.index('do $$'); open(p,'w').write(b[:i]+'\n'.join(ins)+'\n'+b[i:])
print({m:len(v) for m,v in out.items()})
