import sys,json
sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis
cp=json.load(open('docs/kurikulum-merdeka/resmi/cp-umum-046-2025.json'))
FASE={1:'A',2:'A',3:'B',4:'B',5:'C',6:'C',7:'D',8:'D',9:'D',10:'E',11:'F',12:'F'}
IDX={'Bilangan':1,'Aljabar':2,'Pengukuran':3,'Geometri':4,'Analisis Data dan Peluang':5}
def cpm(f,u):
    for r in cp:
        if r[0]=='Matematika' and r[1]==f and r[3]==f"{ 'ABCDEF'.index(f)+1}.{IDX[u]}": return r[4].strip()
    return f'Menerapkan konsep unsur {u} pada Matematika sesuai Capaian Pembelajaran Fase {f}, serta menyelesaikan masalah yang terkait.'
B,AL,PE,G,D='Bilangan','Aljabar','Pengukuran','Geometri','Analisis Data dan Peluang'
M={
(1,2):[(B,'Penjumlahan dan pengurangan bilangan sampai 100'),(B,'Mengenal pecahan setengah dan seperempat'),(PE,'Mengenal waktu (jam) dan membandingkan panjang'),(G,'Mengenal bangun ruang dan posisi benda'),(AL,'Pola gambar dan bilangan sederhana')],
(2,2):[(B,'Perkalian dan pembagian sebagai penjumlahan dan pengurangan berulang'),(B,'Bilangan sampai 1.000 dan nilai tempat'),(PE,'Pengukuran panjang dan berat dengan satuan baku'),(G,'Ciri bangun datar dan bangun ruang'),(D,'Membaca dan menyajikan data dalam tabel dan diagram gambar')],
(3,2):[(B,'Perkalian dan pembagian sampai 100'),(B,'Pecahan senilai dan membandingkan pecahan'),(PE,'Keliling bangun datar dan satuan waktu'),(G,'Simetri dan bangun ruang sederhana'),(D,'Diagram batang dan tabel frekuensi')],
(4,2):[(B,'Bilangan cacah sampai 100.000 dan operasi hitung'),(B,'Pecahan desimal dan persen sederhana'),(PE,'Luas persegi dan persegi panjang'),(G,'Sudut, garis sejajar, dan tegak lurus'),(AL,'Pola bilangan dan kalimat matematika'),(D,'Pengolahan dan interpretasi data')],
(5,2):[(B,'Operasi hitung pecahan dan desimal lanjut'),(B,'Rasio, perbandingan, dan skala'),(PE,'Volume kubus dan balok'),(G,'Jaring-jaring dan sifat bangun ruang'),(D,'Rerata, modus, dan penyajian data')],
(6,2):[(B,'Bilangan bulat negatif dan operasinya'),(B,'Persentase dan perbandingan dalam kehidupan'),(PE,'Luas permukaan dan volume bangun ruang'),(G,'Pencerminan dan transformasi sederhana'),(D,'Peluang dan analisis data')],
(7,1):[(AL,'Bentuk aljabar dan operasinya'),(G,'Garis, sudut, dan hubungan antarsudut'),(G,'Segitiga dan segiempat: sifat dan keliling'),(D,'Statistika: pengumpulan dan penyajian data')],
(7,2):[(AL,'Persamaan dan pertidaksamaan linear satu variabel'),(G,'Luas segitiga dan segiempat'),(B,'Perbandingan dan aritmetika sosial'),(D,'Ukuran pemusatan data'),(G,'Kesebangunan dan simetri bangun datar')],
(8,2):[(AL,'Persamaan garis lurus dan gradien'),(AL,'Sistem persamaan linear dua variabel: penerapan'),(G,'Lingkaran: unsur, keliling, dan luas'),(G,'Bangun ruang sisi datar: prisma dan limas'),(D,'Statistika dan peluang dasar')],
(9,2):[(AL,'Fungsi kuadrat dan grafiknya'),(B,'Bilangan berpangkat dan bentuk akar lanjutan'),(G,'Bangun ruang sisi lengkung: tabung, kerucut, bola'),(G,'Transformasi geometri lanjut'),(D,'Statistika dan peluang lanjutan')],
(10,2):[(AL,'Fungsi kuadrat dan persamaan kuadrat'),(G,'Trigonometri: perbandingan dan aplikasi'),(AL,'Vektor di bidang'),(D,'Statistika: ukuran pemusatan dan sebaran'),(D,'Peluang dan kaidah pencacahan')],
(11,2):[(AL,'Matriks dan operasinya'),(G,'Transformasi geometri dengan matriks'),(B,'Limit fungsi'),(D,'Statistika inferensia dasar'),(D,'Peluang kejadian majemuk')],
(12,2):[(B,'Limit dan turunan fungsi'),(B,'Integral tak tentu dan tentu'),(G,'Geometri ruang: jarak dan sudut'),(D,'Distribusi peluang dan statistika'),(AL,'Program linear dan optimasi')],
}
rows=[]
for (k,s),L in sorted(M.items()):
    f=FASE[k]
    for u,t in L: rows.append((k,s,u,t,cpm(f,u)))
tulis('supabase/migrations/250_topik_matematika_lengkapi.sql','Melengkapi Matematika: semester 2 kelas 1-12 dan unsur kelas 7 sem 1 (Usulan Tera), 9 Des 2026','Matematika',rows,sort0=300)
print(len(rows))
