import { rakit } from './bersama'
import { DATA_EF09 } from './latihan/ef09'

/**
 * Materi interaktif EF-09 "Barisan dan Deret Geometri" (rasio dengan
 * pembagian, suku ke-n, jumlah n suku, jumlah tak hingga dan konvergensi,
 * rasio negatif, pasangan simetris, soal cerita). Satu halaman HTML mandiri,
 * ditampilkan lewat iframe sandbox di `/mandiri/materi` dan sebagai langkah
 * Belajar di topik Misi EF-09.
 *
 * Lima stasiun praktik (renderer `barisangeo`): 1) rasio dan suku ke-n,
 * 2) jumlah n suku pertama (batang jumlah parsial), 3) jumlah tak hingga
 * (jumlah parsial mendekati garis S tak hingga), 4) pasangan simetris dan
 * deret yang tak konvergen, 5) soal cerita dan merancang. Bonus: geser n
 * bebas. Lalu tiga stasiun mesin latihan (`bersama.ts`), bahannya di
 * `latihan/ef09.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Barisan dan Deret Geometri</title>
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
      <h1>Barisan dan Deret Geometri</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo lipatgandakan bilangan!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser banyak suku.</p>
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
    <p class="say" id="s2say">Jumlah n suku.</p>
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
    <p class="say" id="s3say">Jumlah tak hingga.</p>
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
    <p class="say" id="s4say">Pasangan simetris dan konvergensi.</p>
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
    <p class="say" id="s5say">Soal cerita dan merancang.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: jumlah mendekati batas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser banyak suku, lihat jumlah mendekati batas.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="1" max="8" step="1" value="4" aria-label="Banyak suku">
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
  if(id==='intro')setKata('Ayo belajar barisan dan deret geometri!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar barisan dan deret geometri!');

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

/* ---- alat bantu geometri ---- */
function unGeo(a,r,n){return a*Math.pow(r,n-1)}
function snGeo(a,r,n){return r===1?a*n:a*(Math.pow(r,n)-1)/(r-1)}
function fG(x){return String(Math.round(x*100)/100).replace('.',',')}

