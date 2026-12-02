import { rakit } from './bersama'
import { DATA_EF14 } from './latihan/ef14'

/**
 * Materi interaktif EF-14 "Pusat dan Sebaran Data" (mean, median, modus,
 * jangkauan, ragam, simpangan baku, simpangan rata-rata, kuartil dan IQR,
 * data berkelompok, melengkapi data). Satu halaman HTML mandiri, ditampilkan
 * lewat iframe sandbox di `/mandiri/materi` dan sebagai langkah Belajar di
 * topik Misi EF-14.
 *
 * Lima stasiun praktik (renderer `sebar`, `histogram`, dan tabel):
 * 1) geser ukuran pemusatan dan jangkauan, 2) ragam dan simpangan baku
 * langkah demi langkah, 3) kuartil dan keterbatasan jangkauan, 4) data
 * berkelompok (kelas modus, Tb, p), 5) melengkapi data dan menilai klaim.
 * Bonus: ukuran pada satu data bebas. Lalu tiga stasiun mesin latihan
 * (`bersama.ts`), bahannya di `latihan/ef14.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pusat dan Sebaran Data</title>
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
      <h1>Pusat dan Sebaran Data</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo ukur pusat dan sebaran data!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser ukuran data.</p>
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
    <p class="say" id="s2say">Ragam dan simpangan baku.</p>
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
    <p class="say" id="s3say">Kuartil dan jangkauan.</p>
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
    <p class="say" id="s4say">Data berkelompok.</p>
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
    <p class="say" id="s5say">Melengkapi data dan menilai klaim.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: ukuran data bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser ukuran data sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="3" step="1" value="1" aria-label="Ukuran data">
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
  if(id==='intro')setKata('Ayo belajar pusat dan sebaran data!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar pusat dan sebaran data!');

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

/* ---- alat hitung statistik ---- */
function stMean(a){var s=0;a.forEach(function(x){s+=x});return s/a.length}
function stUrut(a){return a.slice().sort(function(x,y){return x-y})}
function stMed(a){var u=stUrut(a),n=u.length;return n%2?u[(n-1)/2]:(u[n/2-1]+u[n/2])/2}
function stModus(a){var c={},m=0,r=[];a.forEach(function(x){c[x]=(c[x]||0)+1;m=Math.max(m,c[x])});Object.keys(c).forEach(function(k){if(c[k]===m&&m>1)r.push(+k)});return r}
function stFm(x){return String(Math.round(x*100)/100).replace('.',',')}

