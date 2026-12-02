import { rakit } from './bersama'
import { DATA_EF10 } from './latihan/ef10'

/**
 * Materi interaktif EF-10 "Garis, Bidang, dan Kesebangunan Ruang"
 * (kedudukan dua garis dalam ruang, bidang dan jarak titik ke bidang,
 * diagonal sisi dan diagonal ruang, kesebangunan dengan rasio k, k^2, k^3,
 * menilai klaim). Satu halaman HTML mandiri, ditampilkan lewat iframe
 * sandbox di `/mandiri/materi` dan sebagai langkah Belajar di topik Misi
 * EF-10.
 *
 * Lima stasiun praktik (renderer `ruang`): 1) geser pasangan rusuk (sejajar,
 * berpotongan, bersilangan), 2) bidang, garis terhadap bidang, dan jarak,
 * 3) diagonal sisi dan ruang, 4) geser rasio k (panjang, luas, volume),
 * 5) menilai klaim dan merancang. Bonus: pasangan rusuk bebas. Lalu tiga
 * stasiun mesin latihan (`bersama.ts`), bahannya di `latihan/ef10.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Garis, Bidang, dan Kesebangunan Ruang</title>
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
      <h1>Garis, Bidang, dan Kesebangunan Ruang</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo jelajahi bangun ruang!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser pasangan rusuk.</p>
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
    <p class="say" id="s2say">Bidang dan jarak.</p>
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
    <p class="say" id="s3say">Diagonal sisi dan ruang.</p>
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
    <p class="say" id="s4say">Kesebangunan bangun ruang.</p>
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
    <p class="say" id="s5say">Nilai klaim dan rancang.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: pasangan rusuk bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser pasangan rusuk sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="5" step="1" value="2" aria-label="Pasangan rusuk">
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
  if(id==='intro')setKata('Ayo belajar geometri ruang!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar geometri ruang!');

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

/* ---- stasiun 1: kedudukan dua garis dalam ruang ---- */
var PR1=[
  {a:'AB',b:'EF',j:'sejajar'},{a:'AB',b:'BC',j:'berpotongan'},{a:'AB',b:'CG',j:'bersilangan'},
  {a:'AB',b:'EH',j:'bersilangan'},{a:'AE',b:'CG',j:'sejajar'},{a:'EF',b:'FG',j:'berpotongan'}
];
var KET1={sejajar:'sebidang dan arahnya sama',berpotongan:'sebidang dan bertemu di satu titik',bersilangan:'tidak sejajar dan tidak berpotongan (tidak sebidang)'};
var R1=[
  {x:0,t:'Geser sampai kedua garis SEJAJAR.',st:[
    {t:'Dua garis sejajar harus...',o:['sebidang (koplanar) dan arahnya sama','tidak berpotongan saja','berpotongan'],b:'sebidang (koplanar) dan arahnya sama',p:'Tidak berpotongan belum cukup.'},
    {t:'Fajar melihat PQ dan RS tidak pernah berpotongan dan langsung menyimpulkan sejajar. Yang perlu diperiksa dahulu?',o:['Apakah keduanya sebidang (koplanar)','Panjang kedua garis','Warna garis'],b:'Apakah keduanya sebidang (koplanar)',p:'Bila tidak sebidang, keduanya bersilangan.'}]},
  {x:1,t:'Geser sampai kedua garis BERPOTONGAN.',st:[
    {t:'Dua garis berpotongan bila...',o:['sebidang dan bertemu di satu titik','sejajar','tidak sebidang'],b:'sebidang dan bertemu di satu titik',p:'AB dan BC bertemu di B.'}]},
  {x:2,t:'Geser sampai kedua garis BERSILANGAN.',st:[
    {t:'Dua garis bersilangan bila...',o:['tidak sejajar DAN tidak berpotongan (tidak sebidang)','sejajar','berpotongan di satu titik'],b:'tidak sejajar DAN tidak berpotongan (tidak sebidang)',p:'Dua syarat sekaligus.'},
    {t:'Andi: "AB dan CG tidak berpotongan, jadi pasti sejajar." Kekeliruannya?',o:['Tidak berpotongan bisa juga bersilangan; periksa apakah sebidang','Tidak ada kekeliruan','Seharusnya berpotongan'],b:'Tidak berpotongan bisa juga bersilangan; periksa apakah sebidang',p:'AB dan CG tidak sebidang.'},
    {t:'Di bidang datar (2D), dua garis yang tidak berpotongan pasti...',o:['sejajar','bersilangan','tegak lurus'],b:'sejajar',p:'Bersilangan hanya ada di ruang.'}]},
  {x:3,t:'Geser sampai pasangan AB dan EH.',st:[
    {t:'Eka: "AB dan EH pasti bersilangan karena keduanya rusuk berbeda posisi." Kekeliruannya?',o:['Tidak semua rusuk berbeda bersilangan; harus diperiksa dua syarat','Tidak ada kekeliruan','AB dan EH sejajar'],b:'Tidak semua rusuk berbeda bersilangan; harus diperiksa dua syarat',p:'Periksa tidak sejajar dan tidak berpotongan.'},
    {t:'Kesimpulan "bersilangan" benar, tetapi alasan Eka lemah. Itu...',o:['mungkin benar secara kebetulan; alasannya tetap harus benar','pasti benar','pasti salah'],b:'mungkin benar secara kebetulan; alasannya tetap harus benar',p:'Penalaran harus memeriksa koplanaritas.'}]},
  {x:4,t:'Geser sampai AE dan CG.',st:[
    {t:'AE dan CG sama-sama rusuk tegak. Kedudukannya?',o:['sejajar','bersilangan','berpotongan'],b:'sejajar',p:'Keduanya sebidang (bidang ACGE) dan searah.'}]},
  {x:5,t:'Geser sampai EF dan FG.',st:[
    {t:'EF dan FG bertemu di titik F. Kedudukannya?',o:['berpotongan','sejajar','bersilangan'],b:'berpotongan',p:'Sebidang dan bertemu di satu titik.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(i){
  var d=PR1[i];
  gambarDi('s1alat',{k:'ruang',p:1.3,l:1,t:1,seg:[{v:d.a,w:'merah'},{v:d.b,w:'biru'}],titik:[]});
  barisTeks('s1tampil',[d.a+' dan '+d.b+': '+d.j,KET1[d.j]]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='5';sl.step='1';sl.value=String((d.x+1)%6);sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1((d.x+1)%6);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser pasangan rusuk: merah dan biru.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.x){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Periksa apakah sebidang dan apakah bertemu.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus ke pasangan yang diminta.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: bidang, garis terhadap bidang, dan jarak ---- */
var R2=[
  {say:'Bidang ABCD (alas, merah) dan bidang EFGH (atas, biru).',g:{k:'ruang',p:1.3,bid:[{v:'ABCD',w:'merah'},{v:'EFGH',w:'biru'}]},st:[
    {t:'Bidang yang sejajar dengan alas ABCD?',o:['bidang EFGH','bidang ABFE','bidang BCGF'],b:'bidang EFGH',p:'Alas dan atas tidak pernah bertemu.'}]},
  {say:'Bidang ABFE (sisi depan) dan alas ABCD.',g:{k:'ruang',p:1.3,bid:[{v:'ABFE',w:'hijau'},{v:'ABCD',w:'merah'}]},st:[
    {t:'Bidang yang tegak lurus alas ABCD?',o:['bidang ABFE','bidang EFGH','tidak ada'],b:'bidang ABFE',p:'Sisi tegak balok tegak lurus alas.'}]},
  {say:'Bidang ABCD dan bidang BCGF berpotongan.',g:{k:'ruang',p:1.3,bid:[{v:'ABCD',w:'merah'},{v:'BCGF',w:'biru'}],seg:[{v:'BC',w:'ungu'}]},st:[
    {t:'Dua bidang yang tidak sejajar pasti berpotongan membentuk sebuah...',o:['garis','titik','bidang'],b:'garis',p:'Di sini garis BC.'},
    {t:'Candra: "dua bidang yang tidak pernah bertemu pasti sejajar, sama seperti garis tidak berpotongan bisa bersilangan." Kekeliruannya?',o:['Dua bidang tidak mungkin bersilangan; hanya sejajar atau berpotongan','Tidak ada kekeliruan','Dua bidang selalu bersilangan'],b:'Dua bidang tidak mungkin bersilangan; hanya sejajar atau berpotongan',p:'Istilah bersilangan hanya untuk garis.'}]},
  {say:'Jarak titik A ke bidang BCGF pada balok AB = 3, BC = 4, AE = 12.',g:{k:'ruang',p:1.3,bid:[{v:'BCGF',w:'biru'}],seg:[{v:'AB',w:'merah',label:'3'}],titik:['A','B']},st:[
    {t:'Jarak titik ke bidang diukur sepanjang garis...',o:['tegak lurus bidang','ke sembarang titik pada bidang','sejajar bidang'],b:'tegak lurus bidang',p:'Itu ruas terpendek.'},
    {t:'Jarak A ke bidang BCGF?',o:['3','4','12'],b:'3',p:'AB tegak lurus bidang BCGF.'}]},
  {say:'Garis AC dalam bidang ABCD; garis AE; garis EF.',g:{k:'ruang',p:1.3,bid:[{v:'ABCD',w:'hijau'}],seg:[{v:'AC',w:'merah'},{v:'AE',w:'biru'},{v:'EF',w:'ungu'}]},st:[
    {t:'AC terhadap bidang ABCD...',o:['terletak pada bidang','menembus bidang','sejajar bidang'],b:'terletak pada bidang',p:'Kedua ujungnya ada di bidang.'},
    {t:'AE terhadap bidang ABCD...',o:['menembus bidang','sejajar bidang','terletak pada bidang'],b:'menembus bidang',p:'Memotong bidang di A.'},
    {t:'EF terhadap bidang ABCD...',o:['sejajar bidang','menembus bidang','terletak pada bidang'],b:'sejajar bidang',p:'EF sejajar AB yang ada di bidang.'}]},
  {say:'Bidang ACGE memuat CG yang tegak lurus bidang alas.',g:{k:'ruang',p:1,bid:[{v:'ACGE',w:'oranye'}],seg:[{v:'AC',w:'merah'},{v:'CG',w:'biru'}]},st:[
    {t:'Bidang yang memuat garis tegak lurus bidang lain...',o:['pasti tegak lurus bidang itu','sejajar bidang itu','berpotongan miring'],b:'pasti tegak lurus bidang itu',p:'ACGE tegak lurus ABCD.'},
    {t:'Klaim: karena ACGE tegak lurus ABCD, SEMUA bidang diagonal kubus tegak lurus semua bidang lain. Penilaian?',o:['Salah; harus diperiksa pasangan bidangnya satu per satu','Benar'],b:'Salah; harus diperiksa pasangan bidangnya satu per satu',p:'Satu kasus tidak berlaku umum.'}]}
];
var r2=0;
function mulaiS2(){r2=0;ronde2()}
function ronde2(){
  var d=R2[r2];titik('s2dots',R2.length,r2);
  $('s2geser').style.display='none';
  $('s2say').textContent='Bidang dan jarak.';setKata(d.say);
  gambarDi('s2alat',d.g);
  barisTeks('s2tampil',[d.say]);
  $('s2next').disabled=true;clear($('s2aksi'));msg('s2msg','','Dua bidang: sejajar atau berpotongan, tidak pernah bersilangan.');
  ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
}
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: diagonal sisi dan diagonal ruang ---- */
var R3=[
  {say:'Balok p = 9, l = 12, t = 8. Diagonal ruang AG.',g:{k:'ruang',p:9,l:12,t:8,seg:[{v:'AG',w:'merah'}]},st:[
    {t:'Diagonal ruang = akar (p^2 + l^2 + t^2) = akar (81 + 144 + 64) = ?',o:['17','15','21'],b:'17',p:'Akar 289.'}]},
  {say:'Kubus rusuk 8. Diagonal sisi AC.',g:{k:'ruang',seg:[{v:'AC',w:'merah'}]},st:[
    {t:'Diagonal sisi kubus rusuk s = ?',o:['s akar 2, yaitu 8 akar 2','s akar 3','2s'],b:'s akar 2, yaitu 8 akar 2',p:'akar (8^2 + 8^2).'}]},
  {say:'Kubus rusuk 7. Diagonal ruang AG.',g:{k:'ruang',seg:[{v:'AG',w:'merah'}]},st:[
    {t:'Diagonal ruang kubus rusuk s = ?',o:['s akar 3, yaitu 7 akar 3','s akar 2','3s'],b:'s akar 3, yaitu 7 akar 3',p:'akar (3 s^2).'}]},
  {say:'Balok AB = 6, BC = 8, AE = 10. Diagonal ruang AG.',g:{k:'ruang',p:6,l:8,t:10,seg:[{v:'AG',w:'merah'}]},st:[
    {t:'akar (36 + 64 + 100) = akar 200 = ?',o:['10 akar 2','20','14'],b:'10 akar 2',p:'200 = 100 x 2.'}]},
  {say:'Balok AB = 3, BC = 4, AE = 12.',g:{k:'ruang',p:3,l:4,t:12,seg:[{v:'AG',w:'merah'}]},st:[
    {t:'Diagonal ruang AG = akar (9 + 16 + 144) = ?',o:['13','15','12'],b:'13',p:'Akar 169.'}]},
  {say:'Kubus rusuk 10. Sudut antara diagonal ruang AG dan alas ABCD.',g:{k:'ruang',seg:[{v:'AG',w:'merah'},{v:'AC',w:'biru'}]},st:[
    {t:'Sudut itu sama dengan sudut antara AG dan proyeksinya pada alas, yaitu...',o:['AC','AB','AD'],b:'AC',p:'AC adalah bayangan AG pada bidang alas.'},
    {t:'tan sudut = CG : AC = 10 : (10 akar 2) = 1/akar 2. Sudutnya sekitar...',o:['35 derajat','45 derajat','60 derajat'],b:'35 derajat',p:'arctan (1/akar 2) kira-kira 35 derajat.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Diagonal sisi dan diagonal ruang.';setKata(d.say);
  gambarDi('s3alat',d.g);
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Pythagoras dua kali: diagonal sisi, lalu diagonal ruang.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: kesebangunan bangun ruang ---- */
var R4=[
  {sl:true,x:3,t:'Geser rasio panjang k sampai 3 dan bandingkan panjang, luas, dan volume.',st:[
    {t:'Rasio luas permukaan bangun sebangun dengan rasio panjang k adalah...',o:['k^2','k','k^3'],b:'k^2',p:'Luas melibatkan dua dimensi.'},
    {t:'Rasio volumenya?',o:['k^3','k^2','k'],b:'k^3',p:'Volume melibatkan tiga dimensi.'},
    {t:'Untuk k = 3, rasio luas dan volume?',o:['9 dan 27','3 dan 3','6 dan 9'],b:'9 dan 27',p:'3^2 dan 3^3.'}]},
  {sl:true,x:2,t:'Geser sampai k = 2.',st:[
    {t:'Memperbesar dengan k = 2 membuat volume menjadi...',o:['8 kali','2 kali','4 kali'],b:'8 kali',p:'2^3 = 8.'},
    {t:'Klaim: karena rasio volume k^3, luas permukaannya juga k^3. Penilaian?',o:['Salah; luas k^2','Benar'],b:'Salah; luas k^2',p:'Luas dua dimensi.'}]},
  {sl:true,x:4,t:'Geser sampai rasio luas 16 kali.',st:[
    {t:'Rasio luas 16 berarti k = ?',o:['4','8','16'],b:'4',p:'4^2 = 16.'},
    {t:'Maka rasio volume = ?',o:['64','16','4'],b:'64',p:'4^3.'}]},
  {say:'Dua bangun sebangun rasio rusuk 2:3. Luas permukaan pertama 40 cm^2. Dan rasio rusuk 1:2 dengan volume pertama 15 cm^3.',st:[
    {t:'Luas permukaan kedua = 40 x (3/2)^2 = ?',o:['90','60','120'],b:'90',p:'40 x 9/4.'},
    {t:'Volume kedua = 15 x 2^3 = ?',o:['120','30','60'],b:'120',p:'15 x 8.'}]},
  {say:'Dua kubus sebangun rasio rusuk 2:5. Dua limas sebangun rasio tinggi 2:3 dengan volume pertama 40 cm^3.',st:[
    {t:'Rasio volume kedua kubus?',o:['8:125','2:5','4:25'],b:'8:125',p:'2^3 : 5^3.'},
    {t:'Volume limas kedua = 40 x (3/2)^3 = ?',o:['135','60','90'],b:'135',p:'40 x 27/8.'}]},
  {say:'Foto 4 cm x 6 cm diperbesar sebangun hingga lebarnya 10 cm.',st:[
    {t:'Panjang setelah diperbesar?',o:['15 cm','12 cm','16 cm'],b:'15 cm',p:'Rasio 10 : 4 = 2,5; 6 x 2,5.'},
    {t:'Segitiga sebangun rasio 2:5, sisi terpendek pertama 4 cm. Sisi bersesuaian kedua?',o:['10 cm','8 cm','6,4 cm'],b:'10 cm',p:'4 x 5/2.'}]},
  {say:'Dua kubus rasio 3:7 dengan rusuk pertama 9 cm. Dua bola sebangun rasio jari-jari 1:3, volume pertama 10 liter.',st:[
    {t:'Rusuk kubus kedua?',o:['21 cm','27 cm','18 cm'],b:'21 cm',p:'9 x 7/3.'},
    {t:'Volume bola kedua?',o:['270 liter','30 liter','90 liter'],b:'270 liter',p:'10 x 27.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(k){
  gambarDi('s4alat',{k:'diagram',d:[{l:'panjang',v:k,w:'biru'},{l:'luas',v:k*k,w:'hijau'},{l:'volume',v:k*k*k,w:'merah'}],lo:0,hi:Math.max(10,k*k*k+5),langkah:Math.max(10,k*k*k+5)>60?25:10,nilai:true,anim:false,judul:'Rasio bangun sebangun'});
  barisTeks('s4tampil',['k = '+k,'luas k^2 = '+k*k+' | volume k^3 = '+k*k*k]);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='1';sl.max='5';sl.step='1';sl.value='1';sl.disabled=false;
    $('s4say').textContent=d.t;setKata(d.t);gambar4(1);
    msg('s4msg','','Geser k dan lihat luas serta volume membesar lebih cepat.');
  }else{
    sl.style.display='none';
    $('s4say').textContent='Kesebangunan bangun ruang.';setKata(d.say);
    clear($('s4alat'));barisTeks('s4tampil',[d.say]);msg('s4msg','','Luas: kuadrat rasio. Volume: pangkat tiga rasio.');
    ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
  }
}
$('s4geser').oninput=function(){
  if(sdh4)return;var d=R4[r4],v=+$('s4geser').value;gambar4(v);
  if(v===d.x){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Panjang k, luas k^2, volume k^3.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser sampai k = '+d.x+'.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim dan merancang ---- */
var R5=[
  {say:'Dewi: "Dua kubus yang sebangun pasti kongruen karena semua kubus sama bentuknya."',st:[
    {t:'Penilaian?',o:['Salah; kongruen menuntut ukuran sama (rasio 1:1)','Benar'],b:'Salah; kongruen menuntut ukuran sama (rasio 1:1)',p:'Sebangun boleh berbeda ukuran.'},
    {t:'Hubungan sebangun dan kongruen?',o:['Kongruen pasti sebangun, sebangun belum tentu kongruen','Sebangun pasti kongruen','Tidak berhubungan'],b:'Kongruen pasti sebangun, sebangun belum tentu kongruen',p:'Kongruen adalah kasus rasio 1.'}]},
  {say:'Klaim: karena rasio rusuk dua kubus k = 2, rasio volumenya juga 2.',st:[
    {t:'Penilaian?',o:['Salah; rasio volume 2^3 = 8','Benar'],b:'Salah; rasio volume 2^3 = 8',p:'Volume tiga dimensi.'}]},
  {say:'Klaim: dua bola hanya dibedakan jari-jarinya, jadi rasio volumenya sama dengan rasio jari-jari.',st:[
    {t:'Penilaian?',o:['Salah; rasio volumenya k^3','Benar'],b:'Salah; rasio volumenya k^3',p:'Berlaku untuk semua bangun ruang sebangun.'}]},
  {say:'Rancang dua kubus sebangun dengan rasio volume tepat 27:8.',st:[
    {t:'Pasangan rusuk yang valid?',o:['3 cm dan 2 cm','27 cm dan 8 cm','9 cm dan 4 cm'],b:'3 cm dan 2 cm',p:'3^3 = 27 dan 2^3 = 8.'}]},
  {say:'Rancang rasio panjang k agar rasio luas permukaan tepat 16 kali.',st:[
    {t:'k = ?',o:['4','8','16'],b:'4',p:'k^2 = 16.'}]},
  {say:'Rancang rasio k dua kubus agar selisih volume besar dan kecil tepat 7 kali volume kecil.',st:[
    {t:'k^3 - 1 = 7. Maka k = ?',o:['2','3','7'],b:'2',p:'2^3 = 8.'}]},
  {say:'Dua bidang bisa bersilangan seperti dua garis?',st:[
    {t:'Penilaian?',o:['Tidak; bersilangan hanya untuk garis','Ya'],b:'Tidak; bersilangan hanya untuk garis',p:'Dua bidang hanya sejajar atau berpotongan.'}]},
  {say:'Rancang dua rusuk prisma segitiga ABC.DEF yang bersilangan.',st:[
    {t:'Pasangan yang valid?',o:['AB dan DF','AB dan DE','AD dan BE'],b:'AB dan DF',p:'AB dan DF tidak sejajar dan tidak berpotongan.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Nilai klaim dan rancang.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Rasio: panjang k, luas k^2, volume k^3.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Panjang k, luas k^2, volume k^3.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-10'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'ruang',p:1.3,seg:[{v:'AB',w:'merah'},{v:'CG',w:'biru'}],titik:[]});
})();

/* ---- bonus: pasangan rusuk bebas ---- */
function mulaiBonus(){$('bA').value='2';gambarBonus()}
function gambarBonus(){
  var i=+$('bA').value,d=PR1[i];
  $('bNA').textContent=d.a+' dan '+d.b;
  gambarDi('bGambar',{k:'ruang',p:1.3,seg:[{v:d.a,w:'merah'},{v:d.b,w:'biru'}],titik:[]});
  barisTeks('bTanda',[d.a+' dan '+d.b+': '+d.j,KET1[d.j]]);
  msg('bmsg','good','Periksa dua hal: apakah sebidang dan apakah bertemu.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF10 = rakit(DASAR, { kode: 'EF-10', data: DATA_EF10 })
