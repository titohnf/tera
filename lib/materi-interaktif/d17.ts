import { rakit } from './bersama'
import { DATA_D17 } from './latihan/d17'

/**
 * Materi interaktif D-17 "Luas, Volume Gabungan, dan Juring" (luas dan busur
 * juring termasuk sudut refleks, bangun datar gabungan: jumlah atau kurang,
 * volume bangun ruang gabungan, luas permukaan gabungan). Satu halaman HTML
 * mandiri, ditampilkan lewat iframe sandbox di `/mandiri/materi` dan sebagai
 * langkah Belajar di topik Misi D-17.
 *
 * Lima stasiun praktik: 1) putar juring (geser sudut, lihat pecahan dan
 * busur), 2) hitung luas juring, panjang busur, dan jari-jari, 3) luas
 * gabungan: tambah atau kurang (papan berlubang, rumah, huruf L, kolam L,
 * cincin), 4) volume gabungan (limas di atas balok, kerucut di atas tabung,
 * setengah bola, balok berlubang, pipa), 5) luas permukaan gabungan (kubus
 * direkatkan, balok berlubang). Bonus: mesin juring. Renderer baru `juring`,
 * `lubang`, dan `ruanggab` (gambar.ts). Lalu tiga stasiun mesin latihan,
 * bahannya di `latihan/d17.ts`. Jawaban desimal diketik dengan koma.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bangun Gabungan dan Juring</title>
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
      <h1>Bangun Gabungan dan Juring</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo hitung juring dan bangun gabungan!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Putar juring.</p>
    <div class="dots" id="s1dots"></div>
    <div class="panel"><div class="alat" id="s1alat"></div><div class="tanda" id="s1tampil"></div>
      <input type="range" id="s1geser" min="0" max="100" step="0.5" value="0" aria-label="Besar sudut"></div>
    <div class="tanya" id="s1tanya"></div>
    <div class="aksi pil3" id="s1aksi"></div>
    <div class="msg" id="s1msg"></div>
    <div class="cta"><button class="big main" id="s1next" disabled>Lanjut</button></div>
  </section>

  <!-- 2 -->
  <section class="screen" id="s2">
    <p class="say" id="s2say">Juring: luas dan busur.</p>
    <div class="dots" id="s2dots"></div>
    <div class="panel"><div class="alat" id="s2alat"></div><div class="tanda" id="s2tampil"></div></div>
    <div class="tanya" id="s2tanya"></div>
    <div class="aksi pil3" id="s2aksi"></div>
    <div class="msg" id="s2msg"></div>
    <div class="cta"><button class="big main" id="s2next" disabled>Lanjut</button></div>
  </section>

  <!-- 3 -->
  <section class="screen" id="s3">
    <p class="say" id="s3say">Luas gabungan.</p>
    <div class="dots" id="s3dots"></div>
    <div class="panel"><div class="alat" id="s3alat"></div><div class="tanda" id="s3tampil"></div></div>
    <div class="tanya" id="s3tanya"></div>
    <div class="aksi pil3" id="s3aksi"></div>
    <div class="msg" id="s3msg"></div>
    <div class="cta"><button class="big main" id="s3next" disabled>Lanjut</button></div>
  </section>

  <!-- 4 -->
  <section class="screen" id="s4">
    <p class="say" id="s4say">Volume gabungan.</p>
    <div class="dots" id="s4dots"></div>
    <div class="panel"><div class="alat" id="s4alat"></div><div class="tanda" id="s4tampil"></div></div>
    <div class="tanya" id="s4tanya"></div>
    <div class="aksi pil3" id="s4aksi"></div>
    <div class="msg" id="s4msg"></div>
    <div class="cta"><button class="big main" id="s4next" disabled>Lanjut</button></div>
  </section>

  <!-- 5 -->
  <section class="screen" id="s5">
    <p class="say" id="s5say">Luas permukaan.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: mesin juring</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: mesin juring.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="360" step="15" value="90" aria-label="Besar sudut"><input type="range" id="bB" min="7" max="28" step="7" value="14" aria-label="Jari-jari"><div class="tmp" id="bOp"></div>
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
  if(id==='intro')setKata('Ayo belajar juring dan bangun gabungan!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar juring dan bangun gabungan!');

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

/* ---- alat bantu juring dan bangun gabungan ---- */
function sedH(v){if(v===0)return '0';var g=gcdQ(v,360);return v===360?'1':(v/g)+'/'+(360/g)}
function stasiunUmum(n,R,idx,lab,petunjuk){
  var d=R[idx];titik('s'+n+'dots',R.length,idx);
  $('s'+n+'say').textContent=lab;setKata(d.say);
  if(d.g)gambarDi('s'+n+'alat',d.g);else clear($('s'+n+'alat'));
  barisTeks('s'+n+'tampil',[d.say]);
  $('s'+n+'next').disabled=true;clear($('s'+n+'aksi'));msg('s'+n+'msg','',petunjuk);
  ruteSteps('s'+n+'aksi','s'+n+'tanya','s'+n+'msg',d.st,0,function(){$('s'+n+'next').disabled=false});
}

