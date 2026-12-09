import json,urllib.request,re,difflib
env=dict(l.strip().split('=',1) for l in open('.env.local') if '=' in l and not l.startswith('#'))
U=env['NEXT_PUBLIC_SUPABASE_URL'].strip('"');K=env['SUPABASE_SERVICE_ROLE_KEY'].strip('"');H={'apikey':K,'Authorization':'Bearer '+K}
def get(p):
    out=[];o=0
    while True:
        b=json.loads(urllib.request.urlopen(urllib.request.Request(U+'/rest/v1/'+p+f'&limit=1000&offset={o}',headers=H)).read());out+=b;o+=1000
        if len(b)<1000:return out
sub={s['id']:s['name'] for s in get('subjects?select=id,name')}
g=get('curriculum_topic_groups?select=id,subject_id,grade_level,semester,theme,topic')
m=json.load(open('docs/bank-soal/butir-dari-draf-asesmen.json'))
from collections import Counter
print(sorted(set(sub.values())))
def norm(s): return re.sub(r'[^a-z0-9 ]',' ',s.lower())
res={}
for j in sorted({x['judul'] for x in m}):
    km=re.search(r'(?:_|Grade ?)(\d{1,2})\b',j) or re.search(r'(\d{1,2})',j)
    kelas=km.group(1) if km else None
    cand=[x for x in g if kelas and x['grade_level']==f'Kelas {kelas}']
    best=sorted(((difflib.SequenceMatcher(None,norm(j.split('_')[-1]),norm(x['topic'])).ratio(),x) for x in cand),key=lambda t:-t[0])[:2]
    print(j,'| kelas',kelas)
    for r,x in best:print('    %.2f'%r,sub[x['subject_id']],'|',x['theme'],'|',x['topic'],x['id'][:8])
print('=======')
def L(s,k,kw=''):
    for x in g:
        if sub[x['subject_id']]==s and x['grade_level']==k and re.search(kw,x['theme']+' '+x['topic'],re.I): print(s,k,'|',x['theme'],'|',x['topic'],x['id'][:8])
L('Biologi','Kelas 10','virus|monera|bakteri');L('Kimia','Kelas 10','hakikat|ilmu kimia|OSN|olimp');L('Ekonomi','Kelas 11','lorenz|distribusi|gini|upah');L('Bahasa Inggris','Kelas 11','gerund|infinitive')
L('Bahasa Inggris','Kelas 5','much|price|money|shop');L('Science','Kelas 4','plant|food|chain|habitat');L('Math','Kelas 4','compar|order|round')
L('Matematika','Kelas 9','sebangun|kongruen|volume|permukaan|persen|rasio|perband');L('Matematika','Kelas 7','rasional|bulat')
L('Bahasa Indonesia','Kelas 9','kosakata|istilah|bandingkan|relevansi');L('Matematika','Kelas 5','cacah|100');L('Kimia','Kelas 12|Kelas 10','osn')
print('=======TULIS')
P={'Fisika_Lanjutan Dimensi':['2527cde6'],'Bentuk Akar':['59ff9bd4'],'Gerakan Kimia Hijau':['c8353378'],'Hakikat Ilmu Kimia':['6ef1a686'],
'Konsep Ketenagakerjaan':['ea8bc1a0','84d9fde6'],'Ekonomi_Simulasi':['1f262a79'],'Operasi Perkalian dan Pembagian Fungsi':['1dceed74'],'Operasi Penjumlahan dan Pengurangan':['1dceed74'],
'Fungsi dan Komposisi':['a27397fb'],'Anuitas':['98e52f6a'],'Quantifying Nouns':['04f57d72'],'How much is it':['4ab40b59'],'5 SD_B.Inggris_Simulasi':['f5493b30'],
'Kelainan Organ Gerak':['fabc35c0'],'Sistem Organ Gerak Manusia':['f2da5d11'],'5SD_Matematika_KPK':['e18fa6b4'],'Bilangan Cacah Sampai':['3b334b3a'],
'Kerapatan':['48d6b94b'],'Klasifikasi Materi':['93e8bebf'],'Sifat Materi & Model':['8ad0d0cb'],'IPA_Pengayaan Terpadu':['5233d197'],'Mengenal Bilangan Rasional':['d4f65bba'],
'Sifat Operasi dan Urutan':['c7a805aa'],'Pengayaan Bilangan Bulat, KPK':['298bb035'],'Bilangan Akar':['077887c2'],'Peluang (2)':['9e4081a6'],
'Makna Ungkapan':['e15f25d7'],'Amanat, Tokoh':['af4c7c6c'],'Ide Pokok':['af4c7c6c'],'Inferensi Kejadian':['af4c7c6c'],'Perubahan Sederhana':['bc6c33c7'],
'Struktur dan Jenis Teks':['27ab61ec'],'Kosakata & Istilah':['f886b8bf'],'Menilai Relevansi':['a316a657'],'Reporting Verbs':['9a55ffe5'],'Gerund':['0dbef957'],
'Where Do Plants':['15b848df'],'Make a Food Chain':['fb135b2e'],'Medicine Safety':['a9e8b68f'],'Different Habitats':['a45048b5'],'Rounding Numbers':['390c2f6d'],'Compares and Order':['fd10ca7e'],'TO TKA 5':['5bd92069']}
full={x['id'][:8]:x['id'] for x in g}
ada={(t['question_bank_item_id'],t['group_id']) for t in get('question_curriculum_tags?select=question_bank_item_id,group_id')}
tag=[];tanpa=set();terpakai=set()
for x in m:
    ks=[k for k in P if k in x['judul']]
    if len(ks)!=1 and not (len(ks)>1 and False):
        # pilih kunci terpanjang bila lebih dari satu cocok
        ks=sorted(ks,key=len,reverse=True)[:1]
    if not ks: tanpa.add(x['judul']);continue
    terpakai.add(ks[0])
    for p in P[ks[0]]:
        if (x['bank'],full[p]) not in ada: tag.append({'question_bank_item_id':x['bank'],'group_id':full[p]})
print('tag baru',len(tag),'| kunci tak terpakai',set(P)-terpakai)
print('TANPA TOPIK:');[print('  ',t) for t in sorted(tanpa)]
import sys
if '--tulis' in sys.argv:
    for i in range(0,len(tag),200):
        r=urllib.request.Request(U+'/rest/v1/question_curriculum_tags',data=json.dumps(tag[i:i+200]).encode(),headers={**H,'Content-Type':'application/json','Prefer':'resolution=ignore-duplicates'},method='POST')
        urllib.request.urlopen(r).read()
    print('ditulis')
