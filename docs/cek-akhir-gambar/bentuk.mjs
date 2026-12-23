import fs from 'node:fs'
const F='font-family="Arial, Helvetica, sans-serif"'
const svg=(W,H,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>`
const txt=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" ${F} font-size="${o.s||14}" ${o.b?'font-weight="bold"':''} fill="${o.c||'#222'}">${t}</text>`
const poly=(pts,o={})=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${o.fill||'#ffe9bd'}" stroke="${o.stroke||'#8a4b13'}" stroke-width="${o.w||3}" stroke-linejoin="round"/>`
const line=(a,b,o={})=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${o.c||'#8a4b13'}" stroke-width="${o.w||2}" ${o.d?`stroke-dasharray="${o.d}"`:''}/>`
const grid=(x0,y0,w,h,u)=>{let s='';for(let x=0;x<=w;x+=u)s+=line([x0+x,y0],[x0+x,y0+h],{c:'#d0d0d0',w:1});for(let y=0;y<=h;y+=u)s+=line([x0,y0+y],[x0+w,y0+y],{c:'#d0d0d0',w:1});return s}
const out={}
// ---- kue C1 no.1
{ const u=11, rect=(x,y,w,h,f='#f6d9a0')=>`<rect x="${x}" y="${y}" width="${w*u}" height="${h*u}" fill="${f}" stroke="#8a4b13" stroke-width="2"/>`
  const lab=(x,y,t)=>txt(x,y,t,{s:13,b:true}); let b=''
  b+=txt(20,28,'Potongan kue',{a:'start',s:14,b:true})+rect(20,38,5,3,'#f2b66b')+txt(20+5*u/2,38+3*u/2+5,'5 × 3 cm',{s:11})+txt(20+5*u+10,38+3*u/2+5,'= 1/4 kue utuh',{a:'start',s:13})
  // kue1 15x3 3 pieces
  b+=txt(20,108,'Kue 1 (15 × 3 cm)',{a:'start',s:13,b:true})+rect(20,114,15,3); for(const k of[5,10]) b+=line([20+k*u,114],[20+k*u,114+3*u],{w:2})
  b+=txt(300,108,'Kue 2 (10 × 6 cm)',{a:'start',s:13,b:true})+rect(300,114,10,6); b+=line([300+5*u,114],[300+5*u,114+6*u])+line([300,114+3*u],[300+10*u,114+3*u])
  b+=txt(20,208,'Kue 3 (10 × 6 cm)',{a:'start',s:13,b:true})+rect(20,214,10,6)+line([20+5*u,214],[20+5*u,214+6*u])+line([20,214+3*u],[20+5*u,214+3*u])+line([20+5*u,214+2*u],[20+10*u,214+2*u])
  b+=txt(300,208,'Kue 4 (20 × 3 cm)',{a:'start',s:13,b:true})+rect(300,214,20,3); for(const k of[5,10,15]) b+=line([300+k*u,214],[300+k*u,214+3*u])
  out['c1-1']=svg(540,300,b)
  // C2 no.1 lahan (1 petak = 2x2 m)
  const v=14, r2=(x,y,w,h,f='#c9e7b0')=>`<rect x="${x}" y="${y}" width="${w*v}" height="${h*v}" fill="${f}" stroke="#2f6b1f" stroke-width="2"/>`
  let c=''
  c+=txt(20,26,'Satu petak: persegi sisi 2 m = 1/8 lahan utuh',{a:'start',s:14,b:true})
  c+=r2(20,52,2,2,'#7fc15a')+txt(20+v+0,52+2*v+16,'2 m × 2 m',{s:11})
  c+=txt(20,110,'Lahan 1 (6 m × 4 m)',{a:'start',s:13,b:true}); c+=r2(20,118,6,4,'#c9e7b0'); for(let i=2;i<6;i+=2) c+=line([20+i*v,118],[20+i*v,118+4*v],{c:'#2f6b1f'}); c+=line([20,118+2*v],[20+6*v,118+2*v],{c:'#2f6b1f'})
  c+=txt(260,110,'Lahan 2 (8 m × 4 m)',{a:'start',s:13,b:true}); c+=r2(260,118,8,4); for(let i=2;i<8;i+=2) c+=line([260+i*v,118],[260+i*v,118+4*v],{c:'#2f6b1f'}); c+=line([260,118+2*v],[260+8*v,118+2*v],{c:'#2f6b1f'})
  c+=txt(20,230,'Lahan 3 (8 m × 4 m)',{a:'start',s:13,b:true}); c+=r2(20,238,8,4); c+=line([20+2*v,238],[20+2*v,238+2*v],{c:'#2f6b1f'})+line([20+4*v,238],[20+4*v,238+2*v],{c:'#2f6b1f'})+line([20,238+2*v],[20+8*v,238+2*v],{c:'#2f6b1f'})+line([20+4*v,238+2*v],[20+4*v,238+4*v],{c:'#2f6b1f'})
  // lahan3: top row 4 persegi (2m) ; bottom row 2 persegi panjang 4x2
  c+=line([20+6*v,238],[20+6*v,238+2*v],{c:'#2f6b1f'})
  out['c2-1']=svg(540,330,c) }
// ---- huruf F (C1 13) dan T (C2 13)
{ const u=26
  const F_=[[0,0],[6,0],[6,2],[2,2],[2,4],[5,4],[5,6],[2,6],[2,10],[0,10]].map(([x,y])=>[40+x*u,30+y*u])
  out['c1-13']=svg(240,330,poly(F_,{fill:'#d7ecff',stroke:'#1f4f82'})+txt(120,320,'Papan nama',{s:13}))
  const T_=[[0,0],[8,0],[8,2],[5,2],[5,8],[3,8],[3,2],[0,2]].map(([x,y])=>[30+x*u,30+y*u])
  out['c2-13']=svg(250,290,poly(T_,{fill:'#e6e6e6',stroke:'#444'})+txt(125,280,'Gantungan kunci',{s:13})) }
// ---- Kevin C1 14
{ const u=34, X=x=>120+x*u, Y=y=>110+y*u, P=(a)=>a.map(([x,y])=>[X(x),Y(y)])
  let b=grid(0,0,13*u,10*u,u).replace(/x1="(\d+)"/g,m=>m) 
  b=grid(40,10,420,360,u)
  const sq=P([[0,0],[4,0],[4,4],[0,4]]), tr=P([[0,0],[4,0],[2,-3]]), tp=P([[0,0],[0,4],[-3,3],[-3,1]]), tr2=P([[4,0],[4,4],[7,2]])
  b+=poly(sq,{fill:'#ffe9bd'})+poly(tr,{fill:'#d9f0d2',stroke:'#2f6b1f'})+poly(tp,{fill:'#e3dcf7',stroke:'#4a3a8c'})+poly(tr2,{fill:'#ffd9d9',stroke:'#9b2c2c'})
  b+=txt(X(2),Y(2)+5,'A',{s:20,b:true})+txt(X(2),Y(-1)+6,'B',{s:20,b:true})+txt(X(-1.4),Y(2)+6,'C',{s:20,b:true})+txt(X(4.9),Y(2)+6,'D',{s:20,b:true})
  out['c1-14']=svg(500,400,b) }
// ---- segi lima rumah C2 20 dan segi enam C1 20
{ const k=14
  let b=''; const bw=24,k1=k
  const P=[[0,0],[24,0],[24,-6],[19,-6-Math.sqrt(81-25)],[5,-6-Math.sqrt(81-25)],[0,-6]].map(([x,y])=>[50+x*k1,230+y*k1*-1*-1])
  // y arah ke atas -> ubah: pakai y layar = 230 + y*k (y negatif = naik)
  b+=poly(P)+txt(50+12*k1,230+24,'24 cm',{b:true})+txt(50+12*k1,230-6*k1-Math.sqrt(56)*k1-8,'14 cm',{b:true})+txt(50-30,230-3*k1,'6 cm',{b:true})+txt(50+24*k1+30,230-3*k1,'6 cm',{b:true})+txt(50+2.5*k1-26,230-6*k1-Math.sqrt(56)*k1/2,'9 cm',{b:true})+txt(50+21.5*k1+26,230-6*k1-Math.sqrt(56)*k1/2,'9 cm',{b:true})
  out['c1-20']=svg(440,290,b)
  const h=Math.sqrt(121-81), kk=17
  const Q=[[0,0],[18,0],[18,-7],[9,-7-h],[0,-7]].map(([x,y])=>[50+x*kk,250+y*kk])
  out['c2-20']=svg(410,310,poly(Q)+txt(50+9*kk,250+24,'18 cm',{b:true})+txt(50-30,250-3.5*kk,'7 cm',{b:true})+txt(50+18*kk+30,250-3.5*kk,'7 cm',{b:true})+txt(50+2.5*kk-18,250-7*kk-h*kk/2-8,'11 cm',{b:true})+txt(50+15.5*kk+18,250-7*kk-h*kk/2-8,'11 cm',{b:true})) }
// ---- lukisan / poster
function karya(key,judul,nama,list,sc,lab){ let x=20,b=txt(20,26,judul,{a:'start',s:14,b:true}); const base=40; let maxh=0
  for(const [n,w,h] of list) maxh=Math.max(maxh,h*sc)
  b+=`<rect x="0" y="${base}" width="900" height="${maxh+70}" fill="#f1ece3"/>`
  for(const [n,w,h] of list){ b+=`<rect x="${x}" y="${base+25}" width="${w*sc}" height="${h*sc}" fill="#b9d6ee" stroke="#6b4a1e" stroke-width="5"/>`+txt(x+w*sc/2,base+25+h*sc/2+6,n,{s:20,b:true})+txt(x+w*sc/2,base+25+h*sc+18,`${nama} ${n}`,{s:12,b:true})+txt(x+w*sc/2,base+25+h*sc+34,`${w} × ${h} cm`,{s:12}); x+=w*sc+22 }
  out[key]=svg(x,base+maxh+90,b) }
karya('c1-22','Lukisan di dinding pameran','Lukisan',[['P',50,50],['Q',70,80],['R',40,60],['S',60,60],['T',30,70]],2.1)
karya('c2-22','Poster yang tersedia','Poster',[['K',45,40],['L',60,50],['M',30,80],['N',70,40],['O',50,50]],2.0)
// ---- tatakan C1 23/24 & alas duduk C2 23/24
function tiga(key,judul,items){ let b=txt(20,26,judul,{a:'start',s:14,b:true}); let x=20
  items.forEach(it=>{ b+=it.draw(x+90,120); b+=txt(x+90,215,it.nama,{s:14,b:true})+txt(x+90,234,it.ket,{s:12})+txt(x+90,252,it.berat,{s:12,b:true}); x+=200 })
  out[key]=svg(x,275,b) }
const lingk=(d)=>(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="${d}" fill="#e6c98f" stroke="#7a5a1e" stroke-width="3"/>`
const rumah=(cx,cy)=>poly([[cx-50,cy+55],[cx+50,cy+55],[cx+50,cy-5],[cx,cy-55],[cx-50,cy-5]],{fill:'#e6c98f',stroke:'#7a5a1e'})
const segiN=(n,r)=>(cx,cy)=>poly(Array.from({length:n},(_,i)=>[cx+r*Math.sin(i*2*Math.PI/n),cy-r*Math.cos(i*2*Math.PI/n)]),{fill:'#e6c98f',stroke:'#7a5a1e'})
tiga('c1-tatakan','Tatakan meja buatan Desa Sukaraja',[{nama:'Jenis 1',ket:'bundar, diameter 30 cm',berat:'Berat 600 gram',draw:lingk(55)},{nama:'Jenis 2',ket:'persegi sisi 40 cm + atap segitiga',berat:'Berat 900 gram',draw:rumah},{nama:'Jenis 3',ket:'6 sisi sama panjang',berat:'Berat 1.400 gram',draw:segiN(6,58)}])
tiga('c2-alas','Alas duduk dari sabut kelapa',[{nama:'Jenis 1',ket:'3 sisi sama panjang, tiap sisi 45 cm',berat:'Berat 700 gram',draw:segiN(3,66)},{nama:'Jenis 2',ket:'8 sisi sama panjang',berat:'Berat 1.100 gram',draw:segiN(8,58)},{nama:'Jenis 3',ket:'bulat, diameter 35 cm',berat:'Berat 500 gram',draw:lingk(55)}])
// ---- kubus isometrik
function kubus(key,judul,rows){ const A=26,B=15,C=30; const nR=rows.length, nC=Math.max(...rows.map(r=>r.length)); const ox=60+(nR)*A+nC*0, oy=150
  const cells=[]; rows.forEach((r,ri)=>r.forEach((h,ci)=>{for(let z=0;z<h;z++) cells.push({ri,ci,z})}))
  cells.sort((a,b)=>(a.ci+a.ri)-(b.ci+b.ri)||a.z-b.z)
  let b=txt(20,24,judul,{a:'start',s:14,b:true}); let minx=1e9,maxx=-1e9,maxy=0
  for(const c of cells){ const sx=ox+(c.ci-c.ri)*A, sy=oy+(c.ci+c.ri)*B-c.z*C
    const N=[sx,sy-C],E=[sx+A,sy-C+B],S=[sx,sy-C+2*B],W=[sx-A,sy-C+B]
    b+=poly([N,E,S,W],{fill:'#f4f4f4',stroke:'#333',w:1.6})+poly([W,S,[S[0],S[1]+C],[W[0],W[1]+C]],{fill:'#c9c9c9',stroke:'#333',w:1.6})+poly([S,E,[E[0],E[1]+C],[S[0],S[1]+C]],{fill:'#8e8e8e',stroke:'#333',w:1.6})
    minx=Math.min(minx,W[0]);maxx=Math.max(maxx,E[0]);maxy=Math.max(maxy,S[1]+C) }
  out[key]=svg(Math.max(maxx+40,300),maxy+30,b) }
kubus('c1-15','Susunan kubus Sinta',[[3,1,2],[2,1,1]])
kubus('c2-15','Tangga kubus Dodi (tampak satu lapis)',[[4,3,2,1]])
// ---- segi enam beraturan C2 14 dan bintang C2 21
{ const R=100,cx=170,cy=130, pt=i=>[cx+R*Math.sin(i*Math.PI/3),cy-R*Math.cos(i*Math.PI/3)]
  const pts=[0,1,2,3,4,5].map(pt); let b=poly(pts,{fill:'#fff1c9'}); const nm=['A','B','C','D','E','F']
  b+=line(pts[1],pts[5],{c:'#c0392b',w:3})+line(pts[2],pts[4],{c:'#c0392b',w:3})
  pts.forEach((p,i)=>{const o=[p[0]+(p[0]-cx)*0.2,p[1]+(p[1]-cy)*0.2+5]; b+=txt(o[0],o[1],nm[i],{s:18,b:true})})
  out['c2-14']=svg(340,270,b)
  const r=70, c2x=170, c2y=150, hx=i=>[c2x+r*Math.sin(i*Math.PI/3),c2y-r*Math.cos(i*Math.PI/3)]
  const H=[0,1,2,3,4,5].map(hx); let s=''
  // 6 segitiga dalam
  for(let i=0;i<6;i++) s+=poly([[c2x,c2y],H[i],H[(i+1)%6]],{fill:'#cfe8ff',stroke:'#1f4f82',w:2})
  // 6 segitiga luar (puncak)
  for(let i=0;i<6;i++){ const a=H[i],b2=H[(i+1)%6]; const m=[(a[0]+b2[0])/2,(a[1]+b2[1])/2]; const out_=[c2x+(m[0]-c2x)*(1+2*Math.sqrt(3)/2*0+1),0]; const mid=[ (a[0]+b2[0])/2,(a[1]+b2[1])/2 ]; const v=[mid[0]-c2x,mid[1]-c2y]; const k=2; const tip=[c2x+v[0]*k,c2y+v[1]*k]; s+=poly([a,b2,tip],{fill:'#ffe3b3',stroke:'#8a4b13',w:2}) }
  out['c2-21']=svg(340,320,s) }
for(const [k,v] of Object.entries(out)) fs.writeFileSync(k+'.svg',v)
console.log(Object.keys(out).join(' '))
