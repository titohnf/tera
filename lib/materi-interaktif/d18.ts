import { rakit } from './bersama'
import { DATA_D18 } from './latihan/d18'

/**
 * Materi interaktif D-18 "Pemusatan dan Penyebaran" (membandingkan dua
 * kelompok data: rata-rata sama belum berarti sama, jangkauan, kuartil dan
 * IQR, nilai ekstrem, memilih kesimpulan yang adil). Satu halaman HTML
 * mandiri, ditampilkan lewat iframe sandbox di `/mandiri/materi` dan sebagai
 * langkah Belajar di topik Misi D-18.
 *
 * Lima stasiun praktik: 1) geser sebaran kelompok B (rata-rata tetap,
 * jangkauan melebar), 2) hitung mean, median, modus, jangkauan dan bedakan
 * pusat dari sebaran, 3) kuartil dan IQR (diagram kotak), 4) geser satu nilai
 * ekstrem (jangkauan melonjak, IQR dan median bertahan), 5) membandingkan
 * dua kelompok dan menyimpulkan. Bonus: lebarkan sebaran bebas. Lalu tiga
 * stasiun mesin latihan (`bersama.ts`), bahannya di `latihan/d18.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pemusatan dan Penyebaran</title>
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
      <h1>Pemusatan dan Penyebaran</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo bandingkan dua kelompok data!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser sebaran kelompok B.</p>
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
    <p class="say" id="s2say">Pusat dan sebaran.</p>
    <div class="dots" id="s2dots"></div>
    <div class="panel"><div class="alat" id="s2alat"></div><div class="tanda" id="s2tampil"></div></div>
    <div class="tanya" id="s2tanya"></div>
    <div class="aksi pil3" id="s2aksi"></div>
    <div class="msg" id="s2msg"></div>
    <div class="cta"><button class="big main" id="s2next" disabled>Lanjut</button></div>
  </section>

  <!-- 3 -->
  <section class="screen" id="s3">
    <p class="say" id="s3say">Kuartil dan IQR.</p>
    <div class="dots" id="s3dots"></div>
    <div class="panel"><div class="alat" id="s3alat"></div><div class="tanda" id="s3tampil"></div></div>
    <div class="tanya" id="s3tanya"></div>
    <div class="aksi pil3" id="s3aksi"></div>
    <div class="msg" id="s3msg"></div>
    <div class="cta"><button class="big main" id="s3next" disabled>Lanjut</button></div>
  </section>

  <!-- 4 -->
  <section class="screen" id="s4">
    <p class="say" id="s4say">Satu nilai ekstrem.</p>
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
    <p class="say" id="s5say">Bandingkan dan simpulkan.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: lebarkan sebaran</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: lebarkan sebaran kelompok B.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="1" max="8" step="1" value="1" aria-label="Lebar sebaran">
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
  if(id==='intro')setKata('Ayo belajar ukuran pemusatan dan sebaran data!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar ukuran pemusatan dan sebaran data!');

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

/* ---- alat hitung data ---- */
function sMean(a){var s=0;a.forEach(function(x){s+=x});return s/a.length}
function sUrut(a){return a.slice().sort(function(x,y){return x-y})}
function sMed(a){var u=sUrut(a),n=u.length;return n%2?u[(n-1)/2]:(u[n/2-1]+u[n/2])/2}
function sJk(a){var u=sUrut(a);return u[u.length-1]-u[0]}
function sIqr(a){var q=sbKuartil(a);return q.q3-q.q1}
function sTik(lo,hi){return Math.max(1,Math.round((hi-lo)/6/10)*10)||1}

