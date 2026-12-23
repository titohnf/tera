// @ts-nocheck
import { pilihSesi, prasyaratEfektif, topikAktif, penguasaan, urutanFokus } from '../../lib/persiapan-tka/pemilih.ts'
import fs from 'node:fs'
const env = Object.fromEntries(fs.readFileSync('/Users/titohanafi/Documents/GitHub/tera/.env.local','utf8').split('\n').filter(l=>l.includes('=')&&!l.startsWith('#')).map(l=>{const i=l.indexOf('=');return [l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^"|"$/g,'')]}))
const U=env.NEXT_PUBLIC_SUPABASE_URL, K=env.SUPABASE_SERVICE_ROLE_KEY
const get=async(p:string)=>(await fetch(`${U}/rest/v1/${p}`,{headers:{apikey:K,Authorization:'Bearer '+K}})).json()
const TOPIK=Array.from({length:19},(_,i)=>`AC-${13+i}`)
const butir:any[]=[]
for(let off=0;;off+=1000){const r=await get(`question_bank_items?select=id,type,topik_id,peruntukan,bloom_level,sumber_soal&topik_id=in.(${TOPIK.join(',')})&status_verifikasi=eq.aktif&peruntukan=in.(latihan,probe)&type=in.(mcq_single,true_false,mcq_multi,statement_grid)&kunci_ditinjau=eq.true&limit=1000&offset=${off}`);for(const b of r)butir.push({id:b.id,topikId:b.topik_id,peruntukan:b.peruntukan,bloom:b.bloom_level??1,isian:false,tka:b.type==='mcq_multi'||b.type==='statement_grid'||/\bTKA\b/.test(b.sumber_soal??'')});if(r.length<1000)break}
const pra=prasyaratEfektif(await get('topik_prasyarat?select=topik_id,prasyarat_id&limit=2000'),new Set(TOPIK))
// Try Out 1 contoh desain (nilai 53): [benar,total]
const TO:Record<string,[number,number]>={'AC-13':[1,2],'AC-14':[0,1],'AC-15':[1,1],'AC-16':[2,2],'AC-17':[2,3],'AC-18':[1,2],'AC-19':[1,2],'AC-20':[1,1],'AC-21':[0,2],'AC-22':[3,3],'AC-23':[0,2],'AC-24':[1,1],'AC-25':[0,1],'AC-26':[0,2],'AC-27':[0,1],'AC-28':[1,1],'AC-29':[1,1],'AC-30':[1,1],'AC-31':[0,1]}
const skor=Object.entries(TO).map(([topikId,[b,n]])=>({topikId,skor:b/n,jumlahButir:n}))
// kemampuan sebenarnya anak (tersembunyi): kuat di yang benar di TO, lemah di yang salah
const kem:Record<string,number>={}
for(const [t,[b,n]] of Object.entries(TO)) kem[t]=Math.min(0.9,Math.max(0.2,(b+0.5)/(n+1)))
const BELAJAR=Number(process.env.BELAJAR??1),LEWAT=Number(process.env.LEWAT??0) // BELAJAR=0 anak tidak belajar; LEWAT=peluang anak tidak berlatih pada satu hari
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296}
const riwayat=new Map<string,boolean[]>(),terakhir=new Map<string,number>(),dilihat=new Set<string>()
const tka0=new Date('2026-12-24'),tkaHari=new Date('2027-04-05')
const HARI_TOTAL=Math.round((+tkaHari-+tka0)/86400000)
let hariKe=1,hariKal=0
const lap:string[]=[];const aktifPer:Record<number,string[]>={}
let tkaTotal=0,habis=0
while(hariKal<84){
  hariKal++
  if(rnd()<LEWAT){lap.push(`h${String(hariKal).padStart(2)} tidak berlatih`);continue}
  const sisa=HARI_TOTAL-hariKal
  const topikKuat=new Set([...riwayat.entries()].filter(([,r])=>r.length>=3&&r.slice(-3).every(Boolean)).map(([t])=>t))
  const s=pilihSesi({hariKe,skorTopik:skor,butir,sudahDilihat:dilihat,terakhirDikerjakan:terakhir,jatuhTempo:[],benih:12345,topikKuat,riwayat,prasyarat:pra,progres:hariKal/HARI_TOTAL,hariSisa:sisa})
  const semua=[...s.pemanasan,...s.inti,...s.ulang]
  if(s.jenis==='istirahat'){lap.push(`h${String(hariKal).padStart(2)} (hari ke-${hariKe}) istirahat`);hariKe++;continue}
  const {aktif}=urutanFokus({skorTopik:skor,riwayat,prasyarat:pra,butir})
  aktifPer[hariKal]=aktif
  let benar=0
  for(const b of semua){
    const p=Math.max(0.1,Math.min(0.95,(kem[b.topikId]??0.5)-0.06*Math.max(0,b.bloom-2)+(b.tka?-0.05:0)))
    const ok=rnd()<p
    benar+=ok?1:0
    riwayat.set(b.topikId,[...(riwayat.get(b.topikId)??[]),ok]);dilihat.add(b.id);terakhir.set(b.topikId,hariKe)
    kem[b.topikId]=Math.min(0.95,kem[b.topikId]+BELAJAR*(ok?0.035:0.02)) // belajar
    if(b.tka)tkaTotal++
  }
  const tp=[...new Set(semua.map(b=>b.topikId.replace('AC-','')))].join(',')
  lap.push(`h${String(hariKal).padStart(2)} (ke-${hariKe}) ${s.jenis==='campuran'?'CAMPUR ':''}${s.cek?'CEK ':''}${semua.length} soal, benar ${benar}, aktif[${aktif.map(a=>a.slice(3)).join(',')}] topik[${tp}] sulit${semua.filter(b=>b.bloom>=5).length} tka${semua.filter(b=>b.tka).length}`)
  if(semua.filter(b=>b.bloom>=5).length>2) lap.push('      ALASAN: '+s.alasan.join(' | ')+' || bloom: '+semua.map(b=>b.bloom+(b.tka?'T':'')).join(','))
  hariKe++
}
console.log(lap.join('\n'))
console.log('\npenguasaan akhir (latihan):')
console.log(TOPIK.map(t=>`${t.slice(3)}:${(penguasaan(t,skor,riwayat)??-1).toFixed(2)}(${riwayat.get(t)?.length??0})`).join('  '))
console.log('soal TKA terpakai dalam 42 hari:',tkaTotal,'| butir terpakai',dilihat.size,'dari',butir.length)
