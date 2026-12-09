import json,urllib.request,collections,re,sys
sys.path.insert(0,'docs/kurikulum-merdeka')
from cp_fase import R,F
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.utils import get_column_letter
env=dict(l.strip().split('=',1) for l in open('.env.local') if '=' in l and not l.startswith('#'))
U=env['NEXT_PUBLIC_SUPABASE_URL'].strip('"');K=env['SUPABASE_SERVICE_ROLE_KEY'].strip('"');H={'apikey':K,'Authorization':'Bearer '+K}
def get(p):
    out=[];o=0
    while True:
        b=json.loads(urllib.request.urlopen(urllib.request.Request(U+'/rest/v1/'+p+f'&limit=1000&offset={o}',headers=H)).read());out+=b;o+=1000
        if len(b)<1000:return out
sub={s['id']:s['name'] for s in get('subjects?select=id,name')}
g=[x for x in get('curriculum_topic_groups?select=id,subject_id,grade_level,semester,theme,topic') if x['topic']]
res=get('curriculum_resources?select=group_id,kind,readable_at')
mat=collections.Counter(r['group_id'] for r in res if r['kind']=='materi' and r['readable_at'])
items={b['id']:b for b in get('question_bank_items?select=id,type&status_verifikasi=eq.aktif')}
tg=collections.Counter(t['group_id'] for t in get('question_curriculum_tags?select=question_bank_item_id,group_id') if t['question_bank_item_id'] in items and items[t['question_bank_item_id']]['type'] not in('essay','upload_file'))
meta=re.compile(r'evaluasi|persiapan|simulasi|asesmen|review|ujian|diagnostik|pembahasan|remedial|mental math|latihan soal intensif|try ?out',re.I)
def kls(s):
    m=re.search(r'\d+',s or ''); return int(m.group()) if m else 0
wb=Workbook()
def sheet(ws,head,rows,widths):
    ws.append(head)
    for c in ws[1]: c.font=Font(bold=True,color='FFFFFF'); c.fill=PatternFill('solid',fgColor='1F4E78'); c.alignment=Alignment(wrap_text=True,vertical='top')
    for r in rows: ws.append(r)
    for i,w in enumerate(widths,1): ws.column_dimensions[get_column_letter(i)].width=w
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment=Alignment(wrap_text=True,vertical='top')
    ws.freeze_panes='A2'; ws.auto_filter.ref=ws.dimensions
# 1 Baca-saya
ws=wb.active; ws.title='Baca saya'
for l in ['Peta kurikulum Merdeka untuk menu Belajar Tera (DRAF, disusun 9 Des 2026)','',
 'STATUS: tab "CP Resmi 046-2025" = kutipan LANGSUNG dari PDF resmi Kepka BSKAP 046/H/KR/2025 (diunduh dari kurikulum.kemendikdasmen.go.id), BELUM memuat perubahan Kepka BKPDM 020/2026 (PDF pindaian, butuh OCR). Tab "CP per Fase" = versi lama buatan Claude, JANGAN dipakai; BELUM DIVERIFIKASI. Disusun Claude dari pengetahuan umum Kurikulum Merdeka; situs resmi kurikulum.kemdikbud.go.id/kemendikdasmen.go.id tidak bisa dibaca dari komputer ini (daftar CP dimuat lewat JavaScript). Mohon cocokkan dengan Keputusan Kepala BSKAP 046/H/KR/2025 (atau 032/H/KR/2024) sebelum dijadikan topik di Tera.',
 'CATATAN PENTING: CP resmi dirumuskan PER FASE (A=kelas 1-2, B=3-4, C=5-6, D=7-9, E=10, F=11-12), bukan per kelas atau semester. Pembagian tema/topik per kelas-semester adalah Alur Tujuan Pembelajaran (ATP) yang disusun sekolah/penerbit, jadi tidak ada satu versi resmi.',
 '','Tab:','- CP per Fase: ringkasan CP per mapel, fase, elemen (perlu verifikasi).','- Matriks Mapel-Kelas: mapel apa yang semestinya ada di tiap kelas, dibanding isi Tera sekarang (jumlah topik inti / bermateri / bersoal >=5).','- Topik di Tera: semua topik yang sudah ada di Tera sekarang beserta semester, tema, dan jumlah materi/soal.','- Usulan ATP: usulan Tera (BUKAN resmi; tidak ada ATP nasional) untuk 20 mapel (Agama ditunda karena CP berubah lewat Kepka 020/2026), disusun dari CP resmi per fase.']: ws.append([l])
ws.column_dimensions['A'].width=140
for r in ws.iter_rows():
    for c in r: c.alignment=Alignment(wrap_text=True,vertical='top')
# 2 CP per fase
res=json.load(open('docs/kurikulum-merdeka/resmi/cp-umum-046-2025.json'))
pil=json.load(open('docs/kurikulum-merdeka/resmi/cp-pilihan-fase-f-046-2025.json'))
rr=[[m,f,ks,e,t[:32000],'Resmi 046/H/KR/2025 (sebelum perubahan 020/2026)'] for m,f,ks,e,t in res]
rr+=[[x['mapel'],'F','Kelas XI-XII SMA/MA','(seluruh elemen)',x['teks'][:32000],'Resmi 046/H/KR/2025; potongan otomatis, cek bila terpotong'] for x in pil]
sheet(wb.create_sheet('CP Resmi 046-2025'),['Mapel','Fase','Kelas','Elemen','Teks CP (kutipan resmi)','Sumber'],rr,[28,7,28,16,120,34])
sheet(wb.create_sheet('CP lama (jangan pakai)'),['Mapel','Fase','Kelas','Elemen','Ringkasan CP (parafrase)','Status'],[[m,f,k,e,c,'PERLU VERIFIKASI'] for m,f,k,e,c in R],[22,7,9,34,110,18])
# 3 matriks
SD=[1,2,3,4,5,6];SMP=[7,8,9]
exp={}
for k in range(1,7):
    for m in ['Matematika','Bahasa Indonesia','Pendidikan Pancasila','Pendidikan Agama Islam','PJOK','Seni Budaya']: exp[(m,k)]=1
    if k>=3 or k>=1: exp[('IPAS',k)]=1
    exp[('Bahasa Inggris',k)]=1
