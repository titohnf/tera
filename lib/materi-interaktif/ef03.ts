import { rakit } from './bersama'
import { DATA_EF03 } from './latihan/ef03'

/**
 * Materi interaktif EF-03 "Transformasi Fungsi" (geser vertikal dan
 * horizontal, cermin, dilatasi, transformasi gabungan, titik puncak, fungsi
 * eksponensial). Satu halaman HTML mandiri, ditampilkan lewat iframe sandbox
 * di `/mandiri/materi` dan sebagai langkah Belajar di topik Misi EF-03.
 *
 * Lima stasiun praktik (grafik f biru dan g merah di `kartesius`):
 * 1) geser grafik (f(x) + k dan f(x - h)), 2) cermin (-f(x) dan f(-x)),
 * 3) dilatasi (a . f(x) dan f(bx)), 4) transformasi gabungan dan
 * pemfaktoran, 5) menilai klaim. Bonus: geser, regang, dan cerminkan bebas.
 * Lalu tiga stasiun mesin latihan (`bersama.ts`), bahannya di
 * `latihan/ef03.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Transformasi Fungsi</title>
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
      <h1>Transformasi Fungsi</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo geser dan cerminkan grafik!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser grafiknya.</p>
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
    <p class="say" id="s2say">Pencerminan.</p>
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
    <p class="say" id="s3say">Dilatasi.</p>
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
    <p class="say" id="s4say">Transformasi gabungan.</p>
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
    <p class="say" id="s5say">Nilai klaimnya.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: geser grafik bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser grafik sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="-5" max="5" step="1" value="0" aria-label="Geser ke kanan sejauh">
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
  if(id==='intro')setKata('Ayo belajar transformasi fungsi!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar transformasi fungsi!');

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

/* ---- alat gambar kurva ---- */
function kv(fn,w){var a=[],x,st=.25;for(x=-6;x<6-1e-9;x+=st){var y1=fn(x),y2=fn(x+st);if(Math.abs(y1)<=6.5&&Math.abs(y2)<=6.5)a.push([x,y1,x+st,y2,w])}return a}
function kurvaDi(id,fF,fG,titik){
  var g=kv(fF,'biru');if(fG)g=g.concat(kv(fG,'merah'));
  gambarDi(id,{k:'kartesius',r:6,garis:g,titik:titik||[]});
}
function sgn3(p){return p<0?' + '+(-p):' - '+p}
function sgnT(p){return p<0?' - '+(-p):' + '+p}
function fq(x){return x*x}

