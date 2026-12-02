import { rakit } from './bersama'
import { DATA_EF12 } from './latihan/ef12'

/**
 * Materi interaktif EF-12 "Jarak Titik dan Bangun Ruang Gabungan" (jarak dua
 * titik di ruang, volume dan luas permukaan bangun gabungan tempel, bangun
 * berlubang, kerucut terpancung, menilai klaim). Satu halaman HTML mandiri,
 * ditampilkan lewat iframe sandbox di `/mandiri/materi` dan sebagai langkah
 * Belajar di topik Misi EF-12.
 *
 * Lima stasiun praktik (renderer `ruang`, `ruanggab`, `pipa`, `frustum`):
 * 1) jarak dua titik di ruang, 2) bangun gabungan tempel (volume dijumlahkan,
 * luas mengeluarkan sambungan), 3) bangun berlubang (geser jari-jari lubang:
 * volume turun, luas naik), 4) frustum (geser jari-jari alas atas), 5)
 * menilai klaim dan merancang. Bonus: lubang pipa bebas. Lalu tiga stasiun
 * mesin latihan (`bersama.ts`), bahannya di `latihan/ef12.ts`.
 *
 * Aturan: JANGAN memakai backtick atau "${" di dalam HTML (isinya
 * `String.raw`). Nama fungsi tidak boleh sama dengan pustaka gambar atau mesin.
 */

