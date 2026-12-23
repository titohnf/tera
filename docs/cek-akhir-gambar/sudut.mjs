import fs from 'node:fs'
const F='font-family="Arial, Helvetica, sans-serif"'
const rad=d=>d*Math.PI/180
function kipas(ang,label,warna){ // kipas lipat: pangkal di bawah, tepi simetris
  const cx=210, cy=250, R=190, a1=90+ang/2, a2=90-ang/2
  const P=a=>[cx+R*Math.cos(rad(a)),cy-R*Math.sin(rad(a))]
  const [x1,y1]=P(a1),[x2,y2]=P(a2)
  let b=`<path d="M${cx} ${cy} L${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2} Z" fill="${warna}" stroke="#7a3e10" stroke-width="3" stroke-linejoin="round"/>`
  const n=Math.max(4,Math.round(ang/8))
  for(let i=1;i<n;i++){const [x,y]=P(a1-(a1-a2)*i/n); b+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#7a3e10" stroke-width="1.5" opacity=".6"/>`}
  b+=`<circle cx="${cx}" cy="${cy}" r="7" fill="#7a3e10"/>`
  const r2=60,[ax,ay]=[cx+r2*Math.cos(rad(a1)),cy-r2*Math.sin(rad(a1))],[bx,by]=[cx+r2*Math.cos(rad(a2)),cy-r2*Math.sin(rad(a2))]
  b+=`<path d="M${ax} ${ay} A${r2} ${r2} 0 0 1 ${bx} ${by}" fill="none" stroke="#c0392b" stroke-width="3"/>`
  b+=`<text x="${cx}" y="${cy-r2-8}" text-anchor="middle" ${F} font-size="20" font-weight="bold" fill="#c0392b">${label}</text>`
  return b }
function jangka(ang,label){
  const cx=210, top=60, L=210, a1=270-ang/2-0, 
  P=a=>[cx+L*Math.cos(rad(a)),top-(-L*Math.sin(rad(a)))*0]
  // engsel di atas; kaki ke bawah
  const x1=cx-L*Math.sin(rad(ang/2)), y1=top+L*Math.cos(rad(ang/2)), x2=cx+L*Math.sin(rad(ang/2)), y2=y1
  let b=`<line x1="${cx}" y1="${top}" x2="${x1}" y2="${y1}" stroke="#444" stroke-width="7" stroke-linecap="round"/><line x1="${cx}" y1="${top}" x2="${x2}" y2="${y2}" stroke="#444" stroke-width="7" stroke-linecap="round"/>`
  b+=`<circle cx="${cx}" cy="${top}" r="11" fill="#999" stroke="#444" stroke-width="3"/><rect x="${cx-5}" y="${top-34}" width="10" height="26" fill="#999" stroke="#444" stroke-width="2"/>`
  b+=`<circle cx="${x2}" cy="${y2+6}" r="4" fill="#c0392b"/>`
  const r=70,ax=cx-r*Math.sin(rad(ang/2)),ay=top+r*Math.cos(rad(ang/2)),bx=cx+r*Math.sin(rad(ang/2))
  b+=`<path d="M${ax} ${ay} A${r} ${r} 0 0 0 ${bx} ${ay}" fill="none" stroke="#c0392b" stroke-width="3"/>`
  b+=`<text x="${cx}" y="${top+r+26}" text-anchor="middle" ${F} font-size="20" font-weight="bold" fill="#c0392b">${label}</text>`
  return b }
const S=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${b}</svg>`
fs.writeFileSync('c1-25.svg',S(420,280,kipas(40,'40°','#ffe3b3')+`<text x="210" y="272" text-anchor="middle" ${F} font-size="16">Kipas Rina</text>`))
fs.writeFileSync('c2-25.svg',S(420,300,jangka(55,'55°')+`<text x="210" y="290" text-anchor="middle" ${F} font-size="16">Jangka Nadia</text>`))
