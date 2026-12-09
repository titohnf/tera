import sys,json,re
sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis_multi
from atp_inti import A as A1
from atp_lain import A as A2
A={**A1,**A2}
cp=json.load(open('docs/kurikulum-merdeka/resmi/cp-umum-046-2025.json'))
FASE={1:'A',2:'A',3:'B',4:'B',5:'C',6:'C',7:'D',8:'D',9:'D',10:'E',11:'F',12:'F'}
def cpai(fase,unsur):
    for r in cp:
        if r[0].startswith('Pendidikan Agama Islam') and r[1]==fase and r[3].startswith(unsur): return r[4].strip()
    return f'Memahami {unsur} sesuai Capaian Pembelajaran Fase {fase} Pendidikan Agama Islam dan Budi Pekerti.'
# unsur CP: 'Al-Qur’an Hadis','Akidah','Akhlak','Fikih','Sejarah Peradaban Islam'
Q_,AK,AH,FI,SP='Al-Qur’an Hadis','Akidah','Akhlak','Fikih','Sejarah Peradaban Islam'
P={
(1,1):[(Q_,'Mengenal huruf hijaiah berharakat'),(AK,'Mengenal rukun iman dan iman kepada Allah Swt.'),(AH,'Akhlak terpuji kepada Allah Swt. dan diri sendiri'),(FI,'Rukun Islam, syahadatain, dan bersuci'),(SP,'Kisah nabi dan rasul')],
(1,2):[(Q_,'Membaca huruf hijaiah bersambung dan Surah al-Fatihah'),(AK,'Asmaulhusna dan iman kepada malaikat'),(AH,'Adab sehari-hari: berdoa dan memuji Allah Swt.'),(FI,'Salat fardu, azan, ikamah, zikir, dan doa'),(SP,'Kisah Nabi Adam a.s. dan nabi lainnya')],
(2,1):[(Q_,'Surah pendek: an-Nas dan al-Falaq'),(AK,'Mengenal asmaulhusna: ar-Rahman dan ar-Rahim'),(AH,'Akhlak kepada orang tua dan keluarga'),(FI,'Tata cara wudu dan tayamum'),(SP,'Kisah Nabi Muhammad saw. dan kejujuran')],
(2,2):[(Q_,'Surah pendek: al-Ikhlas dan al-Kafirun'),(AK,'Iman kepada rasul Allah Swt.'),(AH,'Akhlak kepada teman dan guru'),(FI,'Salat berjamaah dan salat sunah'),(SP,'Kisah Nabi Ibrahim a.s. dan Nabi Ismail a.s.')],
(3,1):[(Q_,'Surah al-Asr dan hadis tentang menjaga kebersihan'),(AK,'Sifat-sifat Allah Swt. dan asmaulhusna'),(AH,'Akhlak: berbaik sangka kepada Allah Swt.'),(FI,'Puasa dan keutamaannya'),(SP,'Nabi Muhammad saw. sebelum menjadi rasul')],
(3,2):[(Q_,'Ayat dan hadis tentang kewajiban salat'),(AK,'Iman kepada kitab-kitab Allah Swt.'),(AH,'Akhlak kepada orang tua dan keluarga'),(FI,'Salat Jumat dan salat sunah'),(SP,'Nabi Muhammad saw. menerima wahyu pertama')],
(4,1):[(Q_,'Surah pendek: at-Takasur dan al-Humazah'),(AK,'Iman kepada rasul-rasul Allah Swt.'),(AH,'Akhlak: berbaik sangka dan jujur'),(FI,'Balig dan tanggung jawab (taklif)'),(SP,'Dakwah Nabi Muhammad saw. periode Makkah')],
(4,2):[(Q_,'Ayat dan hadis tentang menjaga kebersihan dan kesehatan'),(AK,'Asmaulhusna dan sifat-sifat Allah Swt.'),(AH,'Akhlak terhadap lingkungan'),(FI,'Salat jamak dan salat qasar'),(SP,'Hijrah Nabi Muhammad saw.')],
(5,1):[(Q_,'Surah pendek dan hadis tentang keragaman'),(AK,'Iman kepada hari akhir'),(AH,'Akhlak: berdoa dan bertawakal kepada Allah Swt.'),(FI,'Puasa sunah dan zakat'),(SP,'Nabi Muhammad saw. di Madinah')],
(5,2):[(Q_,'Ayat dan hadis tentang toleransi'),(AK,'Qada dan qadar'),(AH,'Akhlak terhadap teman dan tetangga'),(FI,'Infak, sedekah, dan hadiah'),(SP,'Khulafaurasyidin')],
(6,1):[(Q_,'Surah pendek dan hadis tentang persatuan'),(AK,'Asmaulhusna lanjutan dan iman kepada qadar'),(AH,'Akhlak terhadap lingkungan sekitar'),(FI,'Makanan dan minuman halal dan haram'),(SP,'Abu Bakar as-Siddiq dan Umar bin Khattab')],
(6,2):[(Q_,'Ayat dan hadis tentang tolong-menolong'),(AK,'Iman kepada hari akhir dan kematian'),(AH,'Akhlak: menyayangi sesama makhluk'),(FI,'Zakat fitrah dan kurban'),(SP,'Utsman bin Affan dan Ali bin Abi Thalib')],
(7,1):[(Q_,'Ayat dan hadis tentang iman dan takwa'),(AK,'Rukun iman dan peneguh iman'),(AH,'Ikhlas dan bersyukur kepada Allah Swt.'),(FI,'Sujud dan ketentuan salat'),(SP,'Bani Umayyah')],
(7,2):[(Q_,'Ayat dan hadis tentang toleransi'),(AK,'Iman kepada malaikat dan kitab Allah Swt.'),(AH,'Cinta rasul dan husnuzan'),(FI,'Salat jenazah dan kewajiban terhadap jenazah'),(SP,'Bani Abbasiyah')],
(8,1):[(Q_,'Ayat dan hadis tentang cinta tanah air'),(AK,'Iman kepada rasul Allah Swt.'),(AH,'Kasih sayang kepada sesama'),(FI,'Haji dan umrah'),(SP,'Peradaban Fatimiyah dan Andalusia')],
(8,2):[(Q_,'Ayat dan hadis tentang menuntut ilmu'),(AK,'Iman kepada hari akhir'),(AH,'Lingkungan dan akhlak terhadap lingkungan'),(FI,'Penyembelihan hewan, kurban, dan akikah'),(SP,'Turki Usmani')],
(9,1):[(Q_,'Ayat dan hadis tentang kerja keras dan tanggung jawab'),(AK,'Iman kepada qada dan qadar'),(AH,'Husnuzan dan menghindari sifat tercela'),(FI,'Ketentuan zakat dan wakaf'),(SP,'Peradaban Syafawi dan Mughal')],
(9,2):[(Q_,'Ayat dan hadis tentang persatuan'),(AK,'Meneguhkan iman dalam kehidupan'),(AH,'Adab bermedia dan bermasyarakat'),(FI,'Muamalah dan ekonomi dasar dalam Islam'),(SP,'Penyebaran Islam di Nusantara')],
(10,1):[(Q_,'Ayat dan hadis tentang berlomba dalam kebaikan'),(AK,'Cabang-cabang iman (syuabul iman)'),(AH,'Menghindari penyakit hati'),(FI,'Sumber hukum Islam'),(SP,'Peran ulama dalam penyebaran Islam di Indonesia')],
(10,2):[(Q_,'Ayat dan hadis tentang larangan perundungan dan menjaga lisan'),(AK,'Iman dan amal saleh'),(AH,'Akhlak mahmudah dan mazmumah'),(FI,'Lima prinsip dasar hukum Islam (al-kulliyat al-khams)'),(SP,'Ekonomi syariah dan wakaf')],
(11,1):[(Q_,'Ayat dan hadis tentang demokrasi dan musyawarah'),(AK,'Iman dan toleransi antarumat beragama'),(AH,'Akhlak bermasyarakat dan etika digital'),(FI,'Hukum keluarga dalam Islam: nikah dan waris'),(SP,'Tokoh ulama Indonesia')],
(11,2):[(Q_,'Ayat dan hadis tentang etos kerja'),(AK,'Moderasi beragama'),(AH,'Akhlak menghadapi perbedaan'),(FI,'Fikih muamalah dan ekonomi syariah'),(SP,'Peradaban Islam dan sains')],
(12,1):[(Q_,'Ayat dan hadis tentang ilmu pengetahuan dan teknologi'),(AK,'Iman, takdir, dan ikhtiar'),(AH,'Akhlak kepemimpinan'),(FI,'Hukum Islam dan kontekstualisasi'),(SP,'Peran organisasi Islam di Indonesia')],
(12,2):[(Q_,'Ayat dan hadis tentang kepedulian sosial'),(AK,'Meneguhkan iman di era global'),(AH,'Akhlak profesi dan kewirausahaan'),(FI,'Zakat, infak, dan filantropi Islam'),(SP,'Kontribusi ulama Indonesia dalam peradaban Islam dunia')],
}
rows=[]
for (k,s),L in sorted(P.items()):
    f=FASE[k]
    for unsur,t in L:
        c=cpai(f,unsur) if f!='F' else {Q_:'Memahami ayat Al-Qur’an dan hadis tentang nilai-nilai kehidupan bermasyarakat dan berbangsa.',AK:'Memahami iman dan penerapannya dalam kehidupan sehari-hari, termasuk moderasi beragama.',AH:'Menerapkan akhlak mulia dalam kehidupan bermasyarakat dan bermedia.',FI:'Memahami ketentuan fikih dan penerapannya dalam kehidupan, termasuk muamalah dan ekonomi syariah.',SP:'Merefleksikan peran tokoh ulama Indonesia dalam perkembangan peradaban Islam di dunia dan peran organisasi-organisasi Islam di Indonesia.'}[unsur]
        rows.append((k,s,f'Fase {f} - Semester {s}',t,c))
# IPAS & Biologi dari ATP; tambahkan hanya topik yang belum ada
def dari_atp(m,kunci,ts):
    r=[]
    for (k,s) in kunci:
        for t in [x.strip() for x in A[m][(k,s)].split(';')]:
            r.append((k,s,f'Fase {FASE[k]} - Semester {s}',t,f'Siswa dapat memahami dan menerapkan konsep "{t}" pada mata pelajaran {m} sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.'))
    return r
ipas=dari_atp('IPAS',[(5,2),(6,1),(6,2)],None)
bio=dari_atp('Biologi',[(10,1),(12,1)],None)
tulis_multi('supabase/migrations/249_topik_pai_ipas_biologi_lengkapi.sql','Melengkapi kurikulum: Pendidikan Agama Islam kelas 1-12, IPAS kelas 5.2-6, Biologi 10.1 dan 12.1, 9 Des 2026',{'Pendidikan Agama Islam':rows,'IPAS':ipas,'Biologi':bio})
print(len(rows),len(ipas),len(bio))
