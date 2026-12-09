import sys;sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis
T=[
 (11,2,'Fase F - Semester 2','Inflasi dan kebijakan moneter','Siswa dapat menjelaskan konsep uang dan peredaran uang, menganalisis penyebab dan dampak inflasi, serta menjelaskan kebijakan moneter dalam mengendalikannya.'),
 (11,2,'Fase F - Semester 2','Kebijakan fiskal dan anggaran negara','Siswa dapat menjelaskan konsep kebijakan fiskal, fungsi dan penyusunan anggaran pendapatan dan belanja negara dan daerah, serta dampaknya terhadap perekonomian.'),
 (12,1,'Fase F - Semester 1','Perpajakan','Siswa dapat menjelaskan fungsi, jenis, dan mekanisme perpajakan, serta peranannya dalam pembiayaan pembangunan negara dan daerah.'),
 (12,1,'Fase F - Semester 1','Kebijakan fiskal dan moneter dalam perekonomian','Siswa dapat menganalisis keterpaduan kebijakan fiskal dan moneter dalam menjaga stabilitas dan pertumbuhan ekonomi.'),
 (12,2,'Fase F - Semester 2','Neraca pembayaran dan kurs','Siswa dapat menjelaskan konsep ekonomi internasional, neraca pembayaran, dan kurs, serta masalah yang timbul dalam hubungan ekonomi antarnegara.'),
]
tulis('supabase/migrations/256_topik_ekonomi_fiskal_moneter.sql','Melengkapi Ekonomi: moneter, fiskal, pajak, kurs (lingkup CP Fase F), 9 Des 2026','Ekonomi',T,sort0=500)
