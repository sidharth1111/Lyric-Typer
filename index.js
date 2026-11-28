<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lyric Typer</title>
<style>
:root{--bg:#f6f8f8;--card:#fff;--ink:#1f2a2e;--mute:#4b5a61;--line:#d5dde0;--acc:#0f766e;--onacc:#fff;--accbg:#e0f2f0;--bad:#b42318;--pend:#5b6770;--warn:#7a4a00;--warnbg:#fdecc8;--field:#b8c4c9}
@media (prefers-color-scheme:dark){:root{--bg:#0f1719;--card:#172125;--ink:#e8eff1;--mute:#a3b3b9;--line:#2a393e;--acc:#4fd1c5;--onacc:#06201d;--accbg:#12332f;--bad:#ff8a80;--pend:#9fb0b6;--warn:#ffd699;--warnbg:#3d2f10;--field:#46595f}}
*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header{padding:14px 32px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:16px}
h1{font-size:20px;margin:0;font-weight:700}
.wrap{max-width:1240px;margin:0 auto;padding:28px 32px}.narrow{max-width:720px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px}
.stack{display:flex;flex-direction:column;gap:14px}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end}
.row>label{flex:1;min-width:200px}
label{font-size:13px;font-weight:600;color:var(--mute);display:flex;flex-direction:column;gap:6px}
input[type=text],select,textarea{width:100%;min-height:44px;padding:8px 12px;border:1px solid var(--field);border-radius:10px;font:inherit;background:var(--card);color:var(--ink)}
textarea{min-height:90px;font-size:13px}
button{min-height:44px;padding:0 18px;border-radius:10px;border:1px solid var(--field);background:var(--card);color:var(--ink);font:inherit;font-weight:600;cursor:pointer}
button.pri{background:var(--acc);border-color:var(--acc);color:var(--onacc)}
button:disabled{opacity:.45;cursor:not-allowed}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
fieldset{border:1px solid var(--line);border-radius:10px;margin:0;padding:10px 14px;display:flex;gap:20px;flex-wrap:wrap}
legend{font-size:13px;font-weight:600;color:var(--mute);padding:0 6px}
fieldset label{flex-direction:row;align-items:center;gap:8px;font-size:15px;font-weight:500;color:var(--ink)}
.msg{margin:0;font-size:14px;color:var(--mute);min-height:21px}.msg.bad{color:var(--bad)}
.recent{display:flex;flex-direction:column;gap:6px}.recent button{text-align:left;font-weight:500}
.stage{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(300px,1fr);gap:24px;align-items:start}
.video{aspect-ratio:16/9;background:#162226;border-radius:12px;overflow:hidden}.video iframe{width:100%;height:100%;display:block}
.chip{display:inline-block;padding:6px 14px;border-radius:999px;font-size:14px;font-weight:600}
.chip.warn{background:var(--warnbg);color:var(--warn)}.chip.ok{background:var(--accbg);color:var(--acc)}.chip.bad{background:var(--warnbg);color:var(--bad)}
#target{font-size:clamp(24px,2.5vw,36px);line-height:1.45;font-weight:500;letter-spacing:.01em;min-height:3em}
#target .o{color:var(--acc)}#target .b{color:var(--bad);text-decoration:underline}#target .p{color:var(--pend)}#target .cur{box-shadow:inset 0 -3px 0 var(--acc)}
#typed{font-size:22px;min-height:56px;border:2px solid var(--acc)}
.bar{height:6px;background:var(--line);border-radius:3px}.bar div{height:6px;background:var(--acc);border-radius:3px;width:0}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.stat{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--card)}.stat small{display:block;font-size:12px;color:var(--mute)}.stat b{font-size:24px}
#ctx div{padding:6px 0;font-size:15px;border-bottom:1px solid var(--line)}#ctx .past{color:var(--mute);opacity:.7}#ctx .next{color:var(--mute)}#ctx .now{font-weight:700;color:var(--acc)}
.tools{display:flex;gap:8px;flex-wrap:wrap}.hint{font-size:13px;color:var(--mute);margin:0}
#sing{font-size:18px;font-weight:600;color:var(--mute);min-height:1.5em}.sing-box small{font-size:12px;color:var(--mute)}
#ctx .sing{background:var(--accbg);border-radius:6px;padding-left:6px}
.feat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px} /* three cards per row, extra songs wrap */
.song{display:flex;flex-direction:column;align-items:stretch;gap:6px;min-width:0;height:auto;padding:8px;text-align:left}
.song span{font-size:14px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.song small{font-size:12px}
@media (max-width:560px){.feat{grid-template-columns:1fr}}
.song img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px;background:#162226;display:block}
.song small{font-weight:500;color:var(--mute)}
@media (max-width:900px){.stage{grid-template-columns:1fr}}
</style>
</head>
<body>
<header><h1>Lyric Typer <small class="hint">build 14</small></h1><button id="back" hidden>Back to songs</button></header>

<main id="setup" class="wrap narrow"><div class="card stack">
<h2 style="margin:0">Pick a song</h2>
<p class="hint">Click a song to start, or paste any YouTube link below. Synced lyrics are fetched from LRCLIB.</p>
<div id="feat" class="feat"></div>
<div class="row"><label>YouTube link<input id="url" type="text" placeholder="https://www.youtube.com/watch?v=..." autocomplete="off"></label><button id="find" class="pri">Find lyrics</button></div>
<div class="row"><label>Song title<input id="title" type="text"></label><label>Artist<input id="artist" type="text"></label><button id="search">Search again</button></div>
<label>Lyrics match<select id="cands"><option>No results yet</option></select></label>
<details><summary>Or paste your own synced lyrics (LRC format)</summary><label style="margin-top:10px">LRC text<textarea id="lrc" placeholder="[00:12.30] First line&#10;[00:16.80] Second line"></textarea></label></details>
<fieldset><legend>Pause the video at</legend>
<label><input type="radio" name="mode" value="end"> End of line (default)</label>
<label><input type="radio" name="mode" value="start"> Start of line</label></fieldset>
<label style="flex-direction:row;align-items:center;gap:8px;font-size:15px;font-weight:500;color:var(--ink)"><input type="checkbox" id="tol"> Ignore case and punctuation</label>
<label style="flex-direction:row;align-items:center;gap:8px;font-size:15px;font-weight:500;color:var(--ink)"><input type="checkbox" class="lenSel"> Allow wrong characters (move on after the last character)</label>
<label style="flex-direction:row;align-items:center;gap:8px;font-size:15px;font-weight:500;color:var(--ink)"><input type="checkbox" class="firstSel"> First-letter mode (type only the first letter of each word)</label>
<p id="msg" class="msg" role="status"></p>
<button id="start" class="pri" disabled>Start typing</button>
<div id="recentWrap" hidden><h3 style="margin:8px 0">Recent</h3><div id="recent" class="recent"></div></div>
</div></main>

<main id="play" class="wrap" hidden><div class="stage">
<section class="stack">
<div><div style="font-weight:700" id="meta"></div></div>
<div class="video"><div id="yt"></div></div>
<div id="typing" class="stack">
<div class="card sing-box"><small>Now singing</small><div id="sing">...</div></div>
<div><span id="chip" class="chip ok" aria-live="polite">Loading player...</span></div>
<div class="card"><div id="target" aria-live="off"></div></div>
<label>Type the line<input id="typed" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
<p class="hint">No Enter needed, the video resumes as soon as the line matches. Ctrl+Left replays the line, Ctrl+Right skips it.</p>
</div>
<div id="done" class="card stack" hidden><h2 style="margin:0">Song complete</h2><p id="res" style="font-size:20px;margin:0"></p>
<div class="tools"><button id="again" class="pri">Play again</button><button id="newsong">Pick another song</button></div></div>
</section>
<aside class="stack">
<div class="card stack"><div style="display:flex;justify-content:space-between;font-weight:600"><span id="prog"></span></div><div class="bar"><div id="bar"></div></div></div>
<div class="stats"><div class="stat"><small>WPM</small><b id="wpm">0</b></div><div class="stat"><small>Accuracy</small><b id="acc">100%</b></div><div class="stat"><small>Offset</small><b id="off">0.0s</b></div></div>
<div class="tools"><button id="replay">Replay line</button><button id="skip">Skip line</button><button id="offm" aria-label="Lyrics 0.5 seconds earlier">Offset -0.5s</button><button id="offp" aria-label="Lyrics 0.5 seconds later">Offset +0.5s</button></div>
<div class="tools"><button id="trm">Pause earlier</button><button id="trp">Pause later</button><span class="hint">Pause trim <b id="adj">0.0s</b></span></div>
<p class="hint">LRCLIB only has line-level timestamps, so the time of each chunk's last word is estimated. If it stops before or after the word, use Pause earlier or Pause later (0.1s steps).</p>
<label style="flex-direction:row;align-items:center;gap:8px;font-size:15px;font-weight:500;color:var(--ink)"><input type="checkbox" class="lenSel"> Allow wrong characters (move on after the last character)</label><label style="flex-direction:row;align-items:center;gap:8px;font-size:15px;font-weight:500;color:var(--ink)"><input type="checkbox" class="firstSel"> First-letter mode (type only the first letter of each word)</label><label>Playback speed<select id="rate"><option value="0.5">0.5x</option><option value="0.75">0.75x</option><option value="1">1x (normal)</option><option value="1.25">1.25x</option><option value="1.5">1.5x</option><option value="1.75">1.75x</option><option value="2">2x</option></select></label>
<fieldset><legend>Pause at</legend><label><input type="radio" name="mode2" value="end"> End of line</label><label><input type="radio" name="mode2" value="start"> Start of line</label></fieldset>
<div class="card"><div id="ctx"></div></div>
</aside></div></main>

<script src="https://www.youtube.com/iframe_api"></script>
<script>
const $=s=>document.querySelector(s),enc=encodeURIComponent,inp=$('#typed'),EPS=.1;
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const S={rate:store.get('rate',1),rateReady:false,first:store.get('first',false),len:store.get('len',true),done:new Set(),raw:[],size:0, /* 0 = full line */adj:store.get('adj',0),sing:-1,lines:[],cands:[],i:0,vid:null,title:'',artist:'',lrc:'',mode:store.get('mode','end'),tol:store.get('tol',true),off:0,waiting:false,replayUntil:null,player:null,ready:false,apiReady:false,lineStart:0,doneChars:0,doneMs:0,keys:0,okKeys:0,chars:[],tk:[],keyIdx:new Set(),spans:[]};
window.onYouTubeIframeAPIReady=()=>{S.apiReady=true};

/* ---------- helpers ---------- */
function msg(t,bad){const m=$('#msg');m.textContent=t;m.className='msg'+(bad?' bad':'')}
function parseId(u){u=(u||'').trim();if(/^[\w-]{11}$/.test(u))return u;try{const x=new URL(u);if(x.hostname.includes('youtu.be'))return x.pathname.slice(1,12);const v=x.searchParams.get('v');if(v)return v;const m=x.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{11})/);if(m)return m[1]}catch(e){}return null}
function guess(title,author){let t=title.replace(/\s*[\(\[][^)\]]*(official|video|audio|lyric|visuali[sz]er|hd|4k|remaster|live)[^)\]]*[\)\]]/gi,'').replace(/\s*(ft\.?|feat\.?|featuring)\s.*$/i,'').trim();let a=(author||'').replace(/VEVO$/i,'').replace(/\s*-\s*Topic$/i,'').trim();const m=t.split(/\s[-\u2013\u2014]\s/);if(m.length>=2){const pi=m.findIndex(x=>x.includes('|'));if(pi>=0){t=m.filter((x,k)=>k!==pi)[0].trim();a=''}else{a=m[0].trim();t=m.slice(1).join(' - ').trim()}}
 t=t.replace(/\s*\b(best\s+)?(title\s+)?(full\s+)?(audio|video|lyrical|lyric)\s+(song|video|audio)s?\b.*$/i,'').trim();return{title:t,artist:a}}
