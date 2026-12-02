import { rakit } from './bersama'
import { DATA_EF13 } from './latihan/ef13'

/**
 * Materi interaktif EF-13 "Diagram Garis dan Pencacahan" (membaca titik data,
 * selisih, kenaikan, total, rata-rata, garis hanya alat bantu, skala sumbu
 * yang menyesatkan, aturan penjumlahan dan perkalian, skenario campuran,
 * kelompok tumpang tindih). Satu halaman HTML mandiri, ditampilkan lewat
 * iframe sandbox di `/mandiri/materi` dan sebagai langkah Belajar di topik
 * Misi EF-13.
 *
 * Lima stasiun praktik (renderer `diagramgaris` dan `pencacahan`): 1) geser
 * untuk menyorot titik data, 2) geser skala sumbu (kecuraman berubah, data
 * tidak), 3) aturan penjumlahan dan perkalian, 4) skenario campuran dan
 * irisan, 5) menilai klaim dan merancang. Bonus: sorot titik data bebas.
 * Lalu tiga stasiun mesin latihan (`bersama.ts`), bahannya di
 * `latihan/ef13.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Diagram Garis dan Pencacahan</title>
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
      <h1>Diagram Garis dan Pencacahan</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo baca grafik dan hitung cara!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser titik data.</p>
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
    <p class="say" id="s2say">Skala sumbu.</p>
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
    <p class="say" id="s3say">Aturan penjumlahan dan perkalian.</p>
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
    <p class="say" id="s4say">Gabungan aturan.</p>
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
    <p class="say" id="s5say">Menilai klaim dan merancang.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: sorot titik data bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: sorot titik data sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="1" max="5" step="1" value="4" aria-label="Hari ke">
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
  if(id==='intro')setKata('Ayo belajar grafik dan pencacahan!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar grafik dan pencacahan!');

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

/* ---- stasiun 1: membaca diagram garis ---- */
var HR6=['Sen','Sel','Rab','Kam','Jum','Sab'];
var R1=[
  {nama:'Suhu (derajat C)',L:['Sen','Sel','Rab','Kam','Jum'],S:[{d:[22,28,24,32,24]}],lo:20,hi:34,lg:2,T:4,t:'Suhu 5 hari. Geser sampai hari Kamis.',st:[
    {t:'Suhu hari Kamis?',o:['32','28','24'],b:'32',p:'Titik merah tertinggi.'},
    {t:'Selisih suhu Kamis dan Senin?',o:['10','8','54'],b:'10',p:'32 - 22.'},
    {t:'Kenaikan suhu dari Rabu ke Kamis?',o:['8','10','56'],b:'8',p:'32 - 24.'},
    {t:'Rata-rata suhu 5 hari = (22 + 28 + 24 + 32 + 24) : 5 = ?',o:['26','24','28'],b:'26',p:'130 : 5.'},
    {t:'Suhu pukul 15.00 hari Senin (di antara dua pencatatan) menurut garis?',o:['tidak diketahui; garis hanya alat bantu visual','pasti 25','pasti 22'],b:'tidak diketahui; garis hanya alat bantu visual',p:'Hanya titik data yang tercatat.'}]},
  {nama:'Pengunjung perpustakaan',L:HR6,S:[{d:[40,50,45,70,65,30]}],lo:20,hi:80,lg:10,T:4,t:'Pengunjung 6 hari. Geser sampai hari Kamis.',st:[
    {t:'Pada hari apa pengunjung terbanyak?',o:['Kamis (70)','Jumat (65)','Selasa (50)'],b:'Kamis (70)',p:'Titik tertinggi.'},
    {t:'Kenaikan terbesar dari hari ke hari?',o:['Rabu ke Kamis, 25 orang','Senin ke Selasa, 10 orang','Selasa ke Rabu, 5 orang'],b:'Rabu ke Kamis, 25 orang',p:'45 menjadi 70.'},
    {t:'Jumlah pengunjung selama 6 hari?',o:['300','270','330'],b:'300',p:'40 + 50 + 45 + 70 + 65 + 30.'},
    {t:'Rata-rata pengunjung per hari?',o:['50','45','60'],b:'50',p:'300 : 6.'},
    {t:'Nilai tertinggi yang SEBENARNYA pernah dicapai pasti sama dengan titik tertinggi yang tercatat?',o:['Tidak pasti; di antara pencatatan bisa lebih tinggi','Pasti sama'],b:'Tidak pasti; di antara pencatatan bisa lebih tinggi',p:'Garis hanya menghubungkan titik tercatat.'}]},
  {nama:'Penjualan dua toko',L:['Jan','Feb','Mar','Apr','Mei'],S:[{nama:'Toko X',d:[100,120,110,140,130],w:'biru'},{nama:'Toko Y',d:[90,95,125,110,150],w:'merah'}],lo:80,hi:160,lg:20,T:3,t:'Dua toko, 5 bulan. Geser sampai Maret.',st:[
    {t:'Pada bulan Maret, siapa yang menjual lebih banyak?',o:['Toko Y (125 melawan 110)','Toko X','Sama banyak'],b:'Toko Y (125 melawan 110)',p:'Garis merah di atas biru.'},
    {t:'Total penjualan Toko X selama 5 bulan?',o:['600','570','580'],b:'600',p:'100 + 120 + 110 + 140 + 130.'},
    {t:'Total penjualan Toko Y selama 5 bulan?',o:['570','600','540'],b:'570',p:'90 + 95 + 125 + 110 + 150.'}]},
  {nama:'Pengunjung 4 hari',L:['Sen','Sel','Rab'],S:[{d:[30,40,90]}],lo:0,hi:100,lg:20,T:3,t:'Pengunjung Senin sampai Rabu 30, 40, 90. Geser sampai Rabu.',st:[
    {t:'Agar total 4 hari tepat 200, pengunjung Kamis harus...',o:['40','30','50'],b:'40',p:'200 - (30 + 40 + 90).'},
    {t:'Kelembaban 5 hari 60, 65, 58, 70, ?. Agar rata-rata tepat 64, nilai Jumat?',o:['67','64','62'],b:'67',p:'320 - 253.'},
    {t:'Total suatu besaran selama beberapa periode dihitung dari...',o:['menjumlahkan nilai titik data yang tercatat','mengukur kemiringan garis','mengambil nilai tertinggi'],b:'menjumlahkan nilai titik data yang tercatat',p:'Bentuk garis tidak memengaruhi total.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(k){
  var d=R1[r1];
  gambarDi('s1alat',{k:'diagramgaris',seri:d.S,label:d.L,lo:d.lo,hi:d.hi,langkah:d.lg,sorot:[k],nilai:true});
  var sr=d.S[0],teks=d.L[k-1]+': '+sr.d[k-1];
  if(d.S.length>1)teks=d.L[k-1]+': Toko X '+d.S[0].d[k-1]+', Toko Y '+d.S[1].d[k-1];
  var ch=k>1&&d.S.length===1?(sr.d[k-1]-sr.d[k-2]>=0?'naik ':'turun ')+Math.abs(sr.d[k-1]-sr.d[k-2])+' dari '+d.L[k-2]:'';
  barisTeks('s1tampil',[teks,ch||'Titik data tercatat']);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='1';sl.max=String(d.L.length);sl.step='1';sl.value='1';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(1);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser untuk menyorot satu titik data.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.T){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Garis menghubungkan titik data; yang bermakna adalah titiknya.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser sampai '+d.L[d.T-1]+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: skala sumbu yang menyesatkan ---- */
var SK=[
  {lo:0,hi:100,lg:20,po:false,t:'sumbu 0 sampai 100: kenaikan tampak hampir datar'},
  {lo:0,hi:50,lg:10,po:false,t:'sumbu 0 sampai 50: kenaikan tampak sedang'},
  {lo:38,hi:46,lg:2,po:true,t:'sumbu 38 sampai 46 (dipotong): kenaikan tampak curam'}
];
var R2=[
  {sl:true,x:2,t:'Penjualan naik dari 40 ke 44 unit. Geser skala sampai garis tampak CURAM.',st:[
    {t:'Datanya berubah ketika skala diganti?',o:['Tidak; hanya tampilan visualnya','Ya, datanya berubah'],b:'Tidak; hanya tampilan visualnya',p:'Angka tetap 40 sampai 44.'},
    {t:'Sumbu vertikal yang TIDAK dimulai dari nol dapat membuat perubahan kecil tampak...',o:['jauh lebih besar','lebih kecil','tidak berbeda'],b:'jauh lebih besar',p:'Rentang sumbu dipersempit.'},
    {t:'Garis yang tampak lebih curam pasti menunjukkan perubahan lebih besar?',o:['Tidak; periksa skala dan angkanya','Ya, pasti'],b:'Tidak; periksa skala dan angkanya',p:'Kecuraman bergantung skala.'}]},
  {sl:true,x:0,t:'Data yang sama. Geser skala sampai garis tampak HAMPIR DATAR.',st:[
    {t:'Dua toko memakai data sama (40 ke 44) tetapi toko A memakai sumbu 0 sampai 100. Kesan visualnya?',o:['hampir datar','sangat curam','turun'],b:'hampir datar',p:'Skala lebar meratakan garis.'},
    {t:'Kesimpulan besar perubahan yang hanya dari tampilan visual grafik...',o:['bisa menyesatkan','selalu tepat','tidak perlu dibaca'],b:'bisa menyesatkan',p:'Baca angka sebenarnya.'}]},
  {say:'Laporan: penjualan naik dari 200 menjadi 210 unit (naik 5%). Tampilkan tanpa membesar-besarkan.',st:[
    {t:'Pilihan yang paling jujur?',o:['sumbu vertikal mulai dari 0 dengan skala wajar','sumbu dipotong dari 198','sumbu hanya 199 sampai 211'],b:'sumbu vertikal mulai dari 0 dengan skala wajar',p:'Kesan visual sesuai besar perubahan.'}]},
  {say:'Strategi menghindari salah tafsir skala.',st:[
    {t:'Yang paling tepat?',o:['selalu membaca angka pada sumbu dan memeriksa apakah dimulai dari nol','hanya melihat kecuraman garis','mengabaikan sumbu'],b:'selalu membaca angka pada sumbu dan memeriksa apakah dimulai dari nol',p:'Angka lebih andal daripada kesan.'}]},
  {say:'Klaim: karena mengubah skala hanya mengubah tampilan, kesimpulan dari tampilan visual saja sudah dapat diandalkan.',st:[
    {t:'Penilaian?',o:['Salah; tampilan bisa menyesatkan, kesimpulan harus pakai angka','Benar'],b:'Salah; tampilan bisa menyesatkan, kesimpulan harus pakai angka',p:'Datanya sama, kesannya berbeda.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(i){
  var k=SK[i];
  gambarDi('s2alat',{k:'diagramgaris',seri:[{d:[40,41,42,43,44],w:'merah'}],label:['Jan','Feb','Mar','Apr','Mei'],lo:k.lo,hi:k.hi,langkah:k.lg,potong:k.po,nilai:true});
  barisTeks('s2tampil',['Data tetap: 40, 41, 42, 43, 44 unit',k.t]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value=String(d.x===2?0:2);sl.disabled=false;
    $('s2say').textContent=d.t;setKata(d.t);gambar2(d.x===2?0:2);
    msg('s2msg','','Geser skala sumbu vertikal; angka datanya tidak berubah.');
  }else{
    sl.style.display='none';
    $('s2say').textContent='Skala sumbu.';setKata(d.say);
    clear($('s2alat'));barisTeks('s2tampil',[d.say]);msg('s2msg','','Selalu baca angka di sumbu.');
    ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
  }
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===d.x){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','Skala mengubah kesan, bukan data.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser ke skala yang diminta.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: aturan penjumlahan dan perkalian ---- */
var R3=[
  {say:'Memilih 1 dari 4 kue ATAU 1 dari 3 es krim (tidak keduanya).',g:{k:'pencacahan',jenis:'tambah',a:4,b:3,lab:{la:'kue',lb:'es krim'}},st:[
    {t:'Aturan yang tepat?',o:['penjumlahan','perkalian'],b:'penjumlahan',p:'Memilih salah satu; tidak bersamaan.'},
    {t:'Banyak pilihan camilan?',o:['7','12','1'],b:'7',p:'4 + 3.'},
    {t:'Kata kunci aturan penjumlahan dan perkalian?',o:['atau dan dan','dan dan atau','kemudian dan atau'],b:'atau dan dan',p:'Atau menjumlah, dan mengalikan.'}]},
  {say:'Dari Kota A ke Kota C HARUS melalui Kota B: 3 jalur A ke B dan 4 jalur B ke C.',g:{k:'pencacahan',jenis:'kali',a:3,b:4,lab:{la:'A ke B',lb:'B ke C'}},st:[
    {t:'Aturan yang tepat?',o:['perkalian','penjumlahan'],b:'perkalian',p:'Dua tahap berurutan yang semuanya dilakukan.'},
    {t:'Banyak rute?',o:['12','7','4'],b:'12',p:'3 x 4.'}]},
  {say:'5 pilihan baju dan 4 pilihan celana, setiap baju dipasangkan dengan setiap celana.',g:{k:'pencacahan',jenis:'kali',a:5,b:4,lab:{la:'baju',lb:'celana'}},st:[
    {t:'Banyak pasangan?',o:['20','9','45'],b:'20',p:'5 x 4.'},
    {t:'Aturan perkalian tetap dipakai walau jumlah pilihan tiap tahap berbeda. Tepatkah?',o:['Tepat','Tidak'],b:'Tepat',p:'Misalnya 5 dan 4.'}]},
  {say:'Kode loker 3 digit (0-9), digit boleh berulang.',st:[
    {t:'Banyak kode?',o:['1.000','720','30'],b:'1.000',p:'10 x 10 x 10.'}]},
  {say:'Panitia memilih ketua, sekretaris, dan bendahara dari 6 kandidat, tanpa rangkap jabatan.',st:[
    {t:'Banyak cara?',o:['120','216','18'],b:'120',p:'6 x 5 x 4.'},
    {t:'Rina menghitung ketua dan wakil dari 5 kandidat (tanpa rangkap) dengan 5 x 5 = 25. Kekeliruannya?',o:['Pilihan tahap kedua berkurang: 5 x 4 = 20','Tidak ada kekeliruan','Seharusnya 5 + 5'],b:'Pilihan tahap kedua berkurang: 5 x 4 = 20',p:'Satu orang sudah terpakai.'}]},
  {say:'Bendera dua garis (atas dan bawah) yang HARUS berwarna berbeda dari 5 warna.',st:[
    {t:'Banyak kombinasi warna?',o:['20','25','10'],b:'20',p:'5 x 4.'},
    {t:'Memilih ketua dan bendahara tanpa rangkap dari 4 kandidat. Siswa menghitung 4 x 4 = 16. Kekeliruannya?',o:['Tahap kedua tinggal 3 pilihan; hasil 12','Tidak ada kekeliruan','Seharusnya 4 + 4'],b:'Tahap kedua tinggal 3 pilihan; hasil 12',p:'Tanpa rangkap.'}]},
  {say:'Sekolah menawarkan 4 ekskul seni ATAU 6 ekskul olahraga; setiap siswa memilih SATU.',g:{k:'pencacahan',jenis:'tambah',a:4,b:6,lab:{la:'seni',lb:'olahraga'}},st:[
    {t:'Banyak pilihan?',o:['10','24','2'],b:'10',p:'4 + 6.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Aturan penjumlahan dan perkalian.';setKata(d.say);
  if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Atau: jumlahkan. Dan (semua tahap): kalikan.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: gabungan aturan dan kelompok yang tumpang tindih ---- */
var R4=[
  {sl:true,a:18,b:15,x:8,say:'18 siswa suka Matematika, 15 suka IPA. Geser banyak yang suka KEDUANYA sampai 8.',st:[
    {t:'Siswa yang suka Matematika ATAU IPA = 18 + 15 - 8 = ?',o:['25','33','41'],b:'25',p:'Yang suka keduanya terhitung dua kali, jadi dikurangi sekali.'},
    {t:'Mengapa menjumlahkan langsung (33) terlalu besar?',o:['Anggota yang sama terhitung dua kali','Karena ada siswa yang tidak suka','Karena 18 lebih besar dari 15'],b:'Anggota yang sama terhitung dua kali',p:'Kejadian tidak saling lepas.'}]},
  {sl:true,a:25,b:20,x:10,say:'Dari 40 siswa, 25 suka membaca, 20 suka olahraga. Geser banyak yang suka KEDUANYA sampai 10.',st:[
    {t:'Suka membaca ATAU olahraga = 25 + 20 - 10 = ?',o:['35','45','55'],b:'35',p:'Dikurangi yang terhitung ganda.'}]},
  {say:'Kedai A (3 rasa) ATAU Kedai B (5 rasa). Setelah memilih kedai, pilih 1 dari 2 ukuran.',g:{k:'pencacahan',jenis:'tambah',a:3,b:5,lab:{la:'Kedai A',lb:'Kedai B',hasil:'lalu dikalikan 2 ukuran'}},st:[
    {t:'Pilihan rasa total (penjumlahan)?',o:['8','15','2'],b:'8',p:'3 + 5.'},
    {t:'Dengan 2 ukuran (perkalian), total pilihan minuman?',o:['16','10','40'],b:'16',p:'8 x 2.'},
    {t:'Skenario campuran: ada kategori ATAU yang tiap kategori punya tahap DAN. Caranya?',o:['hitung tiap kategori dengan perkalian, lalu jumlahkan','jumlahkan semuanya','kalikan semuanya'],b:'hitung tiap kategori dengan perkalian, lalu jumlahkan',p:'3 x 2 + 5 x 2 = 16.'}]},
  {say:'Menu A (3 pilihan) ATAU Menu B (5 pilihan), tidak keduanya; lalu 3 minuman pendamping.',st:[
    {t:'Banyak paket?',o:['24','11','45'],b:'24',p:'(3 + 5) x 3.'}]},
  {say:'Kode akses: 1 huruf vokal (5 pilihan), diikuti 2 digit yang TIDAK boleh berulang.',st:[
    {t:'Banyak digit-2 tanpa ulang?',o:['90','100','19'],b:'90',p:'10 x 9.'},
    {t:'Total kode akses?',o:['450','50','100'],b:'450',p:'5 x 90.'}]},
  {say:'Jika dua kejadian TIDAK saling lepas, aturan penjumlahan langsung...',st:[
    {t:'Hasilnya?',o:['terlalu besar','tepat','terlalu kecil'],b:'terlalu besar',p:'Anggota yang sama terhitung dua kali.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(x){
  var d=R4[r4],h=d.a-x,v=d.b-x;
  gambarDi('s4alat',{k:'tabel',baris:[['Hanya A','Keduanya','Hanya B'],[String(h),String(x),String(v)]]});
  barisTeks('s4tampil',['Suka A atau B = '+d.a+' + '+d.b+' - '+x+' = '+(d.a+d.b-x),'Jumlah langsung '+(d.a+d.b)+' menghitung '+x+' siswa dua kali.']);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max=String(Math.min(d.a,d.b));sl.step='1';sl.value='0';sl.disabled=false;
    $('s4say').textContent=d.say;setKata(d.say);gambar4(0);
    msg('s4msg','','Geser banyak siswa yang suka keduanya.');
  }else{
    sl.style.display='none';
    $('s4say').textContent='Gabungan aturan.';setKata(d.say);
    if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
    barisTeks('s4tampil',[d.say]);msg('s4msg','','Hitung tiap kategori, lalu gabungkan.');
    ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
  }
}
$('s4geser').oninput=function(){
  if(sdh4)return;var d=R4[r4],v=+$('s4geser').value;gambar4(v);
  if(v===d.x){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Yang tumpang tindih dikurangi satu kali.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser sampai '+d.x+'.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim dan merancang ---- */
var R5=[
  {say:'Panitia menyusun ketua dan wakil (tanpa rangkap) dari n kandidat dan hasilnya tepat 90 cara.',st:[
    {t:'n x (n - 1) = 90. Maka n = ?',o:['10','9','11'],b:'10',p:'10 x 9.'}]},
  {say:'Kode akses: 1 huruf (26 pilihan) diikuti n digit (0-9, boleh berulang). Agar kombinasi paling sedikit 500.',st:[
    {t:'n terkecil?',o:['2','1','3'],b:'2',p:'n = 1 memberi 260; n = 2 memberi 2.600.'}]},
  {say:'Kios: 5 jenis lauk (tetap), setiap pembeli memilih 1 nasi DAN 1 lauk. Total kombinasi tepat 35.',st:[
    {t:'Banyak jenis nasi?',o:['7','6','8'],b:'7',p:'n x 5 = 35.'}]},
  {say:'Klaim: karena garis pada diagram menghubungkan titik tercatat, nilai tertinggi yang pernah terjadi pasti sama dengan titik tertinggi yang tercatat.',st:[
    {t:'Penilaian?',o:['Salah; di antara pencatatan bisa lebih tinggi','Benar'],b:'Salah; di antara pencatatan bisa lebih tinggi',p:'Garis hanya alat bantu.'}]},
  {say:'Klaim: skenario beberapa PILIHAN (ATAU) SELALU dihitung dengan menjumlahkan banyak pilihan tiap kategori.',st:[
    {t:'Penilaian?',o:['Salah bila kategorinya tumpang tindih; jumlah langsung terlalu besar','Benar'],b:'Salah bila kategorinya tumpang tindih; jumlah langsung terlalu besar',p:'Syaratnya saling lepas.'}]},
  {say:'Klaim: skenario beberapa tahap (DAN) SELALU dikalikan.',st:[
    {t:'Penilaian?',o:['Benar bila setiap tahap dapat dipilih tanpa memengaruhi pilihan tahap lain; bila memengaruhi, jumlah pilihan tahap berikutnya disesuaikan','Selalu benar tanpa syarat'],b:'Benar bila setiap tahap dapat dipilih tanpa memengaruhi pilihan tahap lain; bila memengaruhi, jumlah pilihan tahap berikutnya disesuaikan',p:'Seperti 5 x 4 pada tanpa rangkap.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Menilai klaim dan merancang.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Periksa syarat tiap aturan.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Baca angka di sumbu; atau dijumlahkan, dan dikalikan.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-13'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'diagramgaris',seri:[{d:[22,28,24,32,24]}],label:['Sen','Sel','Rab','Kam','Jum'],lo:20,hi:34,langkah:2,sorot:[4],nilai:true});
})();

/* ---- bonus: sorot titik data bebas ---- */
function mulaiBonus(){$('bA').value='4';gambarBonus()}
function gambarBonus(){
  var k=+$('bA').value,d=[22,28,24,32,24],L=['Sen','Sel','Rab','Kam','Jum'];
  $('bNA').textContent=L[k-1]+': '+d[k-1];
  gambarDi('bGambar',{k:'diagramgaris',seri:[{d:d}],label:L,lo:20,hi:34,langkah:2,sorot:[k],nilai:true});
  barisTeks('bTanda',[L[k-1]+' = '+d[k-1]+' derajat'+(k>1?' ('+(d[k-1]-d[k-2]>=0?'naik ':'turun ')+Math.abs(d[k-1]-d[k-2])+' dari '+L[k-2]+')':'')]);
  msg('bmsg','good','Yang tercatat adalah titiknya; garis hanya penghubung.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF13 = rakit(DASAR, { kode: 'EF-13', data: DATA_EF13 })
