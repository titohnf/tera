import { rakit } from './bersama'
import { DATA_EF07 } from './latihan/ef07'

/**
 * Materi interaktif EF-07 "Sistem Persamaan dan Pertidaksamaan Linear"
 * (eliminasi pada SPLDV, banyak penyelesaian lewat rasio koefisien,
 * pertidaksamaan satu variabel, daerah penyelesaian dua variabel dengan titik
 * uji, SPLTV). Satu halaman HTML mandiri, ditampilkan lewat iframe sandbox di
 * `/mandiri/materi` dan sebagai langkah Belajar di topik Misi EF-07.
 *
 * Lima stasiun praktik (renderer `daerah`): 1) eliminasi dan titik potong,
 * 2) sejajar, berimpit, atau berpotongan, 3) pertidaksamaan satu variabel
 * (membalik tanda), 4) daerah penyelesaian dengan titik uji dan sistem
 * pertidaksamaan, 5) SPLTV dan menilai klaim. Bonus: geser garis kedua. Lalu
 * tiga stasiun mesin latihan (`bersama.ts`), bahannya di `latihan/ef07.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sistem Persamaan dan Pertidaksamaan</title>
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
      <h1>Sistem Persamaan dan Pertidaksamaan</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo cari titik potongnya!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Cari titik potong garis.</p>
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
    <p class="say" id="s2say">Berapa penyelesaiannya?</p>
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
    <p class="say" id="s3say">Pertidaksamaan satu variabel.</p>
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
    <p class="say" id="s4say">Daerah penyelesaian.</p>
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
    <p class="say" id="s5say">Tiga variabel dan klaim.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: geser garis bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser garis kedua sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="-4" max="8" step="1" value="1" aria-label="Konstanta persamaan kedua">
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
  if(id==='intro')setKata('Ayo belajar sistem persamaan!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar sistem persamaan!');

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

/* ---- alat bantu ---- */
function pcr(a,b){if(b<0){a=-a;b=-b}var g=gcdQ(Math.abs(a),Math.abs(b));return g?(a/g)+'/'+(b/g):a+'/'+b}
function pers(a,b,c){return (a===1?'':a)+'x '+(b<0?'- ':'+ ')+(Math.abs(b)===1?'':Math.abs(b))+'y = '+c}