/* ---- stasiun 1: putar juring ---- */
var R1=[
  {tg:90,rl:'r',busur:false,t:'Geser sampai sudut pusat 90°.',tx:'Juring dibatasi dua jari-jari dan satu busur.',st:[
    {t:'Juring 90° adalah berapa bagian lingkaran?',o:['1/4','1/2','1/3'],b:'1/4',p:'90/360 = 1/4.'},
    {t:'Luas juring 90° sama dengan ... luas lingkaran.',o:['1/4 kali','90 kali','1/90 kali'],b:'1/4 kali',p:'Luas juring = (90/360) × π × r².'}]},
  {tg:180,rl:'r',busur:true,t:'Geser sampai 180°. Busur biru ikut memanjang.',tx:'Busur adalah bagian dari keliling lingkaran.',st:[
    {t:'Luas juring 180° sama dengan ... luas lingkaran.',o:['setengah','seperempat','seluruh'],b:'setengah',p:'180/360 = 1/2.'},
    {t:'Panjang busur 180° sama dengan ... keliling lingkaran.',o:['setengah','seperempat','seluruh'],b:'setengah',p:'(180/360) × 2πr = πr.'}]},
  {tg:60,rl:'r',busur:false,t:'Geser sampai 60°.',tx:'Makin kecil sudutnya, makin tipis juringnya.',st:[
    {t:'Juring 60° adalah berapa bagian lingkaran?',o:['1/6','1/3','1/60'],b:'1/6',p:'60/360 = 1/6.'},
    {t:'Siswa memakai π × r² penuh untuk juring 60°. Tepatkah?',o:['Tidak; harus dikali 60/360','Tepat'],b:'Tidak; harus dikali 60/360',p:'Juring hanya sebagian lingkaran.'}]},
  {tg:270,rl:'r',busur:false,t:'Geser sampai 270°, sudut lebih dari 180°.',tx:'Sudut lebih dari 180° disebut sudut refleks.',st:[
    {t:'Juring 270° adalah ... bagian lingkaran.',o:['3/4','1/4','2/3'],b:'3/4',p:'270/360 = 3/4.'},
    {t:'Rumus (sudut/360) × π × r² masih berlaku untuk sudut lebih dari 180°?',o:['Ya; proporsi sudut/360 tetap dihitung','Tidak'],b:'Ya; proporsi sudut/360 tetap dihitung',p:'Rumusnya berlaku untuk sudut berapa pun.'}]},
  {tg:45,rl:'r',busur:true,t:'Geser sampai 45°.',tx:'45° adalah seperdelapan putaran.',st:[
    {t:'Juring 45° adalah ... bagian lingkaran.',o:['1/8','1/4','1/45'],b:'1/8',p:'45/360 = 1/8.'},
    {t:'Panjang busur 45° = (45/360) × ...',o:['2πr','πr²','πr'],b:'2πr',p:'Busur diambil dari keliling lingkaran.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(v){
  var d=R1[r1];
  gambarDi('s1alat',{k:'juring',sudut:v,busur:d.busur,lab:{sudut:v?v+'°':'',r:d.rl,pecah:v+'/360 = '+sedH(v)}});
  barisTeks('s1tampil',['Sudut '+v+'° → '+v+'/360 = '+sedH(v)+' lingkaran']);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.min='0';sl.max='360';sl.step='15';sl.value='0';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','',d.tx);
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.tg){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Bagus! Perhatikan pecahannya.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','',d.tx);
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: hitung juring dan busur ---- */
var R2=[
  {say:'Rumus dulu. Juring dan busur sama-sama memakai proporsi sudut/360.',g:{k:'juring',sudut:90,lab:{sudut:'x',r:'r'}},st:[
    {t:'Luas juring = (x/360) × ...',o:['π × r²','2 × π × r','π × r'],b:'π × r²',p:'Luas lingkaran penuh dikali proporsinya.'},
    {t:'Panjang busur = (x/360) × ...',o:['2 × π × r','π × r²','π × r'],b:'2 × π × r',p:'Keliling lingkaran dikali proporsinya.'}]},
  {say:'Juring r = 35 cm, sudut 72°, π = 22/7.',g:{k:'juring',sudut:72,lab:{sudut:'72°',r:'35 cm'}},st:[
    {t:'72/360 disederhanakan menjadi ...',o:['1/5','1/4','1/6'],b:'1/5',p:'72 × 5 = 360.'},
    {t:'Luas juring = 1/5 × 22/7 × 35 × 35 = ?',o:['770 cm²','3.850 cm²','385 cm²'],b:'770 cm²',p:'π r² = 3.850, dibagi 5.'}]},
  {say:'Juring r = 14 cm, sudut 270°, π = 22/7.',g:{k:'juring',sudut:270,lab:{sudut:'270°',r:'14 cm'}},st:[
    {t:'270/360 = ?',o:['3/4','1/4','2/3'],b:'3/4',p:'Sudut refleks tetap dihitung.'},
    {t:'Luas = 3/4 × 22/7 × 14 × 14 = 3/4 × 616 = ?',o:['462 cm²','154 cm²','616 cm²'],b:'462 cm²',p:'616 : 4 × 3 = 462.'}]},
  {say:'Juring r = 10 cm, sudut 36°, π = 3,14.',g:{k:'juring',sudut:36,lab:{sudut:'36°',r:'10 cm'}},st:[
    {t:'36/360 = ?',o:['1/10','1/6','1/36'],b:'1/10',p:'36 × 10 = 360.'},
    {t:'Luas = 1/10 × 3,14 × 100 = ?',o:['31,4 cm²','314 cm²','3,14 cm²'],b:'31,4 cm²',p:'314 : 10.'}]},
  {say:'Busur r = 7 cm, sudut 90°, π = 22/7.',g:{k:'juring',sudut:90,busur:true,lab:{sudut:'90°',r:'7 cm'}},st:[
    {t:'Keliling lingkaran 2πr = 2 × 22/7 × 7 = ?',o:['44 cm','22 cm','154 cm'],b:'44 cm',p:'Keliling penuh dulu.'},
    {t:'Panjang busur = 1/4 × 44 = ?',o:['11 cm','44 cm','22 cm'],b:'11 cm',p:'90° adalah 1/4 putaran.'}]},
  {say:'Busur r = 14 cm, sudut 270°, π = 22/7.',g:{k:'juring',sudut:270,busur:true,lab:{sudut:'270°',r:'14 cm'}},st:[
    {t:'Keliling lingkaran = 2 × 22/7 × 14 = ?',o:['88 cm','44 cm','616 cm'],b:'88 cm',p:'2πr.'},
    {t:'Panjang busur = 3/4 × 88 = ?',o:['66 cm','22 cm','88 cm'],b:'66 cm',p:'88 : 4 × 3.'}]},
  {say:'Mencari jari-jari: luas juring 308 cm², sudut 180°, π = 22/7.',g:{k:'juring',sudut:180,lab:{sudut:'180°',r:'?'}},st:[
    {t:'Juring 180° setengah lingkaran, jadi luas lingkaran penuh = ?',o:['616 cm²','154 cm²','308 cm²'],b:'616 cm²',p:'308 × 2.'},
    {t:'22/7 × r² = 616, jadi r² = 196 dan r = ?',o:['14 cm','196 cm','28 cm'],b:'14 cm',p:'14 × 14 = 196.'}]},
  {say:'Pizza berdiameter 30 cm dipotong 6 juring sama besar, π = 3,14.',g:{k:'juring',sudut:60,lab:{sudut:'60°',r:'15 cm'}},st:[
    {t:'Jari-jari pizza = ?',o:['15 cm','30 cm','60 cm'],b:'15 cm',p:'Jari-jari setengah diameter.'},
    {t:'Luas satu potong = 3,14 × 225 : 6 = 706,5 : 6 = ?',o:['117,75 cm²','706,5 cm²','4.239 cm²'],b:'117,75 cm²',p:'Satu potong adalah 1/6 pizza.'}]}
];
var r2=0;
function mulaiS2(){r2=0;ronde2()}
function ronde2(){stasiunUmum(2,R2,r2,'Juring: luas dan busur.','Proporsi = sudut/360. Luas pakai π r². Busur pakai 2 π r.')}
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: luas gabungan, tambah atau kurang? ---- */
var R3=[
  {say:'Papan 20 cm × 12 cm berlubang lingkaran berjari-jari 7 cm, π = 22/7.',g:{k:'lubang',jenis:'datar',lab:{p:'20 cm',l:'12 cm',r:'7 cm'}},st:[
    {t:'Lubang menambah atau mengurangi luas papan?',o:['Mengurangi','Menambah'],b:'Mengurangi',p:'Lubang menghilangkan bagian papan.'},
    {t:'Luas papan = 20 × 12 − 22/7 × 7 × 7 = ?',o:['86 cm²','394 cm²','240 cm²'],b:'86 cm²',p:'240 − 154 = 86.'}]},
  {say:'Rumah: persegi panjang 14 cm × 8 cm dengan segitiga di atasnya (alas 14 cm, tinggi 5 cm).',g:{k:'gabungan',jenis:'rumah',p:14,l:8,t:5,lab:{p:'14',l:'8',t:'5'}},st:[
    {t:'Segitiga menyatu dengan persegi panjang. Luasnya ...',o:['dijumlahkan','dikurangkan'],b:'dijumlahkan',p:'Segitiga menambah luas.'},
    {t:'Luas = 14 × 8 + 1/2 × 14 × 5 = ?',o:['147 cm²','112 cm²','182 cm²'],b:'147 cm²',p:'112 + 35 = 147. Jangan lupa setengah pada segitiga.'}]},
  {say:'Huruf L: persegi panjang 15 cm × 10 cm, pojoknya 6 cm × 4 cm dipotong.',st:[
    {t:'Pojok yang dipotong ...',o:['dikurangkan','dijumlahkan'],b:'dikurangkan',p:'Bagian yang dibuang tidak ikut menjadi luas.'},
    {t:'Luas = 150 − 24 = ?',o:['126 cm²','174 cm²','150 cm²'],b:'126 cm²',p:'150 − 24 = 126.'}]},
  {say:'Kolam renang berbentuk L: bagian 10 m × 6 m menyatu dengan bagian 7 m × 4 m.',st:[
    {t:'Kedua bagian menyatu tanpa lubang. Luasnya ...',o:['dijumlahkan','dikurangkan'],b:'dijumlahkan',p:'Tidak ada bagian yang berlubang.'},
    {t:'Luas air = 60 + 28 = ?',o:['88 m²','32 m²','102 m²'],b:'88 m²',p:'60 + 28 = 88.'}]},
  {say:'Cincin logam datar: jari-jari luar 10 cm, jari-jari dalam 6 cm, π = 3,14.',g:{k:'lubang',jenis:'cincin',lab:{r:'6 cm',R:'10 cm'}},st:[
    {t:'Luas cincin = luas lingkaran besar ... luas lingkaran kecil.',o:['dikurangi','ditambah'],b:'dikurangi',p:'Lingkaran kecil adalah lubangnya.'},
    {t:'Luas = 3,14 × (100 − 36) = ?',o:['200,96 cm²','427,04 cm²','62,8 cm²'],b:'200,96 cm²',p:'3,14 × 64 = 200,96.'}]},
  {say:'Aturan umum untuk bangun datar gabungan.',st:[
    {t:'Sebelum menjumlah atau mengurangkan, periksa dulu apakah bagian itu ...',o:['menambah luas atau menghilangkan luas','besar atau kecil','paling kiri atau kanan'],b:'menambah luas atau menghilangkan luas',p:'Menyatu: tambah. Lubang atau potongan: kurang.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){stasiunUmum(3,R3,r3,'Luas gabungan: tambah atau kurang?','Menyatu menambah luas. Lubang atau potongan mengurangi luas.')}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: volume bangun gabungan ---- */
var R4=[
  {say:'Balok 6 cm × 6 cm × 5 cm dengan limas di atasnya setinggi 4 cm.',g:{k:'ruanggab',jenis:'limas',lab:{p:'6',l:'6',t:'5',ta:'4'}},st:[
    {t:'Volume limas = 1/3 × luas alas × ...',o:['tinggi limas','tinggi balok','keliling alas'],b:'tinggi limas',p:'Tinggi limas dari alas ke puncak.'},
    {t:'Volume limas = 1/3 × 36 × 4 = ?',o:['48 cm³','144 cm³','24 cm³'],b:'48 cm³',p:'36 × 4 : 3 = 48.'},
    {t:'Volume total = 180 + 48 = ?',o:['228 cm³','132 cm³','324 cm³'],b:'228 cm³',p:'Limas menyatu menambah ruang, jadi dijumlahkan.'}]},
  {say:'Tabung r = 7 cm, tinggi 8 cm, ditutup kerucut setinggi 6 cm. π = 22/7.',g:{k:'ruanggab',jenis:'kerucut',lab:{r:'7',t:'8',ta:'6'}},st:[
    {t:'Volume tabung = 22/7 × 49 × 8 = ?',o:['1.232 cm³','616 cm³','3.696 cm³'],b:'1.232 cm³',p:'22/7 × 49 = 154; 154 × 8 = 1.232.'},
    {t:'Volume kerucut = 1/3 × 154 × 6 = ?',o:['308 cm³','924 cm³','154 cm³'],b:'308 cm³',p:'Jangan lupa sepertiga.'},
    {t:'Volume total = ?',o:['1.540 cm³','1.232 cm³','2.156 cm³'],b:'1.540 cm³',p:'1.232 + 308 = 1.540.'}]},
  {say:'Tabung r = 3 cm, tinggi 10 cm, dengan setengah bola di atasnya. π = 3,14.',g:{k:'ruanggab',jenis:'bola',lab:{r:'3',t:'10'}},st:[
    {t:'Volume setengah bola = 2/3 × 3,14 × 27 = ?',o:['56,52 cm³','113,04 cm³','84,78 cm³'],b:'56,52 cm³',p:'Separuh dari bola utuh 113,04.'},
    {t:'Volume tabung = 3,14 × 9 × 10 = ?',o:['282,6 cm³','28,26 cm³','94,2 cm³'],b:'282,6 cm³',p:'3,14 × 90.'},
    {t:'Volume total = ?',o:['339,12 cm³','226,08 cm³','395,64 cm³'],b:'339,12 cm³',p:'282,6 + 56,52 = 339,12.'}]},
  {say:'Balok padat 10 × 10 × 12 cm dibor tembus: lubang tabung berjari-jari 2 cm. π = 3,14.',g:{k:'lubang',jenis:'balok',lab:{p:'10',l:'10',t:'12',r:'2'}},st:[
    {t:'Lubang menambah atau mengurangi volume balok?',o:['Mengurangi','Menambah'],b:'Mengurangi',p:'Bahan yang dibor hilang.'},
    {t:'Volume lubang = 3,14 × 2 × 2 × 12 = ?',o:['150,72 cm³','37,68 cm³','452,16 cm³'],b:'150,72 cm³',p:'Lubang berbentuk tabung.'},
    {t:'Volume sisa = 1.200 − 150,72 = ?',o:['1.049,28 cm³','1.350,72 cm³','1.200 cm³'],b:'1.049,28 cm³',p:'Dikurangkan.'}]},
  {say:'Pipa panjang 40 cm, jari-jari luar 5 cm, jari-jari dalam 3 cm. π = 3,14.',g:{k:'lubang',jenis:'cincin',lab:{r:'3 cm',R:'5 cm'}},st:[
    {t:'Luas penampang bahan = 3,14 × (25 − 9) = ?',o:['50,24 cm²','25,12 cm²','100,48 cm²'],b:'50,24 cm²',p:'Penampang pipa berbentuk cincin.'},
    {t:'Volume bahan = 50,24 × 40 = ?',o:['2.009,6 cm³','1.256 cm³','50,24 cm³'],b:'2.009,6 cm³',p:'Luas penampang dikali panjang.'}]},
  {say:'Balok 6 × 6 × 10 cm dibor tembus dengan jari-jari 1 cm (π = 3,14). Siswa menjumlahkan: 360 + 31,4 = 391,4 cm³.',g:{k:'lubang',jenis:'balok',lab:{p:'6',l:'6',t:'10',r:'1'}},st:[
    {t:'Kesalahan siswa itu adalah ...',o:['lubang menghilangkan bahan sehingga harus dikurangkan','balok salah dihitung','tidak ada kesalahan'],b:'lubang menghilangkan bahan sehingga harus dikurangkan',p:'Yang benar 360 − 31,4 = 328,6 cm³.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){stasiunUmum(4,R4,r4,'Volume bangun gabungan.','Menyatu: jumlahkan volume. Lubang: kurangkan volume.')}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: luas permukaan gabungan ---- */
var R5=[
  {say:'Dua kubus bersisi 4 cm direkatkan sehingga dua sisinya menempel.',g:{k:'balok',p:8,l:4,t:4},st:[
    {t:'Luas permukaan satu kubus = 6 × 4 × 4 = ?',o:['96 cm²','64 cm²','16 cm²'],b:'96 cm²',p:'Enam sisi, masing-masing 16.'},
    {t:'Dua bidang yang menempel (masing-masing 16) tidak lagi di luar. Luas gabungan = 2 × 96 − 2 × 16 = ?',o:['160 cm²','192 cm²','176 cm²'],b:'160 cm²',p:'192 − 32 = 160.'}]},
  {say:'Tiga kubus bersisi 3 cm direkatkan berjajar.',g:{k:'balok',p:9,l:3,t:3},st:[
    {t:'Tiga kubus berjajar sama dengan balok 9 × 3 × 3. Luas permukaan = 2 × (27 + 27 + 9) = ?',o:['126 cm²','162 cm²','81 cm²'],b:'126 cm²',p:'2 × 63 = 126.'},
    {t:'Dibanding jumlah luas permukaan ketiga kubus (162 cm²), luas gabungan ...',o:['lebih kecil','sama','lebih besar'],b:'lebih kecil',p:'Bidang yang menempel tertutup.'}]},
  {say:'Balok 10 × 10 × 10 cm dibor tembus dengan jari-jari 2 cm. π = 3,14. Luas permukaan awal 600 cm².',g:{k:'lubang',jenis:'balok',lab:{p:'10',l:'10',t:'10',r:'2'}},st:[
    {t:'Dua lingkaran di atas dan di bawah hilang. Luasnya = 2 × 3,14 × 4 = ?',o:['25,12 cm²','12,56 cm²','50,24 cm²'],b:'25,12 cm²',p:'Dua lingkaran berjari-jari 2.'},
    {t:'Dinding dalam lubang muncul. Luas selimut = 2 × 3,14 × 2 × 10 = ?',o:['125,6 cm²','62,8 cm²','25,12 cm²'],b:'125,6 cm²',p:'Keliling lingkaran dikali tinggi.'},
    {t:'Luas permukaan sekarang = 600 − 25,12 + 125,6 = ?',o:['700,48 cm²','449,28 cm²','600 cm²'],b:'700,48 cm²',p:'Ada yang hilang dan ada yang muncul.'}]},
  {say:'Volume dan luas permukaan bangun gabungan tidak berubah dengan cara yang sama.',st:[
    {t:'Dua balok direkatkan. Volume gabungan ...',o:['sama dengan jumlah volume keduanya','lebih kecil dari jumlahnya','lebih besar dari jumlahnya'],b:'sama dengan jumlah volume keduanya',p:'Volume tidak hilang saat direkatkan.'},
    {t:'Luas permukaan gabungan ...',o:['lebih kecil dari jumlah luas permukaan keduanya','sama dengan jumlahnya','lebih besar dari jumlahnya'],b:'lebih kecil dari jumlah luas permukaan keduanya',p:'Dua bidang tempel tidak lagi menjadi permukaan luar.'}]},
  {say:'Melubangi balok dengan bor tembus yang kecil.',st:[
    {t:'Volume balok setelah dilubangi ...',o:['berkurang','bertambah','tetap'],b:'berkurang',p:'Bahan yang dibor hilang.'},
    {t:'Luas permukaan balok setelah dilubangi ...',o:['bertambah karena dinding dalam lubang muncul','tetap','berkurang'],b:'bertambah karena dinding dalam lubang muncul',p:'Selimut tabung lebih besar daripada dua lingkaran yang hilang.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){stasiunUmum(5,R5,r5,'Luas permukaan gabungan.','Volume dijumlahkan. Bidang yang menempel tidak dihitung lagi sebagai permukaan luar.')}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Menyatu dijumlahkan, lubang dikurangkan.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'D-17'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  var w=$('introGambar');w.appendChild(GBR.juring({sudut:90,lab:{sudut:'90°',r:'r',pecah:'90/360 = 1/4'}}));
})();


/* ---- bonus: mesin juring ---- */
var bMode='luas';
function mulaiBonus(){
  $('bA').value='90';$('bB').value='14';bMode='luas';
  var w=$('bOp');clear(w);
  [['luas','Luas juring'],['busur','Panjang busur']].forEach(function(o){var b=tombol(w,o[1],function(){bMode=o[0];gambarBonus()});b.setAttribute('data-o',o[0])});
  gambarBonus();
}
function gambarBonus(){
  var d=+$('bA').value,r=+$('bB').value,bt=$('bOp').children,hasil;
  for(var i=0;i<bt.length;i++)bt[i].classList.toggle('pilih',bt[i].getAttribute('data-o')===bMode);
  hasil=bMode==='luas'?d/360*22/7*r*r:d/360*2*22/7*r;
  $('bNA').textContent='Sudut '+d+'°, jari-jari '+r+' cm';
  gambarDi('bGambar',{k:'juring',sudut:d,busur:bMode==='busur',lab:{sudut:d?d+'°':'',r:r+' cm',pecah:d+'/360 = '+sedH(d)}});
  barisTeks('bTanda',[bMode==='luas'?'Luas = '+d+'/360 × 22/7 × '+r+' × '+r+' = '+fm(hasil)+' cm²':'Busur = '+d+'/360 × 2 × 22/7 × '+r+' = '+fm(hasil)+' cm']);
  msg('bmsg','good',bMode==='luas'?'Luas juring: proporsi dikali luas lingkaran.':'Panjang busur: proporsi dikali keliling lingkaran.');
}
$('bA').oninput=function(){gambarBonus()};
$('bB').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_D17 = rakit(DASAR, { kode: 'D-17', data: DATA_D17 })