async function getJSON(u){const r=await fetch(u);if(!r.ok)throw new Error(r.status);return r.json()}
async function meta(id){try{const j=await getJSON('https://www.youtube.com/oembed?format=json&url='+enc('https://www.youtube.com/watch?v='+id));return guess(j.title,j.author_name)}catch(e){return null}}
async function lrclib(title,artist){let r=await getJSON('https://lrclib.net/api/search?track_name='+enc(title)+(artist?'&artist_name='+enc(artist):''));if(!r.length)r=await getJSON('https://lrclib.net/api/search?q='+enc((artist+' '+title).trim()));return r.filter(x=>x.syncedLyrics)}
function parseLRC(txt){const out=[];for(const raw of txt.split(/\r?\n/)){const ts=[...raw.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];if(!ts.length)continue;const text=raw.replace(/\[[^\]]*\]/g,'').trim();if(!text||/^[\u266a\u266b\s]+$/.test(text))continue;for(const m of ts)out.push({start:(+m[1])*60+(+m[2]),text})}
out.sort((a,b)=>a.start-b.start);return out.map((l,k)=>({...l,end:Math.min(k+1<out.length?out[k+1].start:Infinity,l.start+10)}))}
const mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
/* Split each timed line into small chunks. Word timing is ESTIMATED: the sung length of a line is guessed
   (0.3s + 0.09s/char, capped by the gap to the next line) and divided across chunks by character count. */
