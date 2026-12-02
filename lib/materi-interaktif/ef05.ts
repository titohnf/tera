import { rakit } from './bersama'
import { DATA_EF05 } from './latihan/ef05'

/**
 * Materi interaktif EF-05 "Himpunan Bilangan" (asli, cacah, bulat, rasional,
 * irasional, real; irisan dan gabungan; sifat operasi rasional dan
 * irasional). Satu halaman HTML mandiri, ditampilkan lewat iframe sandbox
 * di `/mandiri/materi` dan sebagai langkah Belajar di topik Misi EF-05.
 *
 * Lima stasiun praktik: 1) geser himpunan yang menyala pada diagram bersarang
 * (renderer `himpbil`), 2) irisan dan gabungan pada diagram Venn (renderer
 * `venn`), 3) irisan dan gabungan himpunan bilangan, 4) operasi rasional dan
 * irasional, 5) menilai klaim. Bonus: geser himpunan bebas. Lalu tiga
 * stasiun mesin latihan (`bersama.ts`), bahannya di `latihan/ef05.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Himpunan Bilangan</title>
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
      <h1>Himpunan Bilangan</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo kenali keluarga bilangan!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Isi keluarga bilangan.</p>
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
    <p class="say" id="s2say">Irisan dan gabungan.</p>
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
    <p class="say" id="s3say">Irisan dan gabungan bilangan.</p>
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
    <p class="say" id="s4say">Operasi rasional dan irasional.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: nyalakan himpunan bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: nyalakan himpunan sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="5" step="1" value="3" aria-label="Himpunan">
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
  if(id==='intro')setKata('Ayo belajar himpunan bilangan!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar himpunan bilangan!');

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

/* ---- stasiun 1: tangga himpunan bilangan ---- */
var HB=['asli','cacah','bulat','rasional','irasional','real'];
var HBN={asli:'Asli',cacah:'Cacah',bulat:'Bulat',rasional:'Rasional',irasional:'Irasional',real:'Real'};
var HBD={
  asli:'bilangan asli: {1, 2, 3, ...}, tanpa 0',
  cacah:'bilangan cacah: {0, 1, 2, 3, ...}, termasuk 0',
  bulat:'bilangan bulat: {..., -2, -1, 0, 1, 2, ...}',
  rasional:'bilangan rasional: dapat ditulis a/b dengan a, b bulat dan b tidak 0',
  irasional:'bilangan irasional: tidak dapat ditulis a/b, desimal tak berhenti dan tak berulang',
  real:'bilangan real: gabungan rasional dan irasional'
};
var R1=[
  {x:1,t:'Geser sampai himpunan Cacah menyala.',pts:[{l:'5',h:'asli'},{l:'0',h:'cacah'},{l:'-8',h:'bulat'},{l:'3/4',h:'rasional'},{l:'√12',h:'irasional'}],st:[
    {t:'Bilangan manakah yang termasuk cacah tetapi BUKAN asli?',o:['0','-3','1/2'],b:'0',p:'Cacah dimulai dari 0, asli dimulai dari 1.'},
    {t:'Andi: "0 termasuk bilangan asli." Penilaian?',o:['Salah; 0 termasuk cacah, bukan asli','Benar'],b:'Salah; 0 termasuk cacah, bukan asli',p:'Asli: {1, 2, 3, ...}.'}]},
  {x:2,t:'Geser sampai himpunan Bulat menyala.',pts:[{l:'5',h:'asli'},{l:'0',h:'cacah'},{l:'-8',h:'bulat'},{l:'-5',h:'bulat'},{l:'2/5',h:'rasional'}],st:[
    {t:'Gita: "-8 bukan bilangan bulat karena bulat berarti positif utuh." Penilaian?',o:['Salah; bulat mencakup negatif, nol, dan positif','Benar'],b:'Salah; bulat mencakup negatif, nol, dan positif',p:'-8 adalah bilangan bulat.'},
    {t:'Bilangan yang rasional tetapi BUKAN bulat?',o:['2/5','-3','0'],b:'2/5',p:'Pecahan yang tidak bisa disederhanakan menjadi bulat.'}]},
  {x:3,t:'Geser sampai himpunan Rasional menyala.',pts:[{l:'7',h:'asli'},{l:'-3',h:'bulat'},{l:'0,4545..',h:'rasional'},{l:'3/4',h:'rasional'},{l:'√2',h:'irasional'}],st:[
    {t:'0,454545... (pola 45 berulang) adalah bilangan...',o:['rasional','irasional'],b:'rasional',p:'Desimal berulang dapat ditulis sebagai pecahan.'},
    {t:'Citra: "0,3333... irasional karena tidak berhenti." Penilaian?',o:['Salah; 0,333... = 1/3, rasional','Benar'],b:'Salah; 0,333... = 1/3, rasional',p:'Yang irasional: tak berhenti DAN tak berulang.'},
    {t:'Bilangan yang rasional: akar 64 atau akar 7?',o:['akar 64 = 8','akar 7','keduanya'],b:'akar 64 = 8',p:'64 kuadrat sempurna.'}]},
  {x:4,t:'Geser sampai himpunan Irasional menyala.',pts:[{l:'√11',h:'irasional'},{l:'√7',h:'irasional'},{l:'10',h:'asli'},{l:'-4',h:'bulat'},{l:'3/5',h:'rasional'}],st:[
    {t:'Dedi: "akar 9 irasional karena semua akar kuadrat irasional." Penilaian?',o:['Salah; akar 9 = 3, bilangan bulat','Benar'],b:'Salah; akar 9 = 3, bilangan bulat',p:'Akar dari kuadrat sempurna rasional.'},
    {t:'Joko: "akar 100 irasional karena ada tanda akar." Penilaian?',o:['Salah; akar 100 = 10','Benar'],b:'Salah; akar 100 = 10',p:'Tanda akar tidak otomatis irasional.'},
    {t:'Hadi: "akar 50 pasti rasional karena 50 bulat." Penilaian?',o:['Salah; 50 bukan kuadrat sempurna, jadi irasional','Benar'],b:'Salah; 50 bukan kuadrat sempurna, jadi irasional',p:'Akar 50 sekitar 7,07..., tak berulang.'}]},
  {x:5,t:'Geser sampai himpunan Real menyala.',pts:[{l:'4',h:'asli'},{l:'0',h:'cacah'},{l:'-7',h:'bulat'},{l:'1/2',h:'rasional'},{l:'√5',h:'irasional'}],st:[
    {t:'Himpunan real adalah...',o:['gabungan himpunan rasional dan irasional','irisan rasional dan irasional','himpunan bulat saja'],b:'gabungan himpunan rasional dan irasional',p:'Tepat keduanya, tidak kurang, tidak lebih.'},
    {t:'Fajar: "1/2 bukan bilangan real karena real hanya bulat." Penilaian?',o:['Salah; 1/2 rasional sehingga real','Benar'],b:'Salah; 1/2 rasional sehingga real',p:'Semua rasional adalah real.'},
    {t:'Indra: "Bulat bukan bagian dari real karena real sangat luas." Penilaian?',o:['Salah; bulat justru himpunan bagian dari real','Benar'],b:'Salah; bulat justru himpunan bagian dari real',p:'Asli ⊂ Cacah ⊂ Bulat ⊂ Rasional ⊂ Real.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(i){
  var d=R1[r1];
  gambarDi('s1alat',{k:'himpbil',titik:d.pts,sorot:[HB[i]]});
  barisTeks('s1tampil',['Menyala: '+HBN[HB[i]],HBD[HB[i]]]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='5';sl.step='1';sl.value=String(d.x===0?1:0);sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(d.x===0?1:0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser himpunan: Asli, Cacah, Bulat, Rasional, Irasional, Real.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.x){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Setiap himpunan bagian ikut menyala di dalam himpunan yang lebih besar.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser ke '+HBN[HB[d.x]]+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: irisan dan gabungan ---- */
var R2=[
  {a:[2,4,6,8,10],b:[4,8,12,16],nm:['M','N'],x:1,t:'M = {2, 4, 6, 8, 10} dan N = {4, 8, 12, 16}. Geser sampai irisan menyala.',st:[
    {t:'Irisan M dan N berisi...',o:['anggota yang dimiliki BERSAMA','semua anggota kedua himpunan','anggota M saja'],b:'anggota yang dimiliki BERSAMA',p:'Bagian yang tumpang tindih.'},
    {t:'M irisan N = ?',o:['{4, 8}','{2, 4, 6, 8, 10, 12, 16}','{12, 16}'],b:'{4, 8}',p:'Hanya 4 dan 8 ada di keduanya.'}]},
  {a:[2,4,6,8,10],b:[4,8,12,16],nm:['M','N'],x:2,t:'Masih M dan N. Geser sampai gabungan menyala.',st:[
    {t:'Gabungan dua himpunan berisi...',o:['semua anggota kedua himpunan, tanpa duplikat','hanya anggota bersama','anggota yang tidak sama'],b:'semua anggota kedua himpunan, tanpa duplikat',p:'4 dan 8 ditulis satu kali.'},
    {t:'M gabungan N = ?',o:['{2, 4, 6, 8, 10, 12, 16}','{4, 8}','{2, 4, 6, 8, 10, 4, 8, 12, 16}'],b:'{2, 4, 6, 8, 10, 12, 16}',p:'Tujuh anggota.'}]},
  {a:[1,2,3,4,5],b:[3,4,5,6,7],nm:['P','Q'],x:1,t:'P = {1, ..., 5} dan Q = {3, ..., 7}. Geser sampai irisan menyala.',st:[
    {t:'P irisan Q = ?',o:['{3, 4, 5}','{1, 2, 6, 7}','{1, 2, 3, 4, 5, 6, 7}'],b:'{3, 4, 5}',p:'Ada di P dan Q.'}]},
  {a:[1,2,3,4,5],b:[3,4,5,6,7],nm:['P','Q'],x:2,t:'Masih P dan Q. Geser sampai gabungan menyala.',st:[
    {t:'P gabungan Q = ?',o:['{1, 2, 3, 4, 5, 6, 7}','{3, 4, 5}','{1, 2, 6, 7}'],b:'{1, 2, 3, 4, 5, 6, 7}',p:'Semua anggota tanpa duplikat.'}]},
  {a:[2,4,6,8],b:[1,3,5,7],nm:['R','S'],x:1,t:'R = {2, 4, 6, 8} dan S = {1, 3, 5, 7}. Geser sampai irisan menyala.',st:[
    {t:'R irisan S = ?',o:['himpunan kosong','{1, 2, 3, 4, 5, 6, 7, 8}','{2, 4}'],b:'himpunan kosong',p:'Tidak ada anggota bersama.'}]},
  {a:[1,2,3,4,5],b:[2,4,6,8,10],nm:['U','V'],x:1,t:'U = bilangan asli kurang dari 6, V = bilangan genap 1 sampai 10. Geser ke irisan.',st:[
    {t:'U irisan V = ?',o:['{2, 4}','{1, 2, 3, 4, 5}','{2, 4, 6, 8, 10}'],b:'{2, 4}',p:'Genap yang kurang dari 6.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
var MD2=[null,'irisan','gabungan'];
function gambar2(m){
  var d=R2[r2];
  gambarDi('s2alat',{k:'venn',a:d.a,b:d.b,nama:d.nm,sorot:MD2[m]||undefined});
  barisTeks('s2tampil',[m===0?'Dua himpunan '+d.nm[0]+' dan '+d.nm[1]+'.':(m===1?'Irisan: anggota bersama.':'Gabungan: semua anggota.')]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
  $('s2say').textContent=d.t;setKata(d.t);
  gambar2(0);
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';msg('s2msg','','Geser: 0 biasa, 1 irisan, 2 gabungan.');
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===d.x){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good',v===1?'Irisan: hanya anggota yang dimiliki bersama.':'Gabungan: semua anggota kedua himpunan.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser ke '+(d.x===1?'irisan':'gabungan')+'.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: irisan dan gabungan himpunan bilangan ---- */
var R3=[
  {say:'A = himpunan bilangan asli dan B = himpunan bilangan bulat. Karena A bagian dari B, tentukan A irisan B.',g:{k:'himpbil',sorot:['asli']},st:[
    {t:'A irisan B = ?',o:['A, yaitu himpunan asli','himpunan kosong','B'],b:'A, yaitu himpunan asli',p:'Himpunan bagian selalu menjadi irisannya dengan himpunan yang lebih besar.'}]},
  {say:'Irisan himpunan rasional dan himpunan irasional.',g:{k:'himpbil',sorot:['irasional']},st:[
    {t:'Irisannya?',o:['himpunan kosong','himpunan real','himpunan rasional'],b:'himpunan kosong',p:'Tidak ada bilangan yang rasional sekaligus irasional.'},
    {t:'Gabungan rasional dan irasional menghasilkan...',o:['tepat himpunan real','himpunan kosong','himpunan bulat'],b:'tepat himpunan real',p:'Real didefinisikan sebagai gabungan keduanya.'}]},
  {say:'Irisan himpunan cacah dan himpunan irasional.',g:{k:'himpbil',sorot:['cacah']},st:[
    {t:'Irisannya?',o:['himpunan kosong','himpunan cacah','{0}'],b:'himpunan kosong',p:'Cacah termasuk rasional, irasional tidak berbagi anggota dengannya.'}]},
  {say:'Rasional irisan Real.',g:{k:'himpbil',sorot:['rasional']},st:[
    {t:'Irisannya?',o:['rasional, karena rasional bagian dari real','himpunan kosong','irasional'],b:'rasional, karena rasional bagian dari real',p:'Klaim "kosong" hanya benar untuk rasional dan irasional.'}]},
  {say:'Rancang Q sehingga Q gabungan Bulat = Rasional.',g:{k:'himpbil',sorot:['rasional']},st:[
    {t:'Bentuk anggota Q yang paling sederhana?',o:['pecahan non-bulat, mis. 1/2','bilangan irasional','bilangan negatif'],b:'pecahan non-bulat, mis. 1/2',p:'Bulat ditambah pecahan non-bulat menjadi rasional.'}]},
  {say:'Bilangan yang TERMASUK cacah tetapi BUKAN asli.',g:{k:'himpbil',sorot:['cacah']},st:[
    {t:'Bilangannya?',o:['0','1','-1'],b:'0',p:'Cacah menambahkan 0 pada asli.'},
    {t:'Rancang bilangan rasional yang BUKAN bulat.',o:['1/2','-3','0'],b:'1/2',p:'Pecahan sederhana yang bukan bulat.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Irisan dan gabungan bilangan.';setKata(d.say);
  if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Rasional dan irasional saling lepas; gabungannya real.');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: operasi rasional dan irasional ---- */
var R4=[
  {say:'Jumlah SATU bilangan rasional dan SATU bilangan irasional.',st:[
    {t:'Hasilnya selalu...',o:['irasional','rasional','bisa keduanya'],b:'irasional',p:'Misalnya 2 + akar 3 tetap irasional.'}]},
  {say:'x = 4 - akar 5 dan y = akar 5, keduanya irasional.',st:[
    {t:'x + y = ?',o:['4, yaitu rasional','akar 5','irasional'],b:'4, yaitu rasional',p:'Akar 5 saling menghapus.'},
    {t:'Jumlah dua irasional selalu irasional. Tepatkah?',o:['Tidak; bisa rasional, seperti 4','Tepat'],b:'Tidak; bisa rasional, seperti 4',p:'Contoh penyangkal sudah ditemukan.'}]},
  {say:'Hasil kali bilangan rasional TAK-NOL dengan bilangan irasional.',st:[
    {t:'Hasilnya selalu...',o:['irasional','rasional','nol'],b:'irasional',p:'Contoh 3 x akar 2 = 3 akar 2.'},
    {t:'Pengecualian: rasional NOL dikali irasional apa pun hasilnya...',o:['0, rasional','irasional','tak terdefinisi'],b:'0, rasional',p:'Nol dikali apa pun nol.'}]},
  {say:'akar 3 dikali akar 27.',st:[
    {t:'akar 3 x akar 27 = akar (3 x 27) = akar ... = ?',o:['akar 81 = 9','akar 30','akar 24'],b:'akar 81 = 9',p:'Hasilnya bilangan rasional.'},
    {t:'Hasil kali dua irasional selalu irasional. Tepatkah?',o:['Tidak; akar 3 x akar 27 = 9','Tepat'],b:'Tidak; akar 3 x akar 27 = 9',p:'Bisa menjadi rasional.'}]},
  {say:'Rancang dua irasional berbentuk akar dengan hasil kali rasional (bukan akar 2 dan akar 8).',st:[
    {t:'Pasangan yang valid?',o:['akar 5 dan akar 20','akar 2 dan akar 3','akar 7 dan akar 11'],b:'akar 5 dan akar 20',p:'Akar 100 = 10.'}]},
  {say:'Rasional dikurangi irasional.',st:[
    {t:'5 - akar 2 selalu...',o:['irasional','rasional','bulat'],b:'irasional',p:'Sama seperti jumlah rasional dan irasional.'}]}
];
var r4=0;
function mulaiS4(){r4=0;ronde4()}
function ronde4(){
  var d=R4[r4];titik('s4dots',R4.length,r4);
  $('s4geser').style.display='none';
  $('s4say').textContent='Operasi rasional dan irasional.';setKata(d.say);
  clear($('s4alat'));
  barisTeks('s4tampil',[d.say]);
  $('s4next').disabled=true;clear($('s4aksi'));msg('s4msg','','Hasil operasi bisa keluar dari kelompok asalnya.');
  ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
}
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim ---- */
var R5=[
  {say:'Himpunan T = {akar 4, akar 9, akar 2, akar 25}.',st:[
    {t:'Banyak anggota T yang rasional?',o:['3','4','1'],b:'3',p:'Akar 4, akar 9, dan akar 25 rasional; akar 2 irasional.'}]},
  {say:'Eka: "Himpunan irasional adalah bagian dari himpunan rasional, karena sama-sama bilangan."',st:[
    {t:'Penilaian?',o:['Salah; irasional dan rasional saling lepas','Benar'],b:'Salah; irasional dan rasional saling lepas',p:'Tidak ada anggota bersama.'}]},
  {say:'Hierarki: Asli, Cacah, Bulat, Rasional, dan Real.',g:{k:'himpbil'},st:[
    {t:'Urutan himpunan bagiannya?',o:['Asli di dalam Cacah di dalam Bulat di dalam Rasional di dalam Real','Real di dalam Asli','Rasional di dalam Bulat'],b:'Asli di dalam Cacah di dalam Bulat di dalam Rasional di dalam Real',p:'Setiap himpunan menjadi bagian dari yang lebih besar.'}]},
  {say:'Rancang SATU bilangan irasional x sehingga x + (10 - x) = 10 dengan x berbentuk akar.',st:[
    {t:'Contoh x yang valid?',o:['akar 7, sebab 10 - akar 7 juga irasional dan jumlahnya 10','akar 9','10'],b:'akar 7, sebab 10 - akar 7 juga irasional dan jumlahnya 10',p:'Dua irasional berjumlah rasional.'}]},
  {say:'Rasional dikali irasional (tak nol) selalu irasional.',st:[
    {t:'Contoh x irasional agar 3x tetap irasional?',o:['akar 2','akar 4','0'],b:'akar 2',p:'3 akar 2 irasional.'}]},
  {say:'Rancang dua himpunan E dan F sehingga E gabungan F = tepat himpunan real.',st:[
    {t:'Pasangan yang cocok?',o:['rasional dan irasional','bulat dan cacah','asli dan bulat'],b:'rasional dan irasional',p:'Gabungannya tepat real.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Nilai klaimnya.';setKata(d.say);
  if(d.g)gambarDi('s5alat',d.g);else clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Uji klaim dengan contoh.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Setiap himpunan bagian ikut tercakup dalam himpunan yang lebih besar.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-05'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'himpbil',titik:[{l:'5',h:'asli'},{l:'0',h:'cacah'},{l:'-7',h:'bulat'},{l:'1/2',h:'rasional'},{l:'\u221a5',h:'irasional'}],sorot:['rasional']});
})();

/* ---- bonus: nyalakan himpunan bebas ---- */
function mulaiBonus(){$('bA').value='3';gambarBonus()}
function gambarBonus(){
  var i=+$('bA').value;
  $('bNA').textContent='Himpunan: '+HBN[HB[i]];
  gambarDi('bGambar',{k:'himpbil',titik:[{l:'5',h:'asli'},{l:'0',h:'cacah'},{l:'-7',h:'bulat'},{l:'1/2',h:'rasional'},{l:'\u221a5',h:'irasional'}],sorot:[HB[i]]});
  barisTeks('bTanda',[HBD[HB[i]]]);
  msg('bmsg','good','Himpunan bagian ikut menyala di dalam himpunan yang lebih besar.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF05 = rakit(DASAR, { kode: 'EF-05', data: DATA_EF05 })
