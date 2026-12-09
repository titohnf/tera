import sys;sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis
T=[
('IPAS',4,1,'Persiapan AAS','Review Komprehensif Semester 1','Siswa dapat meninjau dan merangkum seluruh materi IPAS kelas 4 semester 1 sebagai persiapan asesmen akhir semester.'),
('Matematika',4,1,'Persiapan AAS','Review Komprehensif Semester 1','Siswa dapat meninjau dan merangkum seluruh materi Matematika kelas 4 semester 1 sebagai persiapan asesmen akhir semester.'),
('Matematika',8,1,'Relasi dan Fungsi','Relasi dan Fungsi','Siswa dapat menyajikan relasi dan fungsi dalam berbagai bentuk (diagram panah, pasangan berurutan, grafik), menentukan nilai fungsi, dan menyelesaikan masalah kontekstual yang melibatkan fungsi.'),
('Ekonomi',10,1,'Persiapan AAS','Simulasi Asesmen Akhir Semester (AAS)','Siswa dapat mengerjakan simulasi asesmen akhir semester Ekonomi kelas 10 untuk mengukur penguasaan materi semester 1.'),
('Fisika',10,1,'Vektor','Vektor','Siswa dapat menjelaskan besaran skalar dan vektor, menguraikan dan menjumlahkan vektor secara grafis dan analitis, serta menggunakannya untuk menyelesaikan masalah fisika.'),
]
import collections
by=collections.defaultdict(list)
for m,k,s,th,tp,cp in T: by[m].append((k,s,th,tp,cp))
# satu berkas, beberapa mapel: gabungkan blok do $$ per mapel
import re
parts=[]
for i,(m,rows) in enumerate(by.items()):
    p=f'/tmp/_m{i}.sql'; tulis(p,'x',m,rows,300+i*10); parts.append(open(p).read().split('begin',1)[1].rsplit('end $$;',1)[0] if False else open(p).read())
body=["-- ============================================================","-- Topik untuk 5 folder Drive 'Materi Kurikulum' yang belum punya topik (9 Des 2026)","-- Hanya MENAMBAH; aman diulang. Sesudah dijalankan, tambahkan baris ke lib/materi-pemetaan.json lalu sinkron materi.","-- ============================================================",""]
for p in parts: body.append(p.split('\n\n',1)[1])
open('supabase/migrations/245_topik_folder_drive_belum_bertopik.sql','w').write('\n'.join(body))
print(len(T))
