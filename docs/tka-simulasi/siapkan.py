# Ganti @@berkas@@ dengan URL, buang duplikat per prompt, tulis butir-impor-final.json, sesuaikan jumlah di deskripsi.
import json,os,re,sys,urllib.request
slug=sys.argv[1]; d=f'docs/tka-simulasi/paket/{slug}/'
env=dict(l.strip().split('=',1) for l in open('.env.local') if '=' in l and not l.startswith('#')); key=env['SUPABASE_SERVICE_ROLE_KEY'].strip('"')
u=json.load(open(d+'url-gambar.json')); s=open(d+'butir-impor.json').read()
for f,url in u.items(): s=s.replace('@@'+f+'@@',url)
j=json.loads(s); H={'apikey':key,'Authorization':'Bearer '+key}
rows=[];off=0
while True:
    r=urllib.request.Request(env['NEXT_PUBLIC_SUPABASE_URL'].strip('"')+f'/rest/v1/question_bank_items?select=prompt&order=created_at&limit=1000&offset={off}',headers=H)
    b=json.loads(urllib.request.urlopen(r).read()); rows+=b; off+=1000
    if len(b)<1000: break
def strip(t):
    k=re.sub(r'\W+','',re.sub(r'\[gambar:[^\]]*\]','',t).lower())
    return k if len(k)>25 else re.sub(r'\s+','',t)
have={strip(x['prompt']) for x in rows}
dup=[i for i,x in enumerate(j['butir'],1) if strip(x['prompt']) in have]
print('dup (indeks butir)',dup)
j['butir']=[x for i,x in enumerate(j['butir'],1) if i not in dup]
json.dump(j,open(d+'butir-impor-final.json','w'),ensure_ascii=False,indent=1); n=len(j['butir']); print(n,'butir')
p=d+'kunci.json'; k=json.load(open(p)); k['deskripsi']=re.sub(r'\b\d+ soal',f'{n} soal',k['deskripsi']); json.dump(k,open(p,'w'),ensure_ascii=False,indent=1)
