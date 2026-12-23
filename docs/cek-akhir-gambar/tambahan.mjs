import fs from 'node:fs'
const F='font-family="Arial, Helvetica, sans-serif"'
const svg=(W,H,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>`
const txt=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" ${F} font-size="${o.s||14}" ${o.b?'font-weight="bold"':''} fill="${o.c||'#222'}">${t}</text>`
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
export function tabel(rows){ // rows: array of arrays
  const fs_=17, cw=rows[0].map((_,c)=>Math.max(...rows.map(r=>(r[c]||'').length))*fs_*0.56+36)
  const W=cw.reduce((a,b)=>a+b,0)+4, rh=36, H=rows.length*rh+4
  let b=''; let y=2
  rows.forEach((r,ri)=>{ let x=2
    r.forEach((cell,ci)=>{ const head=ri===0
      b+=`<rect x="${x}" y="${y}" width="${cw[ci]}" height="${rh}" fill="${head?'#1f5f7a':(ri%2?'#f3f8fb':'#e3eff5')}" stroke="#9db8c6" stroke-width="1"/>`
      b+=txt(ci===0?x+14:x+cw[ci]/2,y+rh/2+6,esc(cell),{a:ci===0?'start':'middle',s:fs_,b:head,c:head?'#fff':'#1d2b33'}); x+=cw[ci] })
    y+=rh })
  return svg(Math.ceil(W)+0,H,b) }
export function wadah(judul,items,kap,tipe){ // items [nama,ml]
  const W=Math.max(420,items.length*130+40),H=300; let b=txt(20,24,judul,{a:'start',s:14,b:true})
  items.forEach(([n,ml],i)=>{ const cx=70+i*120, top=60, hh=190, w=56, bot=top+hh
    const t=tipe==='botol'
    const body=t?`<path d="M${cx-w/2} ${top+50} L${cx-w/2} ${bot} L${cx+w/2} ${bot} L${cx+w/2} ${top+50} Q${cx+w/2} ${top+35} ${cx+12} ${top+30} L${cx+12} ${top} L${cx-12} ${top} L${cx-12} ${top+30} Q${cx-w/2} ${top+35} ${cx-w/2} ${top+50} Z"/>`:`<path d="M${cx-w/2-6} ${top} L${cx-w/2+4} ${bot} L${cx+w/2-4} ${bot} L${cx+w/2+6} ${top} Z"/>`
    const lvTop=bot-(ml/kap)*(t?140:hh) 
    b+=`<clipPath id="c${i}">${body.replace('<path','<path')}</clipPath>`
    b+=`<rect x="${cx-w/2-8}" y="${lvTop}" width="${w+16}" height="${bot-lvTop}" fill="#6db7e8" clip-path="url(#c${i})"/>`
    b+=body.replace('<path','<path fill="none" stroke="#33546b" stroke-width="3"')
    b+=txt(cx,bot+22,n,{s:16,b:true})+txt(cx,bot+42,ml+' ml',{s:13}) })
  return svg(W,H,b) }
export function segitiga(){ const s=44, h=s*Math.sqrt(3)/2, ox=60, oy=150; let b=txt(20,24,'Hiasan dinding Sinta',{a:'start',s:14,b:true})
  const tri=(pts,f)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${f}" stroke="#7a3e10" stroke-width="2" stroke-linejoin="round"/>`
  // strip tengah: 7 segitiga selang-seling, mulai U di kiri bawah
  const base=oy; for(let i=0;i<7;i++){ const x0=ox+i*s/2; if(i%2===0) b+=tri([[x0,base],[x0+s,base],[x0+s/2,base-h]],'#ffe3b3'); else b+=tri([[x0,base-h],[x0+s,base-h],[x0+s/2,base]],'#cfe8ff') }
  // atas: 2 segitiga menghadap atas di atas sisi atas (sisi atas = alas segitiga terbalik: x0 = ox + (i)*s/2 for odd i)
  for(const i of [1,3]){ const x0=ox+i*s/2; b+=tri([[x0,base-h],[x0+s,base-h],[x0+s/2,base-2*h]],'#d9f0d2') }
  // bawah: 2 segitiga menghadap bawah di bawah sisi bawah (sisi bawah = alas segitiga tegak: i even)
  for(const i of [2,4]){ const x0=ox+i*s/2; b+=tri([[x0,base],[x0+s,base],[x0+s/2,base+h]],'#ffd9d9') }
  return svg(ox+3*s+s+60,base+h+30,b) }
const out={}
out['seg-c1-21']=segitiga()
out['c1-17']=wadah('Botol dan banyak air di dalamnya',[['P',620],['Q',580],['R',650],['S',605]],700,'botol')
out['c2-17']=wadah('Gelas dan banyak sirup di dalamnya',[['K',375],['L',340],['M',390],['N',355]],400,'gelas')
for(const [k,v] of Object.entries(out)) fs.writeFileSync(k+'.svg',v)
