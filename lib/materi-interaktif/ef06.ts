import { rakit } from './bersama'
import { DATA_EF06 } from './latihan/ef06'

/**
 * Materi interaktif EF-06 "Bentuk Akar dan Pangkat" (menyederhanakan akar
 * dengan model luas, menjumlahkan akar sejenis, kali dan bagi akar, akar
 * dari kuadrat, merasionalkan penyebut dengan sekawan, pangkat pecahan dan
 * hukum eksponen). Satu halaman HTML mandiri, ditampilkan lewat iframe
 * sandbox di `/mandiri/materi` dan sebagai langkah Belajar di topik Misi
 * EF-06.
 *
 * Lima stasiun praktik: 1) geser sisi persegi untuk menyederhanakan akar
 * (renderer `akarblok`), 2) menjumlahkan akar, 3) kali, bagi, dan akar
 * kuadrat, 4) merasionalkan penyebut, 5) pangkat pecahan dan hukum
 * eksponen. Bonus: model luas bebas. Lalu tiga stasiun mesin latihan
 * (`bersama.ts`), bahannya di `latihan/ef06.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bentuk Akar dan Pangkat</title>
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
      <h1>Bentuk Akar dan Pangkat</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo sederhanakan akar!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Sederhanakan akarnya.</p>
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
    <p class="say" id="s2say">Menjumlahkan akar.</p>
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
    <p class="say" id="s3say">Kali, bagi, dan akar kuadrat.</p>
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
    <p class="say" id="s4say">Merasionalkan penyebut.</p>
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
    <p class="say" id="s5say">Pangkat pecahan dan hukum eksponen.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: model luas bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: sederhanakan akar 72 sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="3" step="1" value="0" aria-label="Sisi persegi">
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
  if(id==='intro')setKata('Ayo belajar bentuk akar dan pangkat!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar bentuk akar dan pangkat!');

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

/* ---- alat bantu akar ---- */
function maksKuad(n){var s=1,k;for(k=2;k*k<=n;k++){if(n%(k*k)===0)s=k}return s}

