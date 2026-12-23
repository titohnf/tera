import fs from 'node:fs'
const FONT='font-family="Arial, Helvetica, sans-serif"'
export function batang({judul,sumbuX,sumbuY,data,maks,langkah,tanya=null,label=false}){
  const W=680,H=430,L=70,R=20,T=60,B=110
  const pw=W-L-R, ph=H-T-B, n=data.length, bw=Math.min(54,pw/n*0.55), gap=pw/n
  const y=v=>T+ph-(v/maks)*ph
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>`
  s+=`<text x="${W/2}" y="26" text-anchor="middle" ${FONT} font-size="16" font-weight="bold" fill="#222">${judul}</text>`
  for(let v=0;v<=maks;v+=langkah){ s+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="${v===0?'#333':'#c8c8c8'}" stroke-width="${v===0?1.6:1}"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" ${FONT} font-size="12" fill="#333">${v}</text>` }
  s+=`<line x1="${L}" x2="${L}" y1="${T}" y2="${T+ph}" stroke="#333" stroke-width="1.6"/>`
  s+=`<text transform="translate(18 ${T+ph/2}) rotate(-90)" text-anchor="middle" ${FONT} font-size="13" fill="#222">${sumbuY}</text>`
  s+=`<text x="${L+pw/2}" y="${H-8}" text-anchor="middle" ${FONT} font-size="13" fill="#222">${sumbuX}</text>`
  data.forEach((d,i)=>{ const cx=L+gap*i+gap/2, x=cx-bw/2
    const lab=d[0].split('|')
    if(d[1]==='?'){ const hh=tanya??maks*0.7; s+=`<rect x="${x}" y="${y(hh)}" width="${bw}" height="${T+ph-y(hh)}" fill="#fff4cc" stroke="#d9a400" stroke-width="2" stroke-dasharray="6 4"/><text x="${cx}" y="${y(hh)+ (T+ph-y(hh))/2+12}" text-anchor="middle" ${FONT} font-size="34" font-weight="bold" fill="#b07d00">?</text>` }
    else { s+=`<rect x="${x}" y="${y(d[1])}" width="${bw}" height="${T+ph-y(d[1])}" fill="#3b82c4" stroke="#245a8e" stroke-width="1.2"/>`; if(label) s+=`<text x="${cx}" y="${y(d[1])-6}" text-anchor="middle" ${FONT} font-size="13" font-weight="bold" fill="#222">${d[1]}</text>` }
    lab.forEach((t,k)=>{ s+=`<text x="${cx}" y="${T+ph+18+k*15}" text-anchor="middle" ${FONT} font-size="12" fill="#222">${t}</text>` })
  })
  return s+'</svg>'
}
export function jam2({a,b}){ // a,b = [jam,menit]
  const one=(cx,cy,[h,m],cap)=>{ const r=92; let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#333" stroke-width="4"/>`
    for(let i=0;i<60;i++){ const ang=i*6*Math.PI/180, big=i%5===0, r1=r-(big?14:7), r2=r-3; s+=`<line x1="${cx+r1*Math.sin(ang)}" y1="${cy-r1*Math.cos(ang)}" x2="${cx+r2*Math.sin(ang)}" y2="${cy-r2*Math.cos(ang)}" stroke="#333" stroke-width="${big?2.5:1}"/>` }
    for(let i=1;i<=12;i++){ const ang=i*30*Math.PI/180, rr=r-30; s+=`<text x="${cx+rr*Math.sin(ang)}" y="${cy-rr*Math.cos(ang)+6}" text-anchor="middle" ${FONT} font-size="18" font-weight="bold" fill="#222">${i}</text>` }
    const am=m*6*Math.PI/180, ah=((h%12)*30+m*0.5)*Math.PI/180
    s+=`<line x1="${cx}" y1="${cy}" x2="${cx+50*Math.sin(ah)}" y2="${cy-50*Math.cos(ah)}" stroke="#111" stroke-width="7" stroke-linecap="round"/>`
    s+=`<line x1="${cx}" y1="${cy}" x2="${cx+76*Math.sin(am)}" y2="${cy-76*Math.cos(am)}" stroke="#111" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="#111"/>`
    s+=`<text x="${cx}" y="${cy+r+30}" text-anchor="middle" ${FONT} font-size="15" font-weight="bold" fill="#222">${cap}</text>`; return s }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 270" width="520" height="270"><rect width="520" height="270" fill="#fff"/>${one(135,120,a,'Mulai')}${one(385,120,b,'Selesai')}</svg>`
}
const out={}
out['c1-28']=batang({judul:'Data Peminjam Buku di Perpustakaan pada Hari Selasa',sumbuX:'Jenis buku',sumbuY:'Banyak peminjam (siswa)',maks:24,langkah:2,data:[['Dongeng',17],['Komik|Pendidikan',22],['Biografi|Tokoh',19],['Ensiklo-|pedia',11],['Atlas',7],['Puisi|Anak',9],['Sains|Populer',16]]})
out['c1-29']=batang({judul:'Banyak Kincir Angin di Beberapa Desa',sumbuX:'Desa',sumbuY:'Banyak kincir angin',maks:32,langkah:4,data:[['Sukamaju',30],['Tanjungsari',20],['Padasuka',8],['Karangmulya',12],['Bumiayu',16]]})
out['c1-30']=batang({judul:'Banyak Siswa Kelas 6 SD Harapan Bangsa',sumbuX:'Kelas',sumbuY:'Banyak siswa',maks:35,langkah:5,label:true,tanya:20,data:[['6A',27],['6B',26],['6C','?']]})
out['c2-28']=batang({judul:'Data Pembeli Alat Tulis di Koperasi pada Hari Senin',sumbuX:'Alat tulis',sumbuY:'Banyak pembeli (siswa)',maks:22,langkah:2,data:[['Pensil',18],['Buku|Tulis',21],['Peng-|hapus',14],['Peng-|garis',13],['Pulpen',15],['Rautan',10],['Krayon',6],['Map|Plastik',9]]})
out['c2-29']=batang({judul:'Banyak Panel Surya di Beberapa Sekolah',sumbuX:'Sekolah',sumbuY:'Banyak panel surya',maks:22,langkah:2,data:[['SD|Mawar',6],['SD|Melati',15],['SD|Kenanga',11],['SD|Cempaka',6],['SD|Dahlia',9],['SD|Teratai',20]]})
out['c2-30']=batang({judul:'Banyak Siswa Kelas 6 SD Tunas Mekar yang Ikut Berwisata',sumbuX:'Kelas',sumbuY:'Banyak siswa',maks:35,langkah:5,label:true,tanya:20,data:[['6A',29],['6B',27],['6C','?']]})
out['c1-19']=jam2({a:[6,50],b:[9,20]})
out['c2-19']=jam2({a:[1,45],b:[4,10]})
for(const [k,v] of Object.entries(out)) fs.writeFileSync(k+'.svg',v)
console.log(Object.keys(out))