/* ---- stasiun 1: ukuran pemusatan dan jangkauan ---- */
var MD1=['data','rata-rata','jangkauan','median dan kuartil'];
var R1=[
  {d:[60,65,70,70,75,80,80,80,85,85],lo:50,hi:90,lg:10,x:3,t:'Nilai 10 siswa. Geser sampai median dan kuartil.',st:[
    {t:'Banyak data 10 (genap). Median dihitung dengan...',o:['merata-ratakan dua nilai tengah (75 dan 80)','memilih salah satu nilai tengah','mengambil nilai terbesar'],b:'merata-ratakan dua nilai tengah (75 dan 80)',p:'Median = 77,5.'},
    {t:'Memilih salah satu dari dua nilai tengah secara bebas. Tepatkah?',o:['Tidak; harus dirata-ratakan','Tepat'],b:'Tidak; harus dirata-ratakan',p:'Data genap punya dua nilai tengah.'},
    {t:'Modus data ini?',o:['80','75','85'],b:'80',p:'Muncul tiga kali.'},
    {t:'Jangkauan = 85 - 60 = ?',o:['25','145','30'],b:'25',p:'Nilai tertinggi dikurangi terendah.'},
    {t:'Rata-rata 75. Banyak siswa yang nilainya LEBIH BESAR dari rata-rata?',o:['5','4','6'],b:'5',p:'80, 80, 80, 85, 85.'}]},
  {d:[50,55,60,65,70,70,80],lo:40,hi:90,lg:10,x:2,t:'Nilai 7 siswa. Geser sampai jangkauan.',st:[
    {t:'Jangkauan = 80 - 50 = ?',o:['30','25','35'],b:'30',p:'Terbesar dikurangi terkecil.'},
    {t:'Median data ganjil (7 data) adalah nilai...',o:['ke-4, yaitu 65','ke-3','ke-7'],b:'ke-4, yaitu 65',p:'Satu nilai tengah.'},
    {t:'Modus?',o:['70','65','80'],b:'70',p:'Muncul dua kali.'}]},
  {d:[65,70,70,75,80,90],lo:60,hi:95,lg:5,x:1,t:'Nilai try out 6 siswa. Geser sampai rata-rata.',st:[
    {t:'Rata-rata = jumlah seluruh nilai dibagi ...',o:['banyak data','nilai terbesar','jangkauan'],b:'banyak data',p:'450 : 6 = 75.'},
    {t:'Median?',o:['72,5','70','75'],b:'72,5',p:'(70 + 75) : 2.'},
    {t:'Banyak siswa dengan nilai di atas rata-rata 75?',o:['2','3','1'],b:'2',p:'80 dan 90.'},
    {t:'Median lebih tahan terhadap pencilan dibanding mean. Tepatkah?',o:['Tepat','Tidak'],b:'Tepat',p:'Median bergantung posisi, bukan besarnya nilai ekstrem.'}]},
  {d:[60,60,65,70,75,75],lo:55,hi:80,lg:5,x:3,t:'Nilai 6 siswa dengan dua modus. Geser sampai median.',st:[
    {t:'Modus data ini?',o:['60 dan 75 (bimodal)','60 saja','tidak ada'],b:'60 dan 75 (bimodal)',p:'Keduanya muncul dua kali.'},
    {t:'Setiap kumpulan data pasti memiliki modus yang unik. Tepatkah?',o:['Tidak; bisa lebih dari satu atau tidak ada','Tepat'],b:'Tidak; bisa lebih dari satu atau tidak ada',p:'Bimodal atau tanpa modus.'}]},
  {d:[10,20,30,40,50],lo:0,hi:60,lg:10,x:0,t:'Lima nilai yang semuanya berbeda. Geser kembali ke data.',st:[
    {t:'Modus data ini?',o:['tidak ada','10','50'],b:'tidak ada',p:'Tidak ada nilai yang berulang.'},
    {t:'Modus dapat dipakai pada data kategori (mis. warna favorit), mean dan median umumnya tidak. Tepatkah?',o:['Tepat','Tidak'],b:'Tepat',p:'Kategori tidak bisa dirata-ratakan.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(m){
  var d=R1[r1];
  gambarDi('s1alat',{k:'sebar',baris:[{l:'Data',d:d.d,w:'biru'}],lo:d.lo,hi:d.hi,langkah:d.lg,jk:m===2,rata:m===1,kotak:m===3});
  var md=stModus(d.d),a=stMean(d.d);
  barisTeks('s1tampil',[m===0?'Banyak data '+d.d.length:(m===1?'Rata-rata = '+stFm(a):(m===2?'Jangkauan = '+(Math.max.apply(null,d.d)-Math.min.apply(null,d.d)):'Median = '+stFm(stMed(d.d)))),'Modus: '+(md.length?md.join(' dan '):'tidak ada')]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='3';sl.step='1';sl.value=String((d.x+1)%4);sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1((d.x+1)%4);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser: data, rata-rata, jangkauan, median dan kuartil.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.x){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Mean, median, modus, dan jangkauan memberi gambaran yang berbeda.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser ke '+MD1[d.x]+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: ragam dan simpangan baku ---- */
var R2=[
  {d:[7,9,10,11,13],t:'Data 7, 9, 10, 11, 13 (mean 10). Geser sampai ragam.',st:[
    {t:'Jumlah deviasi (-3) + (-1) + 0 + 1 + 3 = 0. Rudi menyimpulkan ragam 0. Kekeliruannya?',o:['Deviasi harus dikuadratkan dahulu agar tidak saling meniadakan','Tidak ada kekeliruan','Ragam seharusnya 3'],b:'Deviasi harus dikuadratkan dahulu agar tidak saling meniadakan',p:'Jumlah deviasi selalu 0.'},
    {t:'Ragam = rata-rata kuadrat deviasi = 20 : 5 = ?',o:['4','20','2'],b:'4',p:'9 + 1 + 0 + 1 + 9 = 20.'},
    {t:'Simpangan baku = akar ragam = ?',o:['2','4','16'],b:'2',p:'Akar 4.'},
    {t:'Simpangan rata-rata = rata-rata nilai mutlak deviasi = 8 : 5 = ?',o:['1,6','2','4'],b:'1,6',p:'3 + 1 + 0 + 1 + 3 = 8.'}]},
  {d:[6,8,9,10,12],t:'Data 6, 8, 9, 10, 12 (mean 9). Geser sampai ragam.',st:[
    {t:'Ragam data ini?',o:['4','20','5'],b:'4',p:'Deviasi sama: -3, -1, 0, 1, 3.'},
    {t:'Dua data berragam sama pasti berbentuk sebaran identik. Tepatkah?',o:['Tidak; bentuk sebaran bisa berbeda','Tepat'],b:'Tidak; bentuk sebaran bisa berbeda',p:'Ragam hanya ringkasan satu angka.'}]},
  {d:[7,9,10,11,13],t:'Kembali ke data pertama. Geser sampai simpangan baku.',st:[
    {t:'Ragam bernilai negatif bila sebagian besar data di bawah mean. Tepatkah?',o:['Tidak; ragam selalu 0 atau positif karena kuadrat','Tepat'],b:'Tidak; ragam selalu 0 atau positif karena kuadrat',p:'Kuadrat tidak negatif.'},
    {t:'Satuan simpangan baku dibanding ragam?',o:['simpangan baku sama dengan satuan data, ragam satuan kuadrat','keduanya satuan kuadrat','keduanya sama dengan satuan data'],b:'simpangan baku sama dengan satuan data, ragam satuan kuadrat',p:'Akar mengembalikan satuan.'},
    {t:'Ragam dan simpangan baku selalu bernilai sama. Tepatkah?',o:['Tidak; simpangan baku adalah akar ragam','Tepat'],b:'Tidak; simpangan baku adalah akar ragam',p:'Sama hanya bila ragam 0 atau 1.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(i){
  var d=R2[r2],a=stMean(d.d),dev=d.d.map(function(x){return x-a}),kd=dev.map(function(x){return x*x}),rag=kd.reduce(function(p,q){return p+q},0)/d.d.length;
  var B=[['x'].concat(d.d.map(String))];
  if(i>=1)B.push(['d'].concat(dev.map(function(x){return stFm(x)})));
  if(i>=2)B.push(['d2'].concat(kd.map(function(x){return stFm(x)})));
  gambarDi('s2alat',{k:'tabel',baris:B});
  var ar=dev.reduce(function(p,q){return p+Math.abs(q)},0)/d.d.length;
  barisTeks('s2tampil',[i===0?'Rata-rata = '+stFm(a):(i===1?'Deviasi d = x - '+stFm(a)+' (jumlahnya 0)':(i===2?'Kuadrat deviasi d2 (jumlah '+stFm(kd.reduce(function(p,q){return p+q},0))+')':'Ragam = '+stFm(rag)+' | simpangan baku = '+stFm(Math.sqrt(rag))+' | simpangan rata-rata = '+stFm(ar)))]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  sl.style.display='';sl.min='0';sl.max='3';sl.step='1';sl.value='0';sl.disabled=false;
  $('s2say').textContent=d.t;setKata(d.t);
  gambar2(0);
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';msg('s2msg','','Geser: data, deviasi, kuadrat deviasi, hasil.');
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===3){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','Ragam: rata-rata kuadrat deviasi. Simpangan baku: akarnya.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser terus sampai hasil.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: kuartil, IQR, dan keterbatasan jangkauan ---- */
var R3=[
  {say:'Data terurut 8 nilai: 2, 4, 6, 8, 10, 12, 14, 16.',g:{k:'sebar',baris:[{l:'Data',d:[2,4,6,8,10,12,14,16],w:'hijau'}],lo:0,hi:18,langkah:2,kotak:true},st:[
    {t:'Q1 = median separuh bawah (2, 4, 6, 8) = ?',o:['5','4','6'],b:'5',p:'(4 + 6) : 2.'},
    {t:'Q3 = median separuh atas (10, 12, 14, 16) = ?',o:['13','12','14'],b:'13',p:'(12 + 14) : 2.'},
    {t:'IQR = Q3 - Q1 = ?',o:['8','7','11'],b:'8',p:'13 - 5.'}]},
  {say:'Suatu data memiliki Q1 = 5 dan IQR = 8.',st:[
    {t:'Kuartil ketiga Q3 = Q1 + IQR = ?',o:['13','3','40'],b:'13',p:'5 + 8.'}]},
  {say:'Dua kelompok berjangkauan sama (60 sampai 90): A = 60, 62, 64, 66, 68, 90; B = 60, 70, 75, 80, 85, 90.',g:{k:'sebar',baris:[{l:'A',d:[60,62,64,66,68,90],w:'biru'},{l:'B',d:[60,70,75,80,85,90],w:'merah'}],lo:55,hi:95,langkah:5,jk:true},st:[
    {t:'Mengapa jangkauan tidak cukup menggambarkan sebaran?',o:['hanya memakai nilai terbesar dan terkecil, tidak sebaran nilai di antaranya','karena dikalikan','karena memakai semua nilai'],b:'hanya memakai nilai terbesar dan terkecil, tidak sebaran nilai di antaranya',p:'Kedua kelompok berjangkauan 30 tetapi sebarannya berbeda.'},
    {t:'Dua kumpulan data berjangkauan sama pasti simpangan bakunya sama. Tepatkah?',o:['Tidak','Tepat'],b:'Tidak',p:'Jangkauan hanya dua nilai ujung.'}]},
  {say:'Median lebih tahan pencilan dibanding mean; IQR lebih tahan pencilan dibanding jangkauan.',st:[
    {t:'Ukuran yang paling terpengaruh nilai ekstrem?',o:['jangkauan dan mean','median dan IQR','modus saja'],b:'jangkauan dan mean',p:'Keduanya bergantung pada besarnya nilai ujung.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Kuartil dan jangkauan.';setKata(d.say);
  if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','IQR = Q3 - Q1: sebaran bagian tengah data.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: data berkelompok ---- */
var K1=[{l:'50-59',f:4},{l:'60-69',f:6},{l:'70-79',f:10},{l:'80-89',f:6},{l:'90-99',f:4}];
var K2=[{l:'10-19',f:2},{l:'20-29',f:3},{l:'30-39',f:5},{l:'40-49',f:3},{l:'50-59',f:2}];
var R4=[
  {sl:true,K:K1,x:3,t:'Nilai ujian 30 siswa. Geser sampai KELAS MODUS (frekuensi terbanyak).',st:[
    {t:'Kelas modus adalah kelas dengan...',o:['frekuensi terbanyak','nilai tertinggi','batas bawah terkecil'],b:'frekuensi terbanyak',p:'Batang tertinggi, yaitu 70-79.'},
    {t:'Tepi bawah kelas (Tb) dari kelas 70-79?',o:['69,5','70','70,5'],b:'69,5',p:'Batas bawah dikurangi 0,5.'},
    {t:'Panjang kelas p untuk 70-79?',o:['10','9','8'],b:'10',p:'79 - 70 + 1 = 10.'},
    {t:'Jika frekuensi kelas modus 10 dan kelas sebelumnya 6, selisih d1 = ?',o:['4','6','10'],b:'4',p:'10 - 6.'}]},
  {sl:true,K:K2,x:3,t:'Usia 15 orang. Geser sampai kelas modus.',st:[
    {t:'Kelas modus usia?',o:['30-39','20-29','40-49'],b:'30-39',p:'Frekuensi 5.'},
    {t:'Banyak orang total 15. Jumlah frekuensi 2 + 3 + f + 3 + 2 = 15. Maka f = ?',o:['5','4','6'],b:'5',p:'15 - 10.'}]},
  {say:'Tabel nilai 30 siswa: 4, 6, f, 6, 4.',g:{k:'histogram',kelas:K1.map(function(k,i){return {l:k.l,f:i===2?0:k.f}}),sorot:3},st:[
    {t:'4 + 6 + f + 6 + 4 = 30. Maka f = ?',o:['10','8','12'],b:'10',p:'30 - 20.'}]},
  {say:'Rentang nilai 50 sampai 99 dibagi kelas dengan panjang 10.',st:[
    {t:'Banyak kelas interval?',o:['5','4','6'],b:'5',p:'50-59, 60-69, 70-79, 80-89, 90-99.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(i){
  var d=R4[r4];
  gambarDi('s4alat',{k:'histogram',kelas:d.K,sorot:i>0?i:undefined});
  barisTeks('s4tampil',[i===0?'Geser untuk menyorot kelas.':'Kelas '+d.K[i-1].l+', frekuensi '+d.K[i-1].f]);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='5';sl.step='1';sl.value='0';sl.disabled=false;
    $('s4say').textContent=d.t;setKata(d.t);gambar4(0);
    msg('s4msg','','Geser untuk menyorot kelas satu per satu.');
  }else{
    sl.style.display='none';
    $('s4say').textContent='Data berkelompok.';setKata(d.say);
    if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
    barisTeks('s4tampil',[d.say]);msg('s4msg','','Tb = batas bawah - 0,5; p = panjang kelas.');
    ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
  }
}
$('s4geser').oninput=function(){
  if(sdh4)return;var d=R4[r4],v=+$('s4geser').value;gambar4(v);
  if(v===d.x){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Ini kelas modus: batang tertinggi.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser sampai kelas ke-'+d.x+'.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: melengkapi data dan menilai klaim ---- */
var R5=[
  {say:'4 dari 5 data: 7, 9, 11, 13. Agar rata-rata tepat 10.',st:[
    {t:'Data kelima = 5 x 10 - (7 + 9 + 11 + 13) = ?',o:['10','8','12'],b:'10',p:'50 - 40.'}]},
  {say:'4 data: 6, 8, 10, x. Agar rata-rata tepat 9.',st:[
    {t:'x = 4 x 9 - 24 = ?',o:['12','9','10'],b:'12',p:'36 - 24.'}]},
  {say:'3 data: x, 10, 16. Agar rata-rata tepat 12.',st:[
    {t:'x = 3 x 12 - 26 = ?',o:['10','12','8'],b:'10',p:'36 - 26.'}]},
  {say:'5 data: x, 9, 10, 11, 13 dengan mean 10 DAN ragam 4.',st:[
    {t:'Dari mean: x = 50 - 43 = 7. Apakah ragamnya 4?',o:['ya, deviasi -3, -1, 0, 1, 3 memberi 20 : 5 = 4','tidak'],b:'ya, deviasi -3, -1, 0, 1, 3 memberi 20 : 5 = 4',p:'x = 7 memenuhi keduanya.'}]},
  {say:'Klaim: ragam dan simpangan baku selalu bernilai sama.',st:[
    {t:'Penilaian?',o:['Salah; simpangan baku adalah akar ragam','Benar'],b:'Salah; simpangan baku adalah akar ragam',p:'Misalnya ragam 4 dan simpangan baku 2.'}]},
  {say:'Klaim: ragam sama berarti bentuk sebaran identik; jangkauan sama berarti simpangan baku sama.',st:[
    {t:'Penilaian?',o:['Keduanya salah; ringkasan satu angka tidak menentukan bentuk sebaran','Keduanya benar'],b:'Keduanya salah; ringkasan satu angka tidak menentukan bentuk sebaran',p:'Dua kelompok bisa berangka sama tetapi berbentuk beda.'}]},
  {say:'Klaim: ragam dapat negatif jika sebagian besar data di bawah mean.',st:[
    {t:'Penilaian?',o:['Salah; ragam dari kuadrat sehingga tidak negatif','Benar'],b:'Salah; ragam dari kuadrat sehingga tidak negatif',p:'Deviasi negatif dikuadratkan menjadi positif.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Melengkapi data dan menilai klaim.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Jumlah data = rata-rata x banyak data.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Pusat dan sebaran memberi gambaran yang berbeda.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-14'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'histogram',kelas:K1,sorot:3});
})();

/* ---- bonus: ukuran data bebas ---- */
function mulaiBonus(){$('bA').value='1';gambarBonus()}
function gambarBonus(){
  var m=+$('bA').value,d=[65,70,70,75,80,90];
  $('bNA').textContent='Ukuran: '+MD1[m];
  gambarDi('bGambar',{k:'sebar',baris:[{l:'Data',d:d,w:'biru'}],lo:60,hi:95,langkah:5,jk:m===2,rata:m===1,kotak:m===3});
  barisTeks('bTanda',[m===0?'Data 65, 70, 70, 75, 80, 90':(m===1?'Rata-rata = '+stFm(stMean(d)):(m===2?'Jangkauan = '+(90-65):'Median = '+stFm(stMed(d))))]);
  msg('bmsg','good','Setiap ukuran menyoroti hal yang berbeda.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF14 = rakit(DASAR, { kode: 'EF-14', data: DATA_EF14 })
