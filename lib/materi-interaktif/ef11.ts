import { rakit } from './bersama'
import { DATA_EF11 } from './latihan/ef11'

/**
 * Materi interaktif EF-11 "Komposisi Transformasi Geometri" (komposisi
 * langkah demi langkah, urutan penting, pengecualian yang selalu komutatif,
 * dua refleksi menjadi rotasi, merancang dan memeriksa). Satu halaman HTML
 * mandiri, ditampilkan lewat iframe sandbox di `/mandiri/materi` dan
 * sebagai langkah Belajar di topik Misi EF-11.
 *
 * Lima stasiun praktik (grafik `kartesius` dengan titik awal, antara, akhir):
 * 1) geser tahap komposisi, 2) tukar urutan dan lihat hasil berbeda, 3) yang
 * selalu komutatif (translasi, rotasi sepusat, dilatasi sepusat), 4) geser
 * sudut antar dua cermin (rotasi dua kali sudut), 5) merancang dan memeriksa.
 * Bonus: sudut antar dua cermin bebas. Lalu tiga stasiun mesin latihan
 * (`bersama.ts`), bahannya di `latihan/ef11.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Komposisi Transformasi Geometri</title>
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
      <h1>Komposisi Transformasi Geometri</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo gabungkan transformasi!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser tahap komposisi.</p>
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
    <p class="say" id="s2say">Urutan penting.</p>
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
    <p class="say" id="s3say">Yang selalu komutatif.</p>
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
    <p class="say" id="s4say">Dua refleksi menjadi rotasi.</p>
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
    <p class="say" id="s5say">Merancang dan memeriksa.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: sudut dua cermin bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser sudut antar dua cermin sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="4" step="1" value="2" aria-label="Sudut antar cermin">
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
  if(id==='intro')setKata('Ayo belajar komposisi transformasi!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar komposisi transformasi!');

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

/* ---- alat transformasi ---- */
function tTr(a,b){return {n:'translasi ('+a+', '+b+')',ph:'ditranslasikan oleh ('+a+', '+b+')',f:function(p){return [p[0]+a,p[1]+b]}}}
function tSx(){return {n:'refleksi sumbu-x',ph:'direfleksikan terhadap sumbu-x',f:function(p){return [p[0],-p[1]]}}}
function tSy(){return {n:'refleksi sumbu-y',ph:'direfleksikan terhadap sumbu-y',f:function(p){return [-p[0],p[1]]}}}
function tYx(){return {n:'refleksi garis y = x',ph:'direfleksikan terhadap garis y = x',f:function(p){return [p[1],p[0]]}}}
function tR90(){return {n:'rotasi 90 derajat',ph:'dirotasi 90 derajat berlawanan arah jarum jam terhadap pusat O',f:function(p){return [-p[1],p[0]]}}}
function tR180(){return {n:'rotasi 180 derajat',ph:'dirotasi 180 derajat terhadap pusat O',f:function(p){return [-p[0],-p[1]]}}}
function tDil(k){return {n:'dilatasi faktor '+k,ph:'didilatasi dengan pusat O dan faktor skala '+k,f:function(p){return [k*p[0],k*p[1]]}}}
function kor(p){return '('+p[0]+', '+p[1]+')'}
function skalaR(pts){var m=0;pts.forEach(function(p){m=Math.max(m,Math.abs(p[0]),Math.abs(p[1]))});return Math.min(20,Math.max(6,Math.ceil(m/2)*2+2))}
function jalan(pts,w){var G=[],i;for(i=0;i<pts.length-1;i++)G.push([pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w||'biru']);return G}

