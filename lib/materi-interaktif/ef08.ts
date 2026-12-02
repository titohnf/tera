import { rakit } from './bersama'
import { DATA_EF08 } from './latihan/ef08'

/**
 * Materi interaktif EF-08 "Barisan dan Deret Aritmatika" (suku ke-n, beda
 * dari dua suku, jumlah n suku, Un = Sn - S(n - 1), sisipan, suku tengah,
 * pasangan simetris, transformasi barisan, soal cerita). Satu halaman HTML
 * mandiri, ditampilkan lewat iframe sandbox di `/mandiri/materi` dan
 * sebagai langkah Belajar di topik Misi EF-08.
 *
 * Lima stasiun praktik (renderer `barisanar`): 1) geser n dan lihat suku
 * ke-n, 2) jumlah Sn dan Un dari Sn, 3) sisipan, suku tengah, dan beda dari
 * dua suku, 4) pasangan simetris dan transformasi barisan, 5) soal cerita dan
 * merancang. Bonus: geser n bebas. Lalu tiga stasiun mesin latihan
 * (`bersama.ts`), bahannya di `latihan/ef08.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Barisan dan Deret Aritmatika</title>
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
      <h1>Barisan dan Deret Aritmatika</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo susun barisan bilangan!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser banyak suku.</p>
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
    <p class="say" id="s2say">Jumlah n suku.</p>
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
    <p class="say" id="s3say">Sisipan dan suku tengah.</p>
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
    <p class="say" id="s4say">Pasangan simetris dan transformasi.</p>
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
    <p class="say" id="s5say">Soal cerita dan merancang.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: geser banyak suku bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser banyak suku sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="2" max="12" step="1" value="5" aria-label="Banyak suku">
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
  if(id==='intro')setKata('Ayo belajar barisan dan deret aritmatika!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar barisan dan deret aritmatika!');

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

/* ---- alat bantu barisan ---- */
function unAr(a,b,n){return a+(n-1)*b}
function snAr(a,b,n){return n*(2*a+(n-1)*b)/2}

