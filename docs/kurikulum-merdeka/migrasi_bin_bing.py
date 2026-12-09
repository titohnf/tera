import sys;sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis
from atp_inti import A
ADA={'Bahasa Indonesia':{2,6,9,12},'Bahasa Inggris':{2,5,11}}  # kelas yang sudah punya topik di Tera: dilewati
def tema(m,k,s): 
    f={1:'A',2:'A',3:'B',4:'B',5:'C',6:'C',7:'D',8:'D',9:'D',10:'E',11:'F',12:'F'}[k]
    return f'Fase {f} - Semester {s}'
def cp_bin(t):
    if t.startswith('Teks '): n=t[5:]; return f'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks {n[0].lower()+n[1:]}, serta menulis dan menyajikannya sesuai tujuan dan konteks.'
    return f'Siswa dapat memahami dan menerapkan {t[0].lower()+t[1:]} dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.'
def cp_ing(t): return f'Siswa dapat memahami dan merespons teks tentang "{t}", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.'
for m,fn,cp,path,judul in (('Bahasa Indonesia',cp_bin,None,'supabase/migrations/243_topik_bahasa_indonesia_atp.sql','Topik Bahasa Indonesia dari Usulan ATP (kelas yang belum ada)'),('Bahasa Inggris',cp_ing,None,'supabase/migrations/244_topik_bahasa_inggris_atp.sql','Topik Bahasa Inggris dari Usulan ATP (kelas yang belum ada)')):
    T=[]
    for (k,s),txt in sorted(A[m].items()):
        if k in ADA[m]: continue
        for t in [x.strip() for x in txt.split(';')]:
            T.append((k,s,tema(m,k,s),t,fn(t)))
    tulis(path,judul+', 9 Des 2026',m,T,200); print(m,len(T))