function chunkify(lines,size){const out=[];
 lines.forEach((l,li)=>{const next=lines[li+1],gap=next?next.start-l.start:Infinity;
  const words=l.text.split(/\s+/).filter(Boolean);if(!words.length)return;
  const total=words.join(' ').length,D=Math.max(.6,Math.min(gap-.05,.3+.09*total));
  const n=size?Math.max(1,Math.ceil(words.length/size)):1;let used=0;
  for(let k=0;k<n;k++){const a=Math.round(k*words.length/n),b=Math.round((k+1)*words.length/n);if(b<=a)continue;
   const txt=words.slice(a,b).join(' ');
   out.push({start:l.start+D*used/total,end:l.start+D*(used+txt.length)/total,text:txt,li});used+=txt.length+1}});
 return out}
function setRaw(t){S.raw=parseLRC(t);S.lines=chunkify(S.raw,S.size)}

/* ---------- setup view ---------- */
function ready(){$('#start').disabled=S.lines.length<2;msg(S.raw.length+' synced lines, '+S.lines.length+' typing chunks ready.')}
function pick(k){const c=S.cands[k];if(!c)return;S.lrc=c.syncedLyrics;setRaw(S.lrc);ready()}
async function doSearch(){const t=$('#title').value.trim(),a=$('#artist').value.trim();if(!t)return msg('Enter a song title first.',1);msg('Searching lyrics...');
try{S.cands=await lrclib(t,a);const sel=$('#cands');sel.textContent='';if(!S.cands.length){sel.add(new Option('No synced lyrics found',''));S.lines=[];$('#start').disabled=true;return msg('No synced lyrics found. Edit the title or artist, or paste LRC below.',1)}
S.cands.forEach((c,k)=>sel.add(new Option(c.trackName+' - '+c.artistName+' ('+mmss(c.duration)+')',k)));pick(0)}
catch(e){msg('Lyrics lookup failed (network or CORS). You can paste LRC manually.',1)}}
$('#find').onclick=async()=>{const id=parseId($('#url').value);if(!id)return msg('Could not read a video ID from that link.',1);S.vid=id;msg('Fetching video info...');const m=await meta(id);if(m){$('#title').value=m.title;$('#artist').value=m.artist}else msg('Could not fetch video info. Fill in title and artist, then press Search again.');if(m)doSearch()};
$('#search').onclick=doSearch;
$('#cands').onchange=e=>pick(+e.target.value);
$('#lrc').oninput=e=>{const l=parseLRC(e.target.value);if(l.length>=2){S.lrc=e.target.value;setRaw(S.lrc);ready()}};
$('#tol').onchange=e=>{S.tol=e.target.checked;store.set('tol',S.tol);if(!$('#play').hidden)buildLine()};
document.querySelectorAll('input[name=mode],input[name=mode2]').forEach(r=>r.onchange=e=>{S.mode=e.target.value;store.set('mode',S.mode);syncMode()});
function syncMode(){document.querySelectorAll('input[name=mode],input[name=mode2]').forEach(r=>r.checked=r.value===S.mode)}
function recent(){const r=store.get('recent',[]),box=$('#recent');box.textContent='';r.forEach(x=>{const b=document.createElement('button');b.textContent=x.title+' - '+x.artist+'  (best '+x.best+' WPM)';b.onclick=()=>{S.vid=x.id;$('#url').value='https://www.youtube.com/watch?v='+x.id;$('#title').value=x.title;$('#artist').value=x.artist;S.lrc=x.lrc;setRaw(x.lrc);ready()};box.appendChild(b)});$('#recentWrap').hidden=!r.length}
function saveRecent(best){const all=store.get('recent',[]),prev=all.find(r=>r.id===S.vid);const b=Math.max(best,prev?prev.best||0:0);store.set('recent',[{id:S.vid,title:S.title,artist:S.artist,best:b,lrc:S.lrc},...all.filter(r=>r.id!==S.vid)].slice(0,8));return b}
$('#start').onclick=()=>{const id=parseId($('#url').value)||S.vid;if(!id)return msg('Paste the YouTube link first.',1);if(S.lines.length<2)return msg('No lyrics loaded yet.',1);
S.vid=id;S.title=$('#title').value.trim()||'Untitled';S.artist=$('#artist').value.trim();S.off=store.get('off:'+id,0);
saveRecent(0);resetStats();$('#setup').hidden=true;$('#play').hidden=false;$('#back').hidden=false;$('#typing').hidden=false;$('#done').hidden=true;
$('#meta').textContent=S.title+(S.artist?' - '+S.artist:'');$('#off').textContent=S.off.toFixed(1)+'s';loadPlayer()};
function toSetup(){if(S.player&&S.ready)S.player.pauseVideo();$('#play').hidden=true;$('#back').hidden=true;$('#setup').hidden=false;recent()}
$('#back').onclick=toSetup;$('#newsong').onclick=toSetup;

