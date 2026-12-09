# Menghasilkan migrasi topik IPAS Fase B (kelas 3-4) dari Usulan ATP + CP resmi 046/H/KR/2025. Hanya MENAMBAH.
T=[ # (kelas, semester, tema, topik, CP)
(3,1,'Makhluk Hidup','Makhluk Hidup dan Lingkungannya','Siswa dapat menjelaskan bentuk dan fungsi pancaindra serta menganalisis hubungan makhluk hidup dengan lingkungan tempat hidupnya.'),
(3,1,'Materi dan Perubahannya','Wujud Benda dan Perubahannya','Siswa dapat membedakan wujud padat, cair, dan gas serta menyimpulkan proses perubahan wujud zat dalam kehidupan sehari-hari.'),
(3,1,'Materi dan Perubahannya','Panas dan Perubahan Wujud','Siswa dapat menjelaskan pengaruh panas terhadap perubahan wujud benda melalui pengamatan sederhana dan mencatat hasilnya.'),
(3,1,'Bumi dan Antariksa','Bumi dan Benda Langit Sederhana','Siswa dapat menjelaskan benda-benda langit yang tampak dari bumi serta kenampakan siang dan malam.'),
(3,2,'Gaya dan Energi','Gaya dan Gerak Sederhana','Siswa dapat membedakan jenis gaya (tarik, dorong) dan pengaruhnya terhadap arah, gerak, dan bentuk benda.'),
(3,2,'Gaya dan Energi','Sumber Energi di Sekitar Kita','Siswa dapat menjelaskan sumber dan bentuk energi serta perubahan bentuk energi dalam kehidupan sehari-hari.'),
(3,2,'Masyarakat dan Budaya','Keragaman Budaya di Lingkungan Sekitar','Siswa dapat mengklasifikasikan ragam budaya di lingkungan tempat tinggal dan menjelaskan upaya melestarikannya.'),
(3,2,'Masyarakat dan Ekonomi','Kebutuhan Hidup Manusia','Siswa dapat menjelaskan nilai mata uang dan fungsinya serta membedakan kebutuhan dan keinginan dalam mengelola uang secara bijak.'),
(4,1,'Makhluk Hidup','Bagian Tumbuhan dan Fungsinya','Siswa dapat menjelaskan bagian tumbuhan beserta fungsinya dan menganalisis siklus hidup tumbuhan.'),
(4,1,'Makhluk Hidup','Hewan dan Habitatnya','Siswa dapat menganalisis siklus hidup hewan, kaitannya dengan habitat, serta upaya pelestarian makhluk hidup.'),
(4,1,'Gaya dan Energi','Gaya dan Pengaruhnya pada Benda','Siswa dapat membedakan jenis gaya (gravitasi, gesek, magnet, otot) dan pengaruhnya terhadap arah, gerak, dan bentuk benda.'),
(4,1,'Cahaya dan Bunyi','Cahaya dan Bunyi di Sekitar Kita','Siswa dapat menjelaskan sumber, sifat cahaya, dan bunyi dalam kehidupan sehari-hari.'),
(4,2,'Materi dan Perubahannya','Perubahan Wujud Benda','Siswa dapat menyimpulkan proses perubahan wujud zat (mencair, membeku, menguap, mengembun, menyublim) dari hasil percobaan sederhana.'),
(4,2,'Gaya dan Energi','Sumber dan Perubahan Energi','Siswa dapat menjelaskan sumber energi, bentuk energi, dan perubahannya, serta upaya menghemat energi.'),
(4,2,'Bumi dan Wilayah','Kenampakan Alam dan Peta','Siswa dapat mengenali letak kabupaten/kota dan provinsi dengan peta serta mengklasifikasikan ragam bentang alam dan kaitannya dengan profesi masyarakat.'),
(4,2,'Masyarakat dan Ekonomi','Kegiatan Ekonomi Masyarakat','Siswa dapat menjelaskan peran dan interaksi sosial serta kegiatan ekonomi masyarakat di sekitar tempat tinggal dan sekolah.'),
]
q=lambda s:"'"+s.replace("'","''")+"'"
o=["-- ============================================================",
"-- Topik IPAS Fase B (Kelas 3-4), dari Usulan ATP + CP resmi 046/H/KR/2025 (9 Des 2026)",
"-- Hanya MENAMBAH: topik yang sudah ada tidak diubah/dihapus. Aman diulang. Usulan Tera, bukan ATP resmi.",
"-- ============================================================","","do $$","declare v_subj uuid;","begin",
"  select id into v_subj from subjects where name = 'IPAS';",
"  if v_subj is null then raise exception 'Mapel IPAS tidak ditemukan'; end if;"]
for i,(k,s,th,tp,cp) in enumerate(T):
    g=f"'Kelas {k}'"
    o.append(f"""  insert into curriculum_topics (curriculum, subject_id, grade_level, semester, theme, topic, learning_outcomes, sort_order, group_id)
  select 'Kurikulum Merdeka', v_subj, {g}, {s}, {q(th)}, {q(tp)}, {q(cp)}, {100+i},
         curriculum_group_id('Kurikulum Merdeka', v_subj, {g}, {s}, {q(th)}, {q(tp)})
  where not exists (select 1 from curriculum_topics t where t.subject_id = v_subj and t.curriculum = 'Kurikulum Merdeka'
    and t.grade_level = {g} and t.semester = {s} and t.theme = {q(th)} and t.topic = {q(tp)});""")
o.append("end $$;")
open('supabase/migrations/241_topik_ipas_fase_b.sql','w').write('\n'.join(o)+'\n')
print(len(T))
