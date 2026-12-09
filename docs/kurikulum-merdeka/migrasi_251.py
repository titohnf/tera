import sys,json,re
sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis_multi
cp=json.load(open('docs/kurikulum-merdeka/resmi/cp-umum-046-2025.json'))
FASE={1:'A',2:'A',3:'B',4:'B',5:'C',6:'C',7:'D',8:'D',9:'D',10:'E',11:'F',12:'F'}
R={ # nama mapel di DB: (awalan nama di CP, [nama unsur berurutan])
'Pendidikan Agama Kristen':('Pendidikan Agama Kristen',['Allah Berkarya','Manusia dan Nilai-nilai Kristiani','Gereja dan Masyarakat Majemuk','Alam dan Lingkungan Hidup']),
'Pendidikan Agama Katolik':('Pendidikan Agama Katolik',['Pribadi Peserta Didik','Yesus Kristus','Gereja','Masyarakat']),
'Pendidikan Agama Hindu':('Pendidikan Agama Hindu',['Kitab Suci Weda','Sraddha dan Bhakti','Susila','Acara','Sejarah Agama Hindu']),
'Pendidikan Agama Buddha':('Pendidikan Agama Buddha',['Sejarah','Ritual','Etika']),
'Pendidikan Agama Khonghucu':('Pendidikan Agama Khonghucu',['Sejarah Suci','Kitab Suci','Keimanan','Tata Ibadah','Perilaku Junzi']),
}
def teks(awal,f,i):
    # fase F Kristen terkontaminasi teks Islam pada berkas ekstraksi -> pakai fase E; fase lain yang tak ada -> fase terakhir yang ada
    for ff in ['ABCDEF'[:'ABCDEF'.index(f)+1][::-1]]:
        for g in ff:
            rr=[r for r in cp if r[0].startswith(awal) and r[1]==g and r[3]==f"{'ABCDEF'.index(g)+1}.{i+1}"]
            if rr and not (awal.endswith('Kristen') and g=='F'): return re.sub(r'\s+',' ',rr[0][4]).strip()
    return None
out={}; subj=[]
for nama,(awal,un) in R.items():
    rows=[]
    n=len(un); h=(n+1)//2
    for k in range(1,13):
        f=FASE[k]
        for s,idx in ((1,range(0,h)),(2,range(h,n))):
            for i in idx:
                t=teks(awal,f,i)
                if t is None: continue
                rows.append((k,s,f'Fase {f} - Semester {s}',un[i],t))
    out[nama]=rows; print(nama,len(rows))
    subj.append(nama)
tulis_multi('supabase/migrations/251_topik_agama_lain.sql','Pendidikan Agama Kristen, Katolik, Hindu, Buddha, Khonghucu kelas 1-12 dari CP resmi (tingkat unsur), 9 Des 2026',out)
# sisipkan pembuatan mapel di awal
p='supabase/migrations/251_topik_agama_lain.sql'
body=open(p).read()
ins=["do $$","begin"]
for nama in subj:
    ins.append(f"  if not exists (select 1 from subjects where name = '{nama}') then\n    insert into subjects (name, description, level, curriculum) values ('{nama}', 'Pendidikan Agama dan Budi Pekerti (CP resmi 046/H/KR/2025)', array['SD','SMP','SMA'], array['Kurikulum Merdeka']);\n  end if;")
ins.append("end $$;\n")
i=body.index('do $$')
open(p,'w').write(body[:i]+'\n'.join(ins)+'\n'+body[i:])