/* ---- stasiun 1: komposisi langkah demi langkah ---- */
var R1=[
  {P:[6,-2],T:[tTr(1,5),tSy()],nm:'M',st:[
    {t:'Notasi (T2 o T1)(P): transformasi mana yang diterapkan LEBIH DAHULU?',o:['T1','T2','keduanya sekaligus'],b:'T1',p:'T1 dahulu, hasilnya menjadi masukan T2.'},
    {t:'Translasi (1, 5) pada M(6, -2) memberi...',o:['(7, 3)','(5, -7)','(6, -2)'],b:'(7, 3)',p:'6 + 1 dan -2 + 5.'},
    {t:'Refleksi terhadap sumbu-y mengubah (7, 3) menjadi...',o:['(-7, 3)','(7, -3)','(-7, -3)'],b:'(-7, 3)',p:'x berganti tanda.'}]},
  {P:[6,-2],T:[tR90(),tTr(-3,2)],nm:'M',st:[
    {t:'Rotasi 90 derajat berlawanan arah jarum jam: (x, y) menjadi...',o:['(-y, x)','(y, -x)','(-x, -y)'],b:'(-y, x)',p:'M(6, -2) menjadi (2, 6).'},
    {t:'Lalu translasi (-3, 2) memberi...',o:['(-1, 8)','(5, 4)','(-1, 4)'],b:'(-1, 8)',p:'2 - 3 dan 6 + 2.'}]},
  {P:[4,2],T:[tTr(3,-1),tSx()],nm:'A',st:[
    {t:'Setelah translasi (3, -1), A(4, 2) menjadi...',o:['(7, 1)','(1, 3)','(7, 3)'],b:'(7, 1)',p:'4 + 3 dan 2 - 1.'},
    {t:'Refleksi terhadap sumbu-x: (x, y) menjadi (x, -y). Hasil akhir?',o:['(7, -1)','(-7, 1)','(7, 1)'],b:'(7, -1)',p:'y berganti tanda.'}]},
  {P:[-2,6],T:[tYx(),tSy()],nm:'C',st:[
    {t:'Refleksi terhadap y = x menukar x dan y. C(-2, 6) menjadi...',o:['(6, -2)','(-6, 2)','(2, -6)'],b:'(6, -2)',p:'Koordinat bertukar.'},
    {t:'Lalu refleksi terhadap sumbu-y memberi...',o:['(-6, -2)','(6, 2)','(-6, 2)'],b:'(-6, -2)',p:'x berganti tanda.'}]},
  {P:[3,3],T:[tDil(2),tR180()],nm:'D',st:[
    {t:'Dilatasi faktor 2 pada D(3, 3) memberi...',o:['(6, 6)','(5, 5)','(9, 9)'],b:'(6, 6)',p:'Setiap koordinat dikali 2.'},
    {t:'Rotasi 180 derajat: (x, y) menjadi...',o:['(-x, -y)','(y, x)','(-y, x)'],b:'(-x, -y)',p:'Hasil akhir (-6, -6).'}]},
  {P:[0,5],T:[tR180(),tYx()],nm:'G',st:[
    {t:'G(0, 5) setelah rotasi 180 derajat menjadi...',o:['(0, -5)','(0, 5)','(-5, 0)'],b:'(0, -5)',p:'Kedua koordinat berganti tanda.'},
    {t:'Lalu refleksi terhadap y = x memberi...',o:['(-5, 0)','(0, 5)','(5, 0)'],b:'(-5, 0)',p:'Koordinat bertukar.'}]},
  {P:[6,-2],T:[tYx(),tDil(3)],nm:'M',st:[
    {t:'M(6, -2) direfleksikan terhadap y = x menjadi...',o:['(-2, 6)','(2, -6)','(6, 2)'],b:'(-2, 6)',p:'Bertukar.'},
    {t:'Lalu dilatasi faktor 3 memberi...',o:['(-6, 18)','(-2, 18)','(-6, 6)'],b:'(-6, 18)',p:'Dikali 3.'}]}
];
var r1=0,sdh1=false;
function titikKomp(d){var a=d.T[0].f(d.P),b=d.T[1].f(a);return [d.P,a,b]}
function mulaiS1(){r1=0;ronde1()}
function gambar1(i){
  var d=R1[r1],P=titikKomp(d),r=skalaR(P),T=[],G=[];
  T.push({x:P[0][0],y:P[0][1],l:d.nm+' '+kor(P[0]),w:'biru'});
  if(i>=1){T.push({x:P[1][0],y:P[1][1],l:kor(P[1]),w:'kuning'});G=G.concat(jalan([P[0],P[1]],'biru'))}
  if(i>=2){T.push({x:P[2][0],y:P[2][1],l:kor(P[2]),w:'merah'});G=G.concat(jalan([P[1],P[2]],'merah'))}
  gambarDi('s1alat',{k:'kartesius',r:r,titik:T,garis:G});
  barisTeks('s1tampil',[i===0?d.nm+' '+kor(P[0]):(i===1?'T1 = '+d.T[0].n+': '+kor(P[0])+' menjadi '+kor(P[1]):'T2 = '+d.T[1].n+': '+kor(P[1])+' menjadi '+kor(P[2]))]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
  var t=d.nm+' '+kor(d.P)+': '+d.T[0].n+', lalu '+d.T[1].n+'. Geser sampai bayangan akhir.';
  $('s1say').textContent=t;setKata(t);
  gambar1(0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser: titik awal, hasil T1, hasil T2.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===2){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Terapkan sesuai urutan: T1 dahulu, hasilnya ke T2.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai bayangan akhir.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: urutan penting (tidak komutatif) ---- */
var R2=[
  {P:[1,1],T:[tTr(2,3),tSx()],nm:'R',same:false,st:[
    {t:'Translasi lalu refleksi sumbu-x pada R(1, 1) memberi (3, -4). Refleksi dahulu lalu translasi memberi...',o:['(3, 2)','(3, -4)','(-3, 4)'],b:'(3, 2)',p:'(1, -1) lalu (3, 2).'},
    {t:'Jeni: "translasi lalu refleksi pasti sama dengan refleksi lalu translasi." Penilaian?',o:['Salah; hasilnya (3, -4) dan (3, 2), berbeda','Benar'],b:'Salah; hasilnya (3, -4) dan (3, 2), berbeda',p:'Urutan penting.'}]},
  {P:[3,3],T:[tR90(),tSx()],nm:'E',same:false,st:[
    {t:'Rotasi 90 lalu refleksi sumbu-x pada (3, 3) memberi (-3, -3). Urutan ditukar memberi...',o:['(3, 3)','(-3, -3)','(3, -3)'],b:'(3, 3)',p:'Refleksi (3, -3), lalu rotasi (3, 3).'},
    {t:'Hana: "merotasi lalu merefleksikan PASTI sama dengan sebaliknya." Penilaian?',o:['Salah; umumnya tidak komutatif','Benar'],b:'Salah; umumnya tidak komutatif',p:'Hasilnya berbeda.'}]},
  {P:[2,7],T:[tYx(),tR180()],nm:'Q',same:true,st:[
    {t:'Untuk Q(2, 7), kedua urutan menghasilkan (-7, -2). Karin menyimpulkan SEMUA pasangan transformasi komutatif. Penilaian?',o:['Salah; kebetulan sama pada satu kasus bukan bukti umum','Benar'],b:'Salah; kebetulan sama pada satu kasus bukan bukti umum',p:'Perlu bukti untuk sembarang titik.'},
    {t:'Ivan menemukan hasil sama untuk Q(2, 7). Kesimpulan yang tepat?',o:['Belum cukup untuk menyatakan komutatif','Pasti komutatif'],b:'Belum cukup untuk menyatakan komutatif',p:'Uji sembarang titik atau pakai matriks.'}]},
  {P:[4,1],T:[tTr(1,0),tDil(2)],nm:'K',same:false,st:[
    {t:'Translasi (1, 0) lalu dilatasi 2 pada K(4, 1) memberi (10, 2). Dilatasi dahulu lalu translasi memberi...',o:['(9, 2)','(10, 2)','(5, 2)'],b:'(9, 2)',p:'(8, 2) lalu (9, 2).'}]},
  {P:[5,0],T:[tSx(),tSy()],nm:'N',same:true,st:[
    {t:'Refleksi sumbu-x lalu sumbu-y pada (5, 0): kedua urutan sama. Mengapa umumnya tidak boleh disimpulkan komutatif?',o:['Karena kasus khusus; refleksi pada garis lain bisa menghasilkan hasil berbeda','Karena selalu komutatif','Karena tidak bisa dihitung'],b:'Karena kasus khusus; refleksi pada garis lain bisa menghasilkan hasil berbeda',p:'Titik pada sumbu bukan bukti umum.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function dua(d){var a1=d.T[0].f(d.P),b1=d.T[1].f(a1),a2=d.T[1].f(d.P),b2=d.T[0].f(a2);return {A:[d.P,a1,b1],B:[d.P,a2,b2]}}
function gambar2(i){
  var d=R2[r2],h=dua(d),all=h.A.concat(h.B),r=skalaR(all),T=[{x:d.P[0],y:d.P[1],l:d.nm+' '+kor(d.P),w:'biru'}],G=[];
  if(i>=1){T.push({x:h.A[2][0],y:h.A[2][1],l:kor(h.A[2]),w:'hijau'});G=G.concat(jalan(h.A,'hijau'))}
  if(i>=2){T.push({x:h.B[2][0],y:h.B[2][1],l:kor(h.B[2]),w:'merah'});G=G.concat(jalan(h.B,'merah'))}
  gambarDi('s2alat',{k:'kartesius',r:r,titik:T,garis:G});
  barisTeks('s2tampil',[i===0?d.nm+' '+kor(d.P)+': '+d.T[0].n+' dan '+d.T[1].n:(i===1?'Hijau: '+d.T[0].n+' dahulu, lalu '+d.T[1].n+' memberi '+kor(h.A[2]):'Merah: '+d.T[1].n+' dahulu, lalu '+d.T[0].n+' memberi '+kor(h.B[2])+(d.same?' (kebetulan sama)':' (berbeda)'))]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
  var t=d.nm+' '+kor(d.P)+': '+d.T[0].n+' dan '+d.T[1].n+'. Geser: tukar urutannya.';
  $('s2say').textContent=t;setKata(t);
  gambar2(0);
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';msg('s2msg','','Geser: awal, urutan pertama (hijau), urutan tertukar (merah).');
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===2){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good',d.same?'Hasilnya kebetulan sama pada titik ini.':'Hasilnya berbeda: komposisi umumnya tidak komutatif.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser terus sampai urutan tertukar.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: pengecualian yang selalu komutatif ---- */
var R3=[
  {say:'Dua translasi: (4, 0) lalu (0, 3), dibanding (0, 3) lalu (4, 0).',g:{k:'kartesius',r:6,titik:[{x:0,y:0,l:'P',w:'biru'},{x:4,y:3,l:'(4, 3)',w:'merah'}],garis:[[0,0,4,0,'hijau'],[4,0,4,3,'hijau'],[0,0,0,3,'ungu'],[0,3,4,3,'ungu']]},st:[
    {t:'Hasil akhirnya?',o:['sama, karena penjumlahan vektor komutatif','berbeda','tidak bisa dihitung'],b:'sama, karena penjumlahan vektor komutatif',p:'(4, 3) untuk kedua urutan.'}]},
  {say:'Dua rotasi berpusat sama: 50 derajat lalu 70 derajat. Tiga rotasi: 40, 90, dan 110 derajat.',st:[
    {t:'Rotasi tunggal yang setara dengan 50 lalu 70 derajat?',o:['120 derajat','20 derajat','3.500 derajat'],b:'120 derajat',p:'Sudut dijumlahkan.'},
    {t:'Rotasi tunggal untuk 40, 90, dan 110 derajat?',o:['240 derajat','180 derajat','360 derajat'],b:'240 derajat',p:'40 + 90 + 110.'},
    {t:'Dua rotasi berpusat SAMA selalu komutatif karena...',o:['sudutnya dijumlahkan','sudutnya dikalikan','pusatnya berbeda'],b:'sudutnya dijumlahkan',p:'Penjumlahan komutatif.'}]},
  {say:'Dua dilatasi berpusat sama: faktor 2 lalu faktor 5.',st:[
    {t:'Dilatasi tunggal yang setara?',o:['faktor 10','faktor 7','faktor 3'],b:'faktor 10',p:'Faktor dikalikan; perkalian komutatif.'},
    {t:'Rancang k1 dan k2 agar hasilnya satu dilatasi faktor 12. Pasangan yang valid?',o:['3 dan 4','5 dan 7','2 dan 5'],b:'3 dan 4',p:'3 x 4 = 12.'}]},
  {say:'Karena dua rotasi berpusat SAMA selalu komutatif, apakah dua rotasi berpusat BERBEDA juga pasti komutatif?',st:[
    {t:'Penilaian?',o:['Tidak; pusat berbeda umumnya tidak komutatif','Pasti komutatif'],b:'Tidak; pusat berbeda umumnya tidak komutatif',p:'Syarat pusat sama penting.'}]},
  {say:'Klaim: karena dua translasi dan dua rotasi berpusat sama selalu komutatif, SEMUA pasangan transformasi selalu komutatif.',st:[
    {t:'Penilaian?',o:['Salah; hanya pengecualian tertentu yang selalu komutatif','Benar'],b:'Salah; hanya pengecualian tertentu yang selalu komutatif',p:'Rotasi dengan refleksi umumnya tidak.'},
    {t:'Kesimpulan "komutatif" harus didasarkan pada...',o:['bukti yang berlaku umum','satu contoh titik','kemiripan jenis transformasi'],b:'bukti yang berlaku umum',p:'Bukan satu kasus.'}]},
  {say:'Perkalian matriks umumnya tidak komutatif.',st:[
    {t:'Hubungan dengan komposisi transformasi?',o:['Memberi dasar aljabar mengapa urutan komposisi penting','Tidak berhubungan','Membuat semua komposisi komutatif'],b:'Memberi dasar aljabar mengapa urutan komposisi penting',p:'Komposisi setara perkalian matriks.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Yang selalu komutatif.';setKata(d.say);
  if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Translasi-translasi, rotasi-rotasi sepusat, dan dilatasi-dilatasi sepusat selalu komutatif.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: dua refleksi menjadi rotasi ---- */
var TH=[30,45,60,90,120];
var R4=[
  {x:2,t:'Cermin pertama sumbu-x, cermin kedua membentuk 60 derajat dengannya. Geser sampai sudut 60.',st:[
    {t:'Dua refleksi terhadap garis yang berpotongan di O dengan sudut antar garis 60 derajat setara dengan...',o:['rotasi 120 derajat','rotasi 60 derajat','refleksi'],b:'rotasi 120 derajat',p:'Rotasi = 2 x sudut antar garis.'},
    {t:'Merancang rotasi 120 derajat: sudut antar garis?',o:['60 derajat','120 derajat','240 derajat'],b:'60 derajat',p:'120 : 2.'}]},
  {x:4,t:'Geser sampai sudut 120 derajat.',st:[
    {t:'Rotasi 240 derajat membutuhkan sudut antar garis...',o:['120 derajat','240 derajat','60 derajat'],b:'120 derajat',p:'240 : 2.'}]},
  {x:1,t:'Geser sampai sudut 45 derajat (sumbu-x lalu garis y = x).',st:[
    {t:'Refleksi sumbu-x lalu refleksi y = x setara dengan rotasi berapa derajat?',o:['90','45','180'],b:'90',p:'2 x 45.'}]},
  {x:3,t:'Geser sampai sudut 90 derajat (sumbu-x lalu sumbu-y).',st:[
    {t:'Refleksi sumbu-x lalu sumbu-y setara dengan rotasi...',o:['180 derajat','90 derajat','tidak ada'],b:'180 derajat',p:'Pada N(-4, 1) hasilnya (4, -1) = (-x, -y).'},
    {t:'Feri: "urutan dua refleksi tidak penting." Penilaian?',o:['Keliru; menukar urutan membalik arah rotasi','Benar'],b:'Keliru; menukar urutan membalik arah rotasi',p:'Rotasi 2 teta menjadi -2 teta.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(i){
  var th=TH[i],rd=Math.PI/180,phi=15,P=[4*Math.cos(phi*rd),4*Math.sin(phi*rd)];
  function refl(a,p){var c=Math.cos(2*a*rd),s=Math.sin(2*a*rd);return [p[0]*c+p[1]*s,p[0]*s-p[1]*c]}
  var P1=refl(0,P),P2=refl(th,P1),G=[[-6,0,6,0,'biru'],[-6*Math.cos(th*rd),-6*Math.sin(th*rd),6*Math.cos(th*rd),6*Math.sin(th*rd),'merah']];
  gambarDi('s4alat',{k:'kartesius',r:6,garis:G,titik:[{x:P[0],y:P[1],l:'P',w:'biru'},{x:P1[0],y:P1[1],l:"P'",w:'kuning'},{x:P2[0],y:P2[1],l:"P''",w:'hijau'}]});
  barisTeks('s4tampil',['Sudut antar kedua cermin = '+th+' derajat','Hasil = rotasi 2 x '+th+' = '+(2*th)+' derajat']);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  sl.style.display='';sl.min='0';sl.max='4';sl.step='1';sl.value='0';sl.disabled=false;
  $('s4say').textContent=d.t;setKata(d.t);
  gambar4(0);
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';msg('s4msg','','Geser sudut antar dua cermin: 30, 45, 60, 90, 120 derajat.');
}
$('s4geser').oninput=function(){
  if(sdh4)return;var d=R4[r4],v=+$('s4geser').value;gambar4(v);
  if(v===d.x){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Dua refleksi pada garis yang berpotongan di O sama dengan rotasi sebesar dua kali sudut antar garis.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser sampai sudut '+TH[d.x]+' derajat.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: merancang dan memeriksa ---- */
var R5=[
  {say:'Logo diputar 60 derajat lalu 45 derajat dengan pusat O yang sama.',st:[
    {t:'Rotasi tunggal yang setara?',o:['105 derajat','15 derajat','2.700 derajat'],b:'105 derajat',p:'60 + 45.'}]},
  {say:'Kaligrafi didilatasi faktor 2 lalu faktor 5, pusat sama.',st:[
    {t:'Dilatasi tunggal setara faktor...',o:['10','7','3'],b:'10',p:'2 x 5.'}]},
  {say:'Rancang tiga transformasi yang membuat (2, 3) kembali ke (2, 3).',st:[
    {t:'Rangkaian yang valid?',o:['refleksi sumbu-x, refleksi sumbu-x, rotasi 360 derajat','translasi (1, 1), translasi (1, 1), rotasi 90 derajat','dilatasi 2, dilatasi 3, rotasi 180 derajat'],b:'refleksi sumbu-x, refleksi sumbu-x, rotasi 360 derajat',p:'Dua refleksi yang sama saling membatalkan.'}]},
  {say:'Rancang dua transformasi yang menukar urutannya tetap menghasilkan bayangan SAMA.',st:[
    {t:'Pasangan yang valid?',o:['dua translasi','rotasi dan refleksi sembarang','translasi dan dilatasi'],b:'dua translasi',p:'Penjumlahan vektor komutatif.'}]},
  {say:'Rancang dua transformasi yang bila urutannya ditukar menghasilkan bayangan BERBEDA.',st:[
    {t:'Pasangan yang valid?',o:['translasi (2, 3) dan refleksi sumbu-x','dua translasi','dua dilatasi sepusat'],b:'translasi (2, 3) dan refleksi sumbu-x',p:'Contoh R(1, 1): (3, -4) dan (3, 2).'}]},
  {say:'Rancang dua garis yang berpotongan di O agar dua refleksi berturut-turut setara rotasi 240 derajat.',st:[
    {t:'Sudut antar garis?',o:['120 derajat','240 derajat','60 derajat'],b:'120 derajat',p:'240 : 2.'}]},
  {say:'Menghafal sifat perkalian matriks saja sudah cukup untuk memahami urutan komposisi transformasi geometri.',st:[
    {t:'Penilaian?',o:['Tidak cukup; perlu memahami urutan penerapan dan bukti umum','Cukup'],b:'Tidak cukup; perlu memahami urutan penerapan dan bukti umum',p:'Matriks adalah alat, bukan pengganti penalaran.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Merancang dan memeriksa.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Periksa urutan dan jenis transformasinya.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Urutan penting; dua refleksi menjadi rotasi.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-11'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'kartesius',r:8,titik:[{x:6,y:-2,l:'M',w:'biru'},{x:7,y:3,l:"M'",w:'kuning'},{x:-7,y:3,l:"M''",w:'merah'}],garis:[[6,-2,7,3,'biru'],[7,3,-7,3,'merah']]});
})();

/* ---- bonus: sudut dua cermin bebas ---- */
function mulaiBonus(){$('bA').value='2';gambarBonus()}
function gambarBonus(){
  var i=+$('bA').value,th=TH[i],rd=Math.PI/180,P=[4*Math.cos(15*rd),4*Math.sin(15*rd)];
  function refl(a,p){var c=Math.cos(2*a*rd),s=Math.sin(2*a*rd);return [p[0]*c+p[1]*s,p[0]*s-p[1]*c]}
  var P1=refl(0,P),P2=refl(th,P1);
  $('bNA').textContent='Sudut antar cermin: '+th+' derajat';
  gambarDi('bGambar',{k:'kartesius',r:6,garis:[[-6,0,6,0,'biru'],[-6*Math.cos(th*rd),-6*Math.sin(th*rd),6*Math.cos(th*rd),6*Math.sin(th*rd),'merah']],titik:[{x:P[0],y:P[1],l:'P',w:'biru'},{x:P1[0],y:P1[1],l:"P'",w:'kuning'},{x:P2[0],y:P2[1],l:"P''",w:'hijau'}]});
  barisTeks('bTanda',['Rotasi hasil = 2 x '+th+' = '+(2*th)+' derajat']);
  msg('bmsg','good','Dua refleksi pada garis berpotongan setara rotasi dua kali sudut antar garis.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF11 = rakit(DASAR, { kode: 'EF-11', data: DATA_EF11 })
