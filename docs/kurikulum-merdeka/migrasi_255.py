import sys,json,re
sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis_multi
cp=json.load(open('docs/kurikulum-merdeka/resmi/cp-umum-046-2025.json'))
FASE={1:'A',2:'A',3:'B',4:'B',5:'C',6:'C',7:'D',8:'D',9:'D',10:'E',11:'F',12:'F'}
PAIRS={}
for k in range(1,13):
    for s in (1,2): PAIRS.setdefault(FASE[k],[]).append((k,s))
def cpteks(mapel,fase,elem):
    f=fase if not(mapel=='Bahasa Inggris' and fase=='A') else 'B'
    for r in cp:
        if r[0]==mapel and r[1]==f and r[3].startswith(elem): return re.sub(r'\s+',' ',r[4]).strip()[:700]
    return f'Capaian Pembelajaran elemen {elem} Fase {fase}.'
def L(x): return [i.strip() for i in x.split('|')]
# ---------- Bahasa Indonesia: tiap pasangan (kelas,semester) mendapat 2 Menyimak, 1 Berbicara, 1 Menulis
BIN={
'A':dict(M=L("Menyimak: bunyi dan kata di sekitar|Menyimak: perintah dan petunjuk sederhana|Menyimak: cerita pendek bergambar|Menyimak: lagu dan syair anak|Menyimak: pengumuman di sekolah|Menyimak: dongeng dan fabel|Menyimak: informasi tentang keluarga|Menyimak: percakapan dua orang"),
 B=L("Berbicara: memperkenalkan diri|Berbicara: bertanya dan menjawab|Berbicara: menceritakan pengalaman|Berbicara: menyampaikan pendapat sederhana"),
 T=L("Menulis: huruf dan kata|Menulis: kalimat sederhana|Menulis: pesan pendek|Menulis: cerita tiga kalimat")),
'B':dict(M=L("Menyimak: ide pokok informasi lisan|Menyimak: urutan kejadian dalam cerita|Menyimak: teks deskripsi hewan dan tumbuhan|Menyimak: petunjuk arah|Menyimak: berita anak|Menyimak: pantun dan puisi anak|Menyimak: wawancara sederhana|Menyimak: teks prosedur lisan"),
 B=L("Berbicara: menyampaikan pendapat dengan alasan|Berbicara: bercerita dengan urutan runtut|Berbicara: melaporkan hasil pengamatan|Berbicara: berdiskusi dalam kelompok"),
 T=L("Menulis: teks deskripsi sederhana|Menulis: teks prosedur sederhana|Menulis: surat pendek|Menulis: cerita pengalaman")),
'C':dict(M=L("Menyimak: gagasan pokok teks informasi|Menyimak: fakta dan opini dalam siaran|Menyimak: teks eksplanasi lisan|Menyimak: cerita rakyat|Menyimak: pidato sederhana|Menyimak: laporan hasil pengamatan|Menyimak: diskusi kelompok|Menyimak: puisi yang dibacakan"),
 B=L("Berbicara: presentasi hasil pengamatan|Berbicara: pidato singkat|Berbicara: menanggapi pendapat teman|Berbicara: membacakan puisi"),
 T=L("Menulis: teks narasi dengan tokoh dan latar|Menulis: surat resmi dan tidak resmi|Menulis: laporan pengamatan|Menulis: puisi dan pantun")),
'D':dict(M=L("Menyimak: gagasan dan pandangan dalam teks lisan|Menyimak: teks narasi dan cerita fiksi|Menyimak: teks eksposisi lisan|Menyimak: teks prosedur dan petunjuk|Menyimak: berita dan fakta aktual|Menyimak: teks deskripsi dan laporan|Menyimak: diskusi dan debat|Menyimak: puisi dan lagu|Menyimak: wawancara dan narasumber|Menyimak: teks persuasif|Menyimak: drama dan dialog|Menyimak: ceramah dan pidato"),
 B=L("Berbicara: menyajikan teks narasi|Berbicara: menyampaikan pendapat dan argumen|Berbicara: presentasi hasil pengamatan|Berbicara: wawancara dengan narasumber|Berbicara: berdiskusi dan menanggapi|Berbicara: berdebat dengan santun"),
 T=L("Menulis: teks deskripsi dan narasi|Menulis: teks prosedur dan eksposisi|Menulis: teks laporan dan berita|Menulis: surat dan teks persuasif|Menulis: puisi dan cerpen|Menulis: proposal dan karya tulis")),
'E':dict(M=L("Menyimak: mengevaluasi gagasan dalam teks lisan|Menyimak: teks ceramah dan pidato persuasif|Menyimak: teks sastra yang dibacakan|Menyimak: debat dan diskusi ilmiah"),
 B=L("Berbicara: presentasi gagasan dan pandangan|Berbicara: berdebat dengan argumen terstruktur"),
 T=L("Menulis: teks argumentasi dan eksposisi|Menulis: teks laporan, proposal, dan ulasan")),
'F':dict(M=L("Menyimak: mengevaluasi gagasan dan pandangan narasumber|Menyimak: teks opini dan editorial lisan|Menyimak: sastra dan drama yang dibacakan|Menyimak: presentasi ilmiah|Menyimak: debat dan forum diskusi|Menyimak: teks hasil wawancara|Menyimak: pidato dan orasi|Menyimak: podcast dan media digital"),
 B=L("Berbicara: presentasi ilmiah dan debat|Berbicara: mempresentasikan karya tulis|Berbicara: berpidato persuasif|Berbicara: diskusi panel dan moderator"),
 T=L("Menulis: karya tulis ilmiah|Menulis: artikel dan opini|Menulis: cerpen, puisi, dan esai|Menulis: surat lamaran dan CV")),
}
ELEM_BIN={'M':'Menyimak','B':'Berbicara dan Mempresentasikan','T':'Menulis'}
rows=[]
for f,d in BIN.items():
    pr=PAIRS[f]
    for i,(k,s) in enumerate(pr):
        pick=[('M',d['M'][2*i]),('M',d['M'][2*i+1]),('B',d['B'][i]),('T',d['T'][i])]
        for e,t in pick:
            rows.append((k,s,ELEM_BIN[e],t,cpteks('Bahasa Indonesia',f,ELEM_BIN[e])))
