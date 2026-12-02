import { rakit } from './bersama'
import { DATA_EF04 } from './latihan/ef04'

/**
 * Materi interaktif EF-04 "Trigonometri dan Teorema Lingkaran" (sin, cos, tan
 * pada segitiga siku-siku, identitas dasar, sudut pusat dan sudut keliling,
 * Teorema Thales, segiempat tali busur, menilai klaim). Satu halaman HTML
 * mandiri, ditampilkan lewat iframe sandbox di `/mandiri/materi` dan
 * sebagai langkah Belajar di topik Misi EF-04.
 *
 * Lima stasiun praktik: 1) geser sin, cos, tan dan lihat sisi yang dipakai
 * (renderer `trig`), 2) identitas dan merancang segitiga, 3) geser sudut
 * pusat (renderer `lingkaran`), 4) Thales dan segiempat tali busur, 5)
 * menilai klaim. Bonus: sudut pusat dan keliling bebas. Lalu tiga stasiun
 * mesin latihan (`bersama.ts`), bahannya di `latihan/ef04.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Trigonometri dan Teorema Lingkaran</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;800&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#fbf6ea; --card:#ffffff; --ink:#2b2a33; --muted:#6b6878;
  --ikat:#d94f3d; --lidi:#e0a93b; --lidi-dark:#b97f12; --ok:#2e9a63; --bad:#d23b4e; --line:#eadfc4; --soft:#fff3d0;
  --rb:#4a7bd0;
  --display:'Baloo 2','Trebuchet MS',system-ui,sans-serif; --body:'Nunito',system-ui,-apple-system,'Segoe UI',sans-serif;
}
@media (prefers-color-scheme: dark){
  :root{--bg:#1f1c17;--card:#2a2620;--ink:#f6efe0;--muted:#b9b09b;--line:#4a4231;--soft:#3a3220;--ok:#5cc990;--bad:#ff7a8a;--lidi:#e7b34a;--ikat:#ef6b59;--rb:#7ea4ea}
}
*{box-sizing:border-box}
html,body{margin:0;height:100%}
body{background:var(--bg);color:var(--ink);font-family:var(--body);font-weight:600;font-size:20px;line-height:1.4;-webkit-tap-highlight-color:transparent}
.app{max-width:560px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;padding:12px 16px 20px;gap:12px}
h1,h2{font-family:var(--display);margin:0;line-height:1.1;text-wrap:balance}
h1{font-size:clamp(2.4rem,11vw,3.4rem);font-weight:800}
h2{font-size:1.7rem;font-weight:800}
p{margin:0}
/* atas */
.top{display:flex;align-items:center;gap:10px;min-height:44px}
.bar{flex:1;height:14px;background:var(--line);border-radius:99px;overflow:hidden}
.bar i{display:block;height:100%;width:0;background:var(--ok);border-radius:99px;transition:width .35s}
.ico{width:44px;height:44px;border-radius:50%;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.ico[hidden]{display:none}
.ico:focus-visible,button:focus-visible{outline:3px solid var(--ikat);outline-offset:2px}
/* layar */
.screen{display:none;flex:1;flex-direction:column;gap:14px}
.screen.on{display:flex}
.say{font-family:var(--display);font-size:1.55rem;font-weight:800;text-wrap:balance}
.sub{color:var(--muted);font-size:1rem}
.panel{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:14px}
.grow{flex:1}
.cta{display:flex;flex-direction:column;gap:10px;margin-top:auto;padding-top:6px}
button.big{font:inherit;font-family:var(--display);font-weight:800;font-size:1.3rem;min-height:58px;border-radius:18px;border:2px solid var(--ink);background:var(--card);color:var(--ink);box-shadow:0 4px 0 var(--ink);cursor:pointer;padding:10px 18px}
button.big:active{transform:translateY(3px);box-shadow:0 1px 0 var(--ink)}
button.big.main{background:var(--ikat);color:#fff}
button.big.soft{box-shadow:none;border-color:var(--line);font-size:1.1rem;min-height:52px}
button.big:disabled{opacity:.35;cursor:not-allowed;box-shadow:none}
@keyframes denyut{50%{box-shadow:0 0 0 5px rgba(217,79,61,.45)}}
@keyframes pop{0%{transform:scale(.3)}70%{transform:scale(1.25)}100%{transform:scale(1)}}
.msg{background:var(--soft);border:2px solid var(--lidi);border-radius:16px;padding:12px 14px;font-weight:800;min-height:56px;display:flex;align-items:center}
.msg.good{border-color:var(--ok)}.msg.warn{border-color:var(--ikat)}
.dots{display:flex;gap:6px;justify-content:center}
.dots i{width:10px;height:10px;border-radius:50%;background:var(--line)}
.dots i.on{background:var(--ikat)}
.center{text-align:center}
.aksi{display:grid;gap:10px}
.aksi.pil2{grid-template-columns:1fr 1fr}
.aksi.pil3{grid-template-columns:repeat(3,1fr)}
.aksi button{font:inherit;font-family:var(--display);font-weight:800;font-size:1.1rem;line-height:1.25;min-height:58px;border-radius:16px;border:2px solid var(--ink);background:var(--card);color:var(--ink);cursor:pointer;box-shadow:0 3px 0 var(--ink);touch-action:manipulation;padding:8px 10px;display:flex;align-items:center;justify-content:center;gap:4px}
.aksi button.utama{background:var(--ikat);color:#fff;font-size:1.3rem}
.aksi button.right{background:var(--ok);border-color:var(--ok);color:#fff;box-shadow:none}
.aksi button.wrong{background:var(--soft);border-color:var(--ikat);box-shadow:none}
.aksi button.hint{animation:denyut 1s infinite}
.tanya{font-family:var(--display);font-weight:800;font-size:1.25rem;text-align:center}
.cacah{font-family:var(--display);font-weight:800;font-size:1.15rem;text-align:center;min-height:1.6em}
.cacah b{color:var(--ikat)}
.catat{display:flex;flex-direction:column;gap:3px;font-family:var(--display);font-weight:800;font-size:1.05rem;min-height:1.5em}
.catat div{display:flex;align-items:center;gap:8px;animation:pop .4s}
.catat i{display:inline-block;width:16px;height:16px;border-radius:4px;border:2px solid var(--ink)}
.alat{display:flex;justify-content:center;align-items:center;min-height:100px}
.alat svg{max-width:100%}
.baca{font-family:var(--display);font-weight:800;font-size:1.1rem;text-align:center;min-height:2.4em}
input[type=range]{width:100%;accent-color:var(--ikat);height:40px}
.kel2{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:90px;align-content:flex-start}
.kel2 b{display:flex;flex-wrap:wrap;gap:2px;max-width:150px;padding:4px;border:2px solid var(--ink);border-radius:10px;background:var(--card);animation:pop .3s}
.kel2 b.sisa{border:2px dashed var(--ikat);background:var(--soft)}
.kel2 i{width:14px;height:14px;border-radius:50%;background:var(--rb);border:2px solid var(--ink);display:block}
.kel2 b.sisa i{background:var(--ikat)}
.fak{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:44px}
.fak span,.fak button{border:2px solid var(--ikat);background:var(--soft);border-radius:12px;padding:2px 12px;font-family:var(--display);font-weight:800;font-size:1.1rem;color:var(--ink);animation:pop .35s;font-variant-numeric:tabular-nums}
.fak button{cursor:pointer;touch-action:manipulation;min-height:44px;border-color:var(--line);background:var(--card);animation:none}
.fak button.pilih{border-color:var(--ikat);background:var(--soft)}
.fak button.ok{border-color:var(--ok);background:var(--ok);color:#fff}
.kg{display:flex;flex-direction:column;gap:4px;align-items:center;font-family:var(--display);font-weight:800;font-size:1.8rem;min-height:150px;justify-content:center}
.kg .rw{display:flex;gap:6px;justify-content:center;align-items:center}
.kg .c{min-width:2.1em;text-align:center;border-radius:8px;padding:2px 0;font-variant-numeric:tabular-nums;transition:background .3s}
.kg .c.pj{background:var(--soft);color:var(--ikat)}
.kg .c.hs{background:var(--ok);color:#fff;animation:pop .35s}
.kg .gr{height:3px;background:var(--ink);width:100%}
.kg .op{min-width:1.2em;text-align:center;color:var(--muted)}
.tanda{font-family:var(--display);font-weight:800;font-size:1.1rem;text-align:center;line-height:1.8;min-height:3em}
.tanda b{color:var(--ikat)}
.tmp{display:flex;gap:6px;justify-content:center}
.tmp button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:6px 12px;font-family:var(--display);font-weight:800;font-size:1rem;cursor:pointer;touch-action:manipulation;min-height:44px}
.tmp button.pilih{border-color:var(--ikat);background:var(--soft)}
.mesin{display:flex;align-items:center;justify-content:center;gap:8px;font-family:var(--display);font-weight:800;font-size:1.6rem;min-height:70px}
.mesin .kt{min-width:54px;height:54px;border-radius:12px;border:3px solid var(--ink);display:flex;align-items:center;justify-content:center;background:var(--card)}
.mesin .ar{display:flex;flex-direction:column;align-items:center;font-size:1rem;color:var(--muted);min-width:76px}
.mesin .ar.balik{color:var(--ok);animation:pop .4s}
.nama{font-family:var(--display);font-weight:800;font-size:1.05rem;color:var(--muted);text-align:center}
/* akhir */
.stars{display:flex;gap:8px;justify-content:center;font-size:3.6rem;line-height:1}
.stars span{opacity:.25;filter:grayscale(1);transform:scale(.7)}
.stars span.on{opacity:1;filter:none;animation:bintang .6s both}
@keyframes bintang{0%{transform:scale(0) rotate(-40deg)}70%{transform:scale(1.3) rotate(8deg)}100%{transform:scale(1) rotate(0)}}
.conf{position:fixed;top:-20px;width:10px;height:14px;border-radius:2px;animation:jatuh linear forwards;pointer-events:none}
@keyframes jatuh{to{transform:translateY(110vh) rotate(540deg)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<div class="app">
  <div class="top">
    <button class="ico" id="back" aria-label="Kembali" hidden>&#8592;</button>
    <div class="bar" aria-hidden="true"><i id="prog"></i></div>
    <button class="ico" id="suara" aria-label="Bacakan" hidden>&#128266;</button>
  </div>

  <!-- 0: mulai -->
  <section class="screen on" id="intro">
    <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:18px;text-align:center">
      <h1>Trigonometri dan Teorema Lingkaran</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo ukur segitiga dan lingkaran!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Pilih rasio trigonometri.</p>
    <div class="dots" id="s1dots"></div>
    <div class="panel"><div class="alat" id="s1alat"></div><div class="tanda" id="s1tampil"></div>
      <input type="range" id="s1geser" min="0" max="100" step="0.5" value="0" aria-label="Nilai terakhir"></div>
    <div class="tanya" id="s1tanya"></div>
    <div class="aksi pil3" id="s1aksi"></div>
    <div class="msg" id="s1msg"></div>
    <div class="cta"><button class="big main" id="s1next" disabled>Lanjut</button></div>
  </section>

  <!-- 2 -->
  <section class="screen" id="s2">
    <p class="say" id="s2say">Identitas dan merancang.</p>
    <div class="dots" id="s2dots"></div>
    <div class="panel"><div class="alat" id="s2alat"></div><div class="tanda" id="s2tampil"></div>
      <input type="range" id="s2geser" min="-3" max="6" step="1" value="0" aria-label="Nilai x"></div>
    <div class="tanya" id="s2tanya"></div>
    <div class="aksi pil3" id="s2aksi"></div>
    <div class="msg" id="s2msg"></div>
    <div class="cta"><button class="big main" id="s2next" disabled>Lanjut</button></div>
  </section>

  <!-- 3 -->
  <section class="screen" id="s3">
    <p class="say" id="s3say">Sudut pusat dan keliling.</p>
    <div class="dots" id="s3dots"></div>
    <div class="panel"><div class="alat" id="s3alat"></div><div class="tanda" id="s3tampil"></div>
      <input type="range" id="s3geser" min="0" max="4" step="1" value="0" aria-label="Seberapa sering bunga dihitung"></div>
    <div class="tanya" id="s3tanya"></div>
    <div class="aksi pil3" id="s3aksi"></div>
    <div class="msg" id="s3msg"></div>
    <div class="cta"><button class="big main" id="s3next" disabled>Lanjut</button></div>
  </section>

  <!-- 4 -->
  <section class="screen" id="s4">
    <p class="say" id="s4say">Thales dan tali busur.</p>
    <div class="dots" id="s4dots"></div>
    <div class="panel"><div class="alat" id="s4alat"></div><div class="tanda" id="s4tampil"></div>
      <input type="range" id="s4geser" min="0" max="100" step="1" value="0" aria-label="Nilai terakhir"></div>
    <div class="tanya" id="s4tanya"></div>
    <div class="aksi pil3" id="s4aksi"></div>
    <div class="msg" id="s4msg"></div>
    <div class="cta"><button class="big main" id="s4next" disabled>Lanjut</button></div>
  </section>

  <!-- 5 -->
  <section class="screen" id="s5">
    <p class="say" id="s5say">Nilai klaimnya.</p>
    <div class="dots" id="s5dots"></div>
    <div class="panel"><div class="alat" id="s5alat"></div><div class="tanda" id="s5tampil"></div></div>
    <div class="tanya" id="s5tanya"></div>
    <div class="aksi pil3" id="s5aksi"></div>
    <div class="msg" id="s5msg"></div>
    <div class="cta"><button class="big main" id="s5next" disabled>Lanjut</button></div>
  </section>

  <!-- akhir -->
  <section class="screen" id="akhir">
    <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:16px">
      <div class="stars" id="bintang"><span>&#11088;</span><span>&#11088;</span><span>&#11088;</span></div>
      <h2 class="center" id="akhirJudul">Hebat!</h2>
      <p class="say center" id="akhirTeks"></p>
    </div>
    <div class="cta">
      <button class="big main" id="berlatih">Ayo berlatih</button>
      <button class="big soft" id="keBonus">Coba Bonus: sudut pusat bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser sudut pusat sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="5" step="1" value="2" aria-label="Sudut pusat">
    </div>
    <div class="tanda" id="bTanda"></div>
    <div class="msg" id="bmsg"></div>
    <div class="cta"><button class="big main" id="bonusSelesai">Selesai</button></div>
  </section>
</div>

<script>
(function(){
var $=function(id){return document.getElementById(id)};
var rnd=function(a,b){return a+Math.floor(Math.random()*(b-a+1))};
var shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
var timers=[];function later(fn,ms){timers.push(setTimeout(fn,ms))}
function clearTimers(){timers.forEach(clearTimeout);timers=[]}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function clear(n){while(n.firstChild)n.removeChild(n.firstChild)}
function titik(id,n,aktif){var d=$(id);clear(d);for(var j=0;j<n;j++)d.appendChild(el('i',j<=aktif?'on':''))}
function msg(id,kelas,t){var m=$(id);m.className='msg'+(kelas?' '+kelas:'');m.textContent=t}
function tombol(wadah,teks,fn,kls){var b=el('button',kls||null,teks);b.onclick=fn;wadah.appendChild(b);return b}
function pilihan(wadah,opsi,benar,fnBenar,kolom,fnSalah){
  clear(wadah);wadah.className='aksi'+(kolom?' pil'+kolom:'');
  shuffle(opsi).forEach(function(o){
    var b=tombol(wadah,o,function(){
      if(b.disabled)return;
      if(o===benar){b.classList.add('right');fnBenar()}
      else{b.classList.add('wrong');b.disabled=true;if(fnSalah)fnSalah(o)}
    });
  });
}
/* alat ukur bergerak halus dari nilai dari ke nilai ke */
function ayun(s,dari,ke,ms){
  if(!s||!s._ke)return;var t0=null;
  function f(t){
    if(!document.body.contains(s))return;
    if(t0===null)t0=t;
    var k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);
    s._ke(dari+(ke-dari)*e);
    if(k<1)requestAnimationFrame(f);
  }
  requestAnimationFrame(f);
}

/* ---- suara bacaan (tambahan, hanya bila ada suara Indonesia) ---- */
var punyaSuara=false,kata='';
function cekSuara(){
  if(!('speechSynthesis' in window))return;
  var v=window.speechSynthesis.getVoices()||[];
  punyaSuara=v.some(function(x){return (x.lang||'').toLowerCase().indexOf('id')===0});
  $('suara').hidden=!punyaSuara;
}
if('speechSynthesis' in window){cekSuara();window.speechSynthesis.onvoiceschanged=cekSuara}
function setKata(t){kata=t}
$('suara').onclick=function(){
  if(!punyaSuara||!kata)return;
  try{window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(kata);u.lang='id-ID';u.rate=.9;window.speechSynthesis.speak(u)}catch(e){}
};

/* ---- navigasi ---- */
var urut=['intro','s1','s2','s3','s4','s5','akhir'];
var cur='intro';
function show(id){
  clearTimers();
  try{if('speechSynthesis' in window)window.speechSynthesis.cancel()}catch(e){}
  var all=document.querySelectorAll('.screen');
  for(var i=0;i<all.length;i++)all[i].classList.remove('on');
  $(id).classList.add('on');
  if(id!=='bonus')cur=id;
  var k=urut.indexOf(id);
  $('prog').style.width=(k<0?100:k/(urut.length-1)*100)+'%';
  $('back').hidden=(id==='intro'||id==='akhir'||id==='bonus');
  window.scrollTo(0,0);
  if(id==='s1')mulaiS1();
  if(id==='s2')mulaiS2();
  if(id==='s3')mulaiS3();
  if(id==='s4')mulaiS4();
  if(id==='s5')mulaiS5();
  if(id==='akhir')tampilAkhir();
  if(id==='bonus')mulaiBonus();
  if(id==='intro')setKata('Ayo belajar trigonometri dan lingkaran!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar trigonometri dan lingkaran!');

/* ---- alat bantu ---- */
function uniq(benar,calon){var o=[String(benar)];calon.forEach(function(x){x=String(x);if(o.length<3&&o.indexOf(x)<0)o.push(x)});var t=1;while(o.length<3){var y=String(+benar+t++);if(o.indexOf(y)<0)o.push(y)}return o}
function ruteSteps(wadahAksi,tanyaId,msgId,steps,idx,selesai){
  var s=steps[idx];
  $(tanyaId).textContent=s.t;setKata(s.t);
  pilihan($(wadahAksi),s.o,s.b,function(){
    msg(msgId,'good',s.p);setKata(s.p);clear($(wadahAksi));$(tanyaId).textContent='';
    if(s.lihat)s.lihat();
    if(idx+1<steps.length)later(function(){ruteSteps(wadahAksi,tanyaId,msgId,steps,idx+1,selesai)},1500);
    else selesai();
  },(s.o.length===2||s.o.some(function(x){return x.length>18}))?null:3,function(){msg(msgId,'warn',s.n||'Hampir! Ubah ke bentuk yang sama dan hitung lagi.')});
}
function barisTeks(id,lines){var w=$(id);clear(w);lines.forEach(function(t){w.appendChild(el('div',null,t))})}
function gambarDi(id,g){var w=$(id);clear(w);w.appendChild(GBR[g.k](g))}
function fm(x){return String(Math.round(x*1000)/1000).replace('.',',')}
function rb(n){return titikRibu(n)}
function gcdQ(a,b){return b?gcdQ(b,a%b):a}
function bentukSed(p){if(p%1!==0)return fm(p/100);var g=gcdQ(p,100);return p===0?'0':(100/g===1?String(p/g):(p/g)+'/'+(100/g))}

/* ---- alat bantu ---- */
function pecT(n,d){var g=gcdQ(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d}

/* ---- stasiun 1: sin, cos, tan pada segitiga siku-siku ---- */
var RAS=[
  {n:'sin',lab:'depan : miring',so:['dep','mir']},
  {n:'cos',lab:'samping : miring',so:['sam','mir']},
  {n:'tan',lab:'depan : samping',so:['dep','sam']}
];
function nilaiRas(i,d){var a=i===0?d.dep:(i===1?d.sam:d.dep),b=i===0?d.mir:(i===1?d.mir:d.sam);return pecT(a,b)}
var R1=[
  {dep:3,sam:4,mir:5,x:0,t:'Segitiga 3-4-5. Geser sampai sin A.',st:[
    {t:'sin A = sisi depan : sisi miring = ?',o:['3/5','4/5','3/4'],b:'3/5',p:'Sisi depan sudut A bernilai 3, miring 5.'},
    {t:'cos A = sisi samping : sisi miring = ?',o:['4/5','3/5','3/4'],b:'4/5',p:'Samping 4, miring 5.'},
    {t:'tan A = depan : samping = ?',o:['3/4','3/5','4/3'],b:'3/4',p:'3 dibagi 4.'},
    {t:'Andi: "tan A = depan : miring." Kekeliruannya?',o:['Itu rumus sin A; tan A = depan : samping','Tidak ada kekeliruan','Itu rumus cos A'],b:'Itu rumus sin A; tan A = depan : samping',p:'Tiga rasio berbeda.'}]},
  {dep:5,sam:12,mir:13,x:1,t:'Segitiga 5-12-13. Geser sampai cos.',st:[
    {t:'cos B = samping : miring = ?',o:['12/13','5/13','5/12'],b:'12/13',p:'Sisi samping 12, miring 13.'},
    {t:'sin B = depan : miring = ?',o:['5/13','12/13','5/12'],b:'5/13',p:'Sisi depan 5.'},
    {t:'tan B = ?',o:['5/12','12/5','5/13'],b:'5/12',p:'Depan dibagi samping.'}]},
  {dep:8,sam:15,mir:17,x:2,t:'Segitiga 8-15-17. Geser sampai tan.',st:[
    {t:'tan A = depan : samping = ?',o:['8/15','15/8','8/17'],b:'8/15',p:'8 dibagi 15.'},
    {t:'Segitiga bertan A = 8/15 dengan sisi bulat sekecil mungkin. Sisi miringnya?',o:['17','23','15'],b:'17',p:'8^2 + 15^2 = 289 = 17^2.'}]},
  {dep:9,sam:12,mir:15,x:2,t:'Segitiga 9-12-15. Geser sampai tan.',st:[
    {t:'sin A = 9/15 = ?',o:['3/5','9/12','4/5'],b:'3/5',p:'Disederhanakan.'},
    {t:'tan A = 9/12 = ?',o:['3/4','4/3','3/5'],b:'3/4',p:'Disederhanakan.'}]},
  {dep:6,sam:8,mir:10,x:1,t:'Segitiga 6-8-10. Geser sampai cos.',st:[
    {t:'cos B = samping : miring = 8/10 = ?',o:['4/5','3/5','4/3'],b:'4/5',p:'Disederhanakan.'},
    {t:'Rasio sin, cos, tan hanya berlaku pada...',o:['segitiga siku-siku','semua segitiga','segitiga sama sisi'],b:'segitiga siku-siku',p:'Definisinya memakai sisi depan, samping, dan miring.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(i){
  var d=R1[r1],q=RAS[i];
  gambarDi('s1alat',{k:'trig',dep:d.dep,sam:d.sam,mir:d.mir,ang:r1===1||r1===4?'B':'A',sorot:q.so});
  barisTeks('s1tampil',[q.n+' = '+q.lab,q.n+' = '+nilaiRas(i,d)]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value=String((d.x+1)%3);sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1((d.x+1)%3);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser: sin, cos, tan memakai pasangan sisi yang berbeda.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.x){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Sisi depan, samping, dan miring dilihat dari sudut yang dihitung.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser ke '+RAS[d.x].n+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: identitas dan merancang segitiga ---- */
var R2=[
  {say:'Segitiga siku-siku dengan sin A = 3/5. Tanpa menggambar, tentukan cos A dengan sin^2 A + cos^2 A = 1.',st:[
    {t:'cos^2 A = 1 - (3/5)^2 = 1 - 9/25 = ?',o:['16/25','9/25','4/5'],b:'16/25',p:'25/25 - 9/25.'},
    {t:'Maka cos A = ?',o:['4/5','16/25','3/5'],b:'4/5',p:'Akar dari 16/25.'}]},
  {say:'Segitiga dengan sisi depan B = 8 dan miring = 17. Tentukan cos B lewat identitas.',g:{k:'trig',dep:8,sam:15,mir:17,ang:'B',sorot:['dep','mir']},st:[
    {t:'sin B = 8/17. cos^2 B = 1 - 64/289 = ?',o:['225/289','64/289','15/17'],b:'225/289',p:'289/289 - 64/289.'},
    {t:'cos B = ?',o:['15/17','8/15','225/289'],b:'15/17',p:'Akar 225/289 adalah 15/17.'}]},
  {say:'tan A = sin A : cos A.',st:[
    {t:'Mengapa berlaku? tan A = depan/samping = (depan/miring) : (samping/miring) = ?',o:['sin A : cos A','cos A : sin A','sin A x cos A'],b:'sin A : cos A',p:'Sisi miring saling membatalkan.'},
    {t:'tan A = 5/12 pada segitiga 5-12-13. sin A = ?',o:['5/13','12/13','5/12'],b:'5/13',p:'Miring 13.'}]},
  {say:'Benar atau salah untuk sudut lancip A: sin A + cos A = 1.',st:[
    {t:'Pernyataan itu...',o:['Salah; yang berlaku sin^2 A + cos^2 A = 1','Benar'],b:'Salah; yang berlaku sin^2 A + cos^2 A = 1',p:'Contoh 3/5 + 4/5 = 7/5, bukan 1.'}]},
  {say:'sin A = cos A, nilai sin dan cos selalu sama?',st:[
    {t:'Pernyataan itu...',o:['Salah; sin A = cos(90 - A)','Benar'],b:'Salah; sin A = cos(90 - A)',p:'Sin sudut satu sama dengan cos sudut pasangannya.'}]},
  {say:'Rancang segitiga siku-siku bersisi bilangan bulat dengan tan A = 3/4.',g:{k:'trig',dep:3,sam:4,mir:5,sorot:['dep','sam']},st:[
    {t:'Sisi miring yang paling sederhana?',o:['5','7','12'],b:'5',p:'3^2 + 4^2 = 25.'}]},
  {say:'Rancang segitiga siku-siku bersisi bulat dengan sin A = 20/29.',st:[
    {t:'Sisi samping sudut A? (triple 20-21-29)',o:['21','9','49'],b:'21',p:'29^2 - 20^2 = 441 = 21^2.'}]}
];
var r2=0;
function mulaiS2(){r2=0;ronde2()}
function ronde2(){
  var d=R2[r2];titik('s2dots',R2.length,r2);
  $('s2geser').style.display='none';
  $('s2say').textContent='Identitas dan merancang.';setKata(d.say);
  if(d.g)gambarDi('s2alat',d.g);else clear($('s2alat'));
  barisTeks('s2tampil',[d.say]);
  $('s2next').disabled=true;clear($('s2aksi'));msg('s2msg','','sin^2 A + cos^2 A = 1, tan A = sin A : cos A.');
  ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
}
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: sudut pusat dan sudut keliling ---- */
var M3=[40,60,80,100,120,140];
var R3=[
  {x:2,t:'Geser sudut pusat sampai 80 derajat.',st:[
    {t:'Hubungan sudut pusat dan sudut keliling pada busur yang sama?',o:['sudut pusat = 2 x sudut keliling','sudut pusat = sudut keliling','sudut pusat = setengah sudut keliling'],b:'sudut pusat = 2 x sudut keliling',p:'Biru (keliling) selalu setengah merah (pusat).'},
    {t:'Sudut pusat 80 derajat. Sudut kelilingnya?',o:['40','80','160'],b:'40',p:'80 : 2.'},
    {t:'Sudut keliling 35 derajat. Sudut pusat pada busur sama?',o:['70','35','17,5'],b:'70',p:'35 x 2.'}]},
  {x:4,t:'Geser sudut pusat sampai 120 derajat.',st:[
    {t:'Sudut pusat 120 derajat. Sudut kelilingnya?',o:['60','120','240'],b:'60',p:'120 : 2.'},
    {t:'Sudut keliling 50 derajat. Sudut pusat?',o:['100','50','25'],b:'100',p:'50 x 2.'},
    {t:'Citra: "sudut keliling = sudut pusat = 100 derajat." Kekeliruannya?',o:['Sudut pusat dua kali sudut keliling, jadi kelilingnya 50','Tidak ada kekeliruan','Seharusnya 200'],b:'Sudut pusat dua kali sudut keliling, jadi kelilingnya 50',p:'Keliling = setengah pusat.'}]},
  {x:5,t:'Geser sudut pusat sampai 140 derajat.',st:[
    {t:'Yusuf: "sudut keliling = 140 x 2 = 280." Kekeliruannya?',o:['Terbalik; sudut keliling = 140 : 2 = 70','Tidak ada kekeliruan','Seharusnya 140 : 4'],b:'Terbalik; sudut keliling = 140 : 2 = 70',p:'Sudut pusat yang dua kali sudut keliling.'},
    {t:'Sudut pusat tidak pernah lebih kecil daripada sudut keliling pada busur yang sama. Tepatkah?',o:['Tepat','Tidak tepat'],b:'Tepat',p:'Pusat = 2 x keliling.'}]}
];
var r3=0,sdh3=false;
function mulaiS3(){r3=0;ronde3()}
function gambar3(i){
  var m=M3[i];
  gambarDi('s3alat',{k:'lingkaran',jenis:'pusat',m:m,nama:['A','B','C'],lab:{p:m+'°',k:(m/2)+'°'}});
  barisTeks('s3tampil',['Sudut pusat AOB = '+m+' derajat','Sudut keliling ACB = '+m/2+' derajat']);
}
function ronde3(){
  var d=R3[r3],sl=$('s3geser');titik('s3dots',R3.length,r3);sdh3=false;
  sl.style.display='';sl.min='0';sl.max='5';sl.step='1';sl.value='0';sl.disabled=false;
  $('s3say').textContent=d.t;setKata(d.t);
  gambar3(0);
  $('s3next').disabled=true;clear($('s3aksi'));$('s3tanya').textContent='';msg('s3msg','','Geser dan bandingkan sudut merah (pusat) dengan sudut biru (keliling).');
}
$('s3geser').oninput=function(){
  if(sdh3)return;var d=R3[r3],v=+$('s3geser').value;gambar3(v);
  if(v===d.x){
    sdh3=true;$('s3geser').disabled=true;
    msg('s3msg','good','Sudut pusat selalu dua kali sudut keliling pada busur yang sama.');
    later(function(){ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false})},900);
  }else msg('s3msg','','Geser sampai '+M3[d.x]+' derajat.');
};
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: Thales dan segiempat tali busur ---- */
var R4=[
  {say:'Segitiga PQR pada lingkaran dengan PR diameter. PR = 13 cm dan PQ = 5 cm.',g:{k:'lingkaran',jenis:'thales',nama:['P','R','Q'],lab:{ab:'13',ac:'5',bc:'?'}},st:[
    {t:'Sudut keliling yang menghadap diameter selalu...',o:['90 derajat','60 derajat','180 derajat'],b:'90 derajat',p:'Teorema Thales: sudut Q siku-siku.'},
    {t:'QR = akar (13^2 - 5^2) = ?',o:['12','8','18'],b:'12',p:'169 - 25 = 144.'}]},
  {say:'Segitiga ABC siku-siku di C pada lingkaran dengan AB = 25 cm diameter dan AC = 7 cm.',g:{k:'lingkaran',jenis:'thales',nama:['A','B','C'],lab:{ab:'25',ac:'7',bc:'?'}},st:[
    {t:'BC = ?',o:['24','18','32'],b:'24',p:'625 - 49 = 576 = 24^2.'}]},
  {say:'Segitiga XYZ pada lingkaran dengan XZ diameter, XZ = 41 dan XY = 9.',st:[
    {t:'YZ = ?',o:['40','32','50'],b:'40',p:'41^2 - 9^2 = 1600.'}]},
  {say:'Segiempat tali busur ABCD, sudut A = 80 derajat.',g:{k:'lingkaran',jenis:'tali',lab:{A:'80°',C:'?'}},st:[
    {t:'Sudut yang berhadapan pada segiempat tali busur berjumlah...',o:['180 derajat','90 derajat','360 derajat'],b:'180 derajat',p:'A + C = 180.'},
    {t:'Sudut C = ?',o:['100','80','120'],b:'100',p:'180 - 80.'}]},
  {say:'Segiempat tali busur KLMN dengan K = 65 dan L = 95 derajat (K dan L bersisian).',st:[
    {t:'Sudut yang BERDEKATAN pada segiempat tali busur berjumlah 180 derajat. Tepatkah?',o:['Tidak; yang berjumlah 180 adalah yang berhadapan','Tepat'],b:'Tidak; yang berjumlah 180 adalah yang berhadapan',p:'K berhadapan dengan M.'},
    {t:'Sudut M, yang berhadapan dengan K?',o:['115','85','95'],b:'115',p:'180 - 65.'}]},
  {say:'Rancang segiempat tali busur dengan sudut A = 4 kali sudut C (A dan C berhadapan).',st:[
    {t:'A + C = 180 dan A = 4C. Maka C = ?',o:['36','45','60'],b:'36',p:'5C = 180.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){
  var d=R4[r4];titik('s4dots',R4.length,r4);
  $('s4geser').style.display='none';
  $('s4say').textContent='Thales dan tali busur.';setKata(d.say);
  if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
  barisTeks('s4tampil',[d.say]);
  $('s4next').disabled=true;clear($('s4aksi'));msg('s4msg','','Sudut keliling pada diameter 90 derajat; sudut berhadapan tali busur 180 derajat.');
  ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim ---- */
var R5=[
  {say:'Dedi: "Semua sudut keliling pada satu lingkaran sama besar, apa pun busur yang dihadapnya."',st:[
    {t:'Penilaian?',o:['Salah; hanya sama bila menghadap busur yang sama','Benar'],b:'Salah; hanya sama bila menghadap busur yang sama',p:'Busur berbeda memberi sudut berbeda.'}]},
  {say:'Dua sudut keliling menghadap tali busur yang sama, tetapi berada di sisi yang berlawanan.',st:[
    {t:'Besar kedua sudut?',o:['Berjumlah 180 derajat, belum tentu sama','Selalu sama','Selalu 90 derajat'],b:'Berjumlah 180 derajat, belum tentu sama',p:'Keduanya menghadap busur mayor dan minor.'}]},
  {say:'Setiap segitiga siku-siku dapat dimasukkan ke dalam lingkaran dengan sisi miring sebagai diameter.',st:[
    {t:'Pernyataan itu...',o:['Benar; kebalikan Teorema Thales','Salah'],b:'Benar; kebalikan Teorema Thales',p:'Titik sudut siku-siku pasti berada di lingkaran itu.'}]},
  {say:'sin A selalu bernilai antara 0 dan 1 untuk sudut lancip.',st:[
    {t:'Pernyataan itu...',o:['Benar, karena sisi depan lebih pendek dari sisi miring','Salah'],b:'Benar, karena sisi depan lebih pendek dari sisi miring',p:'Depan dibagi miring kurang dari 1.'}]},
  {say:'Zaki: "tan A sama saja dengan sin A, cuma nama lain."',st:[
    {t:'Penilaian?',o:['Keliru; sin = depan/miring, tan = depan/samping','Benar'],b:'Keliru; sin = depan/miring, tan = depan/samping',p:'Rasio yang berbeda.'}]},
  {say:'Budi bingung membedakan sisi depan dan samping.',st:[
    {t:'Cara mengenalinya?',o:['Depan: sisi yang berhadapan dengan sudut itu; samping: sisi yang bersisian dengannya, bukan miring','Depan selalu sisi terpanjang','Samping selalu sisi vertikal'],b:'Depan: sisi yang berhadapan dengan sudut itu; samping: sisi yang bersisian dengannya, bukan miring',p:'Selalu relatif terhadap sudut yang dihitung.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Nilai klaimnya.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Uji klaim dengan contoh.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Sin, cos, tan memakai pasangan sisi yang berbeda.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
  $('akhirJudul').textContent=judul;$('akhirTeks').textContent=teks;
  setKata(judul+' '+teks);
  $('berlatih').style.display=(window.parent!==window)?'':'none';
  if(n>=2)konfeti();
}
function konfeti(){
  var warna=['#d94f3d','#e0a93b','#2e9a63','#4a7bd0','#c75ba0'];
  for(var i=0;i<28;i++){(function(i){later(function(){
    var c=el('span','conf');c.style.left=rnd(2,96)+'%';c.style.background=warna[i%warna.length];
    c.style.animationDuration=(1.8+Math.random()*1.6)+'s';document.body.appendChild(c);
    setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},3800);
  },i*60)})(i)}
}
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-04'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  var w=$('introGambar');w.style.flexDirection='column';w.style.alignItems='center';w.style.gap='8px';gambarDi('introGambar',{k:'trig',dep:3,sam:4,mir:5,sorot:['dep','mir']});
})();

/* ---- bonus: sudut pusat bebas ---- */
function mulaiBonus(){$('bA').value='2';gambarBonus()}
function gambarBonus(){
  var m=M3[+$('bA').value];
  $('bNA').textContent='Sudut pusat: '+m+' derajat';
  gambarDi('bGambar',{k:'lingkaran',jenis:'pusat',m:m,lab:{p:m+'°',k:(m/2)+'°'}});
  barisTeks('bTanda',['Sudut pusat '+m+' derajat','Sudut keliling '+m/2+' derajat']);
  msg('bmsg','good','Sudut keliling selalu setengah sudut pusat.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF04 = rakit(DASAR, { kode: 'EF-04', data: DATA_EF04 })