/* ---- stasiun 1: eliminasi pada SPLDV ---- */
var R1=[
  {a1:1,b1:1,c1:7,a2:1,b2:-1,c2:1,x:4,y:3,el:'Koefisien y: +1 dan -1 (berlawanan tanda), maka JUMLAHKAN: 2x = 8, x = 4.',t:'x + y = 7 dan x - y = 1. Geser sampai titik potongnya muncul.',st:[
    {t:'Koefisien y adalah +1 dan -1. Eliminasi y dengan...',o:['menjumlahkan kedua persamaan','mengurangkan kedua persamaan','mengalikan kedua persamaan'],b:'menjumlahkan kedua persamaan',p:'Berlawanan tanda: jumlahkan.'},
    {t:'x = ?',o:['4','3','8'],b:'4',p:'2x = 8.'},
    {t:'y = 7 - x = ?',o:['3','4','1'],b:'3',p:'Titik potong (4, 3).'},
    {t:'Wati menjumlahkan lalu menulis "2x + 0y = 8 karena y sama besar". Penilaian?',o:['Boleh bila berlawanan tanda; +1 dan -1 hilang saat dijumlahkan','Salah, harus dikurangkan'],b:'Boleh bila berlawanan tanda; +1 dan -1 hilang saat dijumlahkan',p:'Sama tanda baru dikurangkan.'}]},
  {a1:2,b1:1,c1:10,a2:1,b2:1,c2:7,x:3,y:4,el:'Koefisien y sama (+1 dan +1), maka KURANGKAN: x = 3.',t:'2x + y = 10 dan x + y = 7. Geser sampai titik potongnya muncul.',st:[
    {t:'Koefisien y sama tanda. Eliminasi y dengan...',o:['mengurangkan kedua persamaan','menjumlahkan kedua persamaan','membagi kedua persamaan'],b:'mengurangkan kedua persamaan',p:'Sama tanda: kurangkan.'},
    {t:'x = ?',o:['3','4','7'],b:'3',p:'(2x + y) - (x + y) = 10 - 7.'},
    {t:'y = ?',o:['4','3','7'],b:'4',p:'Titik potong (3, 4).'}]},
  {a1:1,b1:3,c1:10,a2:2,b2:3,c2:14,x:4,y:2,el:'Koefisien y sama (+3 dan +3), maka KURANGKAN: x = 4.',t:'x + 3y = 10 dan 2x + 3y = 14. Geser sampai titik potongnya muncul.',st:[
    {t:'Sinta menjumlahkan: 3x + 6y = 24 karena y sama tanda. Kekeliruannya?',o:['Sama tanda harus dikurangkan, bukan dijumlahkan','Tidak ada kekeliruan','Seharusnya dikalikan'],b:'Sama tanda harus dikurangkan, bukan dijumlahkan',p:'Menjumlahkan tidak menghilangkan y.'},
    {t:'x = ?',o:['4','2','14'],b:'4',p:'14 - 10 = x(2 - 1) maka x = 4.'},
    {t:'y = ?',o:['2','4','3'],b:'2',p:'x + 3y = 10, 4 + 3y = 10.'}]},
  {a1:3,b1:2,c1:16,a2:1,b2:2,c2:8,x:4,y:2,el:'Koefisien y sama (+2 dan +2), maka KURANGKAN: 2x = 8, x = 4.',t:'3x + 2y = 16 dan x + 2y = 8. Geser sampai titik potongnya muncul.',st:[
    {t:'Budi menjumlahkan menjadi 4x + 4y = 24 untuk mengeliminasi x. Kekeliruannya?',o:['Koefisien x sama tanda (3 dan 1 positif); seharusnya dikurangkan, dan x belum sama besar','Tidak ada kekeliruan','Seharusnya dikalikan 4'],b:'Koefisien x sama tanda (3 dan 1 positif); seharusnya dikurangkan, dan x belum sama besar',p:'Eliminasi y dahulu: kurangkan.'},
    {t:'x = ?',o:['4','8','2'],b:'4',p:'2x = 8.'}]},
  {a1:3,b1:1,c1:11,a2:1,b2:1,c2:5,x:3,y:2,el:'Koefisien y sama (+1 dan +1), maka KURANGKAN: 2x = 6, x = 3.',t:'3x + y = 11 dan x + y = 5. Geser sampai titik potongnya muncul.',st:[
    {t:'x = ?',o:['3','2','6'],b:'3',p:'(3x + y) - (x + y) = 11 - 5, 2x = 6.'},
    {t:'y = ?',o:['2','3','5'],b:'2',p:'3 + y = 5.'}]},
  {a1:2,b1:1,c1:8,a2:2,b2:-1,c2:4,x:3,y:2,el:'Koefisien y: +1 dan -1 (berlawanan), maka JUMLAHKAN: 4x = 12, x = 3.',t:'2x + y = 8 dan 2x - y = 4. Geser sampai titik potongnya muncul.',st:[
    {t:'y = ?',o:['2','3','4'],b:'2',p:'Dari 2x + y = 8: 6 + y = 8.'},
    {t:'Eliminasi bertujuan untuk...',o:['menghilangkan satu variabel sehingga tersisa persamaan satu variabel','menambah variabel','menggandakan persamaan'],b:'menghilangkan satu variabel sehingga tersisa persamaan satu variabel',p:'Lalu substitusikan kembali.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(i){
  var d=R1[r1],G=[{a:d.a1,b:d.b1,c:d.c1,op:'=',w:'biru'},{a:d.a2,b:d.b2,c:d.c2,op:'=',w:'merah'}];
  gambarDi('s1alat',{k:'daerah',r:6,garis:G,titik:i===2?[{x:d.x,y:d.y,l:'('+d.x+', '+d.y+')',w:'hijau'}]:[]});
  barisTeks('s1tampil',[pers(d.a1,d.b1,d.c1)+'  |  '+pers(d.a2,d.b2,d.c2),i===0?'Dua garis, belum diketahui titik potongnya.':(i===1?d.el:'Titik potong: x = '+d.x+', y = '+d.y)]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser: 0 garis, 1 langkah eliminasi, 2 titik potong.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===2){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Penyelesaian sistem adalah titik potong kedua garis.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai titik potong.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: berapa penyelesaiannya? ---- */
var BS2=[
  {a:3,b:2,c:8,V:[{a:1,b:-1,c:1,j:'berpotongan'},{a:6,b:4,c:10,j:'sejajar'},{a:6,b:4,c:16,j:'berimpit'}]},
  {a:1,b:2,c:5,V:[{a:2,b:-1,c:0,j:'berpotongan'},{a:1,b:2,c:9,j:'sejajar'},{a:2,b:4,c:10,j:'berimpit'}]}
];
var JN={berpotongan:'tepat SATU penyelesaian',sejajar:'TIDAK ADA penyelesaian',berimpit:'TAK HINGGA penyelesaian'};
var R2=[
  {B:0,x:1,t:'3x + 2y = 8. Geser persamaan kedua sampai garisnya SEJAJAR.',st:[
    {t:'Rasio a1/a2 = b1/b2 tetapi c1/c2 berbeda. Penyelesaiannya?',o:['tidak ada','tepat satu','tak hingga'],b:'tidak ada',p:'Garis sejajar tidak pernah berpotongan.'},
    {t:'Fajar: "gradien sama tetapi titik potong y berbeda berarti tak hingga penyelesaian." Penilaian?',o:['Salah; itu sejajar, tidak ada penyelesaian','Benar'],b:'Salah; itu sejajar, tidak ada penyelesaian',p:'Tak hingga hanya bila garisnya berimpit.'}]},
  {B:0,x:2,t:'Masih 3x + 2y = 8. Geser sampai garisnya BERIMPIT.',st:[
    {t:'Semua rasio a1/a2, b1/b2, c1/c2 sama. Penyelesaiannya?',o:['tak hingga','tidak ada','tepat satu'],b:'tak hingga',p:'Dua persamaan menggambarkan garis yang sama.'},
    {t:'Rian: "garis y = 2x + 3 dan y = 2x + 3 sejajar, jadi tidak ada penyelesaian." Penilaian?',o:['Salah; keduanya berimpit, tak hingga penyelesaian','Benar'],b:'Salah; keduanya berimpit, tak hingga penyelesaian',p:'Sejajar berarti tidak sama.'}]},
  {B:0,x:0,t:'Masih 3x + 2y = 8. Geser sampai garisnya BERPOTONGAN.',st:[
    {t:'Rasio a1/a2 tidak sama dengan b1/b2. Penyelesaiannya?',o:['tepat satu','tidak ada','tak hingga'],b:'tepat satu',p:'Berlaku tanpa memeriksa c.'},
    {t:'Apakah perlu memeriksa c1 dan c2 pada kasus ini?',o:['Tidak perlu','Perlu'],b:'Tidak perlu',p:'Garis dengan gradien berbeda pasti berpotongan.'}]},
  {B:1,x:1,t:'x + 2y = 5. Geser sampai garisnya SEJAJAR.',st:[
    {t:'Rancang persamaan kedua agar TIDAK ada penyelesaian. Mana yang valid?',o:['x + 2y = 9','2x + 4y = 10','2x - y = 0'],b:'x + 2y = 9',p:'Koefisien sama, konstanta berbeda.'}]},
  {B:1,x:2,t:'Masih x + 2y = 5. Geser sampai garisnya BERIMPIT.',st:[
    {t:'Rancang persamaan kedua agar tak hingga penyelesaian. Mana yang valid?',o:['2x + 4y = 10','x + 2y = 9','2x - y = 0'],b:'2x + 4y = 10',p:'Kelipatan dua persamaan pertama.'},
    {t:'Sistem 4x + 2y = 8 dan 2x + y = k berimpit untuk k = ?',o:['4','8','2'],b:'4',p:'2x + y = 4 dikali 2 menjadi 4x + 2y = 8.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(i){
  var d=R2[r2],B=BS2[d.B],v=B.V[i];
  gambarDi('s2alat',{k:'daerah',r:6,garis:[{a:B.a,b:B.b,c:B.c,op:'=',w:'biru'},{a:v.a,b:v.b,c:v.c,op:'=',w:'merah'}]});
  barisTeks('s2tampil',[pers(B.a,B.b,B.c)+'  |  '+pers(v.a,v.b,v.c),'a1/a2 = '+pcr(B.a,v.a)+', b1/b2 = '+pcr(B.b,v.b)+', c1/c2 = '+(v.c===0?'-':pcr(B.c,v.c)),v.j+': '+JN[v.j]]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value=String((d.x+1)%3);sl.disabled=false;
  $('s2say').textContent=d.t;setKata(d.t);
  gambar2((d.x+1)%3);
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';msg('s2msg','','Geser: berpotongan, sejajar, berimpit.');
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===d.x){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','Bandingkan rasio koefisien dan konstanta.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser ke jenis yang diminta.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: pertidaksamaan satu variabel ---- */
var R3=[
  {say:'3x - 5 > 10.',g:{k:'garisbil',lo:-8,hi:8,titik:[{v:5,l:'5',w:'merah'}]},st:[
    {t:'Pindahkan -5: 3x > 15. Lalu bagi 3 (positif). Penyelesaiannya?',o:['x > 5','x < 5','x > 15'],b:'x > 5',p:'Bagi bilangan positif, tanda tetap.'}]},
  {say:'-4x < 20.',g:{k:'garisbil',lo:-8,hi:8,titik:[{v:-5,l:'-5',w:'merah'}]},st:[
    {t:'Dibagi -4 (negatif), tanda...',o:['dibalik','tetap','dihapus'],b:'dibalik',p:'Bagi bilangan negatif membalik tanda.'},
    {t:'Penyelesaiannya?',o:['x > -5','x < -5','x > 5'],b:'x > -5',p:'20 : (-4) = -5 dan tanda dibalik.'}]},
  {say:'Citra menyelesaikan -3x > 12 dengan membagi -3 tanpa membalik tanda, hasilnya x > -4.',g:{k:'garisbil',lo:-8,hi:8,titik:[{v:-4,l:'-4',w:'merah'}]},st:[
    {t:'Kekeliruan Citra?',o:['Membagi bilangan negatif harus membalik tanda','Tidak ada kekeliruan','Seharusnya dikali -3'],b:'Membagi bilangan negatif harus membalik tanda',p:'Hasil benar: x < -4.'},
    {t:'Penyelesaian yang benar?',o:['x < -4','x > -4','x < 4'],b:'x < -4',p:'Tanda dibalik.'}]},
  {say:'-2x + 4 <= 0.',g:{k:'garisbil',lo:-8,hi:8,titik:[{v:2,l:'2',w:'merah'}]},st:[
    {t:'-2x <= -4. Dibagi -2, tanda dibalik. Penyelesaiannya?',o:['x >= 2','x <= 2','x >= -2'],b:'x >= 2',p:'-4 : (-2) = 2.'}]},
  {say:'Kedua ruas dikali atau dibagi bilangan POSITIF.',st:[
    {t:'Tanda pertidaksamaan...',o:['tidak perlu dibalik','harus dibalik','dihapus'],b:'tidak perlu dibalik',p:'Hanya bilangan negatif yang membalik.'}]},
  {say:'Manakah titik yang memenuhi 2x + y <= 10?',st:[
    {t:'Titik yang memenuhi?',o:['(2, 3)','(4, 4)','(5, 3)'],b:'(2, 3)',p:'2(2) + 3 = 7, kurang dari 10. Yang lain: 12 dan 13.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Pertidaksamaan satu variabel.';setKata(d.say);
  if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Kali atau bagi bilangan negatif membalik tanda.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: daerah penyelesaian dua variabel ---- */
var R4=[
  {sl:true,a:1,b:1,c:6,op:'<=',tx:0,ty:0,ok:true,t:'x + y <= 6. Geser: garis, titik uji, daerah.',st:[
    {t:'Titik uji (0, 0): 0 + 0 = 0 <= 6. Pernyataan?',o:['benar','salah'],b:'benar',p:'Maka arsir sisi yang memuat (0, 0).'},
    {t:'Dedi mengarsir sisi yang TIDAK memuat (0, 0). Kekeliruannya?',o:['Titik uji benar, jadi sisi yang memuat titik itu yang diarsir','Tidak ada kekeliruan','Seharusnya tidak diarsir'],b:'Titik uji benar, jadi sisi yang memuat titik itu yang diarsir',p:'Titik uji menentukan sisi.'},
    {t:'Pertidaksamaan dua variabel memiliki penyelesaian berupa...',o:['daerah pada bidang koordinat','satu titik','satu garis'],b:'daerah pada bidang koordinat',p:'Banyak titik memenuhi.'}]},
  {sl:true,a:2,b:1,c:8,op:'<=',tx:0,ty:0,ok:true,t:'2x + y <= 8. Geser: garis, titik uji, daerah.',st:[
    {t:'Titik uji (0, 0): 0 <= 8 benar. Artinya?',o:['Daerah yang memuat (0, 0) adalah penyelesaian','Daerah yang tidak memuat (0, 0) adalah penyelesaian'],b:'Daerah yang memuat (0, 0) adalah penyelesaian',p:'Sisi bawah-kiri garis.'}]},
  {sl:true,a:2,b:1,c:6,op:'>',tx:0,ty:0,ok:false,t:'2x + y > 6 (garis putus-putus). Geser: garis, titik uji, daerah.',st:[
    {t:'Titik uji (0, 0): 0 > 6 ... ?',o:['salah','benar'],b:'salah',p:'Maka arsir sisi yang TIDAK memuat (0, 0).'},
    {t:'Garis batas untuk > digambar...',o:['putus-putus','tebal penuh'],b:'putus-putus',p:'Titik di garis tidak ikut memenuhi.'}]},
  {say:'Sistem x + y <= 10, x - y <= 2, x >= 0, y >= 0. Apakah titik (3, 3) memenuhi semuanya?',r:12,gs:[{a:1,b:1,c:10,op:'<='},{a:1,b:-1,c:2,op:'<='},{a:1,b:0,c:0,op:'>='},{a:0,b:1,c:0,op:'>='}],tt:[{x:3,y:3,l:'(3, 3)',w:'merah'}],st:[
    {t:'Daerah sistem pertidaksamaan adalah...',o:['irisan semua daerah individualnya','gabungan daerah individualnya','satu daerah saja'],b:'irisan semua daerah individualnya',p:'Titik harus memenuhi semuanya sekaligus.'},
    {t:'Titik (3, 3) memenuhi semuanya?',o:['ya','tidak'],b:'ya',p:'6 <= 10, 0 <= 2, 3 >= 0, 3 >= 0.'}]},
  {say:'Sistem x <= 3 dan x >= 5.',r:6,gs:[{a:1,b:0,c:3,op:'<='},{a:1,b:0,c:5,op:'>='}],tt:[],st:[
    {t:'Irisan kedua daerah?',o:['himpunan kosong','semua titik','satu garis'],b:'himpunan kosong',p:'Tidak ada x yang kurang dari 3 sekaligus lebih dari 5.'}]},
  {say:'Menambahkan satu pertidaksamaan ke sistem yang sudah ada.',st:[
    {t:'Luas daerah penyelesaian akan...',o:['tetap atau mengecil','selalu membesar','selalu bertambah dua kali'],b:'tetap atau mengecil',p:'Irisan hanya bisa lebih sempit atau sama.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(i){
  var d=R4[r4],G=[{a:d.a,b:d.b,c:d.c,op:i===2?d.op:'=',w:'biru'}],T=i>=1?[{x:d.tx,y:d.ty,l:'uji (0, 0)',w:d.ok?'hijau':'merah'}]:[];
  if(i===2&&!d.ok)G=[{a:d.a,b:d.b,c:d.c,op:d.op,w:'biru'}];
  gambarDi('s4alat',{k:'daerah',r:6,garis:G,titik:T});
  barisTeks('s4tampil',[i===0?'Garis batas '+pers(d.a,d.b,d.c):(i===1?'Titik uji (0, 0) '+(d.ok?'memenuhi':'tidak memenuhi')+' pertidaksamaan.':'Daerah penyelesaian diarsir hijau.')]);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
    $('s4say').textContent=d.t;setKata(d.t);gambar4(0);
    msg('s4msg','','Geser: 0 garis, 1 titik uji, 2 daerah.');
  }else{
    sl.style.display='none';
    $('s4say').textContent='Daerah penyelesaian.';setKata(d.say);
    if(d.gs)gambarDi('s4alat',{k:'daerah',r:d.r,garis:d.gs,titik:d.tt});else clear($('s4alat'));
    barisTeks('s4tampil',[d.say]);msg('s4msg','','Sistem pertidaksamaan: irisan semua daerah.');
    ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
  }
}
$('s4geser').oninput=function(){
  if(sdh4)return;var d=R4[r4],v=+$('s4geser').value;gambar4(v);
  if(v===2){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Titik uji menentukan sisi yang diarsir.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser terus sampai daerah diarsir.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: tiga variabel dan menilai klaim ---- */
var R5=[
  {say:'SPLTV: x + y + z = 6, x - y + z = 2, x + y - z = 0.',g:{k:'tabel',baris:[['','x','y','z','='],['(1)','1','1','1','6'],['(2)','1','-1','1','2'],['(3)','1','1','-1','0']]},st:[
    {t:'Eliminasi z dari (1) dan (3) dengan menjumlahkan: persamaan baru?',o:['2x + 2y = 6','2x = 6','x + y = 0'],b:'2x + 2y = 6',p:'z dan -z hilang; 6 + 0 = 6.'},
    {t:'Eliminasi x dari (1) dan (2) dengan mengurangkan: y = ?',o:['2','3','1'],b:'2',p:'2y = 4.'},
    {t:'Maka x = ?',o:['1','2','3'],b:'1',p:'2x + 2(2) = 6 sehingga x = 1.'}]},
  {say:'SPLTV: 2x + y + z = 9, x - y + z = 2, x + y - z = 0. Eliminasi z dari (1) dan (3).',st:[
    {t:'(2x + y + z) + (x + y - z) = 9 + 0 menghasilkan...',o:['3x + 2y = 9','3x + 2y = 0','x + 2y = 9'],b:'3x + 2y = 9',p:'Jumlahkan sukunya.'}]},
  {say:'SPLTV yang penyelesaiannya x = 2, y = 3, z = 1.',st:[
    {t:'Persamaan yang konsisten?',o:['x + y + z = 6','x + y + z = 7','x - y + z = 5'],b:'x + y + z = 6',p:'2 + 3 + 1 = 6.'}]},
  {say:'Saat mengeliminasi SPLTV muncul pernyataan 0 = 5.',st:[
    {t:'Artinya?',o:['tidak ada penyelesaian','tak hingga penyelesaian','x = 5'],b:'tidak ada penyelesaian',p:'Kontradiksi.'},
    {t:'Bila muncul 0 = 0 (identitas), artinya?',o:['bukan tidak ada; bisa tak hingga penyelesaian','tidak ada penyelesaian','y = 0'],b:'bukan tidak ada; bisa tak hingga penyelesaian',p:'Identitas tidak sama dengan kontradiksi.'}]},
  {say:'Klaim: "Setiap SPLTV dengan 3 persamaan pasti tepat satu penyelesaian."',st:[
    {t:'Penilaian?',o:['Salah; hanya bila ketiganya independen','Benar'],b:'Salah; hanya bila ketiganya independen',p:'Persamaan yang bergantung bisa menghasilkan tak hingga atau tidak ada.'}]},
  {say:'Eka langsung mensubstitusi satu persamaan ke yang lain pada SPLTV tanpa mengurangi variabel.',st:[
    {t:'Cara yang lebih baik?',o:['Kurangi dahulu menjadi SPLDV, lalu selesaikan bertahap','Tebak nilai z','Kalikan semua persamaan'],b:'Kurangi dahulu menjadi SPLDV, lalu selesaikan bertahap',p:'Eliminasi bertahap.'}]},
  {say:'Rancang k agar 4x + 2y = 8 dan 2x + y = k TIDAK memiliki penyelesaian.',st:[
    {t:'k yang valid?',o:['5 (bukan 4)','4','2x'],b:'5 (bukan 4)',p:'Rasio a dan b sama, c beda: sejajar.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Tiga variabel dan klaim.';setKata(d.say);
  if(d.g)gambarDi('s5alat',d.g);else clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Kurangi variabel satu per satu.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Solusi sistem adalah titik potong garis.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-07'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'daerah',r:6,garis:[{a:1,b:1,c:7,op:'=',w:'biru'},{a:1,b:-1,c:1,op:'=',w:'merah'}],titik:[{x:4,y:3,l:'(4, 3)',w:'hijau'}]});
})();

/* ---- bonus: geser garis kedua ---- */
function mulaiBonus(){$('bA').value='1';gambarBonus()}
function gambarBonus(){
  var c=+$('bA').value;
  $('bNA').textContent='x - y = '+c;
  var x=(7+c)/2,y=(7-c)/2;
  gambarDi('bGambar',{k:'daerah',r:6,garis:[{a:1,b:1,c:7,op:'=',w:'biru'},{a:1,b:-1,c:c,op:'=',w:'merah'}],titik:(Math.abs(x)<=6&&Math.abs(y)<=6)?[{x:x,y:y,l:'('+fm(x)+', '+fm(y)+')',w:'hijau'}]:[]});
  barisTeks('bTanda',['x + y = 7 dan x - y = '+c,'Titik potong: x = '+fm(x)+', y = '+fm(y)]);
  msg('bmsg','good','Menggeser garis kedua menggeser titik potongnya.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF07 = rakit(DASAR, { kode: 'EF-07', data: DATA_EF07 })