for k in SMP:
    for m in ['Matematika','Bahasa Indonesia','Bahasa Inggris','IPA','IPS','Pendidikan Pancasila','Pendidikan Agama Islam','PJOK','Informatika','Seni Budaya']: exp[(m,k)]=1
for k in (10,11,12):
    for m in ['Matematika','Bahasa Indonesia','Bahasa Inggris','Pendidikan Pancasila','Pendidikan Agama Islam','PJOK','Sejarah','Informatika','Seni Budaya']: exp[(m,k)]=1
    for m in ['Fisika','Kimia','Biologi','Ekonomi','Geografi','Sosiologi']: exp[(m,k)]=1
for k in (11,12): exp[('Matematika Lanjut',k)]=1
tera=collections.defaultdict(lambda:[0,0,0])
for x in g:
    if meta.search((x['theme'] or '')+x['topic']): continue
    k=kls(x['grade_level']); m=sub[x['subject_id']]
    if m=='Math': m='Matematika'; 
    if m=='Science': m='IPA'
    t=tera[(m,k)]; t[0]+=1; t[1]+=mat[x['id']]>0; t[2]+=tg[x['id']]>=5
mapels=['Matematika','Bahasa Indonesia','Bahasa Inggris','IPAS','IPA','IPS','Pendidikan Pancasila','Pendidikan Agama Islam','PJOK','Informatika','Seni Budaya','Fisika','Kimia','Biologi','Ekonomi','Geografi','Sejarah','Sosiologi','Matematika Lanjut']
rows=[]
for m in mapels:
    row=[m]
    for k in range(1,13):
        e=exp.get((m,k)) or (m=='IPAS' and k<=6) 
        t=tera.get((m,k))
        if not e and not t: row.append('')
        elif not t: row.append('BELUM ADA')
        else: row.append(f"{t[0]} topik | materi {t[1]} | soal {t[2]}")
    rows.append(row)
sheet(wb.create_sheet('Matriks Mapel-Kelas'),['Mapel']+[f'Kelas {k}' for k in range(1,13)],rows,[20]+[18]*12)
ws=wb['Matriks Mapel-Kelas']
for row in ws.iter_rows(min_row=2,min_col=2):
    for c in row:
        if c.value=='BELUM ADA': c.fill=PatternFill('solid',fgColor='F8CBAD')
        elif c.value:
            t,m,s=map(int,re.findall(r'\d+',c.value))
            c.fill=PatternFill('solid',fgColor='C6E0B4' if m==t and s==t else 'FFE699')
# 4 topik di tera
rows=[]
for x in sorted(g,key=lambda x:(sub[x['subject_id']],kls(x['grade_level']),x['semester'] or 0,x['theme'] or '',x['topic'])):
    rows.append([sub[x['subject_id']],x['grade_level'],x['semester'],x['theme'],x['topic'],'meta/evaluasi' if meta.search((x['theme'] or '')+x['topic']) else 'inti',mat[x['id']],tg[x['id']]])
sheet(wb.create_sheet('Topik di Tera'),['Mapel','Kelas','Semester','Tema','Topik','Jenis','Materi (siap baca)','Soal aktif'],rows,[20,12,9,38,70,12,12,10])
bd=json.load(open('docs/kurikulum-merdeka/banding-cp.json'))
sheet(wb.create_sheet('Banding CP Resmi'),['Mapel','Fase','Kelas yang ada di Tera','Butir CP resmi (046/H/KR/2025)','Jml topik Tera cocok','Contoh topik Tera','Status (perkiraan kata kunci)'],bd,[20,6,14,60,12,70,30])
wsb=wb['Banding CP Resmi']
for row in wsb.iter_rows(min_row=2):
    v=row[6].value or ''
    row[6].fill=PatternFill('solid',fgColor='C6E0B4' if v=='ADA' else 'FFE699' if v=='SEBAGIAN' else 'F8CBAD')
import difflib
from atp_inti import A as ATP, FASE
from atp_lain import A as ATP2
ATP={**ATP,**ATP2}
tk={}
for r in rows: tk.setdefault((r[0],kls(r[1])),[]).append(r[4])
ar=[]
for m,d in ATP.items():
    for (k,sm),txt in sorted(d.items()):
        for t in [x.strip() for x in txt.split(';')]:
            cand=tk.get((m,k),[]); best=difflib.get_close_matches(t,cand,1,0.45)
            ar.append([m,k,sm,FASE[k],t,best[0] if best else '(belum ada di Tera)','USULAN Tera, bukan resmi'])
sheet(wb.create_sheet('Usulan ATP'),['Mapel','Kelas','Semester','Fase CP resmi','Topik usulan','Padanan di Tera (perkiraan)','Status'],ar,[20,7,9,10,60,60,24])
print('atp',len(ar),sum(1 for r in ar if r[5].startswith('(belum')))
wb.save('docs/kurikulum-merdeka/peta-kurikulum-merdeka.xlsx'); print('ok',len(rows))