# ---------- Bahasa Inggris: 2 SB (Listening/Speaking) dan 2 MP (Writing) per pasangan
BING={
'A':dict(SB=L("Listening: greetings and names|Speaking: introducing myself|Listening: classroom instructions|Speaking: colors, numbers and objects|Listening: family and friends|Speaking: my family|Listening: animals and sounds|Speaking: simple questions and answers"),
 MP=L("Writing: my name and letters|Writing: simple words|Writing: labeling pictures|Writing: short sentences about me|Writing: my family words|Writing: simple descriptions|Writing: my favorite things|Writing: a short sentence about animals")),
'B':dict(SB=L("Listening: daily routines|Speaking: talking about my day|Listening: places at school|Speaking: describing my school|Listening: food and drinks|Speaking: ordering food|Listening: directions and places|Speaking: asking for and giving directions"),
 MP=L("Writing: a short description|Writing: my daily routine|Writing: a list of school items|Writing: a short message|Writing: my favorite food|Writing: a simple menu|Writing: a simple map label|Writing: a short invitation text")),
'C':dict(SB=L("Listening: people and occupations|Speaking: describing people|Listening: shopping conversations|Speaking: buying and selling|Listening: health and sickness|Speaking: talking about feelings|Listening: past events simple|Speaking: telling past events"),
 MP=L("Writing: a description of a person|Writing: a daily activity paragraph|Writing: a shopping list|Writing: a short note|Writing: a health tip|Writing: a short story|Writing: my plans|Writing: a short descriptive text")),
'D':dict(SB=L("Listening: self-introduction and personal information|Speaking: describing myself and others|Listening: asking and giving opinions|Speaking: expressing likes and dislikes|Listening: announcements and instructions|Speaking: giving instructions|Listening: short dialogues about activities|Speaking: talking about plans|Listening: narrative and stories|Speaking: retelling a story|Listening: explaining processes|Speaking: presenting a short topic"),
 MP=L("Writing: a self-introduction text|Writing: a descriptive text|Writing: a short narrative|Writing: a recount text|Writing: a procedure text|Writing: a report text|Writing: a short announcement|Writing: an invitation and thank-you message|Writing: a personal letter|Writing: an explanation text|Writing: a short email|Writing: a review of a book or film")),
'E':dict(SB=L("Listening: discussing an issue|Speaking: giving an opinion and arguing|Listening: news and reports|Speaking: presenting a report"),
 MP=L("Writing: an analytical exposition|Writing: a report text|Writing: a review|Writing: a formal letter and email")),
'F':dict(SB=L("Listening: academic talks and lectures|Speaking: debate and discussion|Listening: news broadcasts and interviews|Speaking: an academic presentation|Listening: podcasts and speeches|Speaking: expressing and defending views|Listening: TKA and UTBK listening practice|Speaking: public speaking"),
 MP=L("Writing: an argumentative essay|Writing: a formal essay|Writing: an opinion article|Writing: a research summary|Writing: a business letter and email|Writing: a cause and effect essay|Writing: an academic paragraph|Writing: a personal statement and CV")),
}
ELEM_ING={'SB':'Menyimak - Berbicara','MP':'Menulis - Mempresentasikan'}
ing=[]
for f,d in BING.items():
    for i,(k,s) in enumerate(PAIRS[f]):
        for e in ('SB','MP'):
            for t in (d[e][2*i],d[e][2*i+1] if len(d[e])>2*i+1 else None):
                if t: ing.append((k,s,ELEM_ING[e],t,cpteks('Bahasa Inggris',f,ELEM_ING[e].replace(' - ','-').split('-')[0]+' -' if False else ('Menyimak' if e=='SB' else 'Menulis'))))
tulis_multi('supabase/migrations/255_topik_elemen_bin_bing.sql','Topik elemen CP Bahasa Indonesia (Menyimak, Berbicara, Menulis) dan Bahasa Inggris (Listening-Speaking, Writing) kelas 1-12, 9 Des 2026',{'Bahasa Indonesia':rows,'Bahasa Inggris':ing},sort0=800)
print(len(rows),len(ing))
