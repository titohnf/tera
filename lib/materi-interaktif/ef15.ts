import { rakit } from './bersama'
import { DATA_EF15 } from './latihan/ef15'

/**
 * Materi interaktif EF-15 "Peluang Kejadian Tunggal" (ruang sampel, peluang klasik,
 * komplemen, kejadian "atau", frekuensi relatif, harapan, odds). Satu halaman HTML mandiri, ditampilkan
 * lewat iframe sandbox di `/mandiri/materi` dan sebagai langkah Belajar di
 * topik Misi EF-15.
 *
 * Lima stasiun praktik (renderer `kartunomor`, `kantong`, `dadu`, `roda`, `diagramgaris`):
 * 1) kejadian "atau" tanpa menghitung dua kali, 2) ruang sampel dan komplemen,
 * 3) frekuensi relatif makin banyak percobaan, 4) harapan, banyak bola, dan odds,
 * 5) menilai klaim. Bonus: isi kantong bebas. Lalu tiga stasiun mesin latihan
 * (`bersama.ts`), bahannya di `latihan/ef15.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Peluang Kejadian Tunggal</title>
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
      <h1>Peluang Kejadian Tunggal</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo hitung peluang kejadian!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Kejadian "atau".</p>
    <div class="dots" id="s1dots"></div>
    <div class="panel"><div class="alat" id="s1alat"></div><div class="tanda" id="s1tampil"></div>
      <input type="range" id="s1geser" min="0" max="100" step="0.5" value="0" aria-label="Geser"></div>
    <div class="tanya" id="s1tanya"></div>
    <div class="aksi pil3" id="s1aksi"></div>
    <div class="msg" id="s1msg"></div>
    <div class="cta"><button class="big main" id="s1next" disabled>Lanjut</button></div>
  </section>

  <!-- 2 -->
  <section class="screen" id="s2">
    <p class="say" id="s2say">Ruang sampel dan komplemen.</p>
    <div class="dots" id="s2dots"></div>
    <div class="panel"><div class="alat" id="s2alat"></div><div class="tanda" id="s2tampil"></div>
      <input type="range" id="s2geser" min="-3" max="6" step="1" value="0" aria-label="Geser"></div>
    <div class="tanya" id="s2tanya"></div>
    <div class="aksi pil3" id="s2aksi"></div>
    <div class="msg" id="s2msg"></div>
    <div class="cta"><button class="big main" id="s2next" disabled>Lanjut</button></div>
  </section>

  <!-- 3 -->
  <section class="screen" id="s3">
    <p class="say" id="s3say">Frekuensi relatif.</p>
    <div class="dots" id="s3dots"></div>
    <div class="panel"><div class="alat" id="s3alat"></div><div class="tanda" id="s3tampil"></div>
      <input type="range" id="s3geser" min="0" max="4" step="1" value="0" aria-label="Geser"></div>
    <div class="tanya" id="s3tanya"></div>
    <div class="aksi pil3" id="s3aksi"></div>
    <div class="msg" id="s3msg"></div>
    <div class="cta"><button class="big main" id="s3next" disabled>Lanjut</button></div>
  </section>

  <!-- 4 -->
  <section class="screen" id="s4">
    <p class="say" id="s4say">Harapan, banyak bola, dan odds.</p>
    <div class="dots" id="s4dots"></div>
    <div class="panel"><div class="alat" id="s4alat"></div><div class="tanda" id="s4tampil"></div>
      <input type="range" id="s4geser" min="0" max="100" step="1" value="0" aria-label="Geser"></div>
    <div class="tanya" id="s4tanya"></div>
    <div class="aksi pil3" id="s4aksi"></div>
    <div class="msg" id="s4msg"></div>
    <div class="cta"><button class="big main" id="s4next" disabled>Lanjut</button></div>
  </section>

  <!-- 5 -->
  <section class="screen" id="s5">
    <p class="say" id="s5say">Menilai klaim.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: kantong bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: atur isi kantong sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="10" step="1" value="3" aria-label="Banyak bola merah">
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
  if(id==='intro')setKata('Ayo belajar peluang!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar peluang!');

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

/* ---- alat hitung peluang ---- */
function pelS(n,d){var g=gcdQ(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d}
function kel(N,k){var a=[],i;for(i=k;i<=N;i+=k)a.push(i);return a}
function gabung(a,b){var u=a.slice();b.forEach(function(x){if(u.indexOf(x)<0)u.push(x)});return u}
function irisan(a,b){return a.filter(function(x){return b.indexOf(x)>=0})}
function persen(x){return String(Math.round(x*10)/10).replace('.',',')}

/* ---- stasiun 1: kejadian "atau" pada kartu bernomor ---- */
var MD1=['kelipatan pertama','kelipatan kedua','gabungan'];
var R1=[
  {N:24,a:3,b:4,t:'Kartu 1 sampai 24. Geser sampai kejadian "kelipatan 3 atau 4".',st:[
    {t:'Kelipatan 3 ada 8 kartu dan kelipatan 4 ada 6 kartu. Kartu yang termasuk keduanya (kelipatan 12)?',o:['2 kartu (12 dan 24)','1 kartu','tidak ada'],b:'2 kartu (12 dan 24)',p:'Kartu 12 dan 24 ada di kedua kelompok.'},
    {t:'n(A) = 8 + 6 - 2 = ?',o:['12','14','10'],b:'12',p:'Yang kembar dikurangi agar terhitung satu kali.'},
    {t:'Jika langsung menjumlah 8 + 6 = 14, apa kekeliruannya?',o:['kartu 12 dan 24 terhitung dua kali','kartu 1 terlewat','tidak ada kekeliruan'],b:'kartu 12 dan 24 terhitung dua kali',p:'Irisan dua kelompok harus dikurangi.'},
    {t:'Peluang A = 12/24 = ?',o:['1/2','1/3','12/14'],b:'1/2',p:'12 dari 24 kartu.'}]},
  {N:40,a:2,b:5,t:'Kartu 1 sampai 40. Geser sampai "kelipatan 2 atau 5".',st:[
    {t:'Kelipatan 2 ada 20, kelipatan 5 ada 8. Yang keduanya (kelipatan 10) ada?',o:['4 kartu','2 kartu','8 kartu'],b:'4 kartu',p:'10, 20, 30, 40.'},
    {t:'n(A) = 20 + 8 - 4 = ?',o:['24','28','32'],b:'24',p:'Kurangi irisan satu kali.'},
    {t:'Peluang A = 24/40 = ? (sederhana)',o:['3/5','24/40 sudah paling sederhana','2/5'],b:'3/5',p:'24/40 dibagi 8 = 3/5.'}]},
  {N:36,a:4,b:6,t:'Kartu 1 sampai 36. Geser sampai "kelipatan 4 atau 6".',st:[
    {t:'Kelipatan 4 ada 9, kelipatan 6 ada 6. Kelipatan keduanya adalah kelipatan KPK(4, 6) = 12. Banyaknya?',o:['3 kartu (12, 24, 36)','2 kartu','1 kartu'],b:'3 kartu (12, 24, 36)',p:'Kelipatan 12 sampai 36.'},
    {t:'n(A) = 9 + 6 - 3 = ?',o:['12','15','18'],b:'12',p:'Kurangi irisan.'},
    {t:'Peluang A = 12/36 = ?',o:['1/3','1/4','2/3'],b:'1/3',p:'Sederhanakan dengan 12.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(m){
  var d=R1[r1],A=kel(d.N,d.a),B=kel(d.N,d.b),I=irisan(A,B),U=gabung(A,B);
  var s=m===0?A:(m===1?B:U);
  gambarDi('s1alat',{k:'kartunomor',n:d.N,sorot:s});
  barisTeks('s1tampil',[m===0?'Kelipatan '+d.a+': '+A.length+' kartu':(m===1?'Kelipatan '+d.b+': '+B.length+' kartu':'Kelipatan '+d.a+' ATAU '+d.b+': '+U.length+' kartu'),m===2?'Kartu kembar ('+I.join(', ')+') dihitung satu kali':'Banyak kartu '+d.N]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser: kelipatan pertama, kedua, lalu gabungan.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===2){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Pada "atau", kartu yang memenuhi kedua syarat dihitung satu kali.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai gabungan.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: ruang sampel dan komplemen ---- */
var R2=[
  {sl:true,t:'Kantong 12 kelereng. Geser sampai KOMPLEMEN dari "terambil merah".',gm:function(m){
    return m===0?{k:'kantong',isi:[{n:3,w:'merah',l:'merah'},{n:7,w:'biru',l:'biru'},{n:2,w:'hijau',l:'hijau'}]}:(m===1?{k:'kantong',isi:[{n:3,w:'merah',l:'A: merah'},{n:9,w:'abu',l:'bukan A'}]}:{k:'kantong',isi:[{n:3,w:'abu',l:'merah'},{n:9,w:'biru',l:'A\': biru atau hijau'}]});
  },tp:['Ruang sampel: semua 12 kelereng','Kejadian A: terambil merah (3 kelereng)','Komplemen A\': bukan merah (9 kelereng)'],st:[
    {t:'n(S) = 3 + 7 + 2 = ?',o:['12','10','9'],b:'12',p:'Semua kelereng.'},
    {t:'P(merah) = 3/12 = ?',o:['1/4','1/3','3/9'],b:'1/4',p:'3 dari 12.'},
    {t:'Komplemen dari "terambil merah" adalah ...',o:['terambil biru atau hijau','terambil biru saja','terambil merah dua kali'],b:'terambil biru atau hijau',p:'Semua hasil selain merah.'},
    {t:'P(bukan merah) = 1 - 1/4 = ?',o:['3/4','1/4','4/3'],b:'3/4',p:'P(A) + P(A\') = 1.'}]},
  {sl:true,t:'Satu dadu. Geser sampai KOMPLEMEN dari "mata kurang dari 3".',gm:function(m){
    return {k:'dadu',sorot:m===0?[]:(m===1?[1,2]:[3,4,5,6])};
  },tp:['Ruang sampel: {1, 2, 3, 4, 5, 6}','Kejadian A: mata kurang dari 3 = {1, 2}','Komplemen A\': {3, 4, 5, 6}'],st:[
    {t:'A = {1, 2}. P(A) = ?',o:['1/3','1/6','2/3'],b:'1/3',p:'2 dari 6.'},
    {t:'Komplemen A\' = ?',o:['{3, 4, 5, 6}','{3, 4, 5}','{1, 2, 3}'],b:'{3, 4, 5, 6}',p:'Semua mata selain A.'},
    {t:'P(A\') = ?',o:['2/3','1/3','4/3'],b:'2/3',p:'4 dari 6.'},
    {t:'P(A) + P(A\') = ?',o:['1','2','1/2'],b:'1',p:'1/3 + 2/3 = 1.'}]},
  {say:'Peluang seorang siswa lulus ujian adalah 4/5.',st:[
    {t:'Peluang TIDAK lulus = 1 - 4/5 = ?',o:['1/5','4/5','5/4'],b:'1/5',p:'Komplemen dari lulus.'},
    {t:'Nilai terbesar yang mungkin untuk peluang suatu kejadian adalah ...',o:['1','100','tidak terbatas'],b:'1',p:'Peluang selalu antara 0 dan 1.'}]},
  {say:'Satu dadu dilempar. Kejadian: mata LEBIH DARI 6.',g:{k:'dadu',sorot:[]},st:[
    {t:'Banyak hasil yang memenuhi?',o:['0','1','6'],b:'0',p:'Tidak ada mata dadu lebih dari 6.'},
    {t:'Peluang kejadian mustahil adalah ...',o:['0','1','1/6'],b:'0',p:'0 : 6 = 0.'},
    {t:'Peluang "mata kurang dari 7" (pasti terjadi) adalah ...',o:['1','0','6/7'],b:'1',p:'6 : 6 = 1.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(i){
  var d=R2[r2];
  gambarDi('s2alat',d.gm(i));
  barisTeks('s2tampil',[d.tp[i]]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
    $('s2say').textContent=d.t;setKata(d.t);gambar2(0);
    msg('s2msg','','Geser: ruang sampel, kejadian A, komplemen A\'.');
  }else{
    sl.style.display='none';
    $('s2say').textContent='Peluang dan komplemen.';setKata(d.say);
    if(d.g)gambarDi('s2alat',d.g);else clear($('s2alat'));
    barisTeks('s2tampil',[d.say]);msg('s2msg','','Peluang selalu di antara 0 dan 1.');
    ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
  }
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===2){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','Komplemen: semua hasil yang bukan A. Peluang keduanya berjumlah 1.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser terus sampai komplemen.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: frekuensi relatif dan banyak percobaan ---- */
var R3=[
  {sl:true,nm:'mata 5 pada dadu',n:[10,40,100,500,1000],c:[1,9,14,88,169],teo:100/6,tp:'1/6',hi:30,lg:10,t:'Dadu dilempar berulang kali. Geser banyak percobaan sampai 1000.',st:[
    {t:'Pada 10 lemparan, mata 5 hanya muncul 1 kali (10%), jauh dari 1/6. Wajarkah?',o:['wajar; percobaan sedikit sering menyimpang','tidak wajar; dadunya pasti curang'],b:'wajar; percobaan sedikit sering menyimpang',p:'Sedikit percobaan mudah menyimpang.'},
    {t:'Makin banyak percobaan, frekuensi relatif cenderung ...',o:['mendekati peluang teoretis','menjauhi peluang teoretis','selalu tepat sama'],b:'mendekati peluang teoretis',p:'Pada 1000 lemparan, 16,9% mendekati 16,7%.'},
    {t:'Frekuensi relatif didapat dari ...',o:['hasil percobaan nyata (muncul : percobaan)','ruang sampel tanpa percobaan'],b:'hasil percobaan nyata (muncul : percobaan)',p:'Peluang teoretis yang dari ruang sampel.'}]},
  {sl:true,nm:'angka pada koin',n:[10,40,100,500,1000],c:[3,22,46,254,503],teo:50,tp:'1/2',hi:60,lg:10,t:'Koin dilempar berulang kali. Geser sampai 1000 lemparan.',st:[
    {t:'Frekuensi relatif angka pada 100 lemparan = 46/100 = ?',o:['23/50','46/54','1/2'],b:'23/50',p:'46/100 disederhanakan dengan 2.'},
    {t:'Peluang teoretis angka pada koin adil?',o:['1/2','1/3','46/100'],b:'1/2',p:'Dua hasil sama mungkin.'},
    {t:'Frekuensi relatif dari 10 lemparan pasti sama persis dengan peluang teoretis. Tepatkah?',o:['Tidak; baru mendekati bila percobaan banyak','Tepat'],b:'Tidak; baru mendekati bila percobaan banyak',p:'Hukum bilangan besar berlaku untuk percobaan banyak.'}]},
  {say:'Dadu dilempar 30 kali dan mata 6 muncul 8 kali. Peluang teoretis mata 6 adalah 1/6.',st:[
    {t:'Frekuensi relatif = 8/30 = ?',o:['4/15','1/6','8/6'],b:'4/15',p:'Sederhanakan dengan 2.'},
    {t:'Mana yang lebih besar: 8/30 atau 1/6 (= 5/30)?',o:['frekuensi relatif','peluang teoretis','sama persis'],b:'frekuensi relatif',p:'8/30 lebih besar dari 5/30; selisih kecil itu wajar.'}]}
];
var r3=0,sdh3=false;
function mulaiS3(){r3=0;ronde3()}
function gambar3(i){
  var d=R3[r3],rel=[],teo=[],lb=[],j;
  for(j=0;j<=i;j++){rel.push(Math.round(d.c[j]/d.n[j]*1000)/10);teo.push(Math.round(d.teo*10)/10);lb.push(String(d.n[j]))}
  gambarDi('s3alat',{k:'diagramgaris',seri:[{nama:'Relatif (%)',d:rel,w:'biru'},{nama:'Teoretis (%)',d:teo,w:'merah'}],label:lb,lo:0,hi:d.hi,langkah:d.lg});
  barisTeks('s3tampil',['n = '+d.n[i]+': '+d.nm+' muncul '+d.c[i]+' kali, frekuensi relatif '+d.c[i]+'/'+d.n[i]+' = '+persen(d.c[i]/d.n[i]*100)+'%','Peluang teoretis = '+d.tp+' = '+persen(d.teo)+'%']);
}
function ronde3(){
  var d=R3[r3],sl=$('s3geser');titik('s3dots',R3.length,r3);sdh3=false;
  $('s3next').disabled=true;clear($('s3aksi'));$('s3tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='1';sl.max='4';sl.step='1';sl.value='1';sl.disabled=false;
    $('s3say').textContent=d.t;setKata(d.t);gambar3(1);
    msg('s3msg','','Geser banyak percobaan: 40, 100, 500, 1000.');
  }else{
    sl.style.display='none';
    $('s3say').textContent='Frekuensi relatif.';setKata(d.say);
    clear($('s3alat'));
    barisTeks('s3tampil',[d.say]);msg('s3msg','','Frekuensi relatif = muncul : percobaan.');
    ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
  }
}
$('s3geser').oninput=function(){
  if(sdh3)return;var d=R3[r3],v=+$('s3geser').value;gambar3(v);
  if(v===4){
    sdh3=true;$('s3geser').disabled=true;
    msg('s3msg','good','Makin banyak percobaan, garis biru makin mendekati garis merah.');
    later(function(){ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false})},900);
  }else msg('s3msg','','Geser terus sampai 1000 percobaan.');
};
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: harapan, banyak bola, dan odds ---- */
var R4=[
  {say:'Peluang kejadian A adalah 3/8. Percobaan dilakukan 200 kali (dengan pengembalian).',st:[
    {t:'Harapan kemunculan A = 3/8 x 200 = ?',o:['75','25','600'],b:'75',p:'200 : 8 = 25, lalu x 3.'}]},
  {say:'Dadu adil dilempar 300 kali. Peluang mata 6 adalah 1/6.',g:{k:'dadu',sorot:[6]},st:[
    {t:'Harapan mata 6 muncul?',o:['50','30','6'],b:'50',p:'1/6 x 300.'}]},
  {say:'Peluang kejadian A adalah 2/9. Kita mau A diharapkan muncul tepat 40 kali.',st:[
    {t:'Banyak percobaan n = 40 : 2/9 = 40 x 9/2 = ?',o:['180','80','9'],b:'180',p:'Cek: 2/9 x 180 = 40.'}]},
  {say:'Kotak berisi 30 bola kuning dan hijau. Peluang terambil kuning adalah 2/5.',st:[
    {t:'Bola kuning = 2/5 x 30 = ?',o:['12','15','18'],b:'12',p:'30 : 5 = 6, lalu x 2.'},
    {t:'Bola hijau = 30 - 12 = ?',o:['18','12','28'],b:'18',p:'Sisanya hijau.'}]},
  {say:'Peluang sebuah tim menang adalah 2/3.',g:{k:'kantong',isi:[{n:2,w:'hijau',l:'menang'},{n:1,w:'merah',l:'kalah'}]},st:[
    {t:'Peluang kalah = 1 - 2/3 = 1/3. Odds menang:kalah = ?',o:['2:1','2:3','3:2'],b:'2:1',p:'Dua bagian menang, satu bagian kalah.'}]},
  {say:'Odds menang berbanding kalah sebuah tim adalah 7:3.',g:{k:'kantong',isi:[{n:7,w:'hijau',l:'menang'},{n:3,w:'merah',l:'kalah'}]},st:[
    {t:'Peluang menang = 7 / (7 + 3) = ?',o:['7/10','7/3','3/10'],b:'7/10',p:'Menang 7 dari 10 bagian.'}]},
  {say:'Peluang sebuah tim menang adalah 5/9.',st:[
    {t:'Peluang kalah 4/9. Odds menang:kalah = ?',o:['5:4','5:9','9:5'],b:'5:4',p:'Odds membandingkan menang dengan kalah.'}]},
  {say:'Klaim: odds 3:2 berarti peluang menang 3/2.',g:{k:'kantong',isi:[{n:3,w:'hijau',l:'menang'},{n:2,w:'merah',l:'kalah'}]},st:[
    {t:'Penilaian?',o:['Salah; peluang = 3/5','Benar'],b:'Salah; peluang = 3/5',p:'Peluang tidak pernah lebih dari 1.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){
  var d=R4[r4];titik('s4dots',R4.length,r4);
  $('s4geser').style.display='none';
  $('s4say').textContent='Harapan, banyak bola, dan odds.';setKata(d.say);
  if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
  barisTeks('s4tampil',[d.say]);
  $('s4next').disabled=true;clear($('s4aksi'));msg('s4msg','','Harapan = peluang x banyak percobaan.');
  ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim dan kesalahan umum ---- */
var R5=[
  {say:'Koin sudah muncul gambar 6 kali berturut-turut. Lemparan ketujuh?',st:[
    {t:'Peluang gambar pada lemparan ketujuh?',o:['tetap 1/2','lebih besar dari 1/2','lebih kecil dari 1/2'],b:'tetap 1/2',p:'Lemparan koin saling bebas; koin tidak mengingat hasil lama.'}]},
  {say:'Roda putar: bagian A setengah lingkaran, B dan C masing-masing seperempat. Seorang siswa menyimpulkan P(A) = 1/3 karena ada tiga bagian.',g:{k:'roda',bagian:[{p:50,w:'merah',l:'A'},{p:25,w:'biru',l:'B'},{p:25,w:'hijau',l:'C'}]},st:[
    {t:'Penilaian?',o:['Salah; bagian A sebesar 1/2 sehingga P(A) = 1/2','Benar'],b:'Salah; bagian A sebesar 1/2 sehingga P(A) = 1/2',p:'Hasil belum tentu sama mungkin.'}]},
  {say:'Sebuah paku payung dijatuhkan. Siswa berkata P(ujung ke atas) = 1/2 karena hanya ada dua kemungkinan.',st:[
    {t:'Penilaian?',o:['Belum tentu; kedua hasil tidak harus sama mungkin','Pasti benar'],b:'Belum tentu; kedua hasil tidak harus sama mungkin',p:'Periksa dulu apakah hasilnya equally likely.'}]},
  {say:'Klaim: frekuensi relatif dari 10 percobaan pasti sama persis dengan peluang teoretis.',st:[
    {t:'Penilaian?',o:['Salah; baru mendekati bila percobaan banyak','Benar'],b:'Salah; baru mendekati bila percobaan banyak',p:'Selisih pada percobaan sedikit itu wajar.'}]},
  {say:'Klaim: peluang suatu kejadian bisa negatif atau lebih dari 1.',st:[
    {t:'Penilaian?',o:['Salah; selalu antara 0 dan 1','Benar'],b:'Salah; selalu antara 0 dan 1',p:'Mustahil 0, pasti 1.'}]},
  {say:'Kartu 1 sampai 12, kelipatan 2 atau 3. Seorang siswa menjumlah 6 + 4 = 10 kartu.',g:{k:'kartunomor',n:12,sorot:[2,3,4,6,8,9,10,12]},st:[
    {t:'Apa kekeliruannya?',o:['kartu 6 dan 12 terhitung dua kali','tidak ada kekeliruan'],b:'kartu 6 dan 12 terhitung dua kali',p:'Yang memenuhi kedua syarat dihitung satu kali.'},
    {t:'Banyak kartu yang benar?',o:['8','10','6'],b:'8',p:'6 + 4 - 2 = 8.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Menilai klaim.';setKata(d.say);
  if(d.g)gambarDi('s5alat',d.g);else clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Periksa dulu: apakah hasilnya sama mungkin?');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Peluang selalu di antara 0 dan 1.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-15'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'kantong',isi:[{n:3,w:'merah',l:'merah'},{n:5,w:'biru',l:'biru'},{n:2,w:'hijau',l:'hijau'}]});
})();

/* ---- bonus: kantong bebas ---- */
function mulaiBonus(){$('bA').value='3';gambarBonus()}
function gambarBonus(){
  var m=+$('bA').value,T=10,k=T-m,g=gcdQ(m,k);
  $('bNA').textContent='Bola merah: '+m+' dari '+T;
  gambarDi('bGambar',{k:'kantong',isi:[{n:m,w:'merah',l:'merah'},{n:k,w:'biru',l:'biru'}].filter(function(x){return x.n>0})});
  barisTeks('bTanda',['P(merah) = '+pelS(m,T)+(m===0?' (mustahil)':(m===T?' (pasti)':'')),'P(bukan merah) = '+pelS(k,T),'Odds merah:bukan = '+(m===0?'0':(m===T?'semuanya merah':(m/g)+':'+(k/g)))]);
  msg('bmsg','good','P(merah) + P(bukan merah) selalu 1.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF15 = rakit(DASAR, { kode: 'EF-15', data: DATA_EF15 })
