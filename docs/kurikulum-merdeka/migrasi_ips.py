import sys;sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis
T=[
(7,1,'Manusia, Ruang, dan Waktu','Manusia, Ruang, dan Waktu','Siswa dapat menjelaskan konsep dasar ilmu sejarah: manusia, ruang, waktu, kronologi, dan perubahan.'),
(7,1,'Interaksi Sosial','Interaksi Sosial dalam Masyarakat','Siswa dapat menjelaskan proses interaksi sosial dan bentuk-bentuknya dalam masyarakat yang majemuk.'),
(7,1,'Keragaman Sosial Budaya','Keragaman Sosial Budaya Indonesia','Siswa dapat menjelaskan keragaman sosial budaya Indonesia dan sikap menghargai kebhinekaan untuk menjaga integrasi bangsa.'),
(7,1,'Lembaga Sosial','Lembaga Sosial dan Kearifan Lokal','Siswa dapat mengelaborasi peran lembaga sosial serta nilai kearifan lokal dalam masyarakat.'),
(7,2,'Geografi Indonesia','Kondisi Geografis Indonesia','Siswa dapat menjelaskan keberagaman kondisi geografis Indonesia dan konektivitas antarruang menggunakan peta.'),
(7,2,'Sumber Daya Alam','Potensi dan Pemanfaatan Sumber Daya Alam','Siswa dapat menjelaskan potensi sumber daya alam Indonesia serta upaya pemanfaatan dan pelestariannya.'),
(7,2,'Kegiatan Ekonomi','Kebutuhan dan Kegiatan Ekonomi','Siswa dapat mengidentifikasi upaya masyarakat memenuhi kebutuhan melalui kegiatan ekonomi, harga, dan pasar.'),
(7,2,'Sejarah Awal Nusantara','Prasejarah dan Kerajaan Awal Nusantara','Siswa dapat menganalisis asal-usul nenek moyang bangsa Indonesia dan perkembangan kerajaan awal Nusantara.'),
(8,1,'Pelaku Ekonomi','Pelaku Ekonomi dan Pasar','Siswa dapat menjelaskan peran pelaku ekonomi dan mekanisme pasar dalam menentukan harga.'),
(8,1,'Perdagangan dan Keuangan','Perdagangan dan Lembaga Keuangan','Siswa dapat membedakan lembaga keuangan bank dan nonbank serta menjelaskan peran perdagangan dalam perekonomian.'),
(8,1,'Jalur Rempah','Kerajaan Islam dan Jalur Rempah Nusantara','Siswa dapat menganalisis perkembangan kerajaan Islam dan peran jalur rempah dalam keterhubungan Nusantara.'),
(8,1,'Kolonialisme','Kolonialisme dan Perlawanan di Nusantara','Siswa dapat menganalisis dampak kolonialisme serta bentuk perlawanan masyarakat Nusantara.'),
(8,2,'Perubahan Sosial','Perubahan Sosial Budaya','Siswa dapat menjelaskan dinamika dan perubahan sistem sosial budaya dalam masyarakat.'),
(8,2,'Konflik dan Integrasi','Konflik dan Integrasi Sosial','Siswa dapat menganalisis penyebab konflik sosial dan upaya mewujudkan integrasi bangsa dengan prinsip kebhinekaan.'),
(8,2,'Geografi ASEAN','Kondisi Geografis ASEAN','Siswa dapat menjelaskan kondisi geografis dan konektivitas antarwilayah negara-negara ASEAN.'),
(8,2,'Pergerakan Nasional','Perkembangan Pergerakan Nasional','Siswa dapat menganalisis keterhubungan peristiwa pergerakan nasional dengan kehidupan masa kini.'),
(9,1,'Kerja Sama Ekonomi','Kerja Sama Ekonomi ASEAN','Siswa dapat menelaah peran kerja sama ekonomi ASEAN bagi pertumbuhan ekonomi Indonesia.'),
(9,1,'Perdagangan Internasional','Perdagangan Internasional','Siswa dapat menjelaskan perdagangan internasional dan perannya dalam perekonomian di era digital.'),
(9,1,'Kemerdekaan','Proklamasi dan Mempertahankan Kemerdekaan','Siswa dapat menganalisis peristiwa proklamasi dan upaya mempertahankan kemerdekaan dalam lingkup lokal dan nasional.'),
(9,1,'Kependudukan','Dinamika Kependudukan','Siswa dapat menganalisis dinamika kependudukan dan pengaruhnya terhadap kehidupan sosial ekonomi.'),
(9,2,'Globalisasi','Globalisasi dan Perubahan Sosial','Siswa dapat menjelaskan dampak globalisasi terhadap perubahan sosial, budaya, dan ekonomi masyarakat.'),
(9,2,'Perubahan Iklim','Perubahan Iklim, Bencana, dan Pembangunan Berkelanjutan','Siswa dapat memprediksi dampak perubahan iklim, merefleksikan pola adaptasi dan mitigasi bencana, serta menghubungkannya dengan SDGs.'),
(9,2,'Era Reformasi','Indonesia pada Era Reformasi','Siswa dapat menelaah peristiwa penting era reformasi dan keterhubungannya dengan kehidupan masa kini.'),
(9,2,'Pemantapan','Pemantapan Materi IPS Akhir Jenjang','Siswa dapat mengintegrasikan konsep geografi, ekonomi, sosiologi, dan sejarah untuk menyelesaikan soal-soal akhir jenjang.'),
]
tulis('supabase/migrations/242_topik_ips_smp.sql','Topik IPS SMP (Kelas 7-9), 9 Des 2026','IPS',T)
print(len(T))