/* ---------- player ---------- */
function resetStats(){S.doneChars=0;S.doneMs=0;S.keys=0;S.okKeys=0;S.lineStart=0;$('#wpm').textContent='0';$('#acc').textContent='100%'}
function loadPlayer(n=0){
 if(!S.apiReady){if(n>50)return setChip('YouTube player failed to load. Check your connection or ad blocker.',1);setChip('Loading player...');return setTimeout(()=>loadPlayer(n+1),200)}
 if(S.player){S.ready=true;S.rateReady=false;S.player.loadVideoById(S.vid);startAt(0);return}
 S.player=new YT.Player('yt',{videoId:S.vid,width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,modestbranding:1},events:{
  onReady:()=>{S.ready=true;startAt(0)},
  onStateChange:e=>{if(e.data===1){applyRate();S.rateReady=true}}, // a new video may reset the speed, so re-apply once it plays
  onPlaybackRateChange:e=>{if(S.rateReady&&e.data!==S.rate){S.rate=e.data;store.set('rate',S.rate);syncRate()}}, // user changed it in YouTube's own menu

  onError:e=>setChip('This video cannot be played here (error '+e.data+'). Try another upload.',1)}})}
function applyRate(){if(S.player&&S.ready&&S.player.setPlaybackRate&&S.player.getPlaybackRate()!==S.rate)S.player.setPlaybackRate(S.rate)}
function syncRate(){const r=$('#rate');r.value=String(S.rate);if(r.value!==String(S.rate)){r.add(new Option(S.rate+'x',S.rate));r.value=String(S.rate)}}
function startAt(i){lastT=null;S.done.clear();S.i=i;S.waiting=false;S.replayUntil=null;buildLine();S.player.seekTo(Math.max(0,S.lines[i].start+S.off-.6),true);S.player.playVideo();setChip()}
const gate=i=>(S.mode==='end'?S.lines[i].end:S.lines[i].start)+S.off+S.adj-EPS*Math.max(1,S.rate);
function hold(){S.player.pauseVideo();S.waiting=true;setChip()}
let lastT=null,lastNow=0; // previous poll: used to spot scrubs and to see which stop points were crossed
function resync(t){ // user seeked: target the chunk being sung at the new playhead (first chunk whose stop point is still ahead)
 let k=S.lines.findIndex((c,j)=>gate(j)>t);if(k<0)k=S.lines.length-1;
 S.replayUntil=null;S.waiting=false;S.done.clear();S.i=k;buildLine();setChip()}