/* ---- stasiun 1: rasio dan suku ke-n ---- */
var R1=[
  {a:5,r:2,T:7,t:'Barisan 5, 10, 20, 40, ... Geser sampai suku ke-7.',st:[
    {t:'Rasio dicari dengan...',o:['membagi suku dengan suku sebelumnya','mengurangkan suku dengan suku sebelumnya','menjumlahkan dua suku'],b:'membagi suku dengan suku sebelumnya',p:'r = Un : U(n - 1).'},
    {t:'Rumus suku ke-n barisan geometri?',o:['Un = a x r^(n - 1)','Un = a + (n - 1) r','Un = a x r x n'],b:'Un = a x r^(n - 1)',p:'Pangkat (n - 1).'},
    {t:'U7 = 5 x 2^6 = ?',o:['320','70','640'],b:'320',p:'5 x 64.'}]},
  {a:4,r:3,T:5,t:'Barisan 4, 12, 36, 108, ... Geser sampai suku ke-5.',st:[
    {t:'Andi mencari rasio dengan 12 - 4 = 8. Kekeliruannya?',o:['Memakai pengurangan; seharusnya 12 : 4 = 3','Tidak ada kekeliruan','Seharusnya dijumlahkan'],b:'Memakai pengurangan; seharusnya 12 : 4 = 3',p:'Pengurangan untuk beda aritmatika.'},
    {t:'U5 = 4 x 3^4 = ?',o:['324','48','80'],b:'324',p:'4 x 81.'}]},
  {a:3,r:4,T:5,t:'Barisan 3, 12, 48, ... Geser sampai suku ke-5.',st:[
    {t:'Kirana menghitung U5 = 3 + (4)(4) = 19. Kekeliruannya?',o:['Memakai rumus aritmatika; geometri memakai a x r^(n - 1)','Tidak ada kekeliruan','Seharusnya dikalikan 5'],b:'Memakai rumus aritmatika; geometri memakai a x r^(n - 1)',p:'U5 = 3 x 4^4 = 768.'},
    {t:'U5 = ?',o:['768','19','60'],b:'768',p:'3 x 256.'}]},
  {a:6,r:3,T:6,t:'Barisan 6, 18, 54, ... Geser sampai suku ke-6.',st:[
    {t:'U6 = 6 x 3^5 = ?',o:['1.458','486','108'],b:'1.458',p:'6 x 243.'},
    {t:'U3 = 18 dan U6 = 486. Rasio dari (486 : 18) = 27 = r^3. Maka r?',o:['3','9','27'],b:'3',p:'3^3 = 27.'}]},
  {a:7,r:-2,T:5,t:'Barisan 7, -14, 28, ... (rasio -2). Geser sampai suku ke-5.',st:[
    {t:'Tanda suku-suku dengan rasio negatif...',o:['berselang-seling','selalu positif','selalu negatif'],b:'berselang-seling',p:'Dikalikan -2 membalik tanda.'},
    {t:'U5 = 7 x (-2)^4 = ?',o:['112','-112','56'],b:'112',p:'7 x 16.'},
    {t:'Barisan dengan rasio negatif tetap barisan geometri yang sah?',o:['Ya, rasio tidak harus positif','Tidak'],b:'Ya, rasio tidak harus positif',p:'Selama rasionya tetap.'}]},
  {a:100,r:0.2,T:5,t:'Barisan 100, 20, 4, ... Geser sampai suku ke-5.',st:[
    {t:'Farhan mencari rasio dengan 100 - 20 = 80. Kekeliruannya?',o:['Memakai pengurangan; seharusnya 20 : 100 = 1/5','Tidak ada kekeliruan','Seharusnya 100 : 20'],b:'Memakai pengurangan; seharusnya 20 : 100 = 1/5',p:'Rasio pecahan tetap dicari dengan pembagian.'},
    {t:'Barisan dengan 0 < r < 1 disebut...',o:['turun, suku mendekati 0','naik','konstan'],b:'turun, suku mendekati 0',p:'Suku makin kecil.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(n){
  var d=R1[r1];
  gambarDi('s1alat',{k:'barisangeo',a:d.a,r:d.r,n:n,sorot:[n],nilai:n<=7});
  barisTeks('s1tampil',['a = '+fG(d.a)+', r = '+fG(d.r),'U'+n+' = '+fG(d.a)+' x ('+fG(d.r)+')^'+(n-1)+' = '+fG(unGeo(d.a,d.r,n))]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='2';sl.max='8';sl.step='1';sl.value='2';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(2);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser n dan lihat suku terakhir yang bertanda merah.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.T){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Un = a x r^(n - 1): tiap suku dikali rasio.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai n = '+d.T+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: jumlah n suku pertama ---- */
var R2=[
  {a:2,r:3,T:6,t:'Deret 2 + 6 + 18 + 54 + ... Geser sampai S6.',st:[
    {t:'Rumus Sn deret geometri untuk r tidak 1?',o:['Sn = a (r^n - 1) / (r - 1)','Sn = n/2 (2a + (n - 1) b)','Sn = a / (1 - r)'],b:'Sn = a (r^n - 1) / (r - 1)',p:'Bentuk ini praktis untuk r lebih dari 1.'},
    {t:'S6 = 2 (3^6 - 1) / (3 - 1) = ?',o:['728','1.458','364'],b:'728',p:'2 x 728 : 2.'},
    {t:'Bentuk a (1 - r^n) / (1 - r) dibanding a (r^n - 1) / (r - 1)?',o:['ekuivalen; hanya tanda pembilang dan penyebut dibalik','berbeda hasilnya','hanya untuk r kurang dari 1'],b:'ekuivalen; hanya tanda pembilang dan penyebut dibalik',p:'Keduanya hasilnya sama.'}]},
  {a:4,r:3,T:6,t:'Deret 4 + 12 + 36 + ... Geser sampai S6.',st:[
    {t:'S6 = 4 (3^6 - 1) / (3 - 1) = ?',o:['1.456','2.916','728'],b:'1.456',p:'4 x 728 : 2.'}]},
  {a:2,r:3,T:3,t:'Rancang r agar a = 2 dan S3 = 26. Geser sampai S3.',st:[
    {t:'S3 = 2 + 2r + 2r^2 = 26. Rasio r?',o:['3','2','4'],b:'3',p:'2 + 6 + 18 = 26.'},
    {t:'Jika r = 1, rumus Sn = a (r^n - 1) / (r - 1) tidak dapat dipakai karena...',o:['penyebut r - 1 bernilai 0','pembilang menjadi 1','r harus bulat'],b:'penyebut r - 1 bernilai 0',p:'Untuk r = 1, Sn = n x a.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(n){
  var d=R2[r2];
  gambarDi('s2alat',{k:'barisangeo',a:d.a,r:d.r,n:n,jumlah:true,sorot:[n],nilai:n<=7});
  barisTeks('s2tampil',['S'+n+' = '+fG(d.a)+' ('+fG(d.r)+'^'+n+' - 1) / ('+fG(d.r)+' - 1)','S'+n+' = '+fG(snGeo(d.a,d.r,n))]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  sl.style.display='';sl.min='2';sl.max='8';sl.step='1';sl.value='2';sl.disabled=false;
  $('s2say').textContent=d.t;setKata(d.t);
  gambar2(2);
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';msg('s2msg','','Batang menunjukkan jumlah S1, S2, ... yang terus bertambah.');
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===d.T){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','Sn dapat dihitung untuk rasio berapa pun, asalkan r tidak 1.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser terus sampai n = '+d.T+'.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: jumlah tak hingga ---- */
var R3=[
  {a:24,r:0.5,t:'Deret 24 + 12 + 6 + 3 + ... Geser sampai suku ke-8 dan lihat S mendekati garis hijau.',st:[
    {t:'Deret tak hingga punya jumlah (konvergen) hanya bila...',o:['|r| < 1','|r| > 1','r = 1'],b:'|r| < 1',p:'Suku harus mengecil menuju 0.'},
    {t:'S tak hingga = a / (1 - r) = 24 / (1 - 1/2) = ?',o:['48','24','12'],b:'48',p:'24 : 0,5.'}]},
  {a:16,r:0.5,t:'Deret 16 + 8 + 4 + 2 + ... Geser sampai suku ke-8.',st:[
    {t:'S tak hingga = 16 / (1 - 1/2) = ?',o:['32','16','8'],b:'32',p:'16 : 0,5.'}]},
  {a:18,r:1/3,t:'Deret 18 + 6 + 2 + 2/3 + ... Geser sampai suku ke-8.',st:[
    {t:'S tak hingga = 18 / (1 - 1/3) = ?',o:['27','54','18'],b:'27',p:'18 : (2/3).'}]},
  {a:12,r:0.25,t:'Deret dengan a = 12. Geser sampai suku ke-8.',st:[
    {t:'Jumlah tak hingganya 16. Maka 12 / (1 - r) = 16. Rasio?',o:['1/4','3/4','1/2'],b:'1/4',p:'1 - r = 12/16 = 3/4.'}]}
];
var r3=0,sdh3=false;
function mulaiS3(){r3=0;ronde3()}
function gambar3(n){
  var d=R3[r3];
  gambarDi('s3alat',{k:'barisangeo',a:d.a,r:d.r,n:n,jumlah:true,nilai:false});
  barisTeks('s3tampil',['a = '+fG(d.a)+', r = '+fG(d.r),'S'+n+' = '+fG(snGeo(d.a,d.r,n))+' (mendekati '+fG(d.a/(1-d.r))+')']);
}
function ronde3(){
  var d=R3[r3],sl=$('s3geser');titik('s3dots',R3.length,r3);sdh3=false;
  sl.style.display='';sl.min='1';sl.max='8';sl.step='1';sl.value='1';sl.disabled=false;
  $('s3say').textContent=d.t;setKata(d.t);
  gambar3(1);
  $('s3next').disabled=true;clear($('s3aksi'));$('s3tanya').textContent='';msg('s3msg','','Jumlah parsial bertambah makin pelan dan mendekati garis hijau.');
}
$('s3geser').oninput=function(){
  if(sdh3)return;var d=R3[r3],v=+$('s3geser').value;gambar3(v);
  if(v===8){
    sdh3=true;$('s3geser').disabled=true;
    msg('s3msg','good','Jumlah tak hingga adalah nilai yang didekati: a / (1 - r).');
    later(function(){ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false})},900);
  }else msg('s3msg','','Geser terus sampai suku ke-8.');
};
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: pasangan simetris dan deret yang tak konvergen ---- */
var R4=[
  {say:'Barisan 7 suku: 3, 6, 12, 24, 48, 96, 192. Pasangan suku yang berjarak sama dari ujung punya warna sama.',g:{k:'barisangeo',a:3,r:2,n:7,pasang:true,nilai:true},st:[
    {t:'Hasil KALI U1 x U7 sama dengan U2 x U6 dan U3 x U5. Nilainya?',o:['576','195','1.152'],b:'576',p:'3 x 192 = 6 x 96 = 12 x 48.'},
    {t:'Jumlah pasangan simetris (3 + 192 dan 6 + 96) pada barisan geometri...',o:['tidak konstan','selalu konstan','selalu nol'],b:'tidak konstan',p:'195 dan 102.'}]},
  {say:'Barisan 9 suku geometri dengan U1 = 4 dan U9 = 1.024.',st:[
    {t:'U2 x U8 tanpa mencari rasio?',o:['4.096','1.028','2.048'],b:'4.096',p:'Sama dengan U1 x U9.'}]},
  {say:'Klaim: karena hasil kali pasangan simetris konstan, jumlah pasangan simetris juga konstan pada barisan geometri.',st:[
    {t:'Penilaian?',o:['Salah; yang konstan pada aritmatika adalah jumlah, pada geometri adalah hasil kali','Benar'],b:'Salah; yang konstan pada aritmatika adalah jumlah, pada geometri adalah hasil kali',p:'Operasinya sepadan: tambah dengan kali.'}]},
  {say:'Rasio negatif r = -2 dengan a = 3: 3, -6, 12, -24, ...',g:{k:'barisangeo',a:3,r:-2,n:6,nilai:true},st:[
    {t:'Besar (magnitudo) suku-sukunya...',o:['makin besar walau tandanya berselang-seling','makin kecil','tetap'],b:'makin besar walau tandanya berselang-seling',p:'|r| = 2 lebih dari 1.'},
    {t:'Klaim: rasio negatif selalu membuat barisan meluruh. Penilaian?',o:['Salah; tergantung |r|, bila |r| > 1 tetap membesar','Benar'],b:'Salah; tergantung |r|, bila |r| > 1 tetap membesar',p:'Tanda dan besar adalah dua hal berbeda.'}]},
  {say:'Candra mencari jumlah tak hingga a = 5, r = 2 dengan 5 / (1 - 2) = -5.',st:[
    {t:'Kekeliruan Candra?',o:['Deret divergen karena |r| > 1; tidak punya jumlah tak hingga','Tidak ada kekeliruan','Seharusnya 5 / (2 - 1)'],b:'Deret divergen karena |r| > 1; tidak punya jumlah tak hingga',p:'Suku makin membesar.'}]},
  {say:'Gading menghitung jumlah tak hingga a = 6, r = 1 dengan 6 / (1 - 1) = 6/0.',st:[
    {t:'Kekeliruan Gading?',o:['Untuk r = 1 deret divergen; rumus tidak berlaku','Tidak ada kekeliruan','Hasilnya 6'],b:'Untuk r = 1 deret divergen; rumus tidak berlaku',p:'Setiap suku sama dengan 6, jumlahnya terus bertambah.'}]},
  {say:'Klaim: karena rumus S tak hingga hanya berlaku untuk |r| < 1, rumus Sn (terbatas) juga hanya berlaku untuk |r| < 1.',st:[
    {t:'Penilaian?',o:['Salah; Sn berlaku untuk semua r selain 1','Benar'],b:'Salah; Sn berlaku untuk semua r selain 1',p:'Jumlah terbatas selalu ada.'}]},
  {say:'Klaim: karena barisan dengan 0 < r < 1 menuju 0, jumlahnya Sn juga menuju 0.',st:[
    {t:'Penilaian?',o:['Salah; Sn justru mendekati a / (1 - r)','Benar'],b:'Salah; Sn justru mendekati a / (1 - r)',p:'Jumlah terus bertambah walau sukunya mengecil.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){
  var d=R4[r4];titik('s4dots',R4.length,r4);
  $('s4geser').style.display='none';
  $('s4say').textContent='Pasangan simetris dan konvergensi.';setKata(d.say);
  if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
  barisTeks('s4tampil',[d.say]);
  $('s4next').disabled=true;clear($('s4aksi'));msg('s4msg','','Geometri: hasil kali pasangan simetris konstan.');
  ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: soal cerita dan merancang ---- */
var R5=[
  {say:'Bakteri membelah menjadi dua setiap 20 menit. Mula-mula 50 bakteri. Berapa setelah 5 kali pembelahan?',st:[
    {t:'50 x 2^5 = ?',o:['1.600','500','250'],b:'1.600',p:'50 x 32.'}]},
  {say:'Investasi Rp2.000.000 dengan bunga majemuk 10% per tahun (r = 1,1). Nilai setelah 3 tahun?',st:[
    {t:'2.000.000 x 1,1^3 = ?',o:['Rp2.662.000','Rp2.600.000','Rp2.200.000'],b:'Rp2.662.000',p:'1,1^3 = 1,331.'}]},
  {say:'Virus: hari pertama 10 orang, tiap hari menjadi 3 kali lipat. Pada hari ke-4?',st:[
    {t:'U4 = 10 x 3^3 = ?',o:['270','120','90'],b:'270',p:'10 x 27.'}]},
  {say:'Rancang barisan geometri dengan U4 = 40.',st:[
    {t:'Pasangan (a, r) yang valid?',o:['a = 5, r = 2','a = 5, r = 3','a = 10, r = 2'],b:'a = 5, r = 2',p:'5 x 2^3 = 40.'}]},
  {say:'Rancang deret tak hingga dengan jumlah tepat 20 (|r| < 1).',st:[
    {t:'Pasangan yang valid?',o:['a = 10, r = 1/2','a = 10, r = 2','a = 20, r = 1'],b:'a = 10, r = 1/2',p:'10 : (1/2) = 20.'}]},
  {say:'Rancang barisan geometri 5 suku dengan r = 3 dan U5 = 162.',st:[
    {t:'Suku pertama a?',o:['2','18','54'],b:'2',p:'a x 81 = 162.'}]},
  {say:'Rancang dua deret: satu punya jumlah tak hingga, satu tidak.',st:[
    {t:'Pasangan yang valid?',o:['a = 8, r = 1/2 dan a = 8, r = 2','a = 8, r = 1/2 dan a = 8, r = 1/3','a = 8, r = 2 dan a = 8, r = 3'],b:'a = 8, r = 1/2 dan a = 8, r = 2',p:'Hanya |r| < 1 yang konvergen.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Soal cerita dan merancang.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Tentukan a dan r dahulu.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Rasio dengan pembagian; jumlah tak hingga hanya untuk |r| < 1.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-09'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'barisangeo',a:3,r:2,n:6,nilai:true});
})();

/* ---- bonus: jumlah mendekati batas ---- */
function mulaiBonus(){$('bA').value='4';gambarBonus()}
function gambarBonus(){
  var n=+$('bA').value;
  $('bNA').textContent='Banyak suku: '+n;
  gambarDi('bGambar',{k:'barisangeo',a:24,r:0.5,n:n,jumlah:true,nilai:false});
  barisTeks('bTanda',['Deret 24 + 12 + 6 + 3 + ...','S'+n+' = '+fG(snGeo(24,0.5,n))+' (batas 48)']);
  msg('bmsg','good','Jumlah makin dekat ke 48 tetapi tidak pernah melewatinya.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF09 = rakit(DASAR, { kode: 'EF-09', data: DATA_EF09 })
