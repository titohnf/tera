import { rakit } from './bersama'
import { DATA_EF17 } from './latihan/ef17'

/**
 * Materi interaktif EF-17 "Pra-Kalkulus" (trigonometri lanjutan, limit,
 * turunan, vektor, matriks). Satu halaman HTML mandiri, ditampilkan lewat
 * iframe sandbox di `/mandiri/materi` dan sebagai langkah Belajar di topik
 * Misi EF-17.
 *
 * Lima stasiun praktik (renderer `trig`, `tabel`, `kartesius`):
 * 1) identitas, aturan sinus dan cosinus, periode, 2) limit lewat tabel
 * mendekat, 3) turunan sebagai gradien garis singgung dan titik stasioner,
 * 4) vektor dan matriks, 5) menilai klaim. Bonus: hasil kali titik. Lalu tiga
 * stasiun mesin latihan (`bersama.ts`), bahannya di `latihan/ef17.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pra-Kalkulus</title>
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
      <h1>Pra-Kalkulus</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo kenalan dengan limit, turunan, vektor, dan matriks!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Trigonometri.</p>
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
    <p class="say" id="s2say">Limit.</p>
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
    <p class="say" id="s3say">Turunan.</p>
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
    <p class="say" id="s4say">Vektor dan matriks.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: hasil kali titik vektor</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser vektor a.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="6" step="1" value="1" aria-label="Nilai p">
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
  if(id==='intro')setKata('Ayo belajar pra-kalkulus!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar pra-kalkulus!');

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

/* ---- alat bantu kurva ---- */
function kv(fn,w,x0,x1){var a=[],x,st=.25;for(x=x0;x<x1-1e-9;x+=st){var y1=fn(x),y2=fn(x+st);if(Math.abs(y1)<=6.5&&Math.abs(y2)<=6.5)a.push([x,y1,x+st,y2,w])}return a}
function fk(x){return String(Math.round(x*10000)/10000).replace('.',',')}

