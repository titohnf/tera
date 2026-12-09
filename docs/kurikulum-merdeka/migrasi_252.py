import sys;sys.path.insert(0,'docs/kurikulum-merdeka')
from migrasi_lib import tulis_multi
from atp_inti import A
F={1:'A',2:'A',3:'B',4:'B',5:'C',6:'C',7:'D',8:'D',9:'D',10:'E',11:'F',12:'F'}
def cp_bin(t):
    if t.startswith('Teks '):
        n=t[5:]; return f'Siswa dapat mengidentifikasi struktur, isi, dan kaidah kebahasaan teks {n[0].lower()+n[1:]}, serta menulis dan menyajikannya sesuai tujuan dan konteks.'
    return f'Siswa dapat memahami dan menerapkan {t[0].lower()+t[1:]} dalam menyimak, membaca, berbicara, dan menulis sesuai konteks.'
def cp_ing(t): return f'Siswa dapat memahami dan merespons teks tentang "{t}", serta mengomunikasikan gagasan secara lisan dan tulis dengan unsur kebahasaan yang tepat.'
def baris(m,sel,fn):
    r=[]
    for k,s in sel:
        for t in [x.strip() for x in A[m][(k,s)].split(';')]: r.append((k,s,f'Fase {F[k]} - Semester {s}',t,fn(t)))
    return r
bin_=baris('Bahasa Indonesia',[(2,2),(6,2),(9,2),(12,2)],cp_bin)
ing=baris('Bahasa Inggris',[(5,2),(11,2)],cp_ing)
for k,s,L in [(1,1,['Greetings and introducing myself','Colors and numbers 1-10','Classroom objects']),(1,2,['Family members','Animals','Parts of the body']),(2,2,['Fruits and food','Days of the week','Simple commands'])]:
    for t in L: ing.append((k,s,f'Fase A - Semester {s}',t,cp_ing(t)))
tulis_multi('supabase/migrations/252_topik_bin_bing_lengkapi.sql','Melengkapi Bahasa Indonesia (2.2, 6.2, 9.2, 12.2) dan Bahasa Inggris (1.1, 1.2, 2.2, 5.2, 11.2), 9 Des 2026',{'Bahasa Indonesia':bin_,'Bahasa Inggris':ing},sort0=500)
print(len(bin_),len(ing))
