import { rakit } from './bersama'
import { DATA_EF01 } from './latihan/ef01'

/**
 * Materi interaktif EF-01 "Bunga Majemuk dan Anuitas" (bunga tunggal dan
 * majemuk, rumus A = P(1 + r)^n, bunga nominal per periode dan efektif,
 * anuitas, menilai klaim). Satu halaman HTML mandiri, ditampilkan lewat
 * iframe sandbox di `/mandiri/materi` dan sebagai langkah Belajar di topik
 * Misi EF-01.
 *
 * Lima stasiun praktik: 1) geser tahun: bunga tunggal naik rata, majemuk
 * makin cepat, 2) rumus bunga majemuk dan bunga = A - P, 3) geser seberapa
 * sering bunga dihitung (nominal, per periode, efektif), 4) anuitas (bunga
 * dan pokok tiap angsuran, tenor), 5) menilai klaim. Bonus: geser tahun
 * bebas. Lalu tiga stasiun mesin latihan (`bersama.ts`), bahannya di
 * `latihan/ef01.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bunga Majemuk dan Anuitas</title>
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
      <h1>Bunga Majemuk dan Anuitas</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo bandingkan bunga dan cicilan!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Bandingkan bunganya.</p>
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
    <p class="say" id="s2say">Rumus bunga majemuk.</p>
    <div class="dots" id="s2dots"></div>
    <div class="panel"><div class="alat" id="s2alat"></div><div class="tanda" id="s2tampil"></div></div>
    <div class="tanya" id="s2tanya"></div>
    <div class="aksi pil3" id="s2aksi"></div>
    <div class="msg" id="s2msg"></div>
    <div class="cta"><button class="big main" id="s2next" disabled>Lanjut</button></div>
  </section>

  <!-- 3 -->
  <section class="screen" id="s3">
    <p class="say" id="s3say">Nominal dan efektif.</p>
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
    <p class="say" id="s4say">Anuitas.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: geser tahun bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser tahunnya sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="1" max="10" step="1" value="5" aria-label="Tahun ke">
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
  if(id==='intro')setKata('Ayo belajar bunga majemuk dan anuitas!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar bunga majemuk dan anuitas!');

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

/* ---- alat hitung bunga ---- */
function rp(x){return 'Rp'+rb(Math.round(x))}
function tunggalA(P,r,t){return P*(1+r/100*t)}
function majemukA(P,r,t){return P*Math.pow(1+r/100,t)}
function skala(mx){
  var p=Math.pow(10,Math.floor(Math.log(mx)/Math.LN10)),n=Math.ceil(mx/p),l=p;
  if(n>6){l=2*p;n=Math.ceil(n/2)*2}
  return {hi:n*p,langkah:l};
}