const DASAR = String.raw`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Jarak Titik dan Bangun Ruang Gabungan</title>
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
      <h1>Jarak Titik dan Bangun Ruang Gabungan</h1>
      <div class="panel" style="max-width:360px;margin:0 auto;width:100%"><div id="introGambar" style="display:flex;justify-content:center"></div></div>
      <p class="say">Ayo hitung bangun ruang!</p>
    </div>
    <div class="cta"><button class="big main" id="mulai">Mulai</button></div>
  </section>

  <!-- 1 -->
  <section class="screen" id="s1">
    <p class="say" id="s1say">Geser sampai jarak muncul.</p>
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
    <p class="say" id="s2say">Bangun gabungan tempel.</p>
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
    <p class="say" id="s3say">Bangun berlubang.</p>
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
    <p class="say" id="s4say">Frustum dan kerucut.</p>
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
      <button class="big soft" id="keBonus">Coba Bonus: lubang pipa bebas</button>
      <button class="big soft" id="ulang">Main lagi</button>
    </div>
  </section>

  <!-- bonus -->
  <section class="screen" id="bonus">
    <p class="say">Bonus: geser lubang pipa sesukamu.</p>
    <div class="panel"><div class="alat" id="bGambar"></div>
      <div class="baca" id="bNA"></div><input type="range" id="bA" min="0" max="4" step="1" value="3" aria-label="Jari-jari lubang">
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
  if(id==='intro')setKata('Ayo belajar bangun ruang gabungan!');
}
$('back').onclick=function(){var k=urut.indexOf(cur);if(k>0)show(urut[k-1])};
$('mulai').onclick=function(){show('s1')};
setKata('Ayo belajar bangun ruang gabungan!');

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
function dsm(x){return String(Math.round(x*100)/100).replace('.',',')}
var PI7=22/7;

/* ---- stasiun 1: jarak dua titik dalam ruang ---- */
var R1=[
  {A:[0,0,0],B:[3,4,12],t:'A(0, 0, 0) dan B(3, 4, 12). Geser sampai jarak AB muncul.',st:[
    {t:'Rumus jarak dua titik dalam ruang: akar ((x2 - x1)^2 + (y2 - y1)^2 + ...)',o:['(z2 - z1)^2','z2 - z1','z1 x z2'],b:'(z2 - z1)^2',p:'Ketiga komponen dipakai.'},
    {t:'Jarak AB = akar (9 + 16 + 144) = ?',o:['13','25','169'],b:'13',p:'Akar 169.'}]},
  {A:[1,2,2],B:[4,6,14],t:'C(1, 2, 2) dan D(4, 6, 14). Geser sampai jarak CD muncul.',st:[
    {t:'Selisihnya (3, 4, 12). Jarak CD?',o:['13','5','25'],b:'13',p:'Akar (9 + 16 + 144).'},
    {t:'Wati hanya memakai komponen x dan y (hasil 5). Kekeliruannya?',o:['Mengabaikan selisih z; jarak di ruang memakai ketiga komponen','Tidak ada kekeliruan','Seharusnya dikali 2'],b:'Mengabaikan selisih z; jarak di ruang memakai ketiga komponen',p:'Hasil benar 13.'}]},
  {A:[0,0,0],B:[4,4,7],t:'A(0, 0, 0) dan B(4, 4, 7). Geser sampai jaraknya muncul.',st:[
    {t:'Jarak AB = akar (16 + 16 + 49) = ?',o:['9','12','7'],b:'9',p:'Akar 81.'}]},
  {A:[2,3,6],B:[10,12,18],t:'A(2, 3, 6) dan B(10, 12, 18). Geser sampai jaraknya muncul.',st:[
    {t:'Selisihnya (8, 9, 12). Jarak AB?',o:['17','15','29'],b:'17',p:'Akar (64 + 81 + 144) = akar 289.'},
    {t:'Gio hanya memakai x dan y (akar 145). Kekeliruannya?',o:['Mengabaikan komponen z','Tidak ada kekeliruan','Salah mengurangkan'],b:'Mengabaikan komponen z',p:'Komponen z = 12 harus ikut.'}]},
  {A:[0,0,0],B:[6,8,24],t:'Balok AB = 6, BC = 8, AE = 24. Jarak A ke G. Geser sampai jaraknya muncul.',st:[
    {t:'Jarak A ke G = akar (36 + 64 + 576) = ?',o:['26','24','30'],b:'26',p:'Akar 676.'},
    {t:'Itu sama dengan...',o:['diagonal ruang balok','diagonal sisi','rusuk tegak'],b:'diagonal ruang balok',p:'AG adalah diagonal ruang.'}]}
];
var r1=0,sdh1=false;
function mulaiS1(){r1=0;ronde1()}
function gambar1(i){
  var d=R1[r1],dx=d.B[0]-d.A[0],dy=d.B[1]-d.A[1],dz=d.B[2]-d.A[2],S=[];
  if(i>=1){S.push({v:'AB',w:'hijau',label:String(dx)},{v:'BC',w:'biru',label:String(dy)},{v:'CG',w:'ungu',label:String(dz)})}
  if(i>=2)S.push({v:'AG',w:'merah'});
  gambarDi('s1alat',{k:'ruang',p:dx,l:dy,t:dz,seg:S,titik:['A','G']});
  var jr=Math.sqrt(dx*dx+dy*dy+dz*dz);
  barisTeks('s1tampil',['A('+d.A.join(', ')+') dan B('+d.B.join(', ')+')',i===0?'Selisih belum dihitung.':(i===1?'Selisih: '+dx+', '+dy+', '+dz:'Jarak = akar ('+dx*dx+' + '+dy*dy+' + '+dz*dz+') = '+dsm(jr))]);
}
function ronde1(){
  var d=R1[r1],sl=$('s1geser');titik('s1dots',R1.length,r1);sdh1=false;
  sl.style.display='';sl.min='0';sl.max='2';sl.step='1';sl.value='0';sl.disabled=false;
  $('s1say').textContent=d.t;setKata(d.t);
  gambar1(0);
  $('s1next').disabled=true;clear($('s1aksi'));$('s1tanya').textContent='';msg('s1msg','','Geser: titik, selisih tiap sumbu, lalu jarak.');
}
$('s1geser').oninput=function(){
  if(sdh1)return;var d=R1[r1],v=+$('s1geser').value;gambar1(v);
  if(v===2){
    sdh1=true;$('s1geser').disabled=true;
    msg('s1msg','good','Jarak di ruang memakai selisih x, y, dan z.');
    later(function(){ruteSteps('s1aksi','s1tanya','s1msg',d.st,0,function(){$('s1next').disabled=false})},900);
  }else msg('s1msg','','Geser terus sampai jarak muncul.');
};
$('s1next').onclick=function(){if(r1<R1.length-1){r1++;ronde1()}else show('s2')};

/* ---- stasiun 2: bangun gabungan tempel ---- */
var R2=[
  {say:'Tabung jari-jari 7 cm dan tinggi 10 cm (pi = 22/7).',g:{k:'ruanggab',jenis:'bola',lab:{r:'7',t:'10'}},st:[
    {t:'Volume tabung = pi x r^2 x t = ?',o:['1.540 cm^3','770 cm^3','3.080 cm^3'],b:'1.540 cm^3',p:'22/7 x 49 x 10.'},
    {t:'Bangun ruang yang memiliki sisi lengkung?',o:['tabung, kerucut, dan bola','kubus dan balok','limas segiempat'],b:'tabung, kerucut, dan bola',p:'Yang lain hanya sisi datar.'}]},
  {say:'Tabung (r = 7, t = 10) dengan setengah bola r = 7 menempel di atasnya.',g:{k:'ruanggab',jenis:'bola',lab:{r:'7',t:'10'}},st:[
    {t:'Volume gabungan dihitung dengan...',o:['menjumlahkan volume tabung dan setengah bola','mengurangi volume','menjumlahkan seluruh luas'],b:'menjumlahkan volume tabung dan setengah bola',p:'Volume selalu dijumlahkan pada gabungan tempel.'},
    {t:'Luas permukaan gabungan harus...',o:['mengeluarkan bidang sambungan (alas atas tabung dan alas setengah bola)','menjumlahkan seluruh luas semua bangun','hanya menghitung selimut tabung'],b:'mengeluarkan bidang sambungan (alas atas tabung dan alas setengah bola)',p:'Bidang yang tertutup tidak terlihat.'},
    {t:'Budi menjumlahkan SELURUH luas tabung (kedua alas) dan setengah bola. Kekeliruannya?',o:['Alas atas tabung dan alas setengah bola tertutup sambungan, tidak boleh dihitung','Tidak ada kekeliruan','Seharusnya dikalikan 2'],b:'Alas atas tabung dan alas setengah bola tertutup sambungan, tidak boleh dihitung',p:'Hanya permukaan yang terlihat.'}]},
  {say:'Kerucut (r = 7, t = 9) menempel pada tabung (r = 7, t = 15), pi = 22/7.',g:{k:'ruanggab',jenis:'kerucut',lab:{r:'7',t:'15',ta:'9'}},st:[
    {t:'Volume kerucut = (1/3) pi r^2 t = ?',o:['462 cm^3','1.386 cm^3','231 cm^3'],b:'462 cm^3',p:'(1/3) x 22/7 x 49 x 9.'},
    {t:'Volume tabung = pi r^2 t = ?',o:['2.310 cm^3','770 cm^3','1.540 cm^3'],b:'2.310 cm^3',p:'22/7 x 49 x 15.'},
    {t:'Volume gabungan?',o:['2.772 cm^3','1.848 cm^3','2.310 cm^3'],b:'2.772 cm^3',p:'462 + 2.310.'}]},
  {say:'Dua setengah bola menyatu pada bidang datarnya membentuk bola utuh.',st:[
    {t:'Deni menjumlahkan luas lengkung kedua setengah bola DAN dua lingkaran datar. Kekeliruannya?',o:['Bidang datar yang menyatu tertutup; luas = 2 x 2 pi r^2 = 4 pi r^2','Tidak ada kekeliruan','Seharusnya dikalikan 3'],b:'Bidang datar yang menyatu tertutup; luas = 2 x 2 pi r^2 = 4 pi r^2',p:'Sama dengan luas permukaan bola.'},
    {t:'Luas permukaan bola r = 14 (pi = 22/7) = 4 pi r^2 = ?',o:['2.464 cm^2','616 cm^2','1.232 cm^2'],b:'2.464 cm^2',p:'4 x 22/7 x 196.'}]},
  {say:'Bola r = 21 cm (pi = 22/7). Kerucut r = 6 cm, t = 8 cm.',st:[
    {t:'Volume bola = (4/3) pi r^3 = ?',o:['38.808 cm^3','12.936 cm^3','9.702 cm^3'],b:'38.808 cm^3',p:'4/3 x 22/7 x 9.261.'},
    {t:'Volume kerucut dalam pi = (1/3) pi 36 x 8 = ?',o:['96 pi','288 pi','48 pi'],b:'96 pi',p:'(1/3) x 36 x 8.'},
    {t:'Garis pelukis kerucut = akar (36 + 64) = ?',o:['10','14','7'],b:'10',p:'Akar 100.'}]},
  {say:'Citra: "Volume gabungan dijumlahkan, jadi luas permukaan gabungan juga tinggal dijumlahkan."',st:[
    {t:'Penilaian?',o:['Salah; luas permukaan harus mengeluarkan bidang sambungan','Benar'],b:'Salah; luas permukaan harus mengeluarkan bidang sambungan',p:'Volume tidak terpengaruh sambungan, luas ya.'}]}
];
var r2=0;
function mulaiS2(){r2=0;ronde2()}
function ronde2(){
  var d=R2[r2];titik('s2dots',R2.length,r2);
  $('s2geser').style.display='none';
  $('s2say').textContent='Bangun gabungan tempel.';setKata(d.say);
  if(d.g)gambarDi('s2alat',d.g);else clear($('s2alat'));
  barisTeks('s2tampil',[d.say]);
  $('s2next').disabled=true;clear($('s2aksi'));msg('s2msg','','Volume dijumlahkan; luas permukaan mengeluarkan bidang sambungan.');
  ruteSteps('s2aksi','s2tanya','s2msg',d.st,0,function(){$('s2next').disabled=false});
}
$('s2next').onclick=function(){if(r2<R2.length-1){r2++;ronde2()}else show('s3')};

/* ---- stasiun 3: bangun berlubang ---- */
var R3=[
  {sl:true,x:4,R:5,t:12,say:'Pipa R = 5 cm, tinggi 12 cm (pi = 22/7). Geser jari-jari lubang sampai 4 cm.',st:[
    {t:'Volume bahan pipa = pi (R^2 - r^2) t. Untuk r = 3, nilainya?',o:['603,43 cm^3','1.884,29 cm^3','301,71 cm^3'],b:'603,43 cm^3',p:'22/7 x 16 x 12.'},
    {t:'Memperbesar lubang membuat volume bahan...',o:['berkurang','bertambah','tetap'],b:'berkurang',p:'Lebih banyak yang dikurangkan.'},
    {t:'Memperbesar lubang membuat luas permukaan total...',o:['bertambah, karena dinding dalam makin luas','berkurang','tetap'],b:'bertambah, karena dinding dalam makin luas',p:'Luas permukaan dihitung dengan penjumlahan: luar + dalam + dua cincin.'},
    {t:'Hesti menghitung luas permukaan pipa dengan mengurangi selimut dalam dari selimut luar. Kekeliruannya?',o:['Luas permukaan dijumlahkan; yang dikurangkan hanya volume','Tidak ada kekeliruan','Seharusnya dikali 2'],b:'Luas permukaan dijumlahkan; yang dikurangkan hanya volume',p:'Dinding dalam juga permukaan yang dicat.'}]},
  {say:'Cincin logam: R = 7, lubang r = 3, tinggi 10 (pi = 22/7), dicat seluruh permukaannya.',g:{k:'pipa',R:7,r:3,t:10,lab:{R:'7',r:'3',t:'10'}},st:[
    {t:'Luas yang dicat = selimut luar + selimut dalam + dua cincin alas. Selimut luar 2 pi R t = ?',o:['440 cm^2','220 cm^2','880 cm^2'],b:'440 cm^2',p:'2 x 22/7 x 7 x 10.'},
    {t:'Luas seluruhnya = 2 pi (R t + r t + R^2 - r^2) = ?',o:['880 cm^2','440 cm^2','1.320 cm^2'],b:'880 cm^2',p:'2 x 22/7 x (70 + 30 + 40).'}]},
  {say:'Evaluasi klaim: karena volume bangun berlubang dengan pengurangan, SEMUA perhitungannya, termasuk luas permukaan, harus pengurangan.',st:[
    {t:'Penilaian?',o:['Salah; luas permukaan berlubang dijumlahkan','Benar'],b:'Salah; luas permukaan berlubang dijumlahkan',p:'Bandingkan gabungan tempel: yang dikeluarkan bidang sambungan.'}]},
  {say:'Klaim: volume dan luas permukaan bangun berlubang selalu bergerak searah.',st:[
    {t:'Penilaian?',o:['Salah; memperbesar lubang menurunkan volume tetapi menambah luas','Benar'],b:'Salah; memperbesar lubang menurunkan volume tetapi menambah luas',p:'Keduanya besaran yang berbeda.'}]}
];
var r3=0,sdh3=false;
function mulaiS3(){r3=0;ronde3()}
function vP(R,r,t){return PI7*(R*R-r*r)*t}
function lP(R,r,t){return 2*PI7*(R*t+r*t+R*R-r*r)}
function gambar3(r){
  var d=R3[r3];
  gambarDi('s3alat',{k:'pipa',R:d.R,r:r,t:d.t,lab:{R:String(d.R),r:r>0?String(r):'',t:String(d.t)}});
  barisTeks('s3tampil',['r lubang = '+r+' cm','Volume bahan = '+dsm(vP(d.R,r,d.t))+' cm^3','Luas permukaan = '+dsm(lP(d.R,r,d.t))+' cm^2']);
}
function ronde3(){
  var d=R3[r3],sl=$('s3geser');titik('s3dots',R3.length,r3);sdh3=false;
  $('s3next').disabled=true;clear($('s3aksi'));$('s3tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max='4';sl.step='1';sl.value='3';sl.disabled=false;
    $('s3say').textContent=d.say;setKata(d.say);gambar3(3);
    msg('s3msg','','Geser jari-jari lubang dan perhatikan volume serta luas permukaan.');
  }else{
    sl.style.display='none';
    $('s3say').textContent='Bangun berlubang.';setKata(d.say);
    if(d.g)gambarDi('s3alat',d.g);else clear($('s3alat'));
    barisTeks('s3tampil',[d.say]);msg('s3msg','','Volume: luar dikurangi dalam. Luas permukaan: dijumlahkan.');
    ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false});
  }
}
$('s3geser').oninput=function(){
  if(sdh3)return;var d=R3[r3],v=+$('s3geser').value;gambar3(v);
  if(v===d.x){
    sdh3=true;$('s3geser').disabled=true;
    msg('s3msg','good','Volume menurun, luas permukaan bertambah: keduanya berbeda arah.');
    later(function(){ruteSteps('s3aksi','s3tanya','s3msg',d.st,0,function(){$('s3next').disabled=false})},900);
  }else msg('s3msg','','Geser sampai r = '+d.x+'.');
};
$('s3next').onclick=function(){if(r3<R3.length-1){r3++;ronde3()}else show('s4')};

/* ---- stasiun 4: kerucut terpancung (frustum) ---- */
var R4=[
  {sl:true,R:14,t:24,x:7,say:'Frustum alas bawah R = 14, tinggi 24. Geser jari-jari alas atas sampai r = 7.',st:[
    {t:'Garis pelukis frustum s = akar ((R - r)^2 + ...)',o:['t^2','t','R x r'],b:'t^2',p:'Selisih jari-jari dan tinggi membentuk segitiga siku-siku.'},
    {t:'Untuk R = 14, r = 7, t = 24, garis pelukis = akar (49 + 576) = ?',o:['25','23','31'],b:'25',p:'Akar 625.'},
    {t:'Volume = (1/3) pi t (R^2 + R r + r^2) = (1/3)(22/7)(24)(343) = ?',o:['8.624 cm^3','2.875 cm^3','4.312 cm^3'],b:'8.624 cm^3',p:'8 x 22/7 x 343.'},
    {t:'Frustum memiliki...',o:['dua alas berbentuk lingkaran dengan jari-jari berbeda','satu titik puncak','alas persegi'],b:'dua alas berbentuk lingkaran dengan jari-jari berbeda',p:'Kerucut utuh berbeda: alas atasnya menjadi titik.'}]},
  {sl:true,R:9,t:8,x:3,say:'Frustum R = 9, tinggi 8. Geser sampai r = 3.',st:[
    {t:'Garis pelukis = akar ((9 - 3)^2 + 8^2) = ?',o:['10','14','12'],b:'10',p:'Akar 100, pola 6-8-10.'}]},
  {say:'Rancang tinggi frustum dengan R = 15 dan r = 9 agar garis pelukisnya tepat 10.',st:[
    {t:'(15 - 9)^2 + t^2 = 100. Maka t = ?',o:['8','6','10'],b:'8',p:'36 + 64 = 100.'}]},
  {say:'Klaim: karena volume frustum lebih kecil dari volume kerucut utuh, luas permukaannya juga selalu lebih kecil.',st:[
    {t:'Penilaian?',o:['Salah; volume dan luas permukaan besaran terpisah','Benar'],b:'Salah; volume dan luas permukaan besaran terpisah',p:'Frustum punya dua alas dan selimut lain.'}]},
  {say:'Kerucut r = 6 cm dan t = 8 cm.',g:{k:'frustum',R:6,r:0,t:8,lab:{R:'6',t:'8',s:'10'},sorot:'s'},st:[
    {t:'Garis pelukis = ?',o:['10','14','7'],b:'10',p:'Akar (36 + 64).'}]}
];
var r4=0,sdh4=false;
function mulaiS4(){r4=0;ronde4()}
function vF(R,r,t){return PI7*t*(R*R+R*r+r*r)/3}
function gambar4(r){
  var d=R4[r4],s=Math.sqrt((d.R-r)*(d.R-r)+d.t*d.t);
  gambarDi('s4alat',{k:'frustum',R:d.R,r:r,t:d.t,lab:{R:String(d.R),r:String(r),t:String(d.t),s:dsm(s)},sorot:'s'});
  barisTeks('s4tampil',['r atas = '+r+' | garis pelukis s = '+dsm(s),'Volume = '+dsm(vF(d.R,r,d.t))+' cm^3']);
}
function ronde4(){
  var d=R4[r4],sl=$('s4geser');titik('s4dots',R4.length,r4);sdh4=false;
  $('s4next').disabled=true;clear($('s4aksi'));$('s4tanya').textContent='';
  if(d.sl){
    sl.style.display='';sl.min='0';sl.max=String(d.R);sl.step='1';sl.value='0';sl.disabled=false;
    $('s4say').textContent=d.say;setKata(d.say);gambar4(0);
    msg('s4msg','','r = 0 berarti kerucut utuh; r = R berarti tabung.');
  }else{
    sl.style.display='none';
    $('s4say').textContent='Frustum dan kerucut.';setKata(d.say);
    if(d.g)gambarDi('s4alat',d.g);else clear($('s4alat'));
    barisTeks('s4tampil',[d.say]);msg('s4msg','','Garis pelukis dari segitiga siku-siku (R - r) dan t.');
    ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false});
  }
}
$('s4geser').oninput=function(){
  if(sdh4)return;var d=R4[r4],v=+$('s4geser').value;gambar4(v);
  if(v===d.x){
    sdh4=true;$('s4geser').disabled=true;
    msg('s4msg','good','Garis pelukis bersih: akar bilangan bulat.');
    later(function(){ruteSteps('s4aksi','s4tanya','s4msg',d.st,0,function(){$('s4next').disabled=false})},900);
  }else msg('s4msg','','Geser sampai r = '+d.x+'.');
};
$('s4next').onclick=function(){if(r4<R4.length-1){r4++;ronde4()}else show('s5')};

/* ---- stasiun 5: menilai klaim dan merancang ---- */
var R5=[
  {say:'Kesulitan topik ini sering bukan pada rumus, melainkan pada membayangkan posisi titik dan bidang dalam ruang 3D.',st:[
    {t:'Strategi yang membantu?',o:['menggambar penampang dan menghitung tiap komponen secara terpisah','menghafal semua rumus','melewati gambar'],b:'menggambar penampang dan menghitung tiap komponen secara terpisah',p:'Memecah menjadi bagian sederhana.'}]},
  {say:'Klaim: satu-satunya cara memahami bangun gabungan dan berlubang adalah melihat gambar atau model.',st:[
    {t:'Penilaian?',o:['Salah; menulis tiap komponen permukaan dan volume juga membantu','Benar'],b:'Salah; menulis tiap komponen permukaan dan volume juga membantu',p:'Ada banyak strategi.'}]},
  {say:'Rancang tabung dengan volume tepat 6.160 cm^3 (pi = 22/7).',st:[
    {t:'Pasangan (r, t) yang valid?',o:['r = 14, t = 10','r = 7, t = 10','r = 14, t = 20'],b:'r = 14, t = 10',p:'22/7 x 196 x 10 = 6.160.'}]},
  {say:'Rancang tabung dengan volume tepat 1.540 cm^3 (pi = 22/7).',st:[
    {t:'Pasangan (r, t) yang valid?',o:['r = 7, t = 10','r = 7, t = 20','r = 14, t = 10'],b:'r = 7, t = 10',p:'22/7 x 49 x 10.'}]},
  {say:'Rancang bangun berlubang dari kehidupan nyata.',st:[
    {t:'Contoh yang valid?',o:['pipa air (tabung dengan lubang silinder)','bola pejal','kubus pejal'],b:'pipa air (tabung dengan lubang silinder)',p:'Volume bahan = luar - dalam.'}]},
  {say:'Wati menghitung jarak P(1, 2, 2) dan Q(4, 6, 14) hanya dari komponen x dan y.',st:[
    {t:'Jarak yang benar?',o:['13','5','25'],b:'13',p:'Akar (9 + 16 + 144).'}]}
];
var r5=0;
function mulaiS5(){r5=0;ronde5()}
function ronde5(){
  var d=R5[r5];titik('s5dots',R5.length,r5);
  $('s5say').textContent='Menilai klaim dan merancang.';setKata(d.say);
  clear($('s5alat'));
  barisTeks('s5tampil',[d.say]);
  $('s5next').disabled=true;clear($('s5aksi'));msg('s5msg','','Pecah menjadi bagian-bagian sederhana.');
  ruteSteps('s5aksi','s5tanya','s5msg',d.st,0,function(){$('s5next').disabled=false});
}
$('s5next').onclick=function(){if(r5<R5.length-1){r5++;ronde5()}else show('f1')};

/* ---- akhir: bintang dan perayaan ---- */
function tampilAkhir(){
  var n=benar>=4?3:benar>=2?2:1;
  var sp=$('bintang').children;
  for(var i=0;i<sp.length;i++){sp[i].classList.remove('on');(function(i){later(function(){if(i<n)sp[i].classList.add('on')},300+i*350)})(i)}
  var judul=n===3?'Hebat sekali!':n===2?'Bagus!':'Kamu sudah mencoba!';
  var teks=n===3?'Volume dijumlahkan; luas permukaan mengeluarkan sambungan.':n===2?'Sedikit lagi, kamu pasti bisa.':'Ayo berlatih supaya makin jago.';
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
$('berlatih').onclick=function(){try{window.parent.postMessage({type:'ayo-berlatih',topik:'EF-12'},'*')}catch(e){}};
$('keBonus').onclick=function(){show('bonus')};
$('ulang').onclick=function(){show('s1')};
(function(){
  gambarDi('introGambar',{k:'pipa',R:5,r:3,t:12,lab:{R:'5',r:'3',t:'12'}});
})();

/* ---- bonus: lubang pipa bebas ---- */
function mulaiBonus(){$('bA').value='3';gambarBonus()}
function gambarBonus(){
  var r=+$('bA').value,R=5,t=12;
  $('bNA').textContent='Jari-jari lubang: '+r+' cm';
  gambarDi('bGambar',{k:'pipa',R:R,r:r,t:t,lab:{R:String(R),r:r>0?String(r):'',t:String(t)}});
  barisTeks('bTanda',['Volume bahan = '+dsm(vP(R,r,t))+' cm^3','Luas permukaan = '+dsm(lP(R,r,t))+' cm^2']);
  msg('bmsg','good','Lubang makin besar: volume turun, luas permukaan naik.');
}
$('bA').oninput=function(){gambarBonus()};
$('bonusSelesai').onclick=function(){show('akhir')};
})();
</script>
</body>
</html>`

export const HTML_EF12 = rakit(DASAR, { kode: 'EF-12', data: DATA_EF12 })