setInterval(()=>{ // O(chunks) per tick, a few dozen comparisons
 if(!S.ready||S.i>=S.lines.length)return;
 const p=S.player,st=p.getPlayerState(),t=p.getCurrentTime(),now=performance.now(),prev=lastT;
 let jumped=false,adv=0;
 if(prev!==null){adv=(now-lastNow)/1000*(p.getPlaybackRate?p.getPlaybackRate():1);const exp=prev+(st===1?adv:0);jumped=Math.abs(t-exp)>.8||t<prev-.25}
 lastT=t;lastNow=now;track(t);
 if(jumped){resync(t);return}
 if(st!==1)return;
 if(S.replayUntil!=null){if(t>=S.replayUntil){S.replayUntil=null;hold()}return}
 if(prev!==null&&t-prev<=adv+.8){ // normal playback step: did it cross the stop point of ANY chunk? (this is what makes replays after scrubbing back stop)
  const k=S.lines.findIndex((c,j)=>{const g=gate(j);return g>prev&&g<=t});
  if(k>=0&&k<S.i){if(S.done.has(k))S.done.delete(k); // typed ahead of the video: this crossing is already paid for, once
   else{S.i=k;buildLine();hold();return}} // an earlier chunk is being (re)played: make it the target and stop
  else if(k===S.i){hold();return}}
 if(t>=gate(S.i)){if(S.waiting)p.pauseVideo();else hold()}},100); // also re-pauses if the user hits play while a line is untyped