/* ---- stasiun 1: pergeseran ---- */
var R1=[
  {t:'g(x) = f(x) + k, dengan f(x) = x^2. Geser k sampai 5.',x:5,fn:function(p){return function(x){return x*x+p}},lab:function(p){return 'g(x) = f(x)'+sgnT(p)},st:[
    {t:'Grafik g(x) = f(x) + k dengan k positif bergeser...',o:['ke ATAS sejauh k satuan','ke BAWAH sejauh k','ke KANAN sejauh k'],b:'ke ATAS sejauh k satuan',p:'Setiap titik naik k satuan.'},
    {t:'g(0) = f(0) + 5 = ?',o:['5','0','25'],b:'5',p:'f(0) = 0, lalu ditambah 5.'},
    {t:'Grafik g(x) = f(x) - k (k positif) bergeser...',o:['ke bawah sejauh k','ke atas sejauh k','ke kiri sejauh k'],b:'ke bawah sejauh k',p:'Dikurangi berarti turun.'}]},
  {t:'g(x) = f(x - h), dengan f(x) = x^2. Geser h sampai 3.',x:3,fn:function(p){return function(x){return (x-p)*(x-p)}},lab:function(p){return 'g(x) = f(x'+sgn3(p)+')'},st:[
    {t:'Grafik g(x) = f(x - 3) bergeser...',o:['ke KANAN sejauh 3 satuan','ke KIRI sejauh 3 satuan','ke ATAS sejauh 3 satuan'],b:'ke KANAN sejauh 3 satuan',p:'Tanda minus di dalam: geser ke kanan.'},
    {t:'g(5) = f(5 - 3) = f(2) = ?',o:['4','64','2'],b:'4',p:'2 kuadrat sama dengan 4.'},
    {t:'Eka: "f(x - 5) menggeser grafik ke KIRI sejauh 5 karena ada pengurangan." Penilaian?',o:['Salah; justru ke KANAN sejauh 5','Benar'],b:'Salah; justru ke KANAN sejauh 5',p:'Di dalam kurung, tandanya berkebalikan dengan arah.'}]},
  {t:'g(x) = f(x + 3). Geser h sampai -3.',x:-3,fn:function(p){return function(x){return (x-p)*(x-p)}},lab:function(p){return 'g(x) = f(x'+sgn3(p)+')'},st:[
    {t:'Andi: "f(x + 3) pasti menggeser ke KANAN 3 karena angkanya positif." Penilaian?',o:['Salah; menggeser ke KIRI sejauh 3','Benar'],b:'Salah; menggeser ke KIRI sejauh 3',p:'f(x + 3) = f(x - (-3)): geser ke kiri.'},
    {t:'g(2) = f(2 + 3) = f(5) = ?',o:['25','1','49'],b:'25',p:'5 kuadrat.'},
    {t:'Budi: "f(x) + 3 dan f(x + 3) sama saja." Penilaian?',o:['Salah; yang pertama geser VERTIKAL, yang kedua geser HORIZONTAL','Benar'],b:'Salah; yang pertama geser VERTIKAL, yang kedua geser HORIZONTAL',p:'Jenis pergeserannya berbeda.'}]},
  {t:'g(x) = f(x) - k. Geser k sampai -4 (k negatif berarti dikurangi 4).',x:-4,fn:function(p){return function(x){return x*x+p}},lab:function(p){return 'g(x) = f(x)'+sgnT(p)},st:[
    {t:'g(x) = f(x) - 4 menggeser grafik...',o:['ke bawah sejauh 4 satuan','ke atas sejauh 4','ke kanan sejauh 4'],b:'ke bawah sejauh 4 satuan',p:'Setiap titik turun 4.'},
    {t:'g(3) = f(3) - 4 = ?',o:['5','13','-1'],b:'5',p:'9 - 4 = 5.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(p){
  var d=R1[r1];
  kurvaDi('s1alat',fq,d.fn(p));
  barisTeks('s1tampil',[d.lab(p),'biru: f(x) = x^2 | merah: g(x)']);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='-5';sl.max='5';sl.step='1';sl.value='0';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser dan lihat grafik merah bergeser dari grafik biru.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.x){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Pergeseran vertikal dan horizontal adalah dua hal yang berbeda.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai '+d.x+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: pencerminan ---- */
var FR=function(x){return (x-1)*(x-1)};
var MODE2=[
  {fn:null,lab:'f(x) = (x - 1)^2 (hanya grafik biru)'},
  {fn:function(x){return -FR(x)},lab:'g(x) = -f(x): cermin terhadap SUMBU-X'},
  {fn:function(x){return FR(-x)},lab:'g(x) = f(-x): cermin terhadap SUMBU-Y'}
];
var R2=[
  {x:1,t:'Geser sampai g(x) = -f(x).',st:[
    {t:'g(x) = -f(x) mencerminkan grafik f terhadap...',o:['sumbu-x','sumbu-y','garis y = x'],b:'sumbu-x',p:'Semua nilai y berganti tanda.'},
    {t:'f(x) = x^2 dan g(x) = -f(x). g(3) = ?',o:['-9','9','-3'],b:'-9',p:'-(3 kuadrat).'},
    {t:'Dedi menyebut -f(x) dan f(-x) sama karena sama-sama bertanda minus. Penilaian?',o:['Salah; yang satu cermin sumbu-x, yang lain sumbu-y','Benar'],b:'Salah; yang satu cermin sumbu-x, yang lain sumbu-y',p:'Letak minusnya berbeda.'}]},
  {x:2,t:'Geser sampai g(x) = f(-x).',st:[
    {t:'g(x) = f(-x) mencerminkan grafik f terhadap...',o:['sumbu-y','sumbu-x','garis y = x'],b:'sumbu-y',p:'Semua nilai x berganti tanda.'},
    {t:'f(x) = 2x + 1 dan g(x) = f(-x). g(3) = f(-3) = ?',o:['-5','7','5'],b:'-5',p:'2(-3) + 1 = -5.'},
    {t:'Mencerminkan terhadap sumbu yang SAMA dua kali berturut-turut...',o:['mengembalikan grafik ke posisi semula','menggandakan grafik','menggeser grafik'],b:'mengembalikan grafik ke posisi semula',p:'Dicerminkan dua kali kembali ke awal.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(m){
  kurvaDi('s2alat',FR,MODE2[m].fn);
  barisTeks('s2tampil',[MODE2[m].lab,'biru: f | merah: g']);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
  $('s2say').textContent=d.t;setKata(d.t);
  gambar2(0);
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';msg('s2msg','','Geser ke 0, 1, 2 dan bandingkan cerminannya.');
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===d.x){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','-f(x) membalik tanda y; f(-x) membalik tanda x.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser sampai '+d.x+'.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: dilatasi ---- */
var FK=[0.5,1,2,3];
function fk(v){return String(v).replace('.',',')}
var R3=[
  {x:2,t:'g(x) = a . f(x), f(x) = x^2. Geser sampai a = 2.',fn:function(a){return function(x){return a*x*x}},lab:function(a){return 'g(x) = '+fk(a)+' . f(x)'},st:[
    {t:'Faktor a lebih dari 1 pada a . f(x) membuat grafik...',o:['diregangkan secara VERTIKAL','dipersempit secara horizontal','digeser ke atas'],b:'diregangkan secara VERTIKAL',p:'Tiap nilai y dikalikan a.'},
    {t:'g(3) = 2 . f(3) = ?',o:['18','36','9'],b:'18',p:'2 kali 9.'}]},
  {x:0,t:'Geser sampai a = 1/2 (ditulis 0,5).',fn:function(a){return function(x){return a*x*x}},lab:function(a){return 'g(x) = '+fk(a)+' . f(x)'},st:[
    {t:'Dedi: "(1/2) . f(x) membuat grafik lebih TINGGI karena dikalikan." Penilaian?',o:['Salah; faktor antara 0 dan 1 justru menyusutkan grafik','Benar'],b:'Salah; faktor antara 0 dan 1 justru menyusutkan grafik',p:'Nilai y menjadi setengahnya.'}]},
  {x:2,t:'g(x) = f(b x), f(x) = x^2. Geser sampai b = 2.',fn:function(b){return function(x){return (b*x)*(b*x)}},lab:function(b){return 'g(x) = f('+fk(b)+'x)'},st:[
    {t:'Faktor b lebih dari 1 pada f(bx) membuat grafik...',o:['menyusut secara HORIZONTAL (lebih sempit)','meregang vertikal','bergeser ke kanan'],b:'menyusut secara HORIZONTAL (lebih sempit)',p:'Faktor penyusutnya 1/b.'},
    {t:'g(3) = f(2 . 3) = f(6) = ?',o:['36','18','12'],b:'36',p:'6 kuadrat.'}]},
  {x:3,t:'g(x) = f(b x). Geser sampai b = 3.',fn:function(b){return function(x){return (b*x)*(b*x)}},lab:function(b){return 'g(x) = f('+fk(b)+'x)'},st:[
    {t:'g(2) = f(3 . 2) = f(6) = ?',o:['36','12','18'],b:'36',p:'6 kuadrat.'},
    {t:'Rancang: g(2) = 64 dengan g(x) = f(bx). Nilai b positif?',o:['4','8','16'],b:'4',p:'(2b)^2 = 64 maka 2b = 8 dan b = 4.'}]}
];
var r3=0,sdh3=false;
function mulaiS3(){r3=0;ronde3()}
function gambar3(i){
  var d=R3[r3],a=FK[i];
  kurvaDi('s3alat',fq,d.fn(a));
  barisTeks('s3tampil',[d.lab(a),'biru: f(x) = x^2 | merah: g(x)']);
}
function ronde3(){
  var d=R3[r3],sl=$('s3geser');titik('s3dots',R3.length,r3);sdh3=false;
  sl.style.display='';sl.min='0';sl.max='3';sl.step='1';sl.value='1';sl.disabled=false;
  $('s3say').textContent=d.t;setKata(d.t);
  gambar3(1);
  $('s3next').disabled=true;clear($('s3aksi'));$('s3tanya').textContent='';msg('s3msg','','Geser faktor 0,5; 1; 2; 3 dan lihat grafik meregang atau menyusut.');
}
$('s3geser').oninput=function(){
  if(sdh3)return;var d=R3[r3],v=+$('s3geser').value;gambar3(v);
  if(v===d.x){
    sdh3=true;$('s3geser').disabled=true;
    msg('s3msg','good','Faktor di luar f memengaruhi tinggi; faktor di dalam f memengaruhi lebar.');
    later(function(){ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false})},900);
  }else msg('s3msg','','Geser sampai faktor '+fk(FK[d.x])+'.');
};
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: transformasi gabungan ---- */
var R4=[
  {say:'g(x) = f(2x - 6) dengan f(x) = x^2.',fF:fq,fG:function(x){return (2*x-6)*(2*x-6)},st:[
    {t:'Faktorkan dahulu: 2x - 6 = ?',o:['2(x - 3)','2(x + 3)','x - 6'],b:'2(x - 3)',p:'Maka g(x) = f(2(x - 3)).'},
    {t:'Pergeseran horizontalnya?',o:['3 satuan ke kanan','6 satuan ke kanan','3 satuan ke kiri'],b:'3 satuan ke kanan',p:'Bukan 6, karena 2x - 6 = 2(x - 3).'},
    {t:'g(4) = f(2 . 4 - 6) = f(2) = ?',o:['4','16','2'],b:'4',p:'2 kuadrat.'}]},
  {say:'g(x) = f(3(x + 2)) - 4 dengan f(x) = x^2.',st:[
    {t:'Kerjakan bagian dalam f dahulu, baru kurangi 4. g(0) = f(3 . 2) - 4 = ?',o:['32','36','9'],b:'32',p:'f(6) = 36, lalu 36 - 4.'}]},
  {say:'g(x) = f(x + 2) - 1 dengan f(x) = x^2.',fF:fq,fG:function(x){return (x+2)*(x+2)-1},st:[
    {t:'g(0) = f(2) - 1 = ?',o:['3','4','1'],b:'3',p:'4 - 1.'},
    {t:'Grafiknya bergeser...',o:['2 ke kiri dan 1 ke bawah','2 ke kanan dan 1 ke bawah','2 ke kiri dan 1 ke atas'],b:'2 ke kiri dan 1 ke bawah',p:'Plus di dalam: kiri. Minus di luar: bawah.'}]},
  {say:'Rancang g(x) = f(x - h) + k agar titik puncak grafik g di (4, -2). Puncak f ada di (0, 0).',fF:fq,fG:function(x){return (x-4)*(x-4)-2},st:[
    {t:'Nilai h dan k?',o:['h = 4 dan k = -2','h = -4 dan k = 2','h = 4 dan k = 2'],b:'h = 4 dan k = -2',p:'Puncak bergeser ke (h, k).'}]},
  {say:'Geser kanan 3 lalu susutkan horizontal faktor 1/2 dibanding susutkan dahulu baru geser kanan 3.',st:[
    {t:'Apakah kedua urutan menghasilkan fungsi yang sama?',o:['Tidak selalu; hasilnya (2x - 3)^2 dan (2x - 6)^2','Selalu sama'],b:'Tidak selalu; hasilnya (2x - 3)^2 dan (2x - 6)^2',p:'Urutan transformasi horizontal berpengaruh.'}]},
  {say:'Dua pergeseran VERTIKAL berurutan: tambah 3 lalu tambah 5, dibanding tambah 5 lalu tambah 3.',st:[
    {t:'Hasilnya?',o:['sama, f(x) + 8','berbeda','tidak bisa ditentukan'],b:'sama, f(x) + 8',p:'Penjumlahan bisa ditukar.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){
  var d=R4[r4];titik('s4dots',R4.length,r4);
  $('s4geser').style.display='none';
  $('s4say').textContent='Transformasi gabungan.';setKata(d.say);
  if(d.fF)kurvaDi('s4alat',d.fF,d.fG);else clear($('s4alat'));
  barisTeks('s4tampil',[d.say]);
  $('s4next').disabled=true;clear($('s4aksi'));msg('s4msg','','Faktorkan dahulu supaya pergeseran horizontalnya terbaca.');
  ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim ---- */
var R5=[
  {say:'Klaim: "Untuk f(x) = b^x (eksponensial), pergeseran horizontal f(x + h) selalu setara dengan dilatasi vertikal."',st:[
    {t:'Penilaian?',o:['Benar; b^(x+h) = b^h . b^x','Salah'],b:'Benar; b^(x+h) = b^h . b^x',p:'Contoh 3^(x+2) = 9 . 3^x.'},
    {t:'f(x) = 4^x. Konstanta c agar c . f(x) = f(x + 3)?',o:['64','12','7'],b:'64',p:'4^3 = 64.'}]},
  {say:'Klaim: "Untuk f(x) = x^2, pergeseran horizontal selalu bisa diganti dilatasi vertikal."',st:[
    {t:'Penilaian?',o:['Salah; (x - h)^2 tidak sama dengan konstanta kali x^2','Benar'],b:'Salah; (x - h)^2 tidak sama dengan konstanta kali x^2',p:'Sifat itu khas eksponensial.'}]},
  {say:'Klaim: "Dilatasi vertikal dengan faktor NEGATIF hanya mengubah ukuran grafik."',st:[
    {t:'Penilaian?',o:['Salah; faktor negatif juga membalik grafik terhadap sumbu-x','Benar'],b:'Salah; faktor negatif juga membalik grafik terhadap sumbu-x',p:'g(x) = -2 . f(x) memberi dua efek: regang dan cermin.'}]},
  {say:'Klaim: "Cermin terhadap sumbu-x lalu sumbu-y sama dengan sumbu-y lalu sumbu-x."',st:[
    {t:'Penilaian?',o:['Benar; hasilnya sama, yaitu -f(-x)','Salah'],b:'Benar; hasilnya sama, yaitu -f(-x)',p:'Kedua cermin independen.'}]},
  {say:'Fajar: "f(x + 4) pasti menggeser grafik ke KANAN 4."',st:[
    {t:'Penilaian?',o:['Salah; ke KIRI sejauh 4','Benar'],b:'Salah; ke KIRI sejauh 4',p:'Plus di dalam: ke kiri.'}]},
  {say:'Hadi: "(1/3) . f(x) membuat grafik lebih tinggi."',st:[
    {t:'Penilaian?',o:['Salah; menyusutkan secara vertikal','Benar'],b:'Salah; menyusutkan secara vertikal',p:'Faktor antara 0 dan 1.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Nilai klaimnya.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Uji klaim dengan contoh angka.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Tanda di dalam f berkebalikan dengan arah geser.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-03'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  var w=$('introGambar');w.style.flexDirection='column';w.style.alignItems='center';w.style.gap='8px';gambarDi('introGambar',{k:'kartesius',r:6,garis:kv(fq,'biru').concat(kv(function(x){return (x-2)*(x-2)+1},'merah'))});
})();

/* ---- bonus: geser grafik bebas ---- */
function mulaiBonus(){$('bA').value='0';gambarBonus()}
function gambarBonus(){
  var h=+$('bA').value;
  $('bNA').textContent='Geser ke kanan sejauh '+h;
  kurvaDi('bGambar',fq,function(x){return (x-h)*(x-h)});
  barisTeks('bTanda',['g(x) = f(x'+sgn3(h)+')','Puncak berpindah ke ('+h+', 0)']);
  msg('bmsg','good','Geser h ke kanan berarti x diganti x - h.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF03 = rakit(DASAR, { kode: 'EF-03', data: DATA_EF03 })
