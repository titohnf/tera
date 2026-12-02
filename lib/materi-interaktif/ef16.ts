import { rakit } from './bersama'
import { DATA_EF16 } from './latihan/ef16'

/**
 * Materi interaktif EF-16 "Kejadian Majemuk" (saling lepas, saling bebas,
 * "atau", "dan", tanpa pengembalian, tabel silang). Satu halaman HTML mandiri,
 * ditampilkan lewat iframe sandbox di `/mandiri/materi` dan sebagai langkah
 * Belajar di topik Misi EF-16.
 *
 * Lima stasiun praktik (renderer `venn`, `kantong`, `dadu`, `tabel`):
 * 1) saling lepas dan P(A atau B), 2) saling bebas dan P(A dan B), 3) dengan
 * dan tanpa pengembalian, 4) tabel silang dan uji saling bebas, 5) menilai
 * klaim. Bonus: dua cara mengambil. Lalu tiga stasiun mesin latihan
 * (`bersama.ts`), bahannya di `latihan/ef16.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kejadian Majemuk</title>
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
      <h1>Kejadian Majemuk</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo hitung peluang gabungan kejadian!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Saling lepas.</p>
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
    <p class="say" id="s2say">Saling bebas.</p>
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
    <p class="say" id="s3say">Tanpa pengembalian.</p>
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
    <p class="say" id="s4say">Tabel silang.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: dengan atau tanpa pengembalian</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: bandingkan dua cara mengambil.</p>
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
  if(id==='intro')setKata('Ayo belajar kejadian majemuk!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar kejadian majemuk!');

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

/* ---- alat hitung peluang majemuk ---- */
function pelS(n,d){var g=gcdQ(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d}
function gabung(a,b){var u=a.slice();b.forEach(function(x){if(u.indexOf(x)<0)u.push(x)});return u.sort(function(p,q){return p-q})}
function irisan(a,b){return a.filter(function(x){return b.indexOf(x)>=0})}

/* ---- stasiun 1: saling lepas dan tidak saling lepas ---- */
var R1=[
  {N:6,a:[1,3,5],b:[4,5,6],ta:'A = mata ganjil',tb:'B = mata lebih dari 3',t:'Satu dadu. Geser sampai "A atau B".',st:[
    {t:'Hasil yang termasuk A dan B sekaligus?',o:['5','tidak ada','4 dan 5'],b:'5',p:'Mata 5 ganjil dan lebih dari 3.'},
    {t:'Apakah A dan B saling lepas?',o:['Tidak; keduanya memuat mata 5','Ya'],b:'Tidak; keduanya memuat mata 5',p:'Saling lepas berarti tidak bisa terjadi bersamaan.'},
    {t:'P(A atau B) = 3/6 + 3/6 - 1/6 = ?',o:['5/6','1','1/6'],b:'5/6',p:'Kurangi P(A dan B) agar mata 5 tidak terhitung dua kali.'}]},
  {N:6,a:[1,2],b:[5,6],ta:'A = mata kurang dari 3',tb:'B = mata lebih dari 4',t:'Satu dadu lagi. Geser sampai "A atau B".',st:[
    {t:'Ada hasil yang sama pada A dan B?',o:['tidak ada','ada satu','ada dua'],b:'tidak ada',p:'Himpunan irisannya kosong.'},
    {t:'Apakah A dan B saling lepas?',o:['Ya; tidak bisa terjadi bersamaan','Tidak'],b:'Ya; tidak bisa terjadi bersamaan',p:'Kalau mata kurang dari 3, tidak mungkin lebih dari 4.'},
    {t:'P(A atau B) = 2/6 + 2/6 = ?',o:['2/3','1/3','4/36'],b:'2/3',p:'Saling lepas: cukup dijumlahkan.'},
    {t:'P(A dan B) = ?',o:['0','1/9','4/6'],b:'0',p:'Kejadian saling lepas tidak punya hasil bersama.'}]},
  {N:20,a:[4,8,12,16,20],b:[6,12,18],ta:'A = kelipatan 4',tb:'B = kelipatan 6',t:'Kartu 1 sampai 20. Geser sampai "A atau B".',st:[
    {t:'P(A) + P(B) - P(A dan B) = 5/20 + 3/20 - 1/20 = ?',o:['7/20','8/20 (2/5)','9/20'],b:'7/20',p:'Kartu 12 ada di keduanya.'},
    {t:'Mengapa jawaban 8/20 keliru?',o:['kartu 12 terhitung dua kali','kartu 20 terlewat','tidak keliru'],b:'kartu 12 terhitung dua kali',p:'Rumus P(A) + P(B) tanpa pengurangan hanya untuk saling lepas.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(m){
  var d=R1[r1],U=gabung(d.a,d.b),I=irisan(d.a,d.b);
  gambarDi('s1alat',{k:'venn',a:d.a,b:d.b,sorot:m===0?'a':(m===1?'b':'gabungan')});
  barisTeks('s1tampil',[m===0?d.ta+': '+d.a.length+' hasil':(m===1?d.tb+': '+d.b.length+' hasil':'A atau B: '+U.length+' dari '+d.N+' hasil'),m===2?(I.length?'Hasil '+I.join(', ')+' ada di keduanya, dihitung satu kali':'Tidak ada hasil bersama (saling lepas)'):'n(S) = '+d.N]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser: kejadian A, kejadian B, lalu A atau B.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===2){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','P(A atau B) = P(A) + P(B) - P(A dan B).');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai A atau B.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: saling bebas dan "dan" ---- */
var TB=function(a,b,c,d,e,f,g,h,i){return {k:'tabel',baris:[[a,b,c],[d,e,f],[g,h,i]]}};
var R2=[
  {sl:true,t:'Dua kotak berbeda. Geser sampai peluang KEDUANYA.',gm:function(m){
    return m===0?{k:'kantong',isi:[{n:3,w:'merah',l:'merah'},{n:5,w:'abu',l:'lainnya'}]}:(m===1?{k:'kantong',isi:[{n:2,w:'kuning',l:'kuning'},{n:3,w:'abu',l:'lainnya'}]}:TB('','Kotak I','Kotak II','peluang','3/8','2/5','keduanya','3/8 x 2/5','= 3/20'));
  },tp:['Kotak I (8 bola): P(merah) = 3/8','Kotak II (5 bola): P(kuning) = 2/5','Merah dari I DAN kuning dari II: 3/8 x 2/5 = 6/40 = 3/20'],st:[
    {t:'Hasil pengambilan dari kotak I memengaruhi kotak II?',o:['tidak; saling bebas','ya'],b:'tidak; saling bebas',p:'Kotaknya berbeda.'},
    {t:'P(merah dari I dan kuning dari II) = 3/8 x 2/5 = ?',o:['3/20','5/13','1/4'],b:'3/20',p:'6/40 disederhanakan.'},
    {t:'Rumus P(A dan B) = P(A) x P(B) berlaku untuk ...',o:['kejadian saling bebas','semua pasangan kejadian'],b:'kejadian saling bebas',p:'Syaratnya: saling bebas.'}]},
  {sl:true,t:'Koin dan dadu bersama. Geser sampai peluang angka DAN genap.',gm:function(m){
    return m===0?{k:'dadu',sorot:[]}:(m===1?{k:'dadu',sorot:[2,4,6]}:TB('','Koin','Dadu','peluang','1/2','1/2','keduanya','1/2 x 1/2','= 1/4'));
  },tp:['Koin: P(angka) = 1/2','Dadu: P(genap) = 3/6 = 1/2','Angka DAN genap: 1/2 x 1/2 = 1/4'],st:[
    {t:'Hasil koin memengaruhi hasil dadu?',o:['tidak; saling bebas','ya'],b:'tidak; saling bebas',p:'Dua benda terpisah.'},
    {t:'P(angka dan genap) = ?',o:['1/4','1/2','1/6'],b:'1/4',p:'1/2 x 1/2.'}]},
  {say:'Dua dadu dilempar bersama. A: dadu pertama mata 6. B: dadu kedua mata 6.',g:{k:'dadu',sorot:[6]},st:[
    {t:'P(A dan B) = 1/6 x 1/6 = ?',o:['1/36','1/12','1/3'],b:'1/36',p:'Saling bebas, kalikan.'},
    {t:'Apakah A dan B saling lepas?',o:['Tidak; keduanya bisa terjadi bersamaan','Ya'],b:'Tidak; keduanya bisa terjadi bersamaan',p:'Saling bebas tidak sama dengan saling lepas.'}]},
  {say:'Koin dilempar dua kali. Peluang gambar tiap lemparan 1/2. Seorang siswa: "dua-duanya gambar juga 1/2".',st:[
    {t:'Penilaian?',o:['Salah; 1/2 x 1/2 = 1/4','Benar'],b:'Salah; 1/2 x 1/2 = 1/4',p:'Peluang dan harus dikalikan.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(i){var d=R2[r2];gambarDi('s2alat',d.gm(i));barisTeks('s2tampil',[d.tp[i]])}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
    $('s2say').textContent=d.t;setKata(d.t);gambar2(0);
    msg('s2msg','','Geser: peluang pertama, peluang kedua, keduanya.');
  }else{
    sl.style.display='none';
    $('s2say').textContent='Saling bebas dan "dan".';setKata(d.say);
    if(d.g)gambarDi('s2alat',d.g);else clear($('s2alat'));
    barisTeks('s2tampil',[d.say]);msg('s2msg','','Saling bebas: peluang "dan" dikalikan.');
    ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
  }
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===2){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','Saling bebas: P(A dan B) = P(A) x P(B).');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser terus sampai keduanya.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: dengan dan tanpa pengembalian ---- */
var KT=function(){return {k:'kantong',isi:[{n:7,w:'merah',l:'merah'},{n:3,w:'biru',l:'biru'}]}};
var R3=[
  {say:'Kotak 10 kelereng: 7 merah, 3 biru. Dua kelereng diambil berurutan TANPA pengembalian.',g:KT(),st:[
    {t:'P(pertama merah) = ?',o:['7/10','6/9','1/2'],b:'7/10',p:'7 dari 10.'},
    {t:'Setelah satu merah diambil, tersisa 9 kelereng dengan 6 merah. P(kedua merah) = ?',o:['6/9 = 2/3','7/10','7/9'],b:'6/9 = 2/3',p:'Isi kotak sudah berubah.'},
    {t:'P(keduanya merah) = 7/10 x 2/3 = ?',o:['7/15','49/100','14/19'],b:'7/15',p:'42/90 = 7/15.'},
    {t:'Apakah dua pengambilan itu saling bebas?',o:['Tidak; peluang kedua bergantung pada hasil pertama','Ya'],b:'Tidak; peluang kedua bergantung pada hasil pertama',p:'Tanpa pengembalian, kejadian saling memengaruhi.'}]},
  {say:'Kotak yang sama, tetapi kelereng DIKEMBALIKAN sebelum pengambilan kedua. Peluang keduanya biru?',g:KT(),st:[
    {t:'Peluang biru tiap pengambilan?',o:['3/10 (tetap)','3/10 lalu 2/9','7/10'],b:'3/10 (tetap)',p:'Isi kotak kembali seperti semula.'},
    {t:'P(keduanya biru) = 3/10 x 3/10 = ?',o:['9/100','1/15','3/10'],b:'9/100',p:'Dengan pengembalian: saling bebas.'}]},
  {say:'Tanpa pengembalian, kotak 7 merah dan 3 biru. Peluang KEDUANYA biru?',g:KT(),st:[
    {t:'Setelah satu biru diambil, P(kedua biru) = ?',o:['2/9','3/10','3/9'],b:'2/9',p:'Tersisa 2 biru dari 9.'},
    {t:'P(keduanya biru) = 3/10 x 2/9 = ?',o:['1/15','9/100','6/19'],b:'1/15',p:'6/90 = 1/15.'}]},
  {say:'Dua kartu diambil dari satu set kartu remi tanpa pengembalian. Seorang siswa: "saling bebas, karena diambil acak".',st:[
    {t:'Penilaian?',o:['Salah; acak tidak berarti bebas','Benar'],b:'Salah; acak tidak berarti bebas',p:'Kartu pertama tidak dikembalikan sehingga komposisi berubah.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Dengan dan tanpa pengembalian.';setKata(d.say);
  if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Tanpa pengembalian: isi kotak berubah.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: tabel silang dan uji saling bebas ---- */
var R4=[
  {say:'Survei 100 siswa: kelas dan ekstrakurikuler.',g:{k:'tabel',baris:[['','Olahraga','Seni','Total'],['Kelas 7','24','16','40'],['Kelas 8','36','24','60'],['Total','60','40','100']]},st:[
    {t:'n(S) = ?',o:['100','60','40'],b:'100',p:'Total semua siswa.'},
    {t:'P(Kelas 7 dan Olahraga) dibaca dari sel: 24/100 = ?',o:['6/25','24/60','2/5'],b:'6/25',p:'Sel gabungan dibagi total.'},
    {t:'Jika bebas, sel yang diharapkan = 40 x 60 : 100 = ?',o:['24','20','16'],b:'24',p:'Baris x kolom : total.'},
    {t:'Sel sebenarnya 24 sama dengan harapan. Kelas 7 dan Olahraga ...',o:['saling bebas','tidak saling bebas'],b:'saling bebas',p:'Sel sama dengan harapan.'}]},
  {say:'Survei 100 orang: jenis kelamin dan kendaraan.',g:{k:'tabel',baris:[['','Sepeda','Motor','Total'],['Pria','30','10','40'],['Wanita','15','45','60'],['Total','45','55','100']]},st:[
    {t:'P(Pria dan Sepeda) = 30/100 = ?',o:['3/10','30/45','2/5'],b:'3/10',p:'Sel gabungan dibagi total.'},
    {t:'Jika bebas, sel harapan = 40 x 45 : 100 = ?',o:['18','30','45'],b:'18',p:'Baris x kolom : total.'},
    {t:'Sel sebenarnya 30 berbeda dari 18. Pria dan Sepeda ...',o:['tidak saling bebas','saling bebas'],b:'tidak saling bebas',p:'Sel tidak sama dengan harapan.'}]},
  {say:'Survei 200 orang. Jika "Laki-laki" dan "Ya" saling bebas, berapa x?',g:{k:'tabel',baris:[['','Ya','Tidak','Total'],['Laki-laki','x','?','100'],['Perempuan','?','?','100'],['Total','150','50','200']]},st:[
    {t:'x = 100 x 150 : 200 = ?',o:['75','50','100'],b:'75',p:'Saling bebas: sel = baris x kolom : total.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){
  var d=R4[r4];titik('s4dots',R4.length,r4);
  $('s4geser').style.display='none';
  $('s4say').textContent='Tabel silang.';setKata(d.say);
  gambarDi('s4alat',d.g);
  barisTeks('s4tampil',[d.say]);
  $('s4next').disabled=true;clear($('s4aksi'));msg('s4msg','','Bebas bila sel = baris x kolom : total.');
  ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim ---- */
var R5=[
  {say:'Klaim: jika A dan B saling bebas, maka P(A dan B) = 0.',st:[
    {t:'Penilaian?',o:['Salah; P(A dan B) = 0 untuk saling lepas','Benar'],b:'Salah; P(A dan B) = 0 untuk saling lepas',p:'Saling bebas: P(A dan B) = P(A) x P(B).'}]},
  {say:'Klaim: dua kejadian yang saling bebas pasti saling lepas.',st:[
    {t:'Penilaian?',o:['Salah; dua dadu bermata 6 saling bebas tetapi bisa terjadi bersamaan','Benar'],b:'Salah; dua dadu bermata 6 saling bebas tetapi bisa terjadi bersamaan',p:'Dua sifat yang berbeda.'}]},
  {say:'Klaim: P(A atau B) = P(A) + P(B) berlaku untuk semua pasangan kejadian.',st:[
    {t:'Penilaian?',o:['Salah; hanya untuk saling lepas, selain itu kurangi P(A dan B)','Benar'],b:'Salah; hanya untuk saling lepas, selain itu kurangi P(A dan B)',p:'Rumus umum memuat - P(A dan B).'}]},
  {say:'Klaim: P(A dan B) = P(A) x P(B) berlaku untuk semua pasangan kejadian.',st:[
    {t:'Penilaian?',o:['Salah; hanya untuk saling bebas','Benar'],b:'Salah; hanya untuk saling bebas',p:'Tanpa pengembalian, kejadian tidak bebas.'}]},
  {say:'Klaim: jika P(A) > 0 dan P(B) > 0, A dan B tidak mungkin sekaligus saling lepas dan saling bebas.',st:[
    {t:'Penilaian?',o:['Benar; saling lepas memberi P(A dan B) = 0, sedangkan bebas memberi hasil kali yang positif','Salah'],b:'Benar; saling lepas memberi P(A dan B) = 0, sedangkan bebas memberi hasil kali yang positif',p:'0 tidak sama dengan hasil kali dua bilangan positif.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Menilai klaim.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Lepas: tak bisa bersama. Bebas: tak saling memengaruhi.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Atau dijumlahkan, dan dikalikan.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-16'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'venn',a:[1,3,5],b:[4,5,6],sorot:'gabungan'});
})();

/* ---- bonus: dengan dan tanpa pengembalian ---- */
function mulaiBonus(){$('bA').value='3';gambarBonus()}
function gambarBonus(){
  var m=+$('bA').value,T=10;
  $('bNA').textContent='Bola merah: '+m+' dari '+T;
  gambarDi('bGambar',{k:'kantong',isi:[{n:m,w:'merah',l:'merah'},{n:T-m,w:'biru',l:'biru'}].filter(function(x){return x.n>0})});
  barisTeks('bTanda',['Dengan pengembalian: P(dua merah) = '+pelS(m*m,100),'Tanpa pengembalian: P(dua merah) = '+(m>=2?pelS(m*(m-1),90):'0 (merah kurang dari 2)')]);
  msg('bmsg','good','Tanpa pengembalian peluangnya lebih kecil, karena isi kotak berubah.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF16 = rakit(DASAR, { kode: 'EF-16', data: DATA_EF16 })