/* ---- stasiun 1: bunga tunggal dan bunga majemuk ---- */
var R1=[
  {P:1000000,r:10,x:2,t:'Rp1.000.000, bunga 10% per tahun. Geser sampai tahun ke-2.',st:[
    {t:'Bunga tunggal 2 tahun: 1.000.000 + 2 x 100.000 = ?',o:['Rp1.200.000','Rp1.210.000','Rp1.100.000'],b:'Rp1.200.000',p:'Bunga tunggal selalu Rp100.000 per tahun.'},
    {t:'Bunga majemuk: 1.000.000 x 1,1 x 1,1 = ?',o:['Rp1.210.000','Rp1.200.000','Rp1.220.000'],b:'Rp1.210.000',p:'Tahun kedua, bunga dihitung dari Rp1.100.000.'},
    {t:'Selisih Rp10.000 berasal dari...',o:['bunga atas bunga tahun pertama','kesalahan hitung','pokok yang berubah'],b:'bunga atas bunga tahun pertama',p:'10% dari Rp100.000 = Rp10.000.'}]},
  {P:2000000,r:15,x:2,t:'Rp2.000.000, bunga 15% per tahun. Geser sampai tahun ke-2.',st:[
    {t:'Jumlah akhir bunga TUNGGAL 2 tahun?',o:['Rp2.600.000','Rp2.645.000','Rp2.300.000'],b:'Rp2.600.000',p:'2.000.000 + 2 x 300.000.'},
    {t:'Jumlah akhir bunga MAJEMUK 2 tahun?',o:['Rp2.645.000','Rp2.600.000','Rp2.690.000'],b:'Rp2.645.000',p:'2.000.000 x 1,15 x 1,15.'},
    {t:'Bunga majemuk (bukan jumlah akhir) = jumlah akhir dikurangi pokok = ?',o:['Rp645.000','Rp2.645.000','Rp600.000'],b:'Rp645.000',p:'2.645.000 - 2.000.000.'}]},
  {P:1000000,r:10,x:6,t:'Rp1.000.000, bunga 10% per tahun. Geser sampai tahun ke-6.',st:[
    {t:'Setelah 6 tahun, mana yang lebih besar?',o:['Bunga majemuk','Bunga tunggal','Sama besar'],b:'Bunga majemuk',p:'Majemuk makin tumbuh cepat, tunggal naik rata.'},
    {t:'Bunga tunggal tiap tahun...',o:['selalu sama, Rp100.000','makin besar','makin kecil'],b:'selalu sama, Rp100.000',p:'Dihitung hanya dari pokok awal.'},
    {t:'Bunga majemuk tiap tahun dihitung dari...',o:['saldo (pokok ditambah bunga sebelumnya)','pokok awal saja','bunga saja'],b:'saldo (pokok ditambah bunga sebelumnya)',p:'Karena itu disebut bunga berbunga.'}]},
  {P:500000,r:4,x:2,t:'Rp500.000, bunga 4% per tahun. Geser sampai tahun ke-2.',st:[
    {t:'Jumlah akhir majemuk = 500.000 x 1,04 x 1,04 = ?',o:['Rp540.800','Rp540.000','Rp520.000'],b:'Rp540.800',p:'500.000 x 1,0816.'},
    {t:'Untuk pokok, bunga, dan waktu yang sama (n lebih dari 1), jumlah akhir majemuk dibanding tunggal...',o:['lebih besar','selalu sama','lebih kecil'],b:'lebih besar',p:'Bunga atas bunga membuat majemuk lebih besar.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(t){
  var d=R1[r1],a=$('s1alat'),i,Bt=[],Bm=[],mx=0;
  for(i=1;i<=6;i++){
    var bt=i<=t?(tunggalA(d.P,d.r,i)-d.P)/1000:0,bm=i<=t?(majemukA(d.P,d.r,i)-d.P)/1000:0;
    Bt.push({l:String(i),v:Math.round(bt),w:'biru'});Bm.push({l:String(i),v:Math.round(bm),w:'merah'});
  }
  mx=(majemukA(d.P,d.r,6)-d.P)/1000;var sk=skala(mx);
  clear(a);a.style.flexDirection='column';
  a.appendChild(GBR.diagram({d:Bt,lo:0,hi:sk.hi,langkah:sk.langkah,anim:false,judul:'Bunga tunggal (ribu rupiah), tahun 1 sampai 6',nilai:true}));
  a.appendChild(GBR.diagram({d:Bm,lo:0,hi:sk.hi,langkah:sk.langkah,anim:false,judul:'Bunga majemuk (ribu rupiah), tahun 1 sampai 6',nilai:true}));
  barisTeks('s1tampil',['Tahun ke-'+t+': tunggal '+rp(tunggalA(d.P,d.r,t)),'majemuk '+rp(majemukA(d.P,d.r,t))]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.min='0';sl.max='6';sl.step='1';sl.value='1';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(1);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser tahunnya dan bandingkan kedua bunga.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.x){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Bunga tunggal naik rata, bunga majemuk makin cepat.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai tahun ke-'+d.x+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: rumus bunga majemuk ---- */
var R2=[
  {say:'Rumus bunga majemuk A = P x (1 + r)^n.',g:{k:'tabel',baris:[['','P','r','n','A'],['','pokok','bunga','kali','total']]},st:[
    {t:'Simbol P melambangkan...',o:['pokok atau modal awal','bunga','banyak periode'],b:'pokok atau modal awal',p:'P adalah uang di awal sebelum bunga dihitung.'},
    {t:'Simbol n melambangkan...',o:['banyaknya periode','suku bunga','jumlah akhir'],b:'banyaknya periode',p:'Berapa kali bunga ditambahkan.'},
    {t:'Deposito 3 tahun, bunga ditambahkan tiap akhir tahun. Nilai n?',o:['3','1','36'],b:'3',p:'Tiga kali penambahan bunga.'}]},
  {say:'Rp2.000.000 dengan bunga majemuk 15% per tahun selama 2 tahun.',st:[
    {t:'A = 2.000.000 x (1,15)^2 = ?',o:['Rp2.645.000','Rp2.600.000','Rp2.300.000'],b:'Rp2.645.000',p:'1,15 x 1,15 = 1,3225.'},
    {t:'Bunga = A - P = ?',o:['Rp645.000','Rp2.645.000','Rp600.000'],b:'Rp645.000',p:'2.645.000 - 2.000.000.'}]},
  {say:'Rp4.000.000 dengan bunga majemuk 10% per tahun selama 3 tahun.',st:[
    {t:'A = 4.000.000 x (1,1)^3 = ?',o:['Rp5.324.000','Rp5.200.000','Rp4.400.000'],b:'Rp5.324.000',p:'1,1 pangkat 3 = 1,331.'},
    {t:'Bunga yang diperoleh?',o:['Rp1.324.000','Rp5.324.000','Rp1.200.000'],b:'Rp1.324.000',p:'5.324.000 - 4.000.000.'}]},
  {say:'Rp2.000.000 dengan bunga majemuk 5% per tahun selama 2 tahun.',st:[
    {t:'A = 2.000.000 x (1,05)^2 = ?',o:['Rp2.205.000','Rp2.200.000','Rp2.100.000'],b:'Rp2.205.000',p:'1,05 x 1,05 = 1,1025.'},
    {t:'Bunganya?',o:['Rp205.000','Rp200.000','Rp2.205.000'],b:'Rp205.000',p:'2.205.000 - 2.000.000.'}]},
  {say:'Rp500.000 dengan bunga majemuk 4% per tahun selama 2 tahun.',st:[
    {t:'Jumlah akhir?',o:['Rp540.800','Rp540.000','Rp520.000'],b:'Rp540.800',p:'500.000 x 1,0816.'}]},
  {say:'Rancang pokok: bunga majemuk 10% per tahun, 2 tahun, jumlah akhir tepat Rp2.420.000.',st:[
    {t:'P x 1,21 = 2.420.000. Maka P = ?',o:['Rp2.000.000','Rp2.200.000','Rp2.400.000'],b:'Rp2.000.000',p:'2.420.000 : 1,21 = 2.000.000.'}]},
  {say:'Rancang bunga: pokok Rp1.000.000 menjadi tepat Rp1.440.000 dalam 2 tahun.',st:[
    {t:'(1 + r)^2 = 1,44. Maka bunga per tahun?',o:['20%','44%','22%'],b:'20%',p:'1,2 x 1,2 = 1,44.'}]},
  {say:'Bunga tunggal: I = P x r x t. Rp1.000.000, 10% per tahun, 2 tahun.',st:[
    {t:'Bunga tunggalnya?',o:['Rp200.000','Rp210.000','Rp100.000'],b:'Rp200.000',p:'1.000.000 x 0,1 x 2.'}]}
];
var r2=0;
function mulaiS2(){r2=0;ronde2()}
function ronde2(){
  var d=R2[r2];titik('s2dots',R2.length,r2);
  $('s2say').textContent='Rumus bunga majemuk.';setKata(d.say);
  if(d.g)gambarDi('s2alat',d.g);else clear($('s2alat'));
  barisTeks('s2tampil',[d.say]);
  $('s2next').disabled=true;clear($('s2aksi'));msg('s2msg','','Bunga = jumlah akhir dikurangi pokok.');
  ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
}
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: nominal, per periode, dan efektif ---- */
var M3=[1,2,4,12,365],N3=['tahunan','semester','triwulan','bulanan','harian'];
var R3=[
  {nom:12,x:3,t:'Bunga nominal 12% per tahun. Geser sampai bunga dihitung bulanan.',st:[
    {t:'Bunga per BULAN = 12% : 12 = ?',o:['1%','12%','0,12%'],b:'1%',p:'Bunga per periode = nominal dibagi banyak periode setahun.'},
    {t:'Suku bunga EFEKTIF tahunannya?',o:['12,68%','12%','13,68%'],b:'12,68%',p:'(1,01)^12 - 1 = 0,1268.'},
    {t:'Dibanding tahunan (Rp1.120.000), jumlah akhir bulanan Rp1.126.825 lebih besar...',o:['Rp6.825','Rp12.680','Rp68.250'],b:'Rp6.825',p:'1.126.825 - 1.120.000.'}]},
  {nom:8,x:2,t:'Bunga nominal 8% per tahun. Geser sampai bunga dihitung triwulan.',st:[
    {t:'Bunga per TRIWULAN = 8% : 4 = ?',o:['2%','8%','4%'],b:'2%',p:'Setahun ada 4 triwulan.'},
    {t:'Banyak periode (n) untuk 1 tahun?',o:['4','1','12'],b:'4',p:'n dihitung dalam satuan triwulan.'},
    {t:'Fitri memakai r = 8% langsung untuk tiap triwulan. Kekeliruannya?',o:['Seharusnya dibagi 4 menjadi 2%','Tidak ada','Seharusnya dikali 4'],b:'Seharusnya dibagi 4 menjadi 2%',p:'Suku bunga nominal harus dibagi dulu.'}]},
  {nom:6,x:3,t:'Bunga nominal 6% per tahun. Geser sampai bunga dihitung bulanan.',st:[
    {t:'Bunga per bulan = 6% : 12 = ?',o:['0,5%','6%','1%'],b:'0,5%',p:'6 : 12 = 0,5.'},
    {t:'Suku bunga efektif tahunan?',o:['6,17%','6%','7%'],b:'6,17%',p:'Sedikit di atas nominal.'}]},
  {nom:12,x:4,t:'Bunga nominal 12% per tahun. Geser sampai bunga dihitung HARIAN.',st:[
    {t:'Dari bulanan (Rp1.126.825) ke harian (sekitar Rp1.127.475), jumlah akhir...',o:['hanya naik sedikit','naik dua atau tiga kali lipat','turun'],b:'hanya naik sedikit',p:'Kenaikannya hanya sekitar Rp650.'},
    {t:'Makin sering bunga digabung, jumlah akhir...',o:['makin besar, kenaikannya makin kecil','tetap sama','makin kecil'],b:'makin besar, kenaikannya makin kecil',p:'Tetapi tidak berlipat-lipat.'},
    {t:'Bagi PEMINJAM, compounding yang lebih sering...',o:['merugikan, bunga yang dibayar lebih besar','menguntungkan','tidak berpengaruh'],b:'merugikan, bunga yang dibayar lebih besar',p:'Untung bagi penabung, rugi bagi peminjam.'}]}
];
var r3=0,sdh3=false;
function mulaiS3(){r3=0;ronde3()}
function gambar3(i){
  var d=R3[r3],m=M3[i],rp1=d.nom/m,ef=(Math.pow(1+d.nom/100/m,m)-1)*100,A=1000000*Math.pow(1+d.nom/100/m,m);
  gambarDi('s3alat',{k:'diagram',d:M3.slice(0,i+1).map(function(mm,j){return {l:N3[j],v:Math.round((Math.pow(1+d.nom/100/mm,mm)-1)*10000)/100}}),lo:d.nom-2,hi:Math.ceil(d.nom*1.2),langkah:1,anim:false,judul:'Suku bunga efektif (%)',nilai:true});
  barisTeks('s3tampil',['Bunga dihitung '+N3[i]+' ('+m+' kali setahun): per periode '+fm(rp1)+'%','Efektif '+fm(Math.round(ef*100)/100)+'% | Rp1.000.000 jadi '+rp(A)]);
}
function ronde3(){
  var d=R3[r3],sl=$('s3geser');titik('s3dots',R3.length,r3);sdh3=false;
  sl.min='0';sl.max='4';sl.step='1';sl.value='0';sl.disabled=false;
  $('s3say').textContent=d.t;setKata(d.t);
  gambar3(0);
  $('s3next').disabled=true;clear($('s3aksi'));$('s3tanya').textContent='';msg('s3msg','','Geser seberapa sering bunga dihitung dalam setahun.');
}
$('s3geser').oninput=function(){
  if(sdh3)return;var d=R3[r3],v=+$('s3geser').value;gambar3(v);
  if(v===d.x){
    sdh3=true;$('s3geser').disabled=true;
    msg('s3msg','good','Bunga per periode = nominal : banyak periode setahun.');
    later(function(){ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false})},900);
  }else msg('s3msg','','Geser ke '+N3[d.x]+'.');
};
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: anuitas ---- */
var ANU={P:10000000,r:10,n:3};
ANU.a=Math.round(ANU.P*(ANU.r/100)/(1-Math.pow(1+ANU.r/100,-ANU.n)));
function barisAnu(){
  var s=ANU.P,B=[],i;
  for(i=1;i<=ANU.n;i++){var b=Math.round(s*ANU.r/100),p=ANU.a-b;s-=p;B.push({b:b,p:p,s:Math.max(0,s)})}
  B[ANU.n-1].s=0;return B;
}
var R4=[
  {sl:true,t:'Pinjaman Rp10.000.000, bunga 10% per tahun, 3 tahun. Geser sampai angsuran ke-3.',st:[
    {t:'Bunga angsuran PERTAMA = 10% x 10.000.000 = ?',o:['Rp1.000.000','Rp4.021.148','Rp3.021.148'],b:'Rp1.000.000',p:'Bunga dihitung dari sisa pokok.'},
    {t:'Bagian angsuran pertama yang mengurangi pokok = 4.021.148 - 1.000.000 = ?',o:['Rp3.021.148','Rp1.000.000','Rp4.021.148'],b:'Rp3.021.148',p:'Angsuran = bunga + pengurang pokok.'},
    {t:'Dari angsuran ke angsuran, bagian bunganya...',o:['makin kecil, karena sisa pokok makin kecil','makin besar','tetap'],b:'makin kecil, karena sisa pokok makin kecil',p:'Bunga angsuran pertama selalu paling besar.'},
    {t:'Total bayar 3 x 4.021.148 = Rp12.063.444. Total bunganya?',o:['Rp2.063.444','Rp12.063.444','Rp4.021.148'],b:'Rp2.063.444',p:'Total bayar dikurangi pokok.'}]},
  {say:'Sepeda dicicil Rp150.000 per bulan selama 8 bulan.',st:[
    {t:'Total uang yang dibayarkan?',o:['Rp1.200.000','Rp150.000','Rp1.050.000'],b:'Rp1.200.000',p:'8 x 150.000.'}]},
  {say:'Total angsuran yang sudah dibayar Rp2.400.000, pokok pinjaman semula Rp2.000.000.',st:[
    {t:'Total bunga yang dibayarkan?',o:['Rp400.000','Rp2.400.000','Rp4.400.000'],b:'Rp400.000',p:'Total angsuran dikurangi pokok.'},
    {t:'Pokok pinjaman berbeda dari total pembayaran. Yang benar?',o:['Pokok adalah uang yang dipinjam di awal; total pembayaran mencakup pokok ditambah semua bunga','Keduanya sama','Pokok adalah semua bunga'],b:'Pokok adalah uang yang dipinjam di awal; total pembayaran mencakup pokok ditambah semua bunga',p:'Karena ada bunga, total pembayaran lebih besar.'}]},
  {say:'Pinjaman yang sama (Rp10.000.000, bunga 10%) diperpanjang menjadi 6 tahun. Angsuran menjadi Rp2.296.074 per tahun.',st:[
    {t:'Total pembayaran 6 x 2.296.074 = ?',o:['Rp13.776.444','Rp12.063.444','Rp2.296.074'],b:'Rp13.776.444',p:'Lebih besar dari tenor 3 tahun.'},
    {t:'Tenor lebih panjang membuat...',o:['angsuran lebih kecil, total bunga lebih besar','angsuran lebih kecil, total bunga lebih kecil','tidak ada perubahan'],b:'angsuran lebih kecil, total bunga lebih besar',p:'Bunga dihitung lebih lama.'}]},
  {say:'Anuitas.',st:[
    {t:'Anuitas adalah...',o:['angsuran tetap tiap periode yang berisi bunga dan pengurang pokok','pembayaran bunga saja tiap periode','pembayaran pokok saja tiap periode'],b:'angsuran tetap tiap periode yang berisi bunga dan pengurang pokok',p:'Jumlahnya sama, komposisinya berubah.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(t){
  var B=barisAnu(),i,mx=B[0].b;
  gambarDi('s4alat',{k:'tabel',baris:[['Thn','Bunga','Pokok','Sisa']].concat(B.slice(0,t).map(function(x,j){return [String(j+1),rb(Math.round(x.b/1000)),rb(Math.round(x.p/1000)),rb(Math.round(x.s/1000))]}))});
  barisTeks('s4tampil',['Angsuran tetap tiap tahun: '+rp(ANU.a)+' (tabel dalam ribu rupiah)',t>0?'Tahun ke-'+t+': bunga '+rp(B[t-1].b)+', pengurang pokok '+rp(B[t-1].p):'']);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='1';sl.max='3';sl.step='1';sl.value='1';sl.disabled=false;
    $('s4say').textContent=d.t;setKata(d.t);gambar4(1);
    msg('s4msg','','Geser angsuran dan lihat bunga serta pokoknya.');
  }else{
    sl.style.display='none';
    $('s4say').textContent='Anuitas.';setKata(d.say);
    clear($('s4alat'));barisTeks('s4tampil',[d.say]);msg('s4msg','','Total bunga = total pembayaran dikurangi pokok pinjaman.');
    ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
  }
}
$('s4geser').oninput=function(){
  if(sdh4)return;var v=+$('s4geser').value;gambar4(v);
  if(v===3){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Angsuran tetap, tetapi bagian bunganya makin kecil.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',R4[r4].st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser terus sampai angsuran ke-3.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim ---- */
var R5=[
  {say:'Eko: "Bunga tunggal dan bunga majemuk sama saja, hasil akhirnya pasti sama."',st:[
    {t:'Pernyataan Eko...',o:['Salah; untuk lebih dari satu periode, majemuk lebih besar','Benar'],b:'Salah; untuk lebih dari satu periode, majemuk lebih besar',p:'Majemuk menghitung bunga atas bunga.'}]},
  {say:'Dedi: "Kalau bunga majemuk dinaikkan dua kali lipat, jumlah akhir tabungan juga dua kali lipat."',st:[
    {t:'Klaim Dedi...',o:['Salah; r ada di dalam (1 + r) yang dipangkatkan n','Benar'],b:'Salah; r ada di dalam (1 + r) yang dipangkatkan n',p:'Hubungannya tidak linear.'}]},
  {say:'Budi: "Bunga 12% per tahun dihitung bulanan, jadi r = 12% = 0,12 dan n = banyak bulan."',st:[
    {t:'Kekeliruan Budi?',o:['r seharusnya 12% : 12 = 1% per bulan','Tidak ada','n seharusnya 12 tahun'],b:'r seharusnya 12% : 12 = 1% per bulan',p:'r dan n harus memakai satuan periode yang sama.'}]},
  {say:'Rian: "Investasi bunga majemuk PASTI lebih menguntungkan daripada bunga tunggal, berapa pun lama waktunya."',st:[
    {t:'Penilaian?',o:['Tidak sepenuhnya; pada satu periode keduanya sama, majemuk unggul bila lebih dari satu periode','Sepenuhnya benar'],b:'Tidak sepenuhnya; pada satu periode keduanya sama, majemuk unggul bila lebih dari satu periode',p:'Pada n = 1: P(1 + r) sama dengan P + Pr.'}]},
  {say:'Made: "Menggandakan tenor pinjaman anuitas selalu menggandakan total bunga." Pinjaman Rp6.000.000, 10%: bunga tenor 2 tahun Rp914.286, tenor 4 tahun Rp1.571.299.',g:{k:'tabel',baris:[['Tenor','Total bunga'],['2 tahun','914.286'],['4 tahun','1.571.299']]},st:[
    {t:'Klaim Made...',o:['Salah; total bunga tidak tepat dua kali lipat','Benar'],b:'Salah; total bunga tidak tepat dua kali lipat',p:'Sisa pokok menurun, jadi bunga tidak berlipat sebanding.'}]},
  {say:'Sinta: "Compounding lebih sering selalu menguntungkan PEMINJAM, sama seperti penabung."',st:[
    {t:'Klaim Sinta...',o:['Salah; bagi peminjam justru merugikan karena bunga yang dibayar lebih besar','Benar'],b:'Salah; bagi peminjam justru merugikan karena bunga yang dibayar lebih besar',p:'Sisi penabung dan peminjam berlawanan.'}]},
  {say:'Rancang: bunga nominal 12% per tahun, agar bunga PER PERIODE tepat 3%.',st:[
    {t:'Berapa kali bunga dihitung per tahun (m)?',o:['4','3','12'],b:'4',p:'12% : 4 = 3%.'}]},
  {say:'Pada anuitas biasa, apakah komponen bunga angsuran PERTAMA lebih besar dari angsuran TERAKHIR?',st:[
    {t:'Jawabannya...',o:['Ya, karena sisa pokok di awal paling besar','Tidak','Sama besar'],b:'Ya, karena sisa pokok di awal paling besar',p:'Bunga dihitung dari sisa pokok.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Nilai klaimnya.';setKata(d.say);
  if(d.g)gambarDi('s5alat',d.g);else clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Uji klaim dengan rumus dan hitungan.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Bunga majemuk berbunga lagi; anuitas bunganya makin kecil.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-01'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  var w=$('introGambar');w.style.flexDirection='column';w.style.alignItems='center';w.style.gap='8px';w.appendChild(GBR.diagram({d:[{l:'Tunggal',v:600,w:'biru'},{l:'Majemuk',v:772,w:'merah'}],lo:0,hi:800,langkah:200,anim:false,judul:'Bunga 6 tahun (ribu rupiah)',nilai:true}));
})();

/* ---- bonus: geser tahun bebas ---- */
function mulaiBonus(){$('bA').value='5';gambarBonus()}
function gambarBonus(){
  var t=+$('bA').value,P=1000000,r=10;
  $('bNA').textContent='Tahun ke-'+t;
  gambarDi('bGambar',{k:'diagram',d:[{l:'Tunggal',v:Math.round((tunggalA(P,r,t)-P)/1000),w:'biru'},{l:'Majemuk',v:Math.round((majemukA(P,r,t)-P)/1000),w:'merah'}],lo:0,hi:skala((majemukA(P,r,10)-P)/1000).hi,langkah:skala((majemukA(P,r,10)-P)/1000).langkah,anim:false,judul:'Bunga Rp1.000.000, 10% (ribu rupiah)',nilai:true});
  barisTeks('bTanda',['Tunggal '+rp(tunggalA(P,r,t))+' | majemuk '+rp(majemukA(P,r,t))]);
  msg('bmsg','good','Makin lama, selisih bunga majemuk makin jauh.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF01 = rakit(DASAR, { kode: 'EF-01', data: DATA_EF01 })
