import fs from 'node:fs'
import {tabel} from './tambahan.mjs'
const out=[]
for(const n of [1,2]){
  const js=JSON.parse(fs.readFileSync(`/Users/titohanafi/Documents/GitHub/tera/docs/cek-akhir-${n}-matematika-sd.json`,'utf8'))
  for(const q of js){ if(![2,3,4,5,9,10,11].includes(q.no)) continue
    const rows=q.prompt.split('\n').filter(l=>l.includes(' | ')).map(l=>l.split(' | ').map(x=>x.trim()))
    if(!rows.length) continue
    const k=`c${n}-t${q.no}`; fs.writeFileSync(k+'.svg',tabel(rows)); out.push(k) }
}
console.log(out.join(' '))