/* ---- stasiun 1: trigonometri ---- */
var R1=[
  {sl:true,dep:3,sam:4,mir:5,t:'Segitiga dengan sin t = 3/5. Geser sampai sisi miring.',nm:['sisi depan = 3','sisi samping = 4','sisi miring = 5'],so:[['dep'],['sam'],['mir']],st:[
    {t:'cos kuadrat = 1 - (3/5) kuadrat = ?',o:['16/25','4/25','1/5'],b:'16/25',p:'1 - 9/25 = 16/25.'},
    {t:'cos t = ?',o:['4/5','16/5','3/5'],b:'4/5',p:'Akar 16/25, sudut lancip bernilai positif.'},
    {t:'tan t = sin t : cos t = ?',o:['3/4','4/3','3/5'],b:'3/4',p:'(3/5) : (4/5).'}]},
  {sl:true,dep:5,sam:12,mir:13,t:'Segitiga dengan sin t = 5/13. Geser sampai sisi miring.',nm:['sisi depan = 5','sisi samping = 12','sisi miring = 13'],so:[['dep'],['sam'],['mir']],st:[
    {t:'cos kuadrat = 1 - 25/169 = ?',o:['144/169','24/169','12/13'],b:'144/169',p:'169 - 25 = 144.'},
    {t:'cos t = ?',o:['12/13','144/13','5/12'],b:'12/13',p:'Akar 144/169.'}]},
  {say:'Segitiga ABC: A = 30 derajat, B = 90 derajat, sisi a = 7 cm.',st:[
    {t:'Aturan sinus dipakai bila diketahui ...',o:['dua sudut dan satu sisi','tiga sisi saja','dua sisi dan sudut apitnya'],b:'dua sudut dan satu sisi',p:'Pasangan sisi dan sudut di hadapannya.'},
    {t:'a / sin A = b / sin B: 7 / (1/2) = ?',o:['14','3,5','7'],b:'14',p:'Maka b = 14.'}]},
  {say:'Sisi a = 3 dan b = 5 mengapit sudut C = 120 derajat (cos 120 = -1/2).',st:[
    {t:'Rumus yang tepat?',o:['aturan cosinus','aturan sinus'],b:'aturan cosinus',p:'Dua sisi dan sudut apit.'},
    {t:'c kuadrat = 9 + 25 - 2 x 3 x 5 x (-1/2) = ?',o:['49','19','34'],b:'49',p:'34 + 15.'},
    {t:'c = ?',o:['7','49','19'],b:'7',p:'Akar 49.'}]},
  {say:'Fungsi y = 2 sin(3x).',st:[
    {t:'Periode = 2 pi : B dengan B = 3. Hasilnya?',o:['2 pi / 3','3 pi','2 pi'],b:'2 pi / 3',p:'Makin besar B, makin pendek periode.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(m){var d=R1[r1];gambarDi('s1alat',{k:'trig',dep:d.dep,sam:d.sam,mir:d.mir,sorot:d.so[m]});barisTeks('s1tampil',[d.nm[m]])}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
    $('s1say').textContent=d.t;setKata(d.t);gambar1(0);
    msg('s1msg','','Geser: sisi depan, samping, miring.');
  }else{
    sl.style.display='none';
    $('s1say').textContent='Trigonometri.';setKata(d.say);clear($('s1alat'));
    barisTeks('s1tampil',[d.say]);msg('s1msg','','sin kuadrat + cos kuadrat = 1.');
    ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false});
  }
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===2){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Identitas: sin kuadrat + cos kuadrat = 1.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai sisi miring.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: limit ---- */
var R2=[
  {sl:true,fx:function(x){return (x*x-9)/(x-3)},xs:[2.9,2.99,2.999],lm:'6',t:'Fungsi (x kuadrat - 9) / (x - 3). Geser x mendekati 3.',st:[
    {t:'Substitusi langsung x = 3 memberi bentuk ...',o:['0/0 (tak tentu)','6','pasti tidak ada'],b:'0/0 (tak tentu)',p:'Perlu disederhanakan.'},
    {t:'Faktorkan: (x kuadrat - 9)/(x - 3) = ?',o:['x + 3','x - 3','x kuadrat + 3'],b:'x + 3',p:'(x - 3)(x + 3) / (x - 3).'},
    {t:'Limit = 3 + 3 = ?',o:['6','0','9'],b:'6',p:'Sesuai tabel yang mendekati 6.'}]},
  {sl:true,fx:function(x){return (Math.sqrt(x+9)-3)/x},xs:[0.1,0.01,0.001],lm:'1/6 (sekitar 0,1667)',t:'Fungsi (akar(x + 9) - 3) / x. Geser x mendekati 0.',st:[
    {t:'Substitusi x = 0 memberi ...',o:['0/0','1/6','3'],b:'0/0',p:'Tak tentu.'},
    {t:'Kalikan sekawan (akar(x + 9) + 3). Pembilang menjadi ...',o:['x','x + 18','x - 9'],b:'x',p:'(x + 9) - 9 = x.'},
    {t:'Sisa 1 / (akar(x + 9) + 3), x menuju 0 menjadi ...',o:['1/6','1/3','0'],b:'1/6',p:'1 / (3 + 3).'}]},
  {say:'lim (x menuju tak hingga) dari (5x kuadrat + x) / (2x kuadrat - 1).',st:[
    {t:'Bentuk tak hingga per tak hingga. Langkah yang tepat?',o:['bagi pembilang dan penyebut dengan x kuadrat','substitusi langsung','kalikan sekawan'],b:'bagi pembilang dan penyebut dengan x kuadrat',p:'Pangkat tertinggi.'},
    {t:'Hasil (5 + 1/x) / (2 - 1/x kuadrat) untuk x besar = ?',o:['5/2','0','tak hingga'],b:'5/2',p:'Suku 1/x menuju 0.'}]},
  {say:'Beberapa bentuk saat substitusi langsung.',st:[
    {t:'Mana yang BUKAN bentuk tak tentu?',o:['5/0','0/0','tak hingga per tak hingga'],b:'5/0',p:'Pembilang bukan nol.'},
    {t:'lim (x menuju 2) dari 9 = ?',o:['9','2','0'],b:'9',p:'Fungsi konstan.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(i){
  var d=R2[r2],B=[['x'],['f(x)']],j;
  for(j=0;j<=i;j++){B[0].push(fk(d.xs[j]));B[1].push(fk(Math.round(d.fx(d.xs[j])*10000)/10000))}
  gambarDi('s2alat',{k:'tabel',baris:B});
  barisTeks('s2tampil',[i<2?'x makin dekat, f(x) mulai terlihat arahnya.':'f(x) mendekati '+d.lm]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
    $('s2say').textContent=d.t;setKata(d.t);gambar2(0);
    msg('s2msg','','Geser x makin dekat.');
  }else{
    sl.style.display='none';
    $('s2say').textContent='Limit.';setKata(d.say);clear($('s2alat'));
    barisTeks('s2tampil',[d.say]);msg('s2msg','','0/0 dan tak hingga per tak hingga: bentuk tak tentu.');
    ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
  }
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===2){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','Limit: nilai yang didekati f(x) saat x mendekati titik itu.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser terus, x makin dekat.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: turunan ---- */
var R3=[
  {sl:true,f:function(x){return x*x-6*x+5},m:function(x){return 2*x-6},fn:'x kuadrat - 6x + 5',dn:'2x - 6',lo:0,hi:6,x:3,x0:0,r:6,t:'Kurva f(x) = x kuadrat - 6x + 5. Geser sampai gradien 0.',st:[
    {t:'f\'(x) = 2x - 6. Gradien di x = 5?',o:['4','6','-4'],b:'4',p:'2 x 5 - 6.'},
    {t:'Titik stasioner: 2x - 6 = 0, x = ?',o:['3','6','0'],b:'3',p:'Gradien nol.'},
    {t:'Di kiri x = 3 gradien negatif. Fungsinya ...',o:['turun','naik','tetap'],b:'turun',p:'f\' < 0: turun.'},
    {t:'Apakah titik stasioner x = 3 pasti maksimum?',o:['Tidak; di sini minimum (turun lalu naik)','Ya'],b:'Tidak; di sini minimum (turun lalu naik)',p:'Perlu periksa perubahan tanda.'}]},
  {sl:true,f:function(x){return -x*x+4*x},m:function(x){return -2*x+4},fn:'-x kuadrat + 4x',dn:'-2x + 4',lo:0,hi:4,x:2,x0:0,r:6,t:'Kurva f(x) = -x kuadrat + 4x. Geser sampai gradien 0.',st:[
    {t:'f\'(x) = -2x + 4 = 0, x = ?',o:['2','4','-2'],b:'2',p:'Gradien nol.'},
    {t:'Di kiri x = 2 gradien positif. Fungsinya ...',o:['naik','turun'],b:'naik',p:'f\' > 0: naik.'},
    {t:'Titik stasioner x = 2 adalah ...',o:['maksimum (naik lalu turun)','minimum'],b:'maksimum (naik lalu turun)',p:'Tanda gradien berganti dari plus ke minus.'}]},
  {say:'f(x) = x pangkat 4.',st:[
    {t:'Turunan x pangkat n adalah ...',o:['n x pangkat (n - 1)','x pangkat (n - 1)','n x pangkat (n + 1)'],b:'n x pangkat (n - 1)',p:'Aturan pangkat.'},
    {t:'f\'(2) = 4 x 2 pangkat 3 = ?',o:['32','16','8'],b:'32',p:'4 x 8.'},
    {t:'Turunan fungsi konstan 9 adalah ...',o:['0','9','1'],b:'0',p:'Konstanta tidak berubah.'}]},
  {say:'g(x) = 3x kuadrat + 2x.',st:[
    {t:'g\'(x) = ?',o:['6x + 2','3x + 2','6x kuadrat + 2'],b:'6x + 2',p:'Turunkan tiap suku.'},
    {t:'g\'(2) = ?',o:['14','12','8'],b:'14',p:'6 x 2 + 2.'}]}
];
var r3=0,sdh3=false;
function mulaiS3(){r3=0;ronde3()}
function gambar3(i){
  var d=R3[r3],x=d.lo+i*(d.hi-d.lo)/(d.sl?+$('s3geser').max:1),mm=d.m(x),h=1.5/Math.max(1,Math.abs(mm)),y=d.f(x);
  gambarDi('s3alat',{k:'kartesius',r:d.r,garis:kv(d.f,'biru',d.lo-1,d.hi+1).concat([[x-h,y-mm*h,x+h,y+mm*h,'merah']]),titik:[{x:x,y:y,w:'merah',k:true}]});
  barisTeks('s3tampil',['x = '+x+', gradien f\'(x) = '+d.dn+' = '+mm,mm>0?'gradien positif: fungsi naik':(mm<0?'gradien negatif: fungsi turun':'gradien nol: titik stasioner')]);
}
function ronde3(){
  var d=R3[r3],sl=$('s3geser');titik('s3dots',R3.length,r3);sdh3=false;
  $('s3next').disabled=true;clear($('s3aksi'));$('s3tanya').textContent='';
  if(d.sl){
    var n=d.hi-d.lo;
    sl.style.display='';sl.min='0';sl.max=String(n);sl.step='1';sl.value='0';sl.disabled=false;
    $('s3say').textContent=d.t;setKata(d.t);gambar3(0);
    msg('s3msg','','Geser titik sepanjang kurva dan amati garis singgung.');
  }else{
    sl.style.display='none';
    $('s3say').textContent='Turunan.';setKata(d.say);clear($('s3alat'));
    barisTeks('s3tampil',[d.say]);msg('s3msg','','Turunan: gradien garis singgung.');
    ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
  }
}
$('s3geser').oninput=function(){
  if(sdh3)return;var d=R3[r3],v=+$('s3geser').value;gambar3(v);
  if(d.lo+v===d.x){
    sdh3=true;$('s3geser').disabled=true;
    msg('s3msg','good','Gradien nol: garis singgung mendatar, titik stasioner.');
    later(function(){ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false})},900);
  }else msg('s3msg','','Cari titik ketika garis merah mendatar.');
};
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: vektor dan matriks ---- */
var R4=[
  {say:'Vektor a = (3, 4).',g:{k:'kartesius',r:6,garis:[[0,0,3,4,'biru']],titik:[{x:3,y:4,l:'a',w:'biru'}]},st:[
    {t:'|a| = akar(3 kuadrat + 4 kuadrat) = ?',o:['5','7','25'],b:'5',p:'Akar 25.'}]},
  {say:'Vektor a = (2, 5) dan b = (3, -1).',g:{k:'kartesius',r:6,garis:[[0,0,2,5,'biru'],[0,0,3,-1,'merah']],titik:[{x:2,y:5,l:'a',w:'biru'},{x:3,y:-1,l:'b',w:'merah'}]},st:[
    {t:'a . b = 2 x 3 + 5 x (-1) = ?',o:['1','11','(6, -5)'],b:'1',p:'6 - 5.'},
    {t:'Hasil kali titik berupa ...',o:['skalar (satu angka)','vektor baru'],b:'skalar (satu angka)',p:'Bukan vektor.'}]},
  {say:'Matriks [[3, 2], [1, 4]].',g:{k:'tabel',baris:[['','kol 1','kol 2'],['baris 1','3','2'],['baris 2','1','4']]},st:[
    {t:'Determinan = p x s - q x r = 3 x 4 - 2 x 1 = ?',o:['10','14','12'],b:'10',p:'12 - 2.'}]},
  {say:'Matriks [[2, 4], [1, 2]].',g:{k:'tabel',baris:[['','kol 1','kol 2'],['baris 1','2','4'],['baris 2','1','2']]},st:[
    {t:'Determinan = 2 x 2 - 4 x 1 = ?',o:['0','8','4'],b:'0',p:'4 - 4.'},
    {t:'Apakah matriks ini punya invers?',o:['Tidak; determinan 0','Ya'],b:'Tidak; determinan 0',p:'Determinan 0 berarti tidak dapat dibalik.'}]},
  {say:'A = [[1, 2], [0, 1]] dan B = [[1, 0], [3, 1]].',g:{k:'tabel',baris:[['','kol 1','kol 2'],['A baris 1','1','2'],['A baris 2','0','1'],['B baris 1','1','0'],['B baris 2','3','1']]},st:[
    {t:'Baris 1 kolom 1 dari AB = 1 x 1 + 2 x 3 = ?',o:['7','1','3'],b:'7',p:'Baris A dikali kolom B.'},
    {t:'Baris 1 kolom 1 dari BA = 1 x 1 + 0 x 0 = ?',o:['1','7','0'],b:'1',p:'Baris B dikali kolom A.'},
    {t:'Jadi AB sama dengan BA?',o:['Tidak; urutan penting','Ya'],b:'Tidak; urutan penting',p:'Perkalian matriks tidak komutatif.'}]},
  {say:'Matriks ukuran 2x3 dan matriks ukuran 3x2.',st:[
    {t:'Dapatkah keduanya dijumlahkan?',o:['Tidak; ukuran harus sama','Ya'],b:'Tidak; ukuran harus sama',p:'Penjumlahan butuh dimensi sama.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){
  var d=R4[r4];titik('s4dots',R4.length,r4);
  $('s4geser').style.display='none';
  $('s4say').textContent='Vektor dan matriks.';setKata(d.say);
  if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
  barisTeks('s4tampil',[d.say]);
  $('s4next').disabled=true;clear($('s4aksi'));msg('s4msg','','Dot product: skalar. Determinan: ps - qr.');
  ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim ---- */
var R5=[
  {say:'Klaim: bentuk 0/0 pada limit berarti limitnya tidak ada.',st:[{t:'Penilaian?',o:['Salah; bentuk tak tentu, sederhanakan dulu','Benar'],b:'Salah; bentuk tak tentu, sederhanakan dulu',p:'Sering limitnya ada.'}]},
  {say:'Klaim: jika f\'(x) = 0, titik itu pasti maksimum.',st:[{t:'Penilaian?',o:['Salah; bisa minimum atau titik belok','Benar'],b:'Salah; bisa minimum atau titik belok',p:'Periksa tanda gradien.'}]},
  {say:'Klaim: aturan sinus cukup untuk segitiga yang hanya diketahui tiga sisinya.',st:[{t:'Penilaian?',o:['Salah; gunakan aturan cosinus','Benar'],b:'Salah; gunakan aturan cosinus',p:'Aturan sinus butuh pasangan sisi dan sudut.'}]},
  {say:'Klaim: hasil kali titik dua vektor adalah vektor baru.',st:[{t:'Penilaian?',o:['Salah; hasilnya skalar','Benar'],b:'Salah; hasilnya skalar',p:'a1 b1 + a2 b2.'}]},
  {say:'Klaim: untuk semua matriks 2x2, AB = BA.',st:[{t:'Penilaian?',o:['Salah; umumnya berbeda','Benar'],b:'Salah; umumnya berbeda',p:'Tidak komutatif.'}]},
  {say:'Klaim: semua matriks persegi punya invers.',st:[{t:'Penilaian?',o:['Salah; determinan 0 tidak punya invers','Benar'],b:'Salah; determinan 0 tidak punya invers',p:'Determinan menentukan.'}]},
  {say:'Klaim: tan t terdefinisi untuk semua sudut t.',st:[{t:'Penilaian?',o:['Salah; tidak terdefinisi saat cos t = 0','Benar'],b:'Salah; tidak terdefinisi saat cos t = 0',p:'tan = sin : cos.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Menilai klaim.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Cari contoh yang membantah klaim.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Limit, turunan, vektor, dan matriks.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-17'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'trig',dep:3,sam:4,mir:5,sorot:['dep','mir']});
})();

/* ---- bonus: vektor dan hasil kali titik ---- */
function mulaiBonus(){$('bA').value='1';gambarBonus()}
function gambarBonus(){
  var p=+$('bA').value,dot=2*p+12;
  $('bNA').textContent='Vektor a = ('+p+', 3), vektor b = (2, 4)';
  gambarDi('bGambar',{k:'kartesius',r:6,garis:[[0,0,p,3,'biru'],[0,0,2,4,'merah']],titik:[{x:p,y:3,l:'a',w:'biru'},{x:2,y:4,l:'b',w:'merah'}]});
  barisTeks('bTanda',['a . b = '+p+' x 2 + 3 x 4 = '+dot,'Panjang a = akar('+(p*p+9)+')','Hasil kali titik berupa skalar']);
  msg('bmsg','good',dot===18?'Pas! a . b = 18 ketika p = 3.':'Coba p = 3: a . b menjadi 18.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF17 = rakit(DASAR, { kode: 'EF-17', data: DATA_EF17 })
