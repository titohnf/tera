# Membandingkan topik Tera dengan butir CP resmi (046/H/KR/2025) untuk 6 mapel. Pencocokan kata kunci (perkiraan).
import json,re
from openpyxl import load_workbook
FASE={1:'A',2:'A',3:'B',4:'B',5:'C',6:'C',7:'D',8:'D',9:'D',10:'E',11:'F',12:'F'}
ITEM={}
def add(m,f,lst): ITEM[(m,f)]=lst
add('IPAS','B',[("Bentuk dan fungsi pancaindra","pancaindra|indra"),("Siklus hidup makhluk hidup dan pelestarian","siklus hidup|makhluk hidup|pelestari"),("Pelestarian SDA dan mitigasi perubahan iklim","iklim|sumber daya|lingkungan"),("Perubahan wujud zat","wujud"),("Sumber dan bentuk energi","energi"),("Gaya dan pengaruhnya","gaya"),("Peran, tugas, interaksi sosial di sekitar tempat tinggal dan sekolah","interaksi sosial|peran|sikap dan perilaku|sekolah"),("Letak kabupaten/kota/provinsi dengan peta","peta|denah"),("Bentang alam, profesi, ragam budaya dan pelestariannya","bentang alam|budaya"),("Sejarah masyarakat di lingkungan tempat tinggal","sejarah"),("Nilai mata uang dan pengelolaan keuangan","uang|keuangan")])
add('IPAS','C',[("Sistem organ tubuh dan menjaga kesehatan","pencernaan|pernapasan|peredaran|organ gerak|pubertas|reproduksi"),("Komponen biotik-abiotik dan ekosistem","ekosistem|biotik"),("Gelombang bunyi dan cahaya","bunyi|cahaya|optik|akustik"),("Penghematan energi dan energi alternatif","energi"),("Sistem tata surya, rotasi dan revolusi bumi","tata surya|rotasi|revolusi"),("Letak dan kondisi geografis Indonesia (peta)","geografi|peta"),("Sejarah perjuangan pahlawan di sekitar tempat tinggal","sejarah|pahlawan"),("Keragaman budaya nasional dan kearifan lokal","budaya|kebudayaan|suku"),("Kegiatan ekonomi masyarakat","ekonomi|keuangan")])
add('IPA','D',[("Identifikasi dan karakteristik makhluk hidup","klasifikasi makhluk|keanekaragaman|karakteristik makhluk"),("Klasifikasi, sifat, dan perubahan materi","materi|zat|campuran"),("Sistem organisasi kehidupan, fungsi, kelainan organ","sel|jaringan|organ|pencernaan|pernapasan|peredaran|ekskresi"),("Interaksi makhluk hidup dan lingkungan; perubahan iklim","ekosistem|iklim|lingkungan"),("Pewarisan sifat","pewarisan|genetik"),("Bioteknologi konvensional","bioteknologi"),("Pengukuran aspek fisis","pengukuran|besaran"),("Gerak, gaya, tekanan","gerak|gaya|tekanan"),("Usaha dan energi","usaha|energi|pesawat"),("Kalor, suhu, perpindahannya","kalor|suhu|pemuaian"),("Gelombang dan pemanfaatannya","gelombang|getaran|bunyi|cahaya"),("Kemagnetan dan kelistrikan","magnet|listrik"),("Bumi-bulan-matahari dalam tata surya","tata surya|bumi"),("Zat aditif dan adiktif","aditif|adiktif")])
add('IPA','E',[("Klasifikasi dan pelestarian keanekaragaman hayati","klasifikasi|keanekaragaman"),("Virus, bakteri, jamur","virus|bakteri|jamur"),("Interaksi komponen ekosistem","ekosistem"),("Sistem pengukuran kerja ilmiah","pengukuran|besaran"),("Gerak dua dimensi","gerak"),("Energi alternatif","energi"),("Partikel penyusun materi dan stoikiometri","partikel|stoikiometri|atom"),("Perubahan iklim","iklim")])
add('IPS','D',[("Keragaman kondisi geografis Indonesia, SDA","geografis|sumber daya"),("Perubahan iklim dan mitigasi bencana (SDGs)","iklim|bencana"),("Kegiatan ekonomi, harga, pasar, lembaga keuangan, perdagangan","ekonomi|pasar|harga|perdagangan"),("Pertumbuhan ekonomi era digital","digital|pertumbuhan"),("Interaksi sosial, lembaga sosial, integrasi bangsa","sosial|integrasi"),("Konsep dasar sejarah","sejarah"),("Sejarah lokal, asal-usul nenek moyang, jalur rempah","nenek moyang|rempah|toponimi")])
add('IPS','E',[("Konsep dasar geografi, litosfer, atmosfer, hidrosfer, geospasial","geografi|litosfer|atmosfer|hidrosfer"),("Hakikat ilmu ekonomi","ekonomi"),("Produk keuangan bank dan nonbank","bank|keuangan"),("Fungsi sosiologi","sosiologi"),("Status, peran, kelompok sosial","kelompok sosial|status"),("Masyarakat multikultural","multikultural|keragaman"),("Sejarah Hindu-Buddha hingga Islam","hindu|buddha|kerajaan")])
for f in 'ABCDEF':
    add('Bahasa Indonesia',f,[("Menyimak","menyimak|aural"),("Membaca dan memirsa","membaca|pemahaman|identifikasi|menyimpulkan|menilai|menjelaskan|mengidentifikasi|strategi membaca|teks"),("Berbicara dan mempresentasikan","berbicara|presentasi|wawancara|diskusi"),("Menulis (termasuk kaidah kebahasaan)","menulis|tata bahasa|ejaan|kalimat efektif|kaidah|paragraf")])