/* ---- stasiun 1: menyederhanakan akar dengan model luas ---- */
var R1=[
  {n:12,opts:[1,2],x:1,t:'akar 12: geser sisi persegi sampai akarnya paling sederhana.',st:[
    {t:'Faktor kuadrat sempurna terbesar dari 12?',o:['4','2','6'],b:'4',p:'12 = 4 x 3 dan akar 4 = 2.'},
    {t:'akar 12 = ?',o:['2 akar 3','3 akar 2','4 akar 3'],b:'2 akar 3',p:'akar (4 x 3) = akar 4 x akar 3 = 2 akar 3.'}]},
  {n:18,opts:[1,3],x:1,t:'akar 18: geser sampai paling sederhana.',st:[
    {t:'18 = 9 x 2. Maka akar 18 = ?',o:['3 akar 2','2 akar 3','9 akar 2'],b:'3 akar 2',p:'Akar 9 = 3.'}]},
  {n:50,opts:[1,5],x:1,t:'akar 50: geser sampai paling sederhana.',st:[
    {t:'akar 50 = ?',o:['5 akar 2','2 akar 5','25 akar 2'],b:'5 akar 2',p:'50 = 25 x 2.'}]},
  {n:45,opts:[1,3],x:1,t:'akar 45: geser sampai paling sederhana.',st:[
    {t:'akar 45 = ?',o:['3 akar 5','5 akar 3','9 akar 5'],b:'3 akar 5',p:'45 = 9 x 5.'}]},
  {n:72,opts:[1,2,3,6],x:3,t:'akar 72: geser sampai sisi 6.',st:[
    {t:'akar 72 = ?',o:['6 akar 2','2 akar 18','3 akar 8'],b:'6 akar 2',p:'72 = 36 x 2.'},
    {t:'Mengapa 2 akar 18 atau 3 akar 8 belum paling sederhana?',o:['Akar 18 dan akar 8 masih punya faktor kuadrat','Karena angkanya genap','Karena ada dua suku'],b:'Akar 18 dan akar 8 masih punya faktor kuadrat',p:'Pakai faktor kuadrat sempurna terbesar: 36.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(i){
  var d=R1[r1],sd=d.opts[i],m=d.n/(sd*sd);
  gambarDi('s1alat',{k:'akarblok',s:sd,m:m,lab:{luas:'luas seluruhnya '+d.n}});
  barisTeks('s1tampil',['akar '+d.n+' = '+(sd>1?sd+' ':'')+'akar '+m+(maksKuad(m)>1?' (masih bisa disederhanakan)':(sd===1?' (belum disederhanakan)':'')),'Persegi bersisi '+sd+', ada '+m+' buah.']);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max=String(d.opts.length-1);sl.step='1';sl.value='0';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Persegi besar bisa dipotong keluar dari akar. Pilih sisi paling besar.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.x){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Akar paling sederhana memakai faktor kuadrat sempurna terbesar.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser ke sisi '+d.opts[d.x]+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: menjumlahkan dan mengurangkan akar ---- */
var R2=[
  {say:'4 akar 3 + 7 akar 3.',st:[
    {t:'Akar sejenis: radikannya sama (3). Hasilnya?',o:['11 akar 3','11 akar 6','28 akar 3'],b:'11 akar 3',p:'Koefisien dijumlahkan, akar tetap.'}]},
  {say:'6 akar 2 - 2 akar 2.',st:[
    {t:'Hasilnya?',o:['4 akar 2','8 akar 2','4'],b:'4 akar 2',p:'6 - 2 = 4.'}]},
  {say:'3 akar 2 + akar 8 (belum sejenis).',st:[
    {t:'Langkah pertama?',o:['Sederhanakan akar 8 = 2 akar 2','Jumlahkan 3 + 8','Kalikan 3 dengan 8'],b:'Sederhanakan akar 8 = 2 akar 2',p:'Agar sejenis.'},
    {t:'3 akar 2 + 2 akar 2 = ?',o:['5 akar 2','5 akar 4','6 akar 2'],b:'5 akar 2',p:'3 + 2 = 5.'}]},
  {say:'2 akar 3 + akar 27.',st:[
    {t:'akar 27 = ?',o:['3 akar 3','9 akar 3','3 akar 9'],b:'3 akar 3',p:'27 = 9 x 3.'},
    {t:'2 akar 3 + 3 akar 3 = ?',o:['5 akar 3','5 akar 6','6 akar 3'],b:'5 akar 3',p:'2 + 3 = 5.'}]},
  {say:'Budi: "2 akar 3 + 5 akar 7 = 7 akar 10."',st:[
    {t:'Kekeliruan Budi?',o:['Radikan 3 dan 7 berbeda, jadi bukan akar sejenis dan tidak bisa digabung','Tidak ada kekeliruan','Seharusnya 10 akar 21'],b:'Radikan 3 dan 7 berbeda, jadi bukan akar sejenis dan tidak bisa digabung',p:'Hanya akar sejenis yang dijumlahkan.'}]},
  {say:'Joko: "3 akar 5 + 4 akar 11 = 7 akar 16."',st:[
    {t:'Penilaian?',o:['Salah; 5 tidak sama dengan 11, tidak sejenis','Benar'],b:'Salah; 5 tidak sama dengan 11, tidak sejenis',p:'Biarkan sebagai 3 akar 5 + 4 akar 11.'}]},
  {say:'Rancang dua akar yang tidak sejenis: akar 18 dan akar berapa agar setelah disederhanakan sejenis?',st:[
    {t:'Pasangan yang cocok?',o:['akar 8, karena 3 akar 2 dan 2 akar 2','akar 9','akar 5'],b:'akar 8, karena 3 akar 2 dan 2 akar 2',p:'Keduanya kelipatan akar 2.'}]}
];
var r2=0;
function mulaiS2(){r2=0;ronde2()}
function ronde2(){
  var d=R2[r2];titik('s2dots',R2.length,r2);
  $('s2geser').style.display='none';
  $('s2say').textContent='Menjumlahkan akar.';setKata(d.say);
  clear($('s2alat'));
  barisTeks('s2tampil',[d.say]);
  $('s2next').disabled=true;clear($('s2aksi'));msg('s2msg','','Hanya akar sejenis yang bisa dijumlahkan.');
  ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
}
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: kali, bagi, dan akar kuadrat ---- */
var R3=[
  {say:'akar 5 x akar 20.',st:[
    {t:'akar a x akar b = akar (a x b). Maka akar 5 x akar 20 = akar ... = ?',o:['akar 100 = 10','akar 25 = 5','akar 15'],b:'akar 100 = 10',p:'5 x 20 = 100.'}]},
  {say:'akar 3 x akar 12.',st:[
    {t:'Hasilnya?',o:['6','15','akar 15'],b:'6',p:'akar 36 = 6.'}]},
  {say:'Fajar: "akar 4 x akar 9 = akar (4 + 9) = akar 13."',st:[
    {t:'Kekeliruan Fajar?',o:['Perkalian akar memakai a x b, bukan a + b; hasilnya akar 36 = 6','Tidak ada kekeliruan','Seharusnya akar 49'],b:'Perkalian akar memakai a x b, bukan a + b; hasilnya akar 36 = 6',p:'2 x 3 = 6.'}]},
  {say:'Gita: "akar (16 + 9) = akar 16 + akar 9 = 4 + 3 = 7."',st:[
    {t:'Penilaian?',o:['Salah; akar (16 + 9) = akar 25 = 5','Benar'],b:'Salah; akar (16 + 9) = akar 25 = 5',p:'Akar tidak bisa didistribusikan ke penjumlahan.'},
    {t:'akar a x akar b = akar (a x b) berlaku, tetapi akar a + akar b = akar (a + b)...',o:['tidak berlaku secara umum','selalu berlaku','berlaku bila a genap'],b:'tidak berlaku secara umum',p:'Akar hanya distributif pada perkalian dan pembagian.'}]},
  {say:'akar ((-3)^2).',st:[
    {t:'Hasilnya?',o:['3','-3','9'],b:'3',p:'Akar selalu bernilai tidak negatif.'},
    {t:'Secara umum akar (a^2) = ?',o:['|a|, nilai mutlak a','a','-a'],b:'|a|, nilai mutlak a',p:'Berlaku untuk a negatif juga.'}]},
  {say:'Eka: "(akar 7)^2 = 49 karena 7^2 = 49, jadi akar 7 sama dengan 7."',st:[
    {t:'Kekeliruan Eka?',o:['(akar 7)^2 = 7 langsung, bukan 49','Tidak ada kekeliruan','akar 7 = 49'],b:'(akar 7)^2 = 7 langsung, bukan 49',p:'Kuadrat dan akar saling meniadakan.'}]},
  {say:'akar a / akar b untuk a tidak negatif dan b positif.',st:[
    {t:'Sama dengan...',o:['akar (a / b)','akar (a - b)','akar a - akar b'],b:'akar (a / b)',p:'Akar distributif pada pembagian.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Kali, bagi, dan akar kuadrat.';setKata(d.say);
  clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Akar distributif pada kali dan bagi, tidak pada tambah.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: merasionalkan penyebut ---- */
var R4=[
  {say:'Rasionalkan 1 / akar 7.',st:[
    {t:'Kalikan pembilang DAN penyebut dengan...',o:['akar 7','7','akar 7 hanya penyebut'],b:'akar 7',p:'Agar nilai pecahan tidak berubah.'},
    {t:'Hasilnya?',o:['akar 7 / 7','1 / 7','7 / akar 7'],b:'akar 7 / 7',p:'Penyebut: akar 7 x akar 7 = 7.'}]},
  {say:'Dedi merasionalkan 1 / akar 5 dengan mengalikan HANYA penyebut dengan akar 5, hasilnya 1/5.',st:[
    {t:'Kekeliruan Dedi?',o:['Pembilang juga harus dikalikan akar 5; hasilnya akar 5 / 5','Tidak ada kekeliruan','Seharusnya dibagi akar 5'],b:'Pembilang juga harus dikalikan akar 5; hasilnya akar 5 / 5',p:'Mengalikan satu sisi mengubah nilai.'}]},
  {say:'Rasionalkan 1 / (3 + akar 2).',g:{k:'tabel',baris:[['Bentuk','Sekawan'],['3 + akar 2','3 - akar 2']]},st:[
    {t:'Mengapa dikalikan sekawan (3 - akar 2), bukan akar 2 saja?',o:['Karena (3 + akar 2)(3 - akar 2) = 9 - 2 = 7, rasional','Karena sekawan lebih besar','Karena angkanya genap'],b:'Karena (3 + akar 2)(3 - akar 2) = 9 - 2 = 7, rasional',p:'Akar hilang pada hasil kali sekawan.'},
    {t:'Hasil rasionalisasi?',o:['(3 - akar 2) / 7','(3 + akar 2) / 7','(3 - akar 2) / 11'],b:'(3 - akar 2) / 7',p:'Pembilang 1 x (3 - akar 2).'}]},
  {say:'Rasionalkan 5 / (2 + akar 3), sekawan 2 - akar 3.',st:[
    {t:'(2 + akar 3)(2 - akar 3) = ?',o:['1','7','4'],b:'1',p:'4 - 3.'},
    {t:'Hasil akhirnya?',o:['10 - 5 akar 3','10 + 5 akar 3','5 - akar 3'],b:'10 - 5 akar 3',p:'5(2 - akar 3) : 1.'}]},
  {say:'Rasionalkan 3 / (4 - akar 2), sekawan 4 + akar 2.',st:[
    {t:'Penyebut baru (4 - akar 2)(4 + akar 2) = ?',o:['14','18','16'],b:'14',p:'16 - 2.'},
    {t:'Pembilang 3(4 + akar 2) = ?',o:['12 + 3 akar 2','12 - 3 akar 2','7 + akar 2'],b:'12 + 3 akar 2',p:'Disebut sebelum disederhanakan.'}]},
  {say:'Rancang 1 / (a + akar b) yang penyebutnya menjadi tepat 1 setelah dirasionalkan.',st:[
    {t:'Pasangan (a, b) yang cocok?',o:['a = 2, b = 3','a = 3, b = 3','a = 2, b = 2'],b:'a = 2, b = 3',p:'a^2 - b = 4 - 3 = 1.'}]},
  {say:'Hasil kali sekawan (6 + akar 5)(6 - akar 5) selalu rasional. Maka (6 + akar 5)^2 juga rasional?',st:[
    {t:'Penilaian?',o:['Salah; (6 + akar 5)^2 = 41 + 12 akar 5, irasional','Benar'],b:'Salah; (6 + akar 5)^2 = 41 + 12 akar 5, irasional',p:'Hanya hasil kali sekawan yang pasti rasional.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){
  var d=R4[r4];titik('s4dots',R4.length,r4);
  $('s4geser').style.display='none';
  $('s4say').textContent='Merasionalkan penyebut.';setKata(d.say);
  if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
  barisTeks('s4tampil',[d.say]);
  $('s4next').disabled=true;clear($('s4aksi'));msg('s4msg','','Kalikan pembilang dan penyebut dengan bentuk yang sama.');
  ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: pangkat pecahan dan hukum eksponen ---- */
var R5=[
  {say:'49^(1/2).',st:[
    {t:'Hadi menghitung 49 : 2 = 24,5. Kekeliruannya?',o:['Pangkat 1/2 berarti akar kuadrat, bukan dibagi 2','Tidak ada kekeliruan','Seharusnya dikali 2'],b:'Pangkat 1/2 berarti akar kuadrat, bukan dibagi 2',p:'49^(1/2) = akar 49 = 7.'}]},
  {say:'a^(1/n) didefinisikan sebagai...',st:[
    {t:'Artinya?',o:['akar pangkat n dari a','a dibagi n','a dikali n'],b:'akar pangkat n dari a',p:'Misalnya 27^(1/3) = 3.'},
    {t:'27^(1/3) = ?',o:['3','9','81'],b:'3',p:'3^3 = 27.'}]},
  {say:'64^(1/3) dan 81^(1/4).',st:[
    {t:'64^(1/3) = ?',o:['4','8','21'],b:'4',p:'4^3 = 64.'},
    {t:'81^(1/4) = ?',o:['3','9','20'],b:'3',p:'3^4 = 81.'}]},
  {say:'8^(2/3) = (8^(1/3))^2.',st:[
    {t:'8^(2/3) = ?',o:['4','16','2'],b:'4',p:'2^2 = 4.'}]},
  {say:'a^m x a^n dan (a^m)^n.',g:{k:'tabel',baris:[['Hukum','Hasil'],['a^m x a^n','a^(m+n)'],['(a^m)^n','a^(m x n)'],['a^m : a^n','a^(m-n)']]},st:[
    {t:'a^m x a^n = ?',o:['a^(m+n)','a^(m x n)','a^(m-n)'],b:'a^(m+n)',p:'Pangkat dijumlahkan.'},
    {t:'(a^m)^n = ?',o:['a^(m x n)','a^(m+n)','a^m + a^n'],b:'a^(m x n)',p:'Pangkat dikalikan.'},
    {t:'Klaim: a^m x a^n = a^(m x n), sama seperti (a^m)^n. Penilaian?',o:['Salah; pangkatnya dijumlahkan','Benar'],b:'Salah; pangkatnya dijumlahkan',p:'Dua hukum yang berbeda.'}]},
  {say:'a^0 untuk a tidak nol.',st:[
    {t:'a^0 = ?',o:['1','0','a'],b:'1',p:'Berlaku untuk bilangan apa pun selain 0.'}]},
  {say:'Rancang a agar a^(1/3) = 5.',st:[
    {t:'a = ?',o:['125','15','25'],b:'125',p:'5^3 = 125.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Pangkat pecahan dan hukum eksponen.';setKata(d.say);
  if(d.g)gambarDi('s5alat',d.g);else clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Pangkat 1/n adalah akar pangkat n.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Akar sederhana memakai faktor kuadrat terbesar.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-06'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'akarblok',s:6,m:2,lab:{luas:'luas 72',bawah:'akar 72 = 6 akar 2'}});
})();

/* ---- bonus: model luas bebas ---- */
var SB=[1,2,3,6];
function mulaiBonus(){$('bA').value='0';gambarBonus()}
function gambarBonus(){
  var sd=SB[+$('bA').value],m=72/(sd*sd);
  $('bNA').textContent='Sisi persegi: '+sd;
  gambarDi('bGambar',{k:'akarblok',s:sd,m:m,lab:{luas:'luas 72'}});
  barisTeks('bTanda',['akar 72 = '+(sd>1?sd+' ':'')+'akar '+m+(maksKuad(m)>1?' (masih bisa disederhanakan)':(sd===1?' (belum disederhanakan)':' (paling sederhana)'))]);
  msg('bmsg','good','Pilih persegi terbesar supaya akar paling sederhana.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF06 = rakit(DASAR, { kode: 'EF-06', data: DATA_EF06 })