/* ---- stasiun 1: suku ke-n dan beda ---- */
var R1=[
  {a:3,b:4,T:8,t:'Barisan 3, 7, 11, 15, ... Geser sampai suku ke-8.',st:[
    {t:'Rumus suku ke-n: Un = a + ... x b. Isinya?',o:['(n - 1)','n','(n + 1)'],b:'(n - 1)',p:'Suku pertama sudah a, jadi tambahkan beda (n - 1) kali.'},
    {t:'U8 = 3 + 7 x 4 = ?',o:['31','28','136'],b:'31',p:'Bayu salah memakai rumus Sn (jumlah) sehingga mendapat 136.'},
    {t:'Bayu memakai rumus Sn untuk mencari U8. Kekeliruannya?',o:['Sn adalah jumlah suku, bukan suku ke-n','Tidak ada kekeliruan','Seharusnya dikali 8'],b:'Sn adalah jumlah suku, bukan suku ke-n',p:'Un = a + (n - 1) b.'}]},
  {a:2,b:3,T:10,t:'Barisan 2, 5, 8, 11, ... Geser sampai suku ke-10.',st:[
    {t:'U10 = 2 + 9 x 3 = ?',o:['29','32','27'],b:'29',p:'Suku ke-10 pada gambar.'},
    {t:'U20 = 2 + 19 x 3 = ?',o:['59','62','60'],b:'59',p:'2 + 57.'}]},
  {a:6,b:5,T:9,t:'Barisan 6, 11, 16, 21, ... Geser sampai suku ke-9.',st:[
    {t:'U9 = 6 + 8 x 5 = ?',o:['46','234','51'],b:'46',p:'Gilang salah memakai rumus Sn dan mendapat 234.'},
    {t:'Un tidak dicari dengan rumus Sn. Rumus yang tepat?',o:['Un = a + (n - 1) b','Un = n/2 (2a + (n - 1) b)','Un = a x b'],b:'Un = a + (n - 1) b',p:'Sn untuk jumlah.'}]},
  {a:4,b:6,T:10,t:'Barisan 4, 10, 16, 22, ... Geser sampai suku ke-10.',st:[
    {t:'U10 = 4 + 9 x 6 = ?',o:['58','54','64'],b:'58',p:'4 + 54.'},
    {t:'U15 = 4 + 14 x 6 = ?',o:['88','94','84'],b:'88',p:'4 + 84.'}]},
  {a:5,b:5,T:8,t:'Barisan 5, 10, 15, ... Geser sampai suku ke-8.',st:[
    {t:'Beda dari U2 = 10 dan U8 = 40: (40 - 10) dibagi...',o:['(8 - 2) = 6, hasilnya 5','8, hasilnya 3,75','2, hasilnya 15'],b:'(8 - 2) = 6, hasilnya 5',p:'Bagi dengan selisih indeks.'},
    {t:'Joko mencari beda dari U3 = 15 dan U10 = 50 dengan (50 - 15) : 10 = 3,5. Kekeliruannya?',o:['Seharusnya dibagi selisih indeks 10 - 3 = 7, hasilnya 5','Tidak ada kekeliruan','Seharusnya dibagi 3'],b:'Seharusnya dibagi selisih indeks 10 - 3 = 7, hasilnya 5',p:'35 : 7 = 5.'},
    {t:'U3 = 11 dan U7 = 27. Beda?',o:['4','5','16'],b:'4',p:'(27 - 11) : (7 - 3) = 4.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(n){
  var d=R1[r1];
  gambarDi('s1alat',{k:'barisanar',a:d.a,b:d.b,n:n,sorot:[n]});
  barisTeks('s1tampil',['a = '+d.a+', b = '+d.b,'U'+n+' = '+d.a+' + '+(n-1)+' x '+d.b+' = '+unAr(d.a,d.b,n)]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='2';sl.max='10';sl.step='1';sl.value='2';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(2);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser n dan lihat suku terakhir yang bertanda merah.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===d.T){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Un = a + (n - 1) b.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai n = '+d.T+'.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: jumlah n suku dan hubungan dengan Un ---- */
var R2=[
  {sl:true,a:5,b:4,T:12,t:'Deret 5 + 9 + 13 + 17 + ... Geser sampai S12.',st:[
    {t:'Rumus jumlah n suku pertama?',o:['Sn = n/2 (2a + (n - 1) b)','Sn = a + (n - 1) b','Sn = n x a x b'],b:'Sn = n/2 (2a + (n - 1) b)',p:'Dasar: setengah n dikali (suku pertama + suku terakhir).'},
    {t:'S12 = 12/2 (2 x 5 + 11 x 4) = ?',o:['324','216','108'],b:'324',p:'6 x 54.'}]},
  {sl:true,a:3,b:4,T:10,t:'Deret 3 + 7 + 11 + 15 + ... Geser sampai S10.',st:[
    {t:'S10 = 10/2 (2 x 3 + 9 x 4) = ?',o:['210','105','420'],b:'210',p:'5 x 42.'},
    {t:'S15 untuk deret yang sama = 15/2 (2 x 3 + 14 x 4) = ?',o:['465','930','310'],b:'465',p:'7,5 x 62.'}]},
  {sl:true,a:2,b:7,T:5,t:'Deret 2 + 9 + 16 + 23 + 30. Geser sampai S5.',st:[
    {t:'Hubungan Un dengan Sn?',o:['Un = Sn - S(n - 1)','Un = Sn - S(n - 2)','Un = Sn + S(n - 1)'],b:'Un = Sn - S(n - 1)',p:'Selisih dua jumlah berurutan.'},
    {t:'Dodi mencari U5 dengan S5 - S3. Kekeliruannya?',o:['Seharusnya S5 - S4','Tidak ada kekeliruan','Seharusnya S5 + S4'],b:'Seharusnya S5 - S4',p:'S5 - S3 = U4 + U5.'},
    {t:'S5 = 80 dan S4 = 50. U5 = ?',o:['30','130','40'],b:'30',p:'80 - 50.'}]},
  {say:'S8 = 104 dan S7 = 84.',st:[
    {t:'U8 = S8 - S7 = ?',o:['20','188','104'],b:'20',p:'104 - 84.'}]},
  {say:'S6 = 72 dan S5 = 55. Hasna: "U7 = S7 - S5."',st:[
    {t:'U6 = S6 - S5 = ?',o:['17','127','72'],b:'17',p:'72 - 55.'},
    {t:'Hasna mencari U7 dengan S7 - S5. Kekeliruannya?',o:['Seharusnya S7 - S6','Tidak ada kekeliruan','Seharusnya S7 + S6'],b:'Seharusnya S7 - S6',p:'S7 - S5 = U6 + U7.'}]},
  {say:'S10 = 155 dan S9 = 126.',st:[
    {t:'U10 = ?',o:['29','281','155'],b:'29',p:'155 - 126.'}]}
];
var r2=0,sdh2=false;
function mulaiS2(){r2=0;ronde2()}
function gambar2(n){
  var d=R2[r2];
  gambarDi('s2alat',{k:'barisanar',a:d.a,b:d.b,n:n,nilai:n<=8});
  barisTeks('s2tampil',['S'+n+' = '+n+'/2 (2 x '+d.a+' + '+(n-1)+' x '+d.b+')','S'+n+' = '+snAr(d.a,d.b,n)]);
}
function ronde2(){
  var d=R2[r2],sl=$('s2geser');titik('s2dots',R2.length,r2);sdh2=false;
  $('s2next').disabled=true;clear($('s2aksi'));$('s2tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='2';sl.max='12';sl.step='1';sl.value='2';sl.disabled=false;
    $('s2say').textContent=d.t;setKata(d.t);gambar2(2);
    msg('s2msg','','Geser n dan lihat jumlahnya bertambah.');
  }else{
    sl.style.display='none';
    $('s2say').textContent='Un dari Sn.';setKata(d.say);
    clear($('s2alat'));barisTeks('s2tampil',[d.say]);msg('s2msg','','Un = Sn - S(n - 1).');
    ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
  }
}
$('s2geser').oninput=function(){
  if(sdh2)return;var d=R2[r2],v=+$('s2geser').value;gambar2(v);
  if(v===d.T){
    sdh2=true;$('s2geser').disabled=true;
    msg('s2msg','good','Sn adalah jumlah semua suku sampai suku ke-n.');
    later(function(){ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false})},900);
  }else msg('s2msg','','Geser terus sampai n = '+d.T+'.');
};
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: sisipan, suku tengah, dan beda dari dua suku ---- */
var R3=[
  {say:'Sisipkan 3 bilangan di antara 4 dan 24 sehingga membentuk barisan aritmatika.',g:{k:'barisanar',a:4,b:5,n:5,sorot:[1,5]},st:[
    {t:'Ada 3 bilangan disisipkan, jadi ada ... celah baru.',o:['4, yaitu k + 1','3, yaitu k','5'],b:'4, yaitu k + 1',p:'Banyak celah = k + 1.'},
    {t:'Beda baru b\' = (24 - 4) : (3 + 1) = ?',o:['5','6,67','4'],b:'5',p:'20 : 4.'}]},
  {say:'Sisipkan 2 bilangan di antara 8 dan 26.',st:[
    {t:'b\' = (26 - 8) : (2 + 1) = ?',o:['6','9','18'],b:'6',p:'Dibagi 3, bukan 2.'},
    {t:'Fajar menyisipkan 2 bilangan di antara 10 dan 22 lalu memakai (22 - 10) : 2 = 6. Kekeliruannya?',o:['Seharusnya dibagi 3 (k + 1), hasilnya 4','Tidak ada kekeliruan','Seharusnya dibagi 4'],b:'Seharusnya dibagi 3 (k + 1), hasilnya 4',p:'12 : 3 = 4.'}]},
  {say:'Sisipkan k bilangan di antara 10 dan 40 agar beda baru tepat 6.',st:[
    {t:'(40 - 10) : (k + 1) = 6. Maka k = ?',o:['4','5','6'],b:'4',p:'30 : 6 = 5 celah, jadi k = 4.'}]},
  {say:'Suku tengah barisan 9 suku: 3, 9, 15, ..., 51.',g:{k:'barisanar',a:3,b:6,n:9,tengah:true},st:[
    {t:'Suku tengah Ut = (U1 + Un) : 2 = (3 + 51) : 2 = ?',o:['27','54','25'],b:'27',p:'Suku ke-5.'},
    {t:'Suku tengah hanya ada bila banyak suku...',o:['ganjil','genap','kelipatan 3'],b:'ganjil',p:'Satu suku tepat di tengah.'}]},
  {say:'Suku tengah barisan 7 suku: 5, 9, 13, 17, 21, 25, 29.',g:{k:'barisanar',a:5,b:4,n:7,tengah:true},st:[
    {t:'Ut = (5 + 29) : 2 = ?',o:['17','34','13'],b:'17',p:'Suku ke-4.'}]},
  {say:'Eka: "Barisan 2, 9, 16, 23, 30, 37 (6 suku) punya suku tengah (16 + 23) : 2 = 19,5."',st:[
    {t:'Penilaian?',o:['Keliru; 6 suku tidak punya suku tengah (hanya ada dua suku di tengah)','Benar'],b:'Keliru; 6 suku tidak punya suku tengah (hanya ada dua suku di tengah)',p:'Suku tengah memerlukan banyak suku ganjil.'}]},
  {say:'Citra mencari beda barisan 4, 9, 14, 19, 24 dengan (24 - 4) : 5 = 4.',st:[
    {t:'Kekeliruan Citra?',o:['Seharusnya dibagi (5 - 1) = 4 selisih indeks, hasilnya 5','Tidak ada kekeliruan','Seharusnya dibagi 6'],b:'Seharusnya dibagi (5 - 1) = 4 selisih indeks, hasilnya 5',p:'Banyak beda = banyak suku - 1.'}]},
  {say:'U4 = 20 dan U9 = 45.',st:[
    {t:'Beda = (45 - 20) : (9 - 4) = ?',o:['5','25','4'],b:'5',p:'25 : 5.'}]}
];
var r3=0;
function mulaiS3(){r3=0;ronde3()}
function ronde3(){
  var d=R3[r3];titik('s3dots',R3.length,r3);
  $('s3geser').style.display='none';
  $('s3say').textContent='Sisipan dan suku tengah.';setKata(d.say);
  if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
  barisTeks('s3tampil',[d.say]);
  $('s3next').disabled=true;clear($('s3aksi'));msg('s3msg','','Sisipan k bilangan: b\' = (selisih) : (k + 1).');
  ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
}
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: pasangan simetris dan transformasi barisan ---- */
var TR4=[
  {a:2,b:4,l:'Barisan asli 2, 6, 10, 14, ... (b = 4)'},
  {a:5,b:4,l:'Ditambah 3 pada setiap suku: 5, 9, 13, ... (b = 4)'},
  {a:4,b:8,l:'Dikali 2 pada setiap suku: 4, 12, 20, ... (b = 8)'}
];
var R4=[
  {sl:true,x:2,t:'Geser: asli, tambah 3, kali 2.',st:[
    {t:'Menambahkan konstanta ke setiap suku mengubah beda menjadi...',o:['tetap sama','berubah mengikuti konstanta','nol'],b:'tetap sama',p:'Selisih dua suku berurutan tidak berubah.'},
    {t:'Mengalikan setiap suku dengan 2 mengubah beda menjadi...',o:['2 kali beda semula','tetap sama','dikurangi 2'],b:'2 kali beda semula',p:'4 menjadi 8.'},
    {t:'Klaim: karena menambah konstanta tidak mengubah beda, mengalikan juga tidak. Penilaian?',o:['Salah; beda menjadi k kali','Benar'],b:'Salah; beda menjadi k kali',p:'Alasannya berbeda.'}]},
  {say:'Barisan 10 suku. U1 + U10, U2 + U9, U3 + U8, dan seterusnya.',g:{k:'barisanar',a:3,b:5,n:10,pasang:true},st:[
    {t:'Jumlah pasangan suku yang berjarak sama dari ujung...',o:['selalu sama','selalu berbeda','selalu nol'],b:'selalu sama',p:'Suku kecil naik sebanyak suku besar turun.'},
    {t:'Barisan 11 suku, U1 = 4 dan U11 = 64. U2 + U10 = ?',o:['68','60','128'],b:'68',p:'Sama dengan U1 + U11.'}]},
  {say:'Barisan 7 suku dengan U1 = 5 dan U7 = 41.',g:{k:'barisanar',a:5,b:6,n:7,tengah:true},st:[
    {t:'U4, suku tengah, tanpa mencari beda?',o:['23','46','18'],b:'23',p:'(5 + 41) : 2.'}]},
  {say:'Dua barisan aritmatika dijumlahkan suku demi suku.',st:[
    {t:'Hasilnya?',o:['barisan aritmatika dengan beda sama dengan jumlah kedua beda','bukan barisan aritmatika','barisan geometri'],b:'barisan aritmatika dengan beda sama dengan jumlah kedua beda',p:'Contoh beda 2 dan 3 memberi beda 5.'},
    {t:'Dua barisan aritmatika dikalikan suku demi suku. Hasilnya?',o:['belum tentu aritmatika','selalu aritmatika','selalu geometri'],b:'belum tentu aritmatika',p:'Hasil kali suku linear menjadi kuadrat.'}]},
  {say:'Sn = 2n^2 + 3n pada suatu deret aritmatika.',st:[
    {t:'Bentuk Sn terhadap n untuk setiap deret aritmatika?',o:['fungsi kuadrat tanpa suku konstan','fungsi linear','fungsi eksponensial'],b:'fungsi kuadrat tanpa suku konstan',p:'Sn = (b/2) n^2 + (a - b/2) n.'}]},
  {say:'Klaim: karena Un = Sn - S(n - 1) berlaku untuk n >= 2, rumus itu juga berlaku untuk n = 1 dengan U1 = S1 - S0 tanpa penanganan khusus.',st:[
    {t:'Penilaian?',o:['Perlu penanganan khusus: U1 = S1, karena S0 tidak didefinisikan sebagai suku','Benar sepenuhnya'],b:'Perlu penanganan khusus: U1 = S1, karena S0 tidak didefinisikan sebagai suku',p:'Untuk n = 1, U1 = S1.'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function gambar4(i){
  var d=TR4[i];
  gambarDi('s4alat',{k:'barisanar',a:d.a,b:d.b,n:6});
  barisTeks('s4tampil',[d.l]);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
    $('s4say').textContent=d.t;setKata(d.t);gambar4(0);
    msg('s4msg','','Geser dan perhatikan bedanya.');
  }else{
    sl.style.display='none';
    $('s4say').textContent='Pasangan simetris dan transformasi.';setKata(d.say);
    if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
    barisTeks('s4tampil',[d.say]);msg('s4msg','','Warna sama berarti pasangan simetris.');
    ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
  }
}
$('s4geser').oninput=function(){
  if(sdh4)return;var d=R4[r4],v=+$('s4geser').value;gambar4(v);
  if(v===d.x){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Tambah konstanta: beda tetap. Kali konstanta: beda ikut dikali.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser terus sampai kali 2.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: soal cerita dan merancang ---- */
var R5=[
  {say:'Gaji bulan pertama Rp3.000.000, naik tetap Rp250.000 tiap bulan. Total gaji 12 bulan?',st:[
    {t:'Total gaji 12 bulan = 12/2 (2 x 3.000.000 + 11 x 250.000) = ?',o:['Rp52.500.000','Rp36.000.000','Rp6.000.000'],b:'Rp52.500.000',p:'6 x 8.750.000.'}]},
  {say:'Toko: hari pertama 15 unit, bertambah tetap 3 unit tiap hari, selama 20 hari.',g:{k:'barisanar',a:15,b:3,n:10,nilai:false},st:[
    {t:'Total penjualan 20 hari = 20/2 (2 x 15 + 19 x 3) = ?',o:['870','600','900'],b:'870',p:'10 x 87.'}]},
  {say:'Rancang deret dengan S5 = 100 dan a = 12.',st:[
    {t:'S5 = 5/2 (24 + 4b) = 100. Beda b?',o:['4','5','3'],b:'4',p:'24 + 4b = 40.'}]},
  {say:'Deret a = 5 dan b = 5. Rancang n agar Sn = 140.',st:[
    {t:'Banyak suku n?',o:['7','8','6'],b:'7',p:'7/2 (10 + 30) = 140.'}]},
  {say:'a = 6, b = 3, dan Un = 45. Banyak suku?',st:[
    {t:'45 = 6 + (n - 1) x 3. Maka n = ?',o:['14','13','15'],b:'14',p:'39 : 3 = 13, n - 1 = 13.'}]},
  {say:'U4 = 18 dan beda b = 5.',st:[
    {t:'Suku pertama a = ?',o:['3','8','13'],b:'3',p:'18 - 3 x 5.'}]},
  {say:'Rancang a dan b agar U6 = 50.',st:[
    {t:'Pasangan yang valid?',o:['a = 0, b = 10','a = 5, b = 5','a = 10, b = 10'],b:'a = 0, b = 10',p:'0 + 5 x 10 = 50.'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Soal cerita dan merancang.';setKata(d.say);
  if(d.g)gambarDi('s5alat',d.g);else clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Tentukan a, b, dan n dahulu.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Un = a + (n - 1) b dan Sn = n/2 (2a + (n - 1) b).':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-08'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'barisanar',a:3,b:4,n:6,nilai:true});
})();

/* ---- bonus: geser banyak suku bebas ---- */
function mulaiBonus(){$('bA').value='5';gambarBonus()}
function gambarBonus(){
  var n=+$('bA').value;
  $('bNA').textContent='Banyak suku: '+n;
  gambarDi('bGambar',{k:'barisanar',a:3,b:4,n:n,nilai:n<=8});
  barisTeks('bTanda',['U'+n+' = '+unAr(3,4,n)+' | S'+n+' = '+snAr(3,4,n)]);
  msg('bmsg','good','Suku bertambah 4 tiap langkah; jumlahnya bertambah makin cepat.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF08 = rakit(DASAR, { kode: 'EF-08', data: DATA_EF08 })