for f in 'BCDEF':
    add('Bahasa Inggris',f,[("Menyimak-Berbicara (listening-speaking)","listening|speaking|greetings|introduc|let's talk|conversation"),("Membaca-Memirsa (reading-viewing)","reading|narrative|text"),("Menulis-Mempresentasikan (writing-presenting)","writing|procedural|menulis|retelling|storytelling"),("Unsur kebahasaan (grammar, vocabulary) pendukung","grammar|vocabulary|tense|noun|adjective|preposition|conditional|passive|verb|quantif|determiner|imperative")])
SKIP=re.compile(r'(asesmen|AAS|ATS|UTS|simulasi|review|persiapan|evaluasi|try out|pengayaan|latihan|remedial|pembahasan|diagnostik)',re.I)
wb=load_workbook('docs/kurikulum-merdeka/peta-kurikulum-merdeka.xlsx')
tera={}
for r in wb['Topik di Tera'].iter_rows(min_row=2,values_only=True):
    d=re.findall(r'\d+',str(r[1]))
    if not d or int(d[0]) not in FASE: continue
    m,k=r[0],int(d[0]); tera.setdefault((m,FASE[k]),[]).append((k,(r[3] or '')+' | '+(r[4] or '')))
out=[]
for (m,f),items in sorted(ITEM.items()):
    top=[t for t in tera.get((m,f),[]) if not SKIP.search(t[1].split('|')[1])]
    kls=sorted({k for k,_ in tera.get((m,f),[])})
    for nama,kw in items:
        hit=[t for t in top if re.search(kw,t[1],re.I)]
        st='ADA' if len(hit)>=3 else 'SEBAGIAN' if hit else 'KOSONG'
        if not top: st='KOSONG (mapel belum ada di fase ini)'
        out.append([m,f,', '.join(map(str,kls)) or '-',nama,len(hit),'; '.join(sorted({h[1].split('|')[1].strip() for h in hit}))[:300],st])
json.dump(out,open('docs/kurikulum-merdeka/banding-cp.json','w'),ensure_ascii=False)
import collections
c=collections.Counter((o[0],o[1],o[6].split(' ')[0]) for o in out)
for k,v in sorted(c.items()): print(k,v)
