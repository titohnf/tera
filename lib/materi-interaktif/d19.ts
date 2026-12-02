import { rakit } from './bersama'
import { DATA_D19 } from './latihan/d19'

/**
 * Materi interaktif D-19 "Peluang dan Frekuensi Relatif" (ruang sampel,
 * peluang kejadian tunggal, dua hasil tidak berarti 50-50, frekuensi relatif
 * dan peluang teoretis, perkiraan dari data, lemparan bebas). Satu halaman
 * HTML mandiri, ditampilkan lewat iframe sandbox di `/mandiri/materi` dan
 * sebagai langkah Belajar di topik Misi D-19.
 *
 * Lima stasiun praktik: 1) geser isi kantong (peluang 0 sampai 1), 2) ruang
 * sampel dan peluang (koin, dadu, kelereng, kartu), 3) dua hasil tidak selalu
 * 50-50, 4) frekuensi relatif (geser banyak lemparan), 5) memperkirakan dan
 * menyimpulkan. Bonus: isi kantong bebas. Lalu tiga stasiun mesin latihan
 * (`bersama.ts`), bahannya di `latihan/d19.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Peluang dan Frekuensi</title>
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
      <h1>Peluang dan Frekuensi</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo hitung peluang kejadian!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Isi kantongnya.</p>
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
    <p class="say" id="s2say">Ruang sampel dan peluang.</p>
    <div class="dots" id="s2dots"></div>
    <div class="panel"><div class="alat" id="s2alat"></div><div class="tanda" id="s2tampil"></div></div>
    <div class="tanya" id="s2tanya"></div>
    <div class="aksi pil3" id="s2aksi"></div>
    <div class="msg" id="s2msg"></div>
    <div class="cta"><button class="big main" id="s2next" disabled>Lanjut</button></div>
  </section>

  <!-- 3 -->
  <section class="screen" id="s3">
    <p class="say" id="s3say">Tidak selalu 50-50.</p>
    <div class="dots" id="s3dots"></div>
    <div class="panel"><div class="alat" id="s3alat"></div><div class="tanda" id="s3tampil"></div></div>
    <div class="tanya" id="s3tanya"></div>
    <div class="aksi pil3" id="s3aksi"></div>
    <div class="msg" id="s3msg"></div>
    <div class="cta"><button class="big main" id="s3next" disabled>Lanjut</button></div>
  </section>

  <!-- 4 -->
  <section class="screen" id="s4">
    <p class="say" id="s4say">Frekuensi relatif.</p>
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
    <p class="say" id="s5say">Perkirakan dan simpulkan.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: isi kantong bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: isi kantong sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="10" step="1" value="5" aria-label="Banyak kelereng merah">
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
  if(id==='intro')setKata('Ayo belajar peluang dan frekuensi relatif!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar peluang dan frekuensi relatif!');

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
function pec(n,d){var g=gcdQ(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d}

/* ---- stasiun 1: kantong kelereng, peluang antara 0 dan 1 ---- */
var R1=[
  {x:4,t:'Geser sampai ada 4 kelereng merah dari 10.',st:[
    {t:'Ruang sampel: banyak seluruh kelereng, n(S) = ?',o:['10','4','6'],b:'10',p:'Semua kelereng di kantong.'},
    {t:'Peluang terambil merah = merah : seluruhnya = ?',o:['2/5','4/6','6/10'],b:'2/5',p:'4/10 = 2/5.'}]},
  {x:0,t:'Geser sampai TIDAK ada kelereng merah.',st:[
    {t:'Peluang terambil merah?',o:['0','1','1/2'],b:'0',p:'Kejadian yang mustahil terjadi peluangnya 0.'}]},
  {x:10,t:'Geser sampai SEMUA kelereng merah.',st:[
    {t:'Peluang terambil merah?',o:['1','0','10'],b:'1',p:'Kejadian yang pasti terjadi peluangnya 1.'},
    {t:'Nilai peluang selalu berada di antara...',o:['0 dan 1','1 dan 10','0 dan 100'],b:'0 dan 1',p:'0 berarti mustahil, 1 berarti pasti.'}]},
  {x:7,t:'Geser sampai ada 7 kelereng merah.',st:[
    {t:'Merah 7 dan biru 3. Mana yang lebih besar peluangnya?',o:['Merah, karena kelerengnya lebih banyak','Sama, ada dua warna','Biru'],b:'Merah, karena kelerengnya lebih banyak',p:'P(merah) = 7/10 dan P(biru) = 3/10.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(k){
  gambarDi('s1alat',{k:'kantong',isi:[{n:k,w:'merah',l:'merah'},{n:10-k,w:'biru',l:'biru'}].filter(function(x){return x.n>0})});
  barisTeks('s1tampil',['P(merah) = '+k+'/10'+(k>0&&k<10&&pec(k,10)!==k+'/10'?' = '+pec(k,10):''),'P(biru) = '+(10-k)+'/10'+((10-k)>0&&(10-k)<10&&pec(10-k,10)!==(10-k)+'/10'?' = '+pec(10-k,10):'')]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.min='0';sl.max='10';sl.step='1';sl.value='5';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(5);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser banyak kelereng merah dan lihat peluangnya.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.x){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Peluang = banyak yang diinginkan : banyak seluruhnya.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai ada '+d.x+' kelereng merah.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: ruang sampel dan peluang kejadian ---- */
var R2=[
  {say:'Melempar satu koin.',g:{k:'tabel',baris:[['Sisi koin','angka','gambar']]},st:[
    {t:'Ruang sampel pelemparan satu koin?',o:['{angka, gambar}','{angka}','{1, 2}'],b:'{angka, gambar}',p:'Semua hasil yang mungkin.'},
    {t:'Peluang muncul angka?',o:['1/2','1','2'],b:'1/2',p:'1 dari 2 hasil yang sama mungkin.'}]},
  {say:'Melempar satu dadu. Ruang sampelnya semua mata dadu.',g:{k:'dadu',sorot:[4]},st:[
    {t:'Ruang sampel pelemparan satu dadu?',o:['{1, 2, 3, 4, 5, 6}','{1, 6}','{genap, ganjil}'],b:'{1, 2, 3, 4, 5, 6}',p:'Enam hasil yang mungkin.'},
    {t:'Peluang muncul mata 4?',o:['1/6','4/6','1/4'],b:'1/6',p:'1 dari 6 hasil.'}]},
  {say:'Dadu: peluang mata GENAP.',g:{k:'dadu',sorot:[2,4,6]},st:[
    {t:'Banyak mata genap (2, 4, 6)?',o:['3','2','6'],b:'3',p:'Tiga hasil yang diinginkan.'},
    {t:'P(genap) = 3/6 = ?',o:['1/2','1/3','2/3'],b:'1/2',p:'3/6 = 1/2.'}]},
  {say:'Dadu: peluang mata KURANG DARI 3.',g:{k:'dadu',sorot:[1,2]},st:[
    {t:'Mata yang kurang dari 3?',o:['1 dan 2','1, 2, dan 3','3, 4, 5, 6'],b:'1 dan 2',p:'Tiga tidak termasuk.'},
    {t:'P = 2/6 = ?',o:['1/3','1/2','2/3'],b:'1/3',p:'2/6 = 1/3.'}]},
  {say:'Kantong berisi 3 kelereng merah, 2 biru, dan 5 hijau.',g:{k:'kantong',isi:[{n:3,w:'merah',l:'merah'},{n:2,w:'biru',l:'biru'},{n:5,w:'hijau',l:'hijau'}]},st:[
    {t:'n(S), banyak seluruh kelereng?',o:['10','3','5'],b:'10',p:'3 + 2 + 5 = 10.'},
    {t:'Peluang terambil biru?',o:['1/5','2/8','2/3'],b:'1/5',p:'2/10 = 1/5.'}]},
  {say:'Kartu bernomor 1 sampai 20. Diambil satu kartu. Kejadian A: kelipatan 3.',g:{k:'kartunomor',n:20,sorot:[3,6,9,12,15,18]},st:[
    {t:'Banyak kartu kelipatan 3 (3, 6, 9, 12, 15, 18)?',o:['6','7','5'],b:'6',p:'Enam kartu.'},
    {t:'P(A) = 6/20 = ?',o:['3/10','1/3','6/10'],b:'3/10',p:'6/20 = 3/10.'}]},
  {say:'Kartu 1 sampai 15, kelipatan 3.',g:{k:'kartunomor',n:15,sorot:[3,6,9,12,15]},st:[
    {t:'P(kelipatan 3) = 5/15 = ?',o:['1/3','1/5','5/10'],b:'1/3',p:'5/15 = 1/3.'}]}
];
var r2=0;
function mulaiS2(){r2=0;ronde2()}
function ronde2(){
  var d=R2[r2];titik('s2dots',R2.length,r2);
  $('s2say').textContent='Ruang sampel dan peluang.';setKata(d.say);
  if(d.g)gambarDi('s2alat',d.g);else clear($('s2alat'));
  barisTeks('s2tampil',[d.say]);
  $('s2next').disabled=true;clear($('s2aksi'));msg('s2msg','','Peluang = banyak hasil yang diinginkan : banyak seluruh hasil.');
  ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
}
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: dua hasil tidak berarti 50-50 ---- */
var R3=[
  {say:'Kantong berisi 9 kelereng merah dan 1 biru. Siswa: "Peluang merah dan biru sama-sama 50%, karena hanya ada dua warna."',g:{k:'kantong',isi:[{n:9,w:'merah',l:'merah'},{n:1,w:'biru',l:'biru'}]},st:[
    {t:'Tepatkah?',o:['Tidak; jumlah kelerengnya sangat berbeda','Tepat'],b:'Tidak; jumlah kelerengnya sangat berbeda',p:'Dua warna tidak berarti sama-sama mungkin.'},
    {t:'Peluang terambil biru?',o:['1/10','1/2','9/10'],b:'1/10',p:'1 dari 10 kelereng.'}]},
  {say:'Siswa: "Peluang tim kita menang besok pasti 50%, karena hasilnya cuma menang atau kalah."',st:[
    {t:'Alasan siswa itu...',o:['Tidak tepat; dua hasil belum tentu sama-sama mungkin','Tepat'],b:'Tidak tepat; dua hasil belum tentu sama-sama mungkin',p:'Periksa seberapa mungkin tiap hasil.'}]},
  {say:'Tim sepak bola bisa menang, seri, atau kalah. Karena ada 3 hasil, peluang masing-masing pasti 1/3.',st:[
    {t:'Pernyataan itu...',o:['Salah; banyak hasil tidak otomatis menentukan peluang','Benar'],b:'Salah; banyak hasil tidak otomatis menentukan peluang',p:'Hanya bila ketiganya sama-sama mungkin.'}]},
  {say:'Roda putar bagiannya tidak sama besar: Merah 40%, Biru 25%, Hijau 20%, Kuning 10%, Ungu 5%.',g:{k:'roda',bagian:[{p:40,w:'merah'},{p:25,w:'biru'},{p:20,w:'hijau'},{p:10,w:'kuning'},{p:5,w:'ungu'}]},st:[
    {t:'Peluang berhenti di tiap warna?',o:['Berbeda-beda, sesuai luas bagiannya','Sama besar, 1/5'],b:'Berbeda-beda, sesuai luas bagiannya',p:'Bagian lebih luas, peluang lebih besar.'},
    {t:'Peluang berhenti di Merah?',o:['40%','20%','25%'],b:'40%',p:'Sama dengan luas bagian merah.'}]},
  {say:'Dadu: mata genap 2, 4, 6 dan mata ganjil 1, 3, 5. Siswa: "Peluang genap dan ganjil sama-sama 50%."',g:{k:'dadu',sorot:[2,4,6]},st:[
    {t:'Tepatkah?',o:['Tepat, karena banyaknya genap dan ganjil sama (masing-masing 3)','Tidak tepat'],b:'Tepat, karena banyaknya genap dan ganjil sama (masing-masing 3)',p:'3/6 = 1/2 untuk keduanya.'}]},
  {say:'Undian: 200 kupon. Hadiah utama 5 kupon, hiburan 45 kupon, tidak menang 150 kupon.',g:{k:'tabel',baris:[['Hasil','Kupon'],['Utama','5'],['Hiburan','45'],['Tidak menang','150']]},st:[
    {t:'Peluang mendapat hadiah utama?',o:['1/40','1/3','5/45'],b:'1/40',p:'5/200 = 1/40.'},
    {t:'Tiga hasil, maka peluang masing-masing 1/3. Tepatkah?',o:['Tidak; jumlah kuponnya berbeda','Tepat'],b:'Tidak; jumlah kuponnya berbeda',p:'Tidak menang 150/200 jauh lebih besar.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3say').textContent='Tidak selalu 50-50.';setKata(d.say);
  if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Periksa banyaknya anggota tiap hasil, bukan banyaknya jenis hasil.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: frekuensi relatif ---- */
var TITIK4=[[10,7],[20,13],[50,28],[100,54],[500,255],[1000,504],[4000,2008]];
var R4=[
  {sl:true,t:'Geser banyak lemparan koin sampai 4.000 kali.',st:[
    {t:'Makin banyak lemparan, frekuensi relatif angka cenderung mendekati...',o:['peluang teoretisnya, 1/2','0','1'],b:'peluang teoretisnya, 1/2',p:'Pada 4.000 lemparan: 2.008 : 4.000 = 0,502.'},
    {t:'Frekuensi relatif dihitung dari...',o:['hasil percobaan nyata dibagi banyak percobaan','banyak sisi dibagi 2'],b:'hasil percobaan nyata dibagi banyak percobaan',p:'Peluang teoretis dihitung sebelum percobaan; frekuensi relatif sesudahnya.'}]},
  {say:'Koin dilempar 50 kali: angka 28 kali dan gambar 22 kali.',g:{k:'tabel',baris:[['Angka','Gambar'],['28','22']]},st:[
    {t:'Frekuensi relatif angka = 28 : 50 = ?',o:['14/25','28/22','1/2'],b:'14/25',p:'28/50 = 14/25.'},
    {t:'Frekuensi relatif gambar = 22 : 50 = ?',o:['11/25','22/28','1/2'],b:'11/25',p:'22/50 = 11/25.'}]},
  {say:'Dadu dilempar 60 kali dan mata 6 muncul 12 kali.',g:{k:'diagram',d:[{l:'1',v:8},{l:'2',v:12},{l:'3',v:9},{l:'4',v:11},{l:'5',v:10},{l:'6',v:10}],lo:0,hi:15,langkah:5,nilai:true,sat:'kali'},st:[
    {t:'Frekuensi relatif mata 6 = 12 : 60 = ?',o:['1/5','1/6','12/6'],b:'1/5',p:'12/60 = 1/5.'},
    {t:'Peluang teoretis mata 3 adalah 1/6, kira-kira 10 kali. Muncul 9 kali. Penilaian?',o:['Wajar; hasil berfluktuasi di sekitar peluang','Dadu pasti curang'],b:'Wajar; hasil berfluktuasi di sekitar peluang',p:'Pada 60 percobaan, selisih kecil itu biasa.'}]},
  {say:'Toko mencatat: dari 400 pelanggan, 60 membeli di atas Rp500.000.',g:{k:'tabel',baris:[['Pelanggan','Beli besar'],['400','60']]},st:[
    {t:'Frekuensi relatif pembelian besar?',o:['3/20 = 0,15','60/340','1/4'],b:'3/20 = 0,15',p:'60/400 = 3/20 = 15%.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(i){
  var P=TITIK4.slice(0,i+1);
  gambarDi('s4alat',{k:'diagram',d:P.map(function(p){return {l:String(p[0]),v:Math.round(p[1]/p[0]*1000)/1000}}),lo:0,hi:1,langkah:.25,anim:false,garis:[{v:.5,l:'1/2'}]});
  var q=TITIK4[i];
  barisTeks('s4tampil',['Lemparan: '+q[0]+' | angka: '+q[1],'Frekuensi relatif = '+q[1]+'/'+q[0]+' = '+fm(q[1]/q[0])]);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max=String(TITIK4.length-1);sl.step='1';sl.value='0';sl.disabled=false;
    $('s4say').textContent=d.t;setKata(d.t);gambar4(0);
    msg('s4msg','','Geser dan lihat frekuensi relatif angka.');
  }else{
    sl.style.display='none';
    $('s4say').textContent='Frekuensi relatif.';setKata(d.say);
    if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
    barisTeks('s4tampil',[d.say]);msg('s4msg','','Frekuensi relatif = banyak kejadian muncul : banyak percobaan.');
    ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
  }
}
$('s4geser').oninput=function(){
  if(sdh4)return;var i=+$('s4geser').value;gambar4(i);
  if(i===TITIK4.length-1){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Frekuensi relatif mendekati 1/2 saat percobaan sangat banyak.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',R4[r4].st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser terus ke kanan.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: memperkirakan dan menyimpulkan ---- */
var R5=[
  {say:'Koin baru dilempar 4.000 kali: angka 2.320 kali. Perkirakan angka pada 500 lemparan lagi.',g:{k:'tabel',baris:[['Lemparan','Angka','Gambar'],['4.000','2.320','1.680']]},st:[
    {t:'Frekuensi relatif angka = 2.320 : 4.000 = ?',o:['0,58','0,5','0,42'],b:'0,58',p:'2.320 : 4.000 = 0,58.'},
    {t:'Perkiraan angka dalam 500 lemparan = 0,58 x 500 = ?',o:['290','250','232'],b:'290',p:'Frekuensi relatif dipakai sebagai perkiraan.'}]},
  {say:'Pabrik memeriksa 500 unit dan menemukan 15 cacat. Produksi sebulan 12.000 unit.',st:[
    {t:'Frekuensi relatif cacat = 15 : 500 = ?',o:['3/100','15/100','1/15'],b:'3/100',p:'15/500 = 3/100 = 3%.'},
    {t:'Perkiraan cacat sebulan = 3/100 x 12.000 = ?',o:['360','150','3.600'],b:'360',p:'12.000 : 100 x 3 = 360.'}]},
  {say:'Dari 300 hari berkondisi serupa, hujan turun 90 hari. BMKG: "Peluang hujan besok 30%."',st:[
    {t:'Artinya?',o:['Pada kondisi serupa, sekitar 3 dari 10 hari turun hujan','Hujan turun 30% sepanjang hari besok','Besok pasti tidak hujan'],b:'Pada kondisi serupa, sekitar 3 dari 10 hari turun hujan',p:'90/300 = 30%.'}]},
  {say:'Pengawas memeriksa 5 produk dan menemukan 1 cacat. Ia menyimpulkan peluang cacat seluruh pabrik pasti 1/5.',st:[
    {t:'Kesimpulannya...',o:['Terlalu cepat; sampel 5 terlalu sedikit','Tepat'],b:'Terlalu cepat; sampel 5 terlalu sedikit',p:'Sampel kecil gampang menyimpang dari peluang sebenarnya.'}]},
  {say:'Koin dilempar 4 kali dan selalu gambar. Siswa: "Lemparan kelima PASTI angka supaya seimbang."',st:[
    {t:'Alasan itu...',o:['Tidak tepat; tiap lemparan bebas, peluang angka tetap 1/2','Tepat'],b:'Tidak tepat; tiap lemparan bebas, peluang angka tetap 1/2',p:'Hasil sebelumnya tidak memengaruhi lemparan berikutnya.'}]},
  {say:'Rancang undian adil dengan 20 kelereng (merah dan biru) agar peluang merah PERSIS 1/4.',g:{k:'kantong',isi:[{n:5,w:'merah',l:'merah'},{n:15,w:'biru',l:'biru'}]},st:[
    {t:'Komposisi yang memenuhi?',o:['5 merah dan 15 biru','4 merah dan 16 biru','10 merah dan 10 biru'],b:'5 merah dan 15 biru',p:'5/20 = 1/4.'}]},
  {say:'Kios: dari 50 bola, 2 emas. Pengunjung: "Peluangku 50-50 karena menang atau tidak."',st:[
    {t:'Peluang mendapat bola emas?',o:['1/25','1/2','2/48'],b:'1/25',p:'2/50 = 1/25.'},
    {t:'Pernyataan pengunjung...',o:['Keliru; peluang menang sangat kecil','Tepat'],b:'Keliru; peluang menang sangat kecil',p:'Dua hasil belum tentu 50-50.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Perkirakan dan simpulkan.';setKata(d.say);
  if(d.g)gambarDi('s5alat',d.g);else clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Frekuensi relatif dari data bisa dipakai memperkirakan peluang.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Peluang selalu antara 0 dan 1; frekuensi relatif mendekatinya.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'D-19'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  var w=$('introGambar');w.style.flexDirection='column';w.style.alignItems='center';w.style.gap='8px';w.appendChild(GBR.kantong({isi:[{n:3,w:'merah',l:'merah'},{n:2,w:'biru',l:'biru'},{n:5,w:'hijau',l:'hijau'}]}));
})();

/* ---- bonus: isi kantong bebas ---- */
function mulaiBonus(){$('bA').value='5';gambarBonus()}
function gambarBonus(){
  var k=+$('bA').value;
  $('bNA').textContent='Kelereng merah: '+k+' dari 10';
  gambarDi('bGambar',{k:'kantong',isi:[{n:k,w:'merah',l:'merah'},{n:10-k,w:'biru',l:'biru'}].filter(function(x){return x.n>0})});
  barisTeks('bTanda',['P(merah) = '+pec(k,10)+' | P(biru) = '+pec(10-k,10)]);
  msg('bmsg','good','Peluang selalu di antara 0 dan 1.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_D19 = rakit(DASAR, { kode: 'D-19', data: DATA_D19 })
