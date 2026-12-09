import sys,os,json,urllib.request
sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis_multi
from atp_inti import A as A1
from atp_lain import A as A2
A={**A1,**A2}
env=dict(l.strip().split('=',1) for l in open('.env.local') if '=' in l and not l.startswith('#'))
U=env['NEXT_PUBLIC_SUPABASE_URL'].strip('"');K=env['SUPABASE_SERVICE_ROLE_KEY'].strip('"')
def g(p): return json.loads(urllib.request.urlopen(urllib.request.Request(U+'/rest/v1/'+p,headers={'apikey':K,'Authorization':'Bearer '+K})).read())
sub={s['id']:s['name'] for s in g('subjects?select=id,name')}
ada={(sub[x['subject_id']],int(x['grade_level'].split()[-1]),x['semester']) for x in g('curriculum_topic_groups?select=subject_id,grade_level,semester&limit=5000') if x['subject_id'] and x['grade_level'] and x['grade_level'].split()[-1].isdigit()}
NAMA={'PJOK':'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)'}
def cp(m,t): return f'Siswa dapat memahami dan menerapkan konsep "{t}" pada mata pelajaran {m} sesuai Capaian Pembelajaran fasenya, serta menyelesaikan masalah yang terkait.'
FASE={1:'A',2:'A',3:'B',4:'B',5:'C',6:'C',7:'D',8:'D',9:'D',10:'E',11:'F',12:'F'}
def bangun(daftar):
    out={}
    for m in daftar:
        db=NAMA.get(m,m)
        if db not in set(sub.values()): print('LEWATI mapel tak ada di DB:',m); continue
        rows=[]
        for (k,s),txt in sorted(A[m].items()):
            if (db,k,s) in ada: continue
            for t in [x.strip() for x in txt.split(';')]:
                rows.append((k,s,f'Fase {FASE[k]} - Semester {s}',t,cp(m,t)))
        if rows: out[db]=rows
    return out
G=[('supabase/migrations/246_topik_humaniora_sma_atp.sql','Topik Pancasila, Sejarah, Geografi, Sosiologi, Ekonomi dari Usulan ATP, 9 Des 2026',['Pendidikan Pancasila','Sejarah','Geografi','Sosiologi','Ekonomi']),
('supabase/migrations/247_topik_sains_informatika_atp.sql','Topik IPA, Fisika, Kimia, Biologi, Informatika dari Usulan ATP, 9 Des 2026',['IPA','Fisika','Kimia','Biologi','Informatika']),
('supabase/migrations/248_topik_pjok_seni_atp.sql','Topik PJOK dan Seni Budaya dari Usulan ATP, 9 Des 2026',['PJOK','Seni Budaya'])]
for path,j,ms in G:
    d=bangun(ms); tulis_multi(path,j,d); print(path,{k:len(v) for k,v in d.items()})