/* ---- stasiun 1: rata-rata sama, sebaran beda ---- */
var R1=[
  {nama:'Nilai ulangan',m:75,A:[70,73,75,77,80],f:[-5,-2,0,2,5],lo:40,hi:110,st:[
    {t:'Apa yang SAMA untuk Kelas A dan Kelas B?',o:['Rata-ratanya, yaitu 75','Jangkauannya','Nilai tertingginya'],b:'Rata-ratanya, yaitu 75',p:'Kedua segitiga hitam berada di 75.'},
    {t:'Apa yang BERBEDA?',o:['Sebarannya: jangkauan B jauh lebih lebar','Rata-ratanya','Banyak siswanya'],b:'Sebarannya: jangkauan B jauh lebih lebar',p:'Jangkauan A = 10, jangkauan B = 50.'},
    {t:'Kelas mana yang nilainya lebih seragam?',o:['Kelas A','Kelas B','Sama, karena rata-ratanya sama'],b:'Kelas A',p:'Sebaran kecil berarti lebih konsisten. Rata-rata sama tidak berarti sebaran sama.'}]},
  {nama:'Tinggi pemain voli (cm)',m:175,A:[170,173,175,177,180],f:[-4,-2,0,2,4],lo:150,hi:200,st:[
    {t:'Rata-rata tinggi kedua tim sama-sama 175 cm. Tim mana yang tingginya lebih seragam?',o:['Tim A (170 sampai 180 cm)','Tim B (155 sampai 195 cm)','Tidak bisa dibandingkan'],b:'Tim A (170 sampai 180 cm)',p:'Jangkauan A = 10, jangkauan B = 40.'},
    {t:'Dari mana kamu tahu sebaran Tim B lebih besar?',o:['Jangkauannya lebih besar','Rata-ratanya lebih besar','Pemainnya lebih banyak'],b:'Jangkauannya lebih besar',p:'Jangkauan = terbesar dikurangi terkecil.'}]},
  {nama:'Roti terjual per hari',m:100,A:[95,98,100,102,105],f:[-12,-5,0,5,12],lo:30,hi:170,st:[
    {t:'Toko mana yang penjualannya lebih stabil?',o:['Toko A (95 sampai 105)','Toko B (40 sampai 160)','Sama, karena rata-ratanya 100'],b:'Toko A (95 sampai 105)',p:'Jangkauan A = 10, jangkauan B = 120.'},
    {t:'Rata-rata sama membuktikan pola penjualan sama. Tepatkah?',o:['Tidak; sebarannya jauh berbeda','Tepat'],b:'Tidak; sebarannya jauh berbeda',p:'Rata-rata saja menyembunyikan sebaran.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function dataB1(k){var d=R1[r1];return d.f.map(function(c){return d.m+c*k})}
function gambar1(k){
  var d=R1[r1],B=dataB1(k),jb=sJk(B);
  gambarDi('s1alat',{k:'sebar',baris:[{l:'A',d:d.A,w:'biru'},{l:'B',d:B,w:'merah'}],lo:d.lo,hi:d.hi,langkah:sTik(d.lo,d.hi),jk:true,rata:true});
  barisTeks('s1tampil',['Rata-rata A = '+fm(sMean(d.A))+' | B = '+fm(sMean(B)),'Jangkauan A = '+sJk(d.A)+' | B = '+jb]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.min='1';sl.max='5';sl.step='1';sl.value='1';sl.disabled=false;
  var t=d.nama+': geser sampai data B menyebar lebar.';
  $('s1say').textContent=t;setKata(t);
  gambar1(1);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Perhatikan segitiga rata-rata dan garis jangkauan saat data B menyebar.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var k=+$('s1geser').value;gambar1(k);
  if(k===5){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Rata-ratanya tetap sama, tetapi data B menyebar jauh lebih lebar.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',R1[r1].st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai ujung kanan.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: hitung pemusatan dan penyebaran ---- */
var R2=[
  {say:'Nilai ulangan 5 siswa: 60, 70, 70, 80, 90.',g:{k:'sebar',baris:[{l:'Nilai',d:[60,70,70,80,90],w:'biru'}],lo:50,hi:100,langkah:10,jk:true,rata:true},st:[
    {t:'Mean = 370 : 5 = ?',o:['74','70','80'],b:'74',p:'60 + 70 + 70 + 80 + 90 = 370.'},
    {t:'Median data yang sudah urut?',o:['70','74','80'],b:'70',p:'Nilai ketiga dari lima.'},
    {t:'Modus (paling sering)?',o:['70','60','90'],b:'70',p:'70 muncul dua kali.'},
    {t:'Jangkauan = 90 dikurangi 60 = ?',o:['30','20','150'],b:'30',p:'Terbesar dikurangi terkecil.'}]},
  {say:'Mana ukuran pemusatan dan mana ukuran penyebaran?',st:[
    {t:'Yang termasuk ukuran PENYEBARAN?',o:['Jangkauan','Mean','Median'],b:'Jangkauan',p:'Jangkauan menunjukkan selebar apa data tersebar.'},
    {t:'Mean, median, dan modus menunjukkan...',o:['letak pusat data','lebar sebaran data','banyak data'],b:'letak pusat data',p:'Pusat dan sebaran adalah dua hal yang berbeda.'}]},
  {say:'Nilai 55, 65, 65, 75, 90.',g:{k:'sebar',baris:[{l:'Nilai',d:[55,65,65,75,90],w:'merah'}],lo:50,hi:100,langkah:10,jk:true,rata:true},st:[
    {t:'Mean?',o:['70','65','75'],b:'70',p:'350 : 5 = 70.'},
    {t:'Median?',o:['65','70','75'],b:'65',p:'Nilai ketiga: 55, 65, 65, 75, 90.'},
    {t:'Jangkauan?',o:['35','25','90'],b:'35',p:'90 − 55 = 35.'}]},
  {say:'Tinggi 6 siswa (cm): 150, 155, 155, 160, 165, 165.',st:[
    {t:'Jumlahnya 950. Mean = 950 : 6 kira-kira?',o:['158,33','160','155'],b:'158,33',p:'950 : 6 ≈ 158,33.'},
    {t:'Jangkauannya?',o:['15','5','165'],b:'15',p:'165 − 150 = 15.'}]}
];
var r2=0;
function mulaiS2(){r2=0;ronde2()}
function ronde2(){
  var d=R2[r2];titik('s2dots',R2.length,r2);
  $('s2say').textContent='Pusat dan sebaran.';setKata(d.say);
  if(d.g)gambarDi('s2alat',d.g);else clear($('s2alat'));
  barisTeks('s2tampil',[d.say]);
  $('s2next').disabled=true;clear($('s2aksi'));msg('s2msg','','Pusat: mean, median, modus. Sebaran: jangkauan.');
  ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
}
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: kuartil dan jangkauan interkuartil ---- */
var R3=[
  {d:[10,12,15,18,20,22,25],st:[
    {t:'Data urut, banyaknya 7. Median (Q2)?',o:['18','15','20'],b:'18',p:'Nilai keempat dari tujuh.'},
    {t:'Q1 = median separuh bawah (10, 12, 15)?',o:['12','10','15'],b:'12',p:'Nilai tengah dari 10, 12, 15.'},
    {t:'Q3 = median separuh atas (20, 22, 25)?',o:['22','20','25'],b:'22',p:'Nilai tengah dari 20, 22, 25.'},
    {t:'IQR = Q3 − Q1 = ?',o:['10','12','15'],b:'10',p:'22 − 12 = 10.'}]},
  {d:[4,6,8,10,12,14,16,18],st:[
    {t:'Banyak data 8 (genap). Median = rata-rata dua nilai tengah (10 dan 12)?',o:['11','10','12'],b:'11',p:'(10 + 12) : 2 = 11.'},
    {t:'Q1 = median dari 4, 6, 8, 10?',o:['7','6','8'],b:'7',p:'(6 + 8) : 2 = 7.'},
    {t:'Q3 = median dari 12, 14, 16, 18?',o:['15','14','16'],b:'15',p:'(14 + 16) : 2 = 15.'},
    {t:'IQR = ?',o:['8','7','11'],b:'8',p:'15 − 7 = 8.'}]},
  {d:[6,8,10,12,14,16,18],st:[
    {t:'Q1 dan Q3 data ini?',o:['8 dan 16','6 dan 18','10 dan 14'],b:'8 dan 16',p:'Q1 dari 6, 8, 10 dan Q3 dari 14, 16, 18.'},
    {t:'IQR = ?',o:['8','12','10'],b:'8',p:'16 − 8 = 8.'}]},
  {d:[2,5,5,6,7,9,10,30],st:[
    {t:'Kotak pada diagram mencakup bagian data yang mana?',o:['Bagian tengah, dari Q1 sampai Q3','Seluruh data','Hanya nilai terbesar'],b:'Bagian tengah, dari Q1 sampai Q3',p:'Kotak adalah separuh data yang di tengah.'},
    {t:'Nilai 30 tampak jauh. Ia memengaruhi apa?',o:['Jangkauan, bukan kotak','Kotak dan jangkauan sama besar','Tidak memengaruhi apa pun'],b:'Jangkauan, bukan kotak',p:'IQR hanya menghitung sebaran bagian tengah.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  var u=sUrut(d.d),t='Data urut: '+u.join(', ')+'.',hi=Math.ceil((u[u.length-1]+1)/10)*10;
  $('s3say').textContent='Kuartil dan IQR.';setKata(t);
  gambarDi('s3alat',{k:'sebar',baris:[{l:'Data',d:u,w:'hijau'}],lo:0,hi:hi,langkah:hi>20?10:5,kotak:true});
  barisTeks('s3tampil',[t]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Q2 = median. Q1 = median separuh bawah. Q3 = median separuh atas.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: nilai ekstrem ---- */
var R4=[
  {nama:'Curah hujan (mm)',dasar:[78,80,85,88,90,95],lo:60,hi:300,min:95,x:300,t:'Geser curah hujan bulan badai sampai 300 mm.',st:[
    {t:'Ukuran sebaran apa yang melonjak?',o:['Jangkauan','IQR','Median'],b:'Jangkauan',p:'Jangkauan hanya memakai nilai terbesar dan terkecil.'},
    {t:'IQR tetap 15. Untuk melihat variasi curah hujan yang NORMAL, pakai...',o:['IQR','Jangkauan'],b:'IQR',p:'IQR hanya melihat bagian tengah data.'}]},
  {nama:'Waktu tempuh (menit)',dasar:[15,15,18,20,22,24],lo:10,hi:90,min:24,x:90,t:'Geser waktu tempuh hari macet sampai 90 menit.',st:[
    {t:'Median dan Q3 hampir tidak bergeser. Jangkauan?',o:['Naik sangat besar','Tetap','Turun'],b:'Naik sangat besar',p:'Dari 9 menjadi 75.'},
    {t:'Mana yang paling tahan terhadap satu nilai ekstrem?',o:['Median dan IQR','Mean dan jangkauan'],b:'Median dan IQR',p:'Keduanya bergantung pada posisi data, bukan besarnya nilai ujung.'}]},
  {nama:'Nilai siswa',dasar:[70,72,74,76,78,80],lo:60,hi:200,min:80,x:200,t:'Geser nilai terakhir sampai 200 (salah catat).',st:[
    {t:'Mean data berubah jauh. Jangkauan juga. IQR?',o:['Tetap 8','Naik sangat besar','Menjadi 0'],b:'Tetap 8',p:'Q1 = 72 dan Q3 = 80, tidak ikut bergeser.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(x){
  var d=R4[r4],a=d.dasar.concat([x]);
  gambarDi('s4alat',{k:'sebar',baris:[{l:'Data',d:a,w:'oranye'}],lo:d.lo,hi:d.hi,langkah:sTik(d.lo,d.hi),kotak:true,jk:true});
  barisTeks('s4tampil',['Median = '+fm(sMed(a))+' | IQR = '+fm(sIqr(a)),'Jangkauan = '+sJk(a)+' | Mean = '+fm(sMean(a))]);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  sl.min=String(d.min);sl.max=String(d.x);sl.step='1';sl.value=String(d.min);sl.disabled=false;
  $('s4say').textContent=d.t;setKata(d.t);
  gambar4(d.min);
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';msg('s4msg','','Perhatikan jangkauan dan IQR saat satu nilai bergeser.');
}
$('s4geser').oninput=function(){
  if(sdh4)return;var d=R4[r4],v=+$('s4geser').value;gambar4(v);
  if(v>=d.x){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Satu nilai ekstrem melonjakkan jangkauan, sedangkan IQR dan median bertahan.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser terus sampai '+d.x+'.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: membandingkan dua kelompok dan menyimpulkan ---- */
var R5=[
  {say:'Waktu kirim (hari). Pemasok X: 3, 4, 4, 5, 4. Pemasok Y: 1, 2, 4, 6, 7. Perusahaan mengutamakan KEPASTIAN.',g:{k:'sebar',baris:[{l:'X',d:[3,4,4,5,4],w:'biru'},{l:'Y',d:[1,2,4,6,7],w:'merah'}],lo:0,hi:8,langkah:1,jk:true,rata:true},st:[
    {t:'Jangkauan X dan Y?',o:['2 dan 6','6 dan 2','4 dan 4'],b:'2 dan 6',p:'5 − 3 = 2 dan 7 − 1 = 6.'},
    {t:'Pemasok yang dipilih?',o:['X, jangkauan kecil sehingga dapat diprediksi','Y, pernah mengirim 1 hari','Keduanya sama, rata-ratanya 4'],b:'X, jangkauan kecil sehingga dapat diprediksi',p:'Rata-rata sama, tetapi X lebih pasti.'}]},
  {say:'Dua mesin sama-sama rata-rata 100 unit per jam. Mesin A berkisar 98 sampai 102, mesin B berkisar 70 sampai 130. Untuk lini presisi tinggi.',g:{k:'sebar',baris:[{l:'A',d:[98,99,100,101,102],w:'biru'},{l:'B',d:[70,85,100,115,130],w:'merah'}],lo:60,hi:140,langkah:20,jk:true,rata:true},st:[
    {t:'Mesin yang lebih stabil?',o:['Mesin A','Mesin B','Sama saja'],b:'Mesin A',p:'Jangkauan A = 4, jangkauan B = 60.'},
    {t:'Jangkauan B lebih besar berarti mesin B lebih produktif. Tepatkah?',o:['Tidak; artinya hasilnya kurang stabil','Tepat'],b:'Tidak; artinya hasilnya kurang stabil',p:'Jangkauan menunjukkan sebaran, bukan jumlah produksi.'}]},
  {say:'Panen rata-rata kedua desa 5 ton per hektar. Desa Sumber berkisar 4,5 sampai 5,5. Desa Makmur berkisar 2 sampai 8. Penyuluhan diberikan ke desa yang paling timpang.',g:{k:'tabel',baris:[['','Rata-rata','Kisaran'],['Sumber','5','4,5 sampai 5,5'],['Makmur','5','2 sampai 8']]},st:[
    {t:'Desa yang lebih membutuhkan penyuluhan?',o:['Makmur, jangkauan 6 menunjukkan ketimpangan besar','Sumber, hasilnya lebih kecil','Tidak ada, rata-ratanya sama'],b:'Makmur, jangkauan 6 menunjukkan ketimpangan besar',p:'Jangkauan Sumber hanya 1.'}]},
  {say:'Laporan: "Rata-rata gaji Divisi A dan B sama-sama Rp6.000.000." Tidak ada keterangan sebaran.',st:[
    {t:'Risiko laporan yang hanya memuat rata-rata?',o:['Menyesatkan; sebaran gaji kedua divisi bisa sangat berbeda','Tidak ada risiko','Rata-rata tidak boleh dilaporkan'],b:'Menyesatkan; sebaran gaji kedua divisi bisa sangat berbeda',p:'Pusat dan sebaran saling melengkapi.'}]},
  {say:'Tiga kelas sama-sama rata-rata 78. Jangkauannya: P = 8, Q = 20, R = 45.',g:{k:'tabel',baris:[['Kelas','P','Q','R'],['Rata-rata','78','78','78'],['Jangkauan','8','20','45']]},st:[
    {t:'Kelas yang nilainya paling seragam?',o:['P','R','Sama, rata-ratanya sama'],b:'P',p:'Jangkauan P paling kecil.'},
    {t:'Kelas R pasti punya siswa-siswa terbaik karena jangkauannya paling besar. Tepatkah?',o:['Tidak; jangkauan besar hanya berarti nilai menyebar lebar','Tepat'],b:'Tidak; jangkauan besar hanya berarti nilai menyebar lebar',p:'Ada yang sangat tinggi dan ada yang sangat rendah.'}]},
  {say:'Kelompok C: 60, 60, 80, 100, 100. Kelompok D: 60, 70, 80, 90, 100.',g:{k:'sebar',baris:[{l:'C',d:[60,60,80,100,100],w:'biru'},{l:'D',d:[60,70,80,90,100],w:'merah'}],lo:50,hi:110,langkah:10,jk:true,rata:true},st:[
    {t:'Rata-rata dan jangkauan C dan D?',o:['Sama: 80 dan 40','Berbeda','Rata-rata sama, jangkauan berbeda'],b:'Sama: 80 dan 40',p:'Keduanya rata-rata 80 dan jangkauan 40.'},
    {t:'Jadi, jangkauan sama berarti sebaran data pasti identik. Tepatkah?',o:['Tidak; titik-titik di antaranya bisa tersebar berbeda','Tepat'],b:'Tidak; titik-titik di antaranya bisa tersebar berbeda',p:'IQR C = 40, IQR D = 30.'}]},
  {say:'Cara membandingkan dua kelompok secara adil.',st:[
    {t:'Yang paling tepat?',o:['Bandingkan pemusatan DAN penyebarannya','Cukup rata-ratanya','Cukup nilai tertingginya'],b:'Bandingkan pemusatan DAN penyebarannya',p:'Keduanya memberi informasi yang berbeda.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Bandingkan dan simpulkan.';setKata(d.say);
  if(d.g)gambarDi('s5alat',d.g);else clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Rata-rata sama belum tentu sebaran sama.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Rata-rata sama belum berarti sama; lihat juga sebarannya.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'D-18'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  var w=$('introGambar');w.style.flexDirection='column';w.style.alignItems='center';w.style.gap='8px';w.appendChild(GBR.sebar({baris:[{l:'A',d:[70,73,75,77,80],w:'biru'},{l:'B',d:[50,65,75,85,100],w:'merah'}],lo:40,hi:110,langkah:10,jk:true,rata:true}));
})();

/* ---- bonus: lebarkan sebaran ---- */
function mulaiBonus(){$('bA').value='1';gambarBonus()}
function gambarBonus(){
  var k=+$('bA').value,A=[70,73,75,77,80],B=[-5,-2,0,2,5].map(function(c){return 75+c*k});
  $('bNA').textContent='Lebar sebaran B: '+k;
  gambarDi('bGambar',{k:'sebar',baris:[{l:'A',d:A,w:'biru'},{l:'B',d:B,w:'merah'}],lo:30,hi:120,langkah:10,jk:true,rata:true});
  barisTeks('bTanda',['Rata-rata A = '+fm(sMean(A))+' | B = '+fm(sMean(B)),'Jangkauan A = '+sJk(A)+' | B = '+sJk(B)]);
  msg('bmsg','good','Rata-rata B tidak berubah, tetapi jangkauannya terus membesar.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_D18 = rakit(DASAR, { kode: 'D-18', data: DATA_D18 })