function setChip(m,bad){const c=$('#chip');if(m){c.textContent=m;c.className='chip '+(bad?'bad':'warn');return}c.textContent=S.waiting?'Paused. Type the line to continue':'Playing. Type along';c.className='chip '+(S.waiting?'warn':'ok')}

/* ---------- typing engine ---------- */
function keyOf(c){if(S.tol){c=c.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();return /[\p{L}\p{N}]/u.test(c)?c:/\s/.test(c)?' ':''}return c.replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"')}
function buildLine(){const L=S.lines[S.i];S.chars=[...L.text];S.tk=[];S.keyIdx=new Set();
 if(S.first){let ws=-1; // first-letter mode: one key per word (its first letter), colouring the whole word a..b
  const push=(a,b)=>{let ix=a;if(S.tol)while(ix<=b&&!keyOf(S.chars[ix]))ix++;if(ix>b)return;S.tk.push({k:keyOf(S.chars[ix]),ix,a,b});S.keyIdx.add(ix)};
  S.chars.forEach((c,ix)=>{if(/\s/.test(c)){if(ws>=0){push(ws,ix-1);ws=-1}}else if(ws<0)ws=ix});if(ws>=0)push(ws,S.chars.length-1)}
 else{
 S.chars.forEach((c,ix)=>{const k=keyOf(c);if(!k)return;if(S.tol&&k===' '&&(!S.tk.length||S.tk[S.tk.length-1].k===' '))return;S.tk.push({k,ix});S.keyIdx.add(ix)});
 while(S.tk.length&&S.tk[S.tk.length-1].k===' ')S.keyIdx.delete(S.tk.pop().ix)}
 const el=$('#target');el.textContent='';S.spans=S.chars.map(c=>{const s=document.createElement('span');s.textContent=c;el.appendChild(s);return s});
 inp.value='';S.lineStart=0;paint(analyze(''));ctx();
 $('#prog').textContent='Line '+(S.i+1)+' / '+S.lines.length;$('#bar').style.width=(S.i/S.lines.length*100)+'%';inp.focus()}
function analyze(typed){ // O(n) in line length
 const T=S.tk,u=[];
 for(const c of typed){if(S.first&&/\s/.test(c))continue;const k=keyOf(c);if(!k)continue;if(S.tol&&k===' '&&(!u.length||u[u.length-1]===' '))continue;u.push(k)}
 const st=new Array(S.chars.length).fill(0),n=Math.min(u.length,T.length);let err=false;
 const fill=(j,v)=>{const e=T[j];if(S.first)for(let x=e.a;x<=e.b;x++)st[x]=v;else st[e.ix]=v};
 for(let j=0;j<n;j++){if(u[j]===T[j].k)fill(j,1);else{fill(j,2);err=true}}
 const last=S.first?(n<T.length?T[n].a:st.length):(n?T[n-1].ix:-1);for(let x=0;x<last;x++)if(!S.keyIdx.has(x)&&st[x]===0)st[x]=1;
 const ut=u.slice();while(ut.length&&ut[ut.length-1]===' ')ut.pop();
 if(ut.length>T.length)err=true;
 const lastOk=u.length>0&&u.length<=T.length&&u[u.length-1]===T[u.length-1].k;
 return{st,err,lastOk,done:T.length>0&&(S.len?ut.length>=T.length:(!err&&ut.length===T.length))}} // S.len: finishing the last character is enough, right or wrong
function paint(r){const first=r.done?-1:r.st.indexOf(0);S.spans.forEach((s,x)=>{s.className=r.done?'o':['p','o','b'][r.st[x]]+(x===first?' cur':'')})}
function ctx(){const box=$('#ctx');box.textContent='';for(let k=S.i-2;k<=S.i+4;k++){if(k<0||k>=S.lines.length)continue;const d=document.createElement('div');d.textContent=(k===S.sing?'\u25b6 ':'')+S.lines[k].text;d.className=(k===S.i?'now':k<S.i?'past':'next')+(k===S.sing?' sing':'');box.appendChild(d)}}
function track(t){t-=S.off;let lo=0,hi=S.lines.length-1,idx=-1; // binary search: chunk whose start <= playhead
 while(lo<=hi){const m=(lo+hi)>>1;if(S.lines[m].start<=t){idx=m;lo=m+1}else hi=m-1}
 if(idx>=0&&t>S.lines[idx].end+1.5)idx=-1; // instrumental gap
 if(idx!==S.sing){S.sing=idx;$('#sing').textContent=idx>=0?S.lines[idx].text:'...';ctx()}}
function wpm(extra=0){const ms=S.doneMs+(S.lineStart?performance.now()-S.lineStart:0);return ms>1500?Math.round((S.doneChars+extra)/5/(ms/60000)):0}
const acc=()=>S.keys?Math.round(S.okKeys/S.keys*100):100;
function showStats(extra){$('#wpm').textContent=wpm(extra);$('#acc').textContent=acc()+'%'}
inp.addEventListener('input',e=>{
 if(S.i>=S.lines.length)return;
 if(!S.lineStart&&inp.value)S.lineStart=performance.now();
 const r=analyze(inp.value);
 if(e.inputType&&e.inputType.startsWith('insert')){S.keys++;if(S.len?r.lastOk:!r.err)S.okKeys++}
 const okc=r.st.reduce((a,v,x)=>a+(v===1&&S.keyIdx.has(x)?1:0),0);
 const unit=S.first?5:1; // one correct key = one whole word in first-letter mode
 paint(r);showStats(okc*unit);
 if(r.done)advance(false,okc*unit)});
function advance(skip,ok){
 if(!skip){S.doneChars+=ok===undefined?S.tk.length:ok;S.doneMs+=performance.now()-(S.lineStart||performance.now())}
 if(S.ready&&S.player.getCurrentTime()<gate(S.i))S.done.add(S.i); // typed before the video reached its stop point
 S.i++;S.lineStart=0;S.replayUntil=null;
 if(S.i>=S.lines.length)return finish();
 buildLine();if(S.waiting){S.waiting=false;S.player.playVideo()}setChip();showStats(0)}
function finish(){$('#bar').style.width='100%';const w=wpm(),best=saveRecent(w);
 $('#res').textContent=w+' WPM, '+acc()+'% accuracy (best '+best+' WPM)';$('#typing').hidden=true;$('#done').hidden=false;S.player.pauseVideo()}
$('#again').onclick=()=>{resetStats();$('#typing').hidden=false;$('#done').hidden=true;startAt(0)};
$('#replay').onclick=()=>{const L=S.lines[S.i];if(!L)return;lastT=null;S.replayUntil=L.end+S.off+S.adj-EPS*Math.max(1,S.rate);S.waiting=false;S.player.seekTo(Math.max(0,L.start+S.off-.2),true);S.player.playVideo();setChip();inp.focus()};
$('#skip').onclick=()=>{if(S.i<S.lines.length)advance(true)};
function bump(d){S.off=Math.round((S.off+d)*10)/10;store.set('off:'+S.vid,S.off);$('#off').textContent=S.off.toFixed(1)+'s';inp.focus()}
$('#offm').onclick=()=>bump(-.5);$('#offp').onclick=()=>bump(.5);
inp.addEventListener('keydown',e=>{if(e.ctrlKey&&e.key==='ArrowLeft'){e.preventDefault();$('#replay').click()}if(e.ctrlKey&&e.key==='ArrowRight'){e.preventDefault();$('#skip').click()}});

/* ---------- init ---------- */
function showAdj(){$('#adj').textContent=(S.adj>=0?'+':'')+S.adj.toFixed(1)+'s'}
function trim(d){S.adj=Math.round((S.adj+d)*10)/10;store.set('adj',S.adj);showAdj();inp.focus()}
$('#trm').onclick=()=>trim(-.1);$('#trp').onclick=()=>trim(.1);
document.querySelectorAll('.lenSel').forEach(el=>{el.checked=S.len;el.onchange=e=>{S.len=e.target.checked;store.set('len',S.len);document.querySelectorAll('.lenSel').forEach(x=>x.checked=S.len)}});
document.querySelectorAll('.firstSel').forEach(el=>{el.checked=S.first;el.onchange=e=>{S.first=e.target.checked;store.set('first',S.first);document.querySelectorAll('.firstSel').forEach(x=>x.checked=S.first);if(!$('#play').hidden&&S.i<S.lines.length)buildLine()}});
const FEATURED=[{id:'BI9HQCzpDgQ'},{id:'syFZfO_wfMQ'},{id:'H5v3kku4y6Q'}]; // add more {id:'...'} entries to get more cards
async function playFeatured(f){S.vid=f.id;S.raw=[];S.lines=[];$('#start').disabled=true;
 $('#url').value='https://www.youtube.com/watch?v='+f.id;msg('Fetching video info...');
 const m=await meta(f.id);if(!m)return msg('Could not read the video info. Fill in the title and artist below, then press Search again.',1);
 $('#title').value=m.title;$('#artist').value=m.artist;await doSearch();if(S.lines.length>=2)$('#start').click()}
FEATURED.forEach(f=>{const b=document.createElement('button'),img=new Image(),t=document.createElement('span'),sub=document.createElement('small');
 b.className='song';img.src='https://i.ytimg.com/vi/'+f.id+'/mqdefault.jpg';img.alt='';img.onerror=()=>img.remove();
 t.textContent='Play this song';sub.textContent='Click to fetch lyrics and start';b.append(img,t,sub);b.onclick=()=>playFeatured(f);$('#feat').appendChild(b);
 meta(f.id).then(m=>{if(m)t.textContent=m.title+(m.artist?' - '+m.artist:'')})});
syncRate();$('#rate').onchange=e=>{S.rate=+e.target.value;store.set('rate',S.rate);applyRate();inp.focus()};
$('#tol').checked=S.tol;syncMode();showAdj();recent();
</script>
</body>
</html>
