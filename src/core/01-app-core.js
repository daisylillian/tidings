const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const R=document.documentElement;
const SHOWNAME=["","Must know","Useful","Stretch"];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const DAY=864e5;
const arr=x=>Array.isArray(x)?x:x==null||x===""?[]:[x];
const pick=(o,...ks)=>{if(o&&typeof o==="object")for(const k of ks)if(o[k]!=null&&o[k]!=="")return o[k];return undefined};
const isObj=v=>!!v&&typeof v==="object"&&!Array.isArray(v);

/* ---------- storage ----------
   Everything a pupil keeps lives in localStorage under td- keys, one key per kind of work, so saved work
   (src/features/savedwork.js) can export, import and merge them. Settings: td-set (one JSON object).
   Work: td-u-<field>, one JSON value each (U_FIELDS). td-ver and td-sw-… are reserved for saved work.
   New features store under U.notes (already covered by the saved-work rules), never in a new key. */
const U_FIELDS={saved:[],words:[],notes:{},ex:{},rc:{},studied:{},self:{},steps:{},plan:{},bookNotes:{},eggs:[]};
function lsJSON(k){const v=lsGet(k);if(v==null||v==="")return undefined;try{return JSON.parse(v)}catch(e){return undefined}}
function load(){
  const o={S:lsJSON("td-set")||{},U:{}};
  Object.keys(U_FIELDS).forEach(f=>{const v=lsJSON("td-u-"+f);if(v!==undefined&&Array.isArray(v)===Array.isArray(U_FIELDS[f]))o.U[f]=v});
  return o}
const STORED=load();
const S_DEFAULTS={show:1,size:"m",ov:"off",ovA:45,clear:false,ruler:false,calm:false,theme:"auto",chosen:false,present:false,recall:false,sound:false,morning:false,rung:false,lastAct:"1",rate:0.95,year:"11",timed:"auto",first:false,cnotes:false,big:false,spacing:"normal",contrast:false,curtainCall:false,exl:1,words:true};
const S=Object.assign({},S_DEFAULTS,STORED.S||{});
/* settings are only ever short words, numbers or true/false: anything else (say, from an edited file) falls back to its default */
Object.keys(S).forEach(k=>{const v=S[k];if(v!=null&&typeof v==="object"||typeof v==="string"&&!/^[\w.:-]{0,40}$/.test(v))S[k]=k in S_DEFAULTS?S_DEFAULTS[k]:null});
const U=Object.assign(JSON.parse(JSON.stringify(U_FIELDS)),STORED.U||{});
Object.keys(U_FIELDS).forEach(f=>{if(!U[f]||typeof U[f]!=="object")U[f]=JSON.parse(JSON.stringify(U_FIELDS[f]))});
const SAVED_AS={};   /* what each key last held, so only changed keys are written */
let svT=0,svOff=false;
function save(){if(svOff)return;
  const w=(k,v)=>{const s=JSON.stringify(v);if(SAVED_AS[k]!==s){if(lsSet(k,s))SAVED_AS[k]=s}};
  w("td-set",S);Object.keys(U_FIELDS).forEach(f=>w("td-u-"+f,U[f]))}
/* typing is saved 0.3 seconds after the last key, and at once if the page is closed or hidden first. svOff: work has just been brought in or undone,
   and this page's old copy must never be written over it (swReload, src/features/savedwork.js) */
function saveSoon(){if(svOff)return;clearTimeout(svT);svT=setTimeout(saveWaiting,300)}
function saveStop(){clearTimeout(svT);svT=0}
function saveWaiting(){if(!svT||svOff)return;saveStop();save()}
addEventListener("pagehide",saveWaiting);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")saveWaiting()});
function getPath(path){return path.split(".").reduce((o,k)=>o==null?o:o[k],U)}
function setPath(path,val){const ks=path.split(".");let o=U;for(let i=0;i<ks.length-1;i++){if(!o[ks[i]]||typeof o[ks[i]]!=="object")o[ks[i]]={};o=o[ks[i]]}o[ks[ks.length-1]]=val;saveSoon()}
const fid=path=>"f-"+path.replace(/[^\w-]/g,"-");
const ta=(path,ph,rows,label)=>`<textarea class="ta" id="${fid(path)}" data-store="${esc(path)}" rows="${rows||3}" placeholder="${esc(ph||"")}" aria-label="${esc(label||ph||"Your notes")}">${esc(getPath(path)||"")}</textarea>`;
/* notes live under U.notes.<area>…: nb("play.who") reads, nbSet writes */
const nb=p=>getPath("notes."+p);
const nbSet=(p,v)=>setPath("notes."+p,v);

/* view state kept in memory */
const V={disp:false,qf:{ch:"",act:"",th:"",kept:false,q:""},fold:{},chain:"happened",cls:"donow",game:{},exLvl:null,ring:false,photo:false,steps:{},era:"",pq:"",mg:"",mq:"",gs:{},crumbs:null};

/* ---------- art and icons (the look layer supplies ART, see src/art) ---------- */
const art=k=>(typeof ART!=="undefined"&&ART[k])||"";
const IC={lens:String((typeof ART!=="undefined"&&(ART.lensIcon||(typeof ART.lens==="string"||ART.lens instanceof String?ART.lens:"")))||""),burst:String(typeof ART!=="undefined"&&ART.burst||""),pin:art("pin"),pinned:art("pinned"),bell:art("bell")};
const pcls=id=>String(id).replace(/[^\w-]/g,"");

/* ---------- toasts: never confirm() or alert(), the artifact frame blocks them ---------- */
let toastT=0;
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true},2600)}
/* undo for the removals pupils regret: a kept line, a cleared page (memory only, the last one) */
function toastUndo(msg,act){act=act||"undoKeep";const t=$("#toast");t.innerHTML=esc(msg)+` <button type="button" class="t-undo" data-act="${act}">Undo</button>`;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true;V.undoKeep=null;V.undoNote=null},6000)}
function copyText(txt){try{navigator.clipboard.writeText(txt).then(()=>toast("Copied"),()=>toast("Select the text and copy it"))}catch(e){toast("Select the text and copy it")}}
function openDlg(d){if(!d.open){try{d.showModal()}catch(e){d.setAttribute("open","")}}}

/* ---------- timers (one at a time) ---------- */
let T=null;
const fmt=s=>{s=Math.max(0,s|0);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
function clockHTML(id,mins,label){
  const run=T&&T.id===id;const left=run?T.left:mins*60;
  return `<div class="row clockrow"><span class="clock${left<60&&run?" low":""}" data-clock="${id}">${fmt(left)}</span><button type="button" class="btn sm" data-act="tStart" data-id="${id}" data-m="${mins}">${run&&T.running?"Pause":(run?"Resume":"Start")} timer</button><button type="button" class="btn sm" data-act="tReset" data-id="${id}" data-m="${mins}">Reset</button>${label?`<span class="note">${esc(label)}</span>`:""}</div>`;
}
setInterval(()=>{if(!T||!T.running)return;T.left--;$$(`[data-clock="${T.id}"]`).forEach(c=>{c.textContent=fmt(T.left);c.classList.toggle("low",T.left<60)});$$(`[data-wax="${T.id}"]`).forEach(c=>c.style.setProperty("--p",(T.left/T.tot).toFixed(4)));if(T.left<=0){T.running=false;try{clockStrike();toast(quip("strike","Time"));if(T.id==="timed45")bump("timed")}catch(e){toast("Time")}$$(`[data-act="tStart"][data-id="${T.id}"]`).forEach(b=>b.textContent="Start timer")}},1000);

/* ---------- recall (the cover) ----------
   Recall hides answers and key words until tapped. cover(html) wraps an answer; kw(word) a key word. Both do nothing when Recall is off. */
const RECALL_BAN=`<p class="recall-ban"><b>Recall is on.</b> Key words are hidden and answers are covered: say it first, then tap to check. <button type="button" data-act="setRecall">Turn it off</button></p>`;
function cover(html,label){return S.recall?`<span class="cover" role="button" tabindex="0" data-act="uncover" aria-label="${esc(label||"Tap to show the answer")}"><span class="cover-in">${html}</span></span>`:html}
function kw(w){return S.recall?`<b class="kw" role="button" tabindex="0" data-act="uncover" aria-label="Hidden key word: tap to show">${esc(w)}</b>`:`<b class="kw">${esc(w)}</b>`}
/* spaced review (used by the games): items carry their own id; U.rc[id]={b:box,d:due,w:wrong,n:tries} */
const ITEMS={};
function mark(id,ok){const r=U.rc[id]||{b:0,d:0,w:0,n:0};r.n++;const helped=V.out&&V.out.key===id&&V.out.l.length;
  /* right again before it is due: nothing new has been remembered yet, so it stays where it is */
  if(!ok||r.d<=Date.now()){if(ok&&helped){r.b=Math.min(r.b,1)}else if(ok){r.b=Math.min(r.b+1,4)}else{r.b=0;r.w++}r.d=dayFrom([0,1,3,7,14][r.b])}U.rc[id]=r;saveSoon()}
/* the start of the day n days from now, so what was answered at five on Monday is waiting all day on Tuesday */
const dayFrom=n=>{const t=new Date();t.setHours(0,0,0,0);t.setDate(t.getDate()+n);return t.getTime()};
const dueItems=()=>Object.keys(U.rc).filter(id=>ITEMS[id]&&U.rc[id].d<=Date.now()).map(id=>ITEMS[id]);
const notYet=()=>Object.keys(U.rc).filter(id=>ITEMS[id]&&U.rc[id].w>0&&U.rc[id].b<=1).map(id=>ITEMS[id]);

/* ---------- settings ---------- */
const HOST_THEME=R.getAttribute("data-theme");
const OVC={off:"transparent",cream:"#FFF1BF",peach:"#FFD2AE",rose:"#FFC3D0",mint:"#C4EFD2",blue:"#BCDDF7",lavender:"#DCCAF5",grey:"#CFCFCF"};
const THEME_BASE=[["auto","Auto"],["candle","Candlelight"],["snow","Snowlight"],["fog","Fog"]];
/* All the year: the lighting Topper’s list gives once every secret is found (html[data-theme="allyear"]) */
const themeNames=()=>THEME_BASE.concat(S.curtainCall?[["allyear","All the year"]]:[]);
/* Year 10 meets timed tasks later: they stay behind a switch until Timed tasks is turned on (Year 11 has it on) */
const timedOn=()=>S.timed==="on"||(S.timed!=="off"&&S.year==="11");
function applySettings(){
  R.dataset.show=S.show;R.dataset.size=S.size;R.dataset.year=S.year;R.dataset.timed=timedOn()?"on":"off";
  if(S.first)R.dataset.first="";else delete R.dataset.first;
  if(S.big)R.dataset.tap="large";else delete R.dataset.tap;
  if(S.spacing==="wide"||S.spacing==="wider")R.dataset.spacing=S.spacing;else delete R.dataset.spacing;
  if(S.contrast)R.dataset.contrast="high";else delete R.dataset.contrast;
  if(S.theme==="allyear"&&!S.curtainCall)S.theme="auto";
  if(S.clear)R.dataset.read="clear";else delete R.dataset.read;
  if(S.calm)R.dataset.calm="";else delete R.dataset.calm;
  if(S.present)R.dataset.present="";else delete R.dataset.present;
  if(S.recall)R.dataset.recall="";else delete R.dataset.recall;
  if(S.morning)R.dataset.morning="";else delete R.dataset.morning;
  if(S.theme==="auto"){if(HOST_THEME)R.setAttribute("data-theme",HOST_THEME);else R.removeAttribute("data-theme")}else R.setAttribute("data-theme",S.theme);
  const o=$("#overlay"),on=S.ov!=="off"&&OVC[S.ov];o.hidden=!on;if(on){o.style.setProperty("--ov",OVC[S.ov]);o.style.setProperty("--ov-a",String(S.ovA/100))}
  $("#ruler").hidden=!S.ruler;
  drawTools();save();
}
document.addEventListener("pointermove",e=>{if(S.ruler){$("#ruler").style.top=(e.clientY-23)+"px"}},{passive:true});

/* ---------- bar ---------- */
const SHOWTIP=["","The core: the lines, the plain meaning, the main method","Adds context, links between lines and models","Everything: rival readings, a word to zoom on, a question to argue"];
const showBtns=()=>[[1,"Must know"],[2,"+ Useful"],[3,"+ Stretch"]].map(([v,l])=>`<button type="button" data-act="setShow" data-v="${v}" aria-pressed="${S.show===v}" title="${SHOWTIP[v]}">${l}</button>`).join("");
const segBtns=(act,cur,opts)=>opts.map(([v,l])=>`<button type="button" data-act="${act}" data-v="${v}" aria-pressed="${String(cur)===String(v)}">${l}</button>`).join("");
const SHOWHINT={1:"The core first.",2:"More notes, more models.",3:"Argue about it."};
const SRCH_IC=`<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12.8 12.8 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
/* the Step by step stairs: the same drawing as in the sister books */
const STAIRS_IC=`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M2 21H18V6H14V10H10V14H6V18H2Z"/><path fill="currentColor" opacity=".55" d="M18 2H22V21H18Z"/></svg>`;
/* the bar: on a phone (640px and under) only Show, Step by step, Search and Settings stay (.ph-hide); Year, Present and Recall live in Settings there */
/* redrawing the toolbar keeps your place in an open Settings panel (on a phone it used to jump to the top; Daisy, 12 Dec 2026) */
function drawTools(){const dp=$("#disp-panel"),sy=dp?dp.scrollTop:0;drawToolsNow();const d2=$("#disp-panel");if(d2&&sy)d2.scrollTop=sy}
function drawToolsNow(){
  const t=$("#tools"),onSteps=ROUTE.v==="steps";
  const ae=document.activeElement,fk=ae&&t.contains(ae)?{id:ae.id,a:ae.dataset.act,k:ae.dataset.k,v:ae.dataset.v}:null;
  t.innerHTML=`
  <span class="grp grp-show"><span class="lab" id="lab-show">Show</span><span class="seg" role="group" aria-labelledby="lab-show">${showBtns()}</span><span class="showhint ph-hide">${SHOWHINT[S.show]}</span></span>
  <button type="button" class="tog tool-steps" id="t-steps" data-act="stepsBtn" aria-pressed="${onSteps}" title="${onSteps?"Back to the full guide, where you were":"Five short steps through the novella"}">${STAIRS_IC}<span>${onSteps?"Full site":"Step by step"}</span></button>
  <span class="sp"></span>
  <span class="grp grp-year ph-hide"><span class="lab" id="lab-yr">Class</span><span class="seg" role="group" aria-labelledby="lab-yr">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span></span>
  <button type="button" class="tog ph-hide" id="t-present" data-act="tglS" data-k="present" aria-pressed="${!!S.present}" title="Larger text for the board"><i class="dot" aria-hidden="true"></i>Present</button>
  <button type="button" class="tog ph-hide" id="t-recall" data-act="setRecall" aria-pressed="${!!S.recall}" title="Hide key words and answers so you can test yourself"><i class="dot" aria-hidden="true"></i>Recall</button>
  <button type="button" class="tog srch" data-act="openSearch" title="Search quotations, characters, themes and terms" aria-keyshortcuts="/">${SRCH_IC}<span>Search</span><kbd aria-hidden="true">/</kbd></button>
  <span class="disp"><button type="button" class="tog" id="t-settings" data-act="toggleDisp" aria-expanded="${V.disp}" aria-controls="disp-panel"><span>Settings</span></button>${V.disp?dispPanel():""}</span>
  <button type="button" class="tog tool-help ph-hide" id="t-help" data-go="help" aria-keyshortcuts="?" title="Every tool, explained (press ?)"><span>How to use</span></button>
`;
  fitHint();fitPanel();
  if(fk){let el=fk.id?document.getElementById(fk.id):null;if(!el&&fk.a)el=$$(`#tools [data-act="${fk.a}"]`).find(x=>x.dataset.k===fk.k&&x.dataset.v===fk.v);if(el)try{el.focus({preventScroll:true})}catch(e){}}
}
/* the hint after Show shows only while the whole strip fits on one row without spilling, as in the sister books */
function fitHint(){const t=$("#tools"),h=t&&$(".showhint",t);if(!h)return;h.classList.remove("hint-off");if(!h.offsetWidth)return;
  const tops=[...t.children].filter(e=>e.offsetWidth&&e.offsetHeight>4).map(e=>e.getBoundingClientRect().top);if(Math.max(...tops)-Math.min(...tops)>16||t.scrollWidth>t.clientWidth+1)h.classList.add("hint-off")}
/* the Settings panel hangs from the right of its button; when the toolbar wraps and the button sits near the left edge, it lines up with the button's left instead of running off the page, and it is never taller than the space below it */
function fitPanel(){const p=$("#disp-panel");if(!p)return;p.style.left=p.style.right=p.style.maxHeight="";if(getComputedStyle(p).position==="fixed")return;
  const r=p.getBoundingClientRect(),w=document.documentElement.clientWidth;
  if(r.left<8){const b=p.parentElement.getBoundingClientRect().left;p.style.right="auto";p.style.left=Math.max(8,Math.min(b,w-r.width-8))-b+"px"}
  const room=innerHeight-r.top-12;if(r.top>0&&r.height>room)p.style.maxHeight=Math.max(240,room)+"px"}
addEventListener("resize",()=>{fitHint();fitPanel()},{passive:true});
try{document.fonts&&document.fonts.ready.then(()=>{fitHint();fitPanel()})}catch(e){}
const TABS=[
 [["play","Timeline","Every moment of the five staves, in order"],["read","Novella","The whole text, one moment at a time"],["people","Characters","Who they are, what they show and how Scrooge changes"],["ideas","Themes","The big ideas, and the readings that compete"],["context","Context","1843, the Poor Law, Dickens and Christmas"],["quotes","Quotes","Every quotation to explode, keep and weigh"],["trace","Trace","Follow a character or a theme through all five staves"],["glossary","Glossary","Every term, with a line to show it"]],
 [["write","Write","Thesis, plan, upgrade, check, draft and time it"],["games","Games","Review today, who said it, fill the gap and more"],["soon","Test soon","Ten minutes, thirty, or the night before, and a planner to a date"]],
 [["exam","Exam room","Marks, past questions, decoder and models"],["extract","Extract","A real extract, then the essay, against the clock"],["organiser","Organiser","One printable page to revise from"]],
 [["book","My notebook","Kept lines, notes, seals and your trail"],["classroom","Classroom","Boards for the front of the room"]]];
const GROUP_NAMES=["Learn the novella","Practise","The exam","Yours"];
const TABOF={places:"play",listen:"soon",word:"trace",critics:"ideas",lesson:"classroom",sheets:"classroom",homework:"classroom",parts:"classroom",recap:"play",letter:"book",with:"read",act:"play",lantern:"play",allyear:"play",person:"people",arcs:"people",idea:"ideas",pastq:"exam",pencil:"exam",decode:"exam",models:"exam",essays:"exam",planner:"soon",fireside:"soon"};
const ABOUT_LINKS=[["edna","Topper’s list","Secrets you have found, and riddles for the rest"],["help","How to use","Every tool, in a few lines"]];
/* the tabs come in their groups (Learn the novella, Practise, The exam, Yours), divided by a fine rule as in the sister books */
const tabsHTML=menu=>TABS.map((g,i)=>{const b=g.map(([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}"${menu?"":` title="${t}"`}>${l}${menu?`<small>${t}</small>`:""}</button>`).join("");return menu?b:`<span class="tgrp" role="group" aria-label="${GROUP_NAMES[i]}"><span class="tg-b">${b}</span></span>`}).join("");
const MENU_EMB=["learn","practise","examroom","notebook"];
const mItem=([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}">${artOf("emblem",v)?`<span class="nt-e" aria-hidden="true">${artOf("emblem",v)}</span>`:""}<span>${l}<small>${t}</small></span></button>`;
/* the Menu (Hereafter's): Title page, then one folding group per tab group; each time it opens, the group holding the current page is open and the rest are shut */
const mGroup=(i,name,items)=>`<div class="mg"><button type="button" class="mg-h" id="mg-h-${i}" data-act="mgTog" aria-expanded="false" aria-controls="mg-l-${i}">${name}</button><div class="mg-l" id="mg-l-${i}" role="group" aria-labelledby="mg-h-${i}" hidden>${items.map(mItem).join("")}</div></div>`;
const menuHTML=()=>`<button type="button" class="ntab m-top" data-tab="home" data-go="home">Title page</button>`+TABS.map((g,i)=>mGroup(i,GROUP_NAMES[i],g)).join("")+mGroup(TABS.length,"About the book",ABOUT_LINKS);
function mgSet(g,on){const h=g&&g.querySelector(".mg-h"),l=g&&g.querySelector(".mg-l");if(!h||!l)return;h.setAttribute("aria-expanded",String(on));l.hidden=!on}
function mgOpenCurrent(){const m=$("#menu");if(!m)return;const cur=m.querySelector('.mg [aria-current="true"]'),gc=cur&&cur.closest(".mg");m.querySelectorAll(".mg").forEach((g,i)=>mgSet(g,gc?g===gc:i===0))}
function syncTabs(r){const cur=TABOF[r.v]||r.v;$$("[data-tab]").forEach(b=>b.setAttribute("aria-current",String(b.dataset.tab===cur)));const mb=$("#menu-btn");if(mb){const t=$(`#tabs [data-tab="${cur}"]`);$(".mb-now",mb).textContent=t?t.textContent:r.v==="home"?"Title page":""}}
function closeMenu(){const m=$("#menu");if(m&&!m.hidden){m.hidden=true;$$('[data-act="menu"]').forEach(x=>x.setAttribute("aria-expanded","false"))}}
const tgBtn=(act,k,label,on,title)=>`<button type="button" class="tog" data-act="${act}"${k?` data-k="${k}"`:""} aria-pressed="${!!on}" title="${esc(title||"")}">${label}</button>`;
function dispPanel(){
  return `<div class="disp-panel" id="disp-panel" role="group" aria-label="Settings">
   <div class="dp-top"><span class="dp-t">Settings</span><button type="button" class="btn sm" data-act="toggleDisp">Done</button></div>
   <div class="dp-g"><span class="dp-h">Quick set-ups</span><div class="row">${[["first","First time through","Must know, Recall off"],["revise","Revising","Useful, Recall on"],["plain","Plain and steady","Clear reading, calmer motion"]].map(([k,l,t])=>`<button type="button" class="btn sm" data-act="preset" data-k="${k}" title="${t}">${l}</button>`).join("")}</div><p class="note">Each one changes only what it says. You can change anything afterwards.</p></div>
   <div class="dp-g"><span class="dp-h">Who’s reading</span><span class="seg" role="group" aria-label="Year group">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span><p class="note">${S.year==="10"?"Year 10: timed tasks wait until you switch them on below.":"Year 11: timed tasks are on."}</p></div>
   <div class="dp-g"><span class="dp-h">How much help</span><div class="dp-tg">
     ${tgBtn("setRecall","","Recall",S.recall,"Hide key words and answers so you can test yourself")}
     ${tgBtn("tglS","first","First reading",S.first,"Hide what happens later until you have marked each stave as read")}${tgBtn("tglS","cnotes","Content notes",S.cnotes,"A short note before pages that deal with death, grief or a child’s illness")}
     ${tgBtn("tglTimed","","Timed tasks",timedOn(),"Show the 50-minute practice and timers")}</div>
     <p class="note">Recall hides key words and covers answers: say it first, then tap to check. First reading keeps later staves under wraps.</p></div>
   <div class="dp-g"><span class="dp-h">How it looks</span>
   <div class="disp-row"><span class="lab">Text size</span><span class="seg" role="group" aria-label="Text size">${segBtns("setSize",S.size,[["s","A−"],["m","A"],["l","A+"],["xl","A++"]])}</span></div>
   <div class="disp-row"><span class="lab">Line and letter spacing</span><span class="seg" role="group" aria-label="Line and letter spacing">${segBtns("setSpacing",S.spacing||"normal",[["normal","Normal"],["wide","Wide"],["wider","Wider"]])}</span></div>
   <div class="disp-row"><span class="lab" id="lab-ov">Colour overlay</span><span class="ov-sw" role="group" aria-labelledby="lab-ov">${Object.keys(OVC).map(k=>`<button type="button" data-act="setOv" data-v="${k}" aria-pressed="${S.ov===k}" aria-label="${k} overlay" title="${k}" style="--sw:${OVC[k]}"></button>`).join("")}</span>
     <label class="row" for="ov-str"><span class="lab">Strength</span><input type="range" id="ov-str" data-in="ovStr" min="10" max="100" step="5" value="${S.ovA}" ${S.ov==="off"?"disabled":""}><output class="mono">${S.ovA}%</output></label></div>
   <div class="disp-row"><span class="lab">Lighting</span><span class="seg" role="group" aria-label="Lighting">${segBtns("setTheme",S.theme,themeNames())}</span></div>
   <div class="dp-tg">
     ${tgBtn("tglS","present","Present",S.present,"Larger text for the board")}${tgBtn("tglS","big","Bigger buttons",S.big,"Larger tap targets")}${tgBtn("tglS","contrast","High contrast",S.contrast,"Black and white, stronger colours, no paper texture")}
     ${tgBtn("tglS","clear","Clear reading",S.clear,"Plainer font, larger text")}${tgBtn("tglS","ruler","Reading ruler",S.ruler,"A band that follows your pointer")}
     ${tgBtn("tglS","calm","Calmer motion",S.calm,"Turn off animation")}${tgBtn("tglS","words","Word help",S.words!==false,"A dotted line under hard words. Press one for its meaning")}${tgBtn("tglS","sound","Sound",S.sound,"The bells and the clock make a sound")}
     ${tgBtn("tglS","morning","Morning",S.morning,"Bright Christmas-morning light, as when Scrooge throws open the window")}</div>
   </div>
   <div class="dp-g"><span class="dp-h">Your work</span><div class="row"><button type="button" class="btn sm" data-sw-open>Save or move my work</button></div><p class="note">Your work stays in this browser. Save it to a file to take it to another computer.</p></div>
   <div class="dp-g"><span class="dp-h">About the book</span><div class="row">${ABOUT_LINKS.map(([v,l])=>`<button type="button" class="btn sm" data-go="${v}">${l}</button>`).join("")}</div></div>
  </div>`;
}

/* ---------- routes ----------
   VIEWS.name=(a,b)=>html draws #name.a.b. Add every new name to SECTION (and SUB). Clicks are data-act → ACT, navigation data-go,
   inputs data-in / data-ch, and data-store saves a textarea into U by dotted path. */
const VIEWS={},AFTER={};
const SECTION={home:"",places:"play",listen:"soon",start:"",critics:"",lesson:"",sheets:"",homework:"",parts:"",recap:"",letter:"",play:"play",act:"play",lantern:"play",allyear:"play",read:"",people:"",person:"",arcs:"",ideas:"",idea:"",context:"",quotes:"quotes",trace:"",word:"",with:"",steps:"",write:"write",exam:"exam",pastq:"exam",decode:"exam",models:"exam",essays:"exam",clock:"exam",extract:"exam",pencil:"exam",organiser:"organiser",glossary:"",soon:"soon",planner:"soon",fireside:"soon",games:"games",book:"",classroom:"",edna:"",help:""};
const SUB_LABEL={soon:"Test soon",play:"Timeline",quotes:"Quotations",write:"Write",exam:"Exam room",games:"Games",organiser:"Organiser"};
const SUBROUTES=["games","quotes","write","organiser"];
const SUB={
 play:()=>[["play","Timeline"]].concat((typeof ACTS!=="undefined"?ACTS:[]).map(a=>["act."+a.n,actLabel(a.n)]),[["lantern","Magic lantern"]].concat(typeof PLACES!=="undefined"?[["places","The places"]]:[],[["recap","The story in two minutes","Two minutes"]]).concat(typeof ALLYEAR!=="undefined"?[["allyear","All the year"]]:[])),
 quotes:()=>[["quotes","The bank"]].concat(WGH.length?[["quotes.weigh","Weigh the evidence"]]:[],CLN.length?[["quotes.clinic","Interpretation clinic"]]:[]),
 write:()=>[["write","Write"],["write.thesis","Thesis builder","Thesis"],["write.plan","Essay planner","Plan"],["write.ledger","Strike a balance","Balance"],["write.argue","Questions to argue","Argue"],["write.worked","Worked examples","Examples"],["write.slips","A paragraph in slips","Slips"],["write.fade","Lose the frame","Frames"],["write.open","First sentences","Openings"],["write.leap","Out of the extract","Beyond"],["write.carry","Carry it on","Carry"],["write.upgrade","Sentence upgrade","Upgrade"],["write.context","Fold in the context","Context"],["write.check","AO check","Check"],["write.fix","Find and fix","Fix"],["write.twoq","Two questions","Two ways"],["write.drc","Draft and revise","Draft"],["write.timed","50 minutes","Timed"]],
 exam:()=>[["exam","Exam room"],["pencil","Mark the extract","Mark it"],["extract","Extract to essay"],["pastq","Past questions"],["decode","Question decoder"],["models","Model answers"],["essays","Whole essays"],["clock","Exam clock"]],
 soon:()=>[["soon","Test soon"],["planner","Planner"]].concat(typeof FIRESIDE!=="undefined"?[["fireside","By the fireside"]]:[]).concat(typeof LISTEN!=="undefined"?[["listen","Listen and answer"]]:[]),
 organiser:()=>ORG_SUB(),
 games:()=>[["games","All games"],["games.review","Review today"],["games.who","Who said it?"],["games.gap","Fill the gap"],["games.order","Order the story"],["games.tf","True or false"],["games.grade","Guess the grade"],["games.cards","Postcards"]]
};
let LASTKEY="",ROUTE={v:"home",a:"",b:"",key:"home"};
function parse(){let h="";try{h=decodeURIComponent((location.hash||"").replace(/^#/,""))}catch(e){h=""}h=h||"home";const [v,a,b]=h.split(".");return {v:VIEWS[v]?v:"home",a:a||"",b:b||"",key:VIEWS[v]?h:"home"}}
/* GOING: this change of page is the guide's own. Any other (Back, Forward, a link) also closes whatever is open on top. */
let GOING=0;
function go(h){if(h==="help"){openHelp();return}if((location.hash||"").replace(/^#/,"")===h)render(false);else{GOING=1;location.hash=h}}
const PAGE_TITLES={home:"Title page",pencil:"Mark the extract",places:"The places",listen:"Listen and answer",start:"Find your place",critics:"What readers have said",lesson:"A whole lesson",sheets:"Sheets to print",homework:"Homework to set",parts:"Read it in parts",recap:"The story in two minutes",letter:"A letter from Scrooge",play:"Timeline",lantern:"Magic lantern",allyear:"All the year",read:"The novella",people:"Characters",arcs:"Arcs and the map",trace:"Trace",word:"Follow a word",with:"Read with me",write:"Write",organiser:"Knowledge organiser",ideas:"Themes",context:"Context",quotes:"Quotations",steps:"Step by step",exam:"Exam room",pastq:"Past questions",decode:"Question decoder",models:"Model answers",essays:"Whole essays",clock:"Exam clock",extract:"Extract to essay",glossary:"Glossary",soon:"Test soon",planner:"Revision planner",fireside:"By the fireside",games:"Games",book:"My notebook",classroom:"Classroom",edna:"Topper’s list",help:"How to use"};
function routeTitle(r){
  if(r.v==="steps"&&r.a){const s=(typeof SBS_STEPS!=="undefined"?SBS_STEPS:[]).find(x=>x.id===r.a);if(s)return "Step "+s.n+": "+s.t;if(r.a==="teachers")return "Teaching with Step by step"}
  if(r.v==="read")return "Read "+actLabel(r.a||1);
  if(r.v==="act"){const a=ACTN(r.a);return a?a.title||actLabel(r.a):actLabel(r.a)}
  if(r.v==="person"){const p=PERSON(r.a);return p?p.name:"Characters"}
  if(r.v==="idea"){const i=IDEA(r.a);return i?i.name:"Themes"}
  if(r.v==="trace"&&r.b){const t=r.a==="person"?whoName(r.b):r.a==="idea"&&IDEA(r.b)?IDEA(r.b).name:r.a==="motif"&&MOT.find(m=>m.id===r.b)?MOT.find(m=>m.id===r.b).name:"";if(t)return "Trace: "+t}
  const sec=SECTION[r.v];
  if(r.a&&sec&&SUB[sec]&&SUBROUTES.includes(r.v)){const g=(SUB[sec]().find(x=>x[0]===r.v+"."+r.a)||[])[1];if(g)return g}
  return PAGE_TITLES[r.v]||r.v}
/* Your trail: the last 30 pages opened (key, title, time), newest first, kept in U.notes.trail */
function trailAdd(r){if(r.v==="home"||r.v==="book")return;const t=U.notes.trail=Array.isArray(U.notes.trail)?U.notes.trail:[];const key=r.key;if(t[0]&&t[0].split("\t")[0]===key)return;
  U.notes.trail=[key+"\t"+routeTitle(r)+"\t"+new Date().toISOString()].concat(t.filter(x=>x.split("\t")[0]!==key)).slice(0,30);saveSoon()}
let RENDERS=0;
/* a redraw replaces the page's HTML, which would drop the keyboard back to the top: remember the control that was in use, and return to it
   (or to its neighbour of the same kind, or to the page's heading) unless the action has already moved the focus somewhere better */
const fAttrs=el=>[...el.attributes].filter(a=>/^data-/.test(a.name)).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join("");
function focusWas(){const e=document.activeElement,m=$("#main");if(!e||e===document.body||!m||!m.contains(e))return null;const t=e.tagName.toLowerCase(),d=fAttrs(e),act=e.dataset.act?`${t}[data-act="${CSS.escape(e.dataset.act)}"]`:"",of=s=>[...m.querySelectorAll(s)].indexOf(e);
  let c=null;try{c=/^(textarea|input)$/.test(t)?[e.selectionStart,e.selectionEnd]:null}catch(x){}
  return {id:e.id,sel:d?t+d:"",at:d?of(t+d):0,act,actAt:act?of(act):0,c}}
function focusBack(k){if(!k||document.activeElement&&document.activeElement!==document.body)return;const m=$("#main"),ok=x=>x&&x.isConnected&&!x.disabled&&x.getClientRects().length?x:null,nth=(s,i)=>{if(!s)return null;const L=[...m.querySelectorAll(s)];return ok(L[i])||ok(L[0])};
  const e=ok(k.id&&document.getElementById(k.id))||nth(k.sel,k.at)||nth(k.act,k.actAt);if(e){e.focus({preventScroll:true});if(k.c&&k.c[0]!==null)try{e.setSelectionRange(k.c[0],k.c[1])}catch(x){}return}
  const h=ok($("#main [data-next]"))||ok($("#main .h2"))||m;if(h){if(!h.hasAttribute("tabindex")&&!/^(BUTTON|INPUT|TEXTAREA|A)$/.test(h.tagName))h.tabIndex=-1;h.focus({preventScroll:true})}}
/* One page is worked out once. A write to <html> restyles everything, and a measurement (offsetTop, scrollWidth) makes the browser do it there and then;
   mixing the two did it five times for each page. So: write to the root only when something has changed, and keep the measuring for the end (later). */
const rootVar=(k,v)=>{if(R.style.getPropertyValue(k)!==v)R.style.setProperty(k,v)};
const rootData=(k,v)=>{if(R.dataset[k]!==v)R.dataset[k]=v};
let LATER=null;const later=f=>LATER?LATER.push(f):f();
const laterRun=()=>{const l=LATER;LATER=null;(l||[]).forEach(f=>{try{f()}catch(e){console.error(e)}})};
function render(keep){
  if(location.hash==="#help"){try{history.replaceState(null,"","#"+(LASTKEY||"home"))}catch(e){}setTimeout(openHelp,0);if(LASTKEY)return}
  const r=parse();const same=r.key===LASTKEY,within=!same&&ROUTE&&ROUTE.v===r.v;const y=window.scrollY;
  if(!same&&T&&!keep&&ROUTE.v!==r.v){T.running=false}
  ROUTE=r;LASTKEY=r.key;const wasSteps=document.documentElement.dataset.view==="steps";rootData("view",r.v);LATER=[];if(wasSteps&&r.v!=="steps")later(fitHint);
  if(r.v!=="steps")V.fullKey=r.key;
  let html="";try{html=VIEWS[r.v](r.a,r.b)}catch(e){console.error(e);html='<div class="empty"><b>Something went wrong</b>This page could not be drawn. Try the title page.</div>'}
  try{html=cnoteInto(r,html)}catch(e){console.error(e)}
  if(S.recall&&!["classroom","help"].includes(r.v))html=RECALL_BAN+html;
  let rib="";try{rib=ribbonHTML(r)}catch(e){console.error(e)}
  const fw=keep||same?focusWas():null;
  $("#main").innerHTML=`<div class="view${keep||same?" still":within?" within":""}" id="v-${r.v}" data-view="${esc(r.v)}"${r.a?` data-sub="${esc(r.a)}"`:""}>${rib}${html}</div>`;
  if(r.v==="act"&&r.a&&S.lastAct!==String(r.a)){S.lastAct=String(r.a);saveSoon()}
  rootData("act",r.v==="act"&&r.a?String(r.a):String(S.lastAct||"1"));
  subnav(r);syncTabs(r);closeMenu();
  try{crumbs(r)}catch(e){console.error(e)}
  try{foldPanels(r)}catch(e){console.error(e)}
  try{AFTER[r.v]&&AFTER[r.v](r.a,r.b)}catch(e){console.error(e)}
  try{autoNext(r)}catch(e){console.error(e)}
  try{dykSlip(r)}catch(e){console.error(e)}
  try{eggTag()}catch(e){console.error(e)}
  try{whClose();wordHelp($("#main"))}catch(e){console.error(e)}
  try{if(typeof scrapsPlace==="function")scrapsPlace(r)}catch(e){console.error(e)}
  try{cameoPlay()}catch(e){console.error(e)}
  if(!same){RENDERS++;try{if(Date.now()-EGGAT>1200)ACT.closeE();trailAdd(r);eggVisit(r)}catch(e){console.error(e)}}
  try{setTimeout(checkSeals,80)}catch(e){}
  const st=$("#t-steps");if(st){const on=r.v==="steps";st.setAttribute("aria-pressed",String(on));st.title=on?"Back to the full guide, where you were":"Five short steps through the novella";const sl=$("span",st);if(sl)sl.textContent=on?"Full site":"Step by step"}
  if(!keep&&!same){try{arriveSay(r)}catch(e){console.error(e)}}
  setStick();laterRun();
  if(keep||same)window.scrollTo(0,y);
  else if(r.b&&document.getElementById("pn-"+r.b)){const el=document.getElementById("pn-"+r.b),d=el.closest("details");if(d)d.open=true;el.scrollIntoView()}
  else window.scrollTo(0,0);
  if(TRAIL_Y!==null&&!keep&&!same){const ty=TRAIL_Y;requestAnimationFrame(()=>window.scrollTo(0,ty))}TRAIL_Y=null;
  focusBack(fw);
  if(!keep&&!same){try{arrive()}catch(e){console.error(e)}}
}
const rerender=()=>render(true);
function subnav(r){
  const sec=SECTION[r.v],n=$("#subnav");
  if(!SUB[sec]){n.hidden=true;n.innerHTML="";return}
  n.hidden=false;
  const cur=r.v+(r.a&&SUBROUTES.concat(["act"]).includes(r.v)?"."+r.a:"");
  /* Write has seventeen tools: show the three stages, and the tools of the stage you are in (26 Dec 2026) */
  const grp=sec==="write"&&typeof WRITE_GROUPS!=="undefined"?WRITE_GROUPS:null,on=grp&&(grp.find(g=>g[2].includes(r.a))||["","",[]]);
  if(grp){const L=SUB.write(),b=([v,l,short])=>`<button type="button" data-go="${v}" aria-current="${v===cur}">${short||l}</button>`;n.dataset.sec="write";
    n.innerHTML=`<span class="sr">Write: views</span>`+b(L[0])+grp.map(g=>`<button type="button" class="sub-g" data-go="write.${g===on?r.a:g[2][0]}" aria-expanded="${g===on}">${g[0]}</button>`+(g===on?L.filter(x=>g[2].includes(x[0].slice(6))).map(b).join(""):"")).join("");later(()=>subStrip(n,true));return}
  delete n.dataset.sec;
  n.innerHTML=`<span class="sr">${esc(SUB_LABEL[sec]||"Views")}: views</span>`+SUB[sec]().map(([v,l,short])=>`<button type="button" data-go="${v}" aria-current="${v===cur||(v===r.v&&(v==="play"||v==="lantern"))}">${short||l}</button>`).join("");
  later(()=>subStrip(n,true));
}
/* on a phone five or more views run on one line that slides sideways (look: .subnav in the shared styles); the current one
   starts in the middle, and data-more says which edge has more to come, so that edge fades */
function subStrip(n,centre){
  const c=centre&&n.querySelector('[aria-current="true"]'),mark=()=>{const most=n.scrollWidth-n.clientWidth;n.dataset.more=most<3?"":(n.scrollLeft>2?"l":"")+(n.scrollLeft<most-2?"r":"")};
  if(c)n.scrollLeft=c.offsetLeft-n.offsetLeft-(n.clientWidth-c.offsetWidth)/2;
  n.onscroll=mark;mark();
}
addEventListener("resize",()=>{const n=$("#subnav");if(n&&!n.hidden)subStrip(n)},{passive:true});
/* --mast-h: the masthead's height above the tabs, so the look can stick the masthead with the tabs and tools showing (--mast-v is what stays)
   (html[data-stick] .mast{position:sticky;top:calc(var(--mast-h) * -1)}). Kept up to date by a ResizeObserver, resize and setting changes. */
/* a tab group that wraps to a new row drops its dividing rule (.row-start) */
function tabRows(){const g=$$("#tabs .tgrp"),y=g.map(e=>e.offsetTop);g.forEach((e,i)=>{const on=i>0&&y[i]>y[i-1]+4;if(e.classList.contains("row-start")!==on)e.classList.toggle("row-start",on)})}
function setMastH(){try{tabRows()}catch(e){}const m=$("#mast");if(!m)return;const h=headPin(m),st=getComputedStyle(m).position==="sticky",v=st?m.offsetHeight-h:46;rootVar("--mast-h",h+"px");rootVar("--mast-v",v+"px");rootData("stick","")}
try{const m=document.getElementById("mast");if(m&&window.ResizeObserver)new ResizeObserver(()=>setMastH()).observe(m)}catch(e){}
try{document.fonts&&document.fonts.ready.then(()=>tabRows());addEventListener("resize",()=>tabRows(),{passive:true})}catch(e){}
function setStick(){const b=$(".bar"),v=b&&(getComputedStyle(b).position==="sticky"?b.offsetHeight+14:14);setMastH();if(b)rootVar("--stick",v+"px")}
window.addEventListener("resize",setStick);
window.addEventListener("hashchange",()=>{if(!GOING)$$("dialog[open]").forEach(d=>d.close());GOING=0;render(false)});

/* ---------- events ---------- */
const ACT={},IN={},CH={};
document.addEventListener("click",e=>{
  const eg=e.target.closest("[data-egg]");if(eg)try{eggTap(eg.dataset.egg,eg)}catch(x){console.error(x)}
  const g=e.target.closest("[data-go]");
  if(g){e.preventDefault();if($("#sdlg").open)$("#sdlg").close();if($("#dlg").open)$("#dlg").close();if(g.dataset.go!=="help"&&$("#hdlg").open)$("#hdlg").close();go(g.dataset.go);return}
  const a=e.target.closest("[data-act]");
  if(a&&ACT[a.dataset.act]){ACT[a.dataset.act](a,e);return}
  if(V.disp&&!e.target.closest(".disp")){V.disp=false;drawTools()}
  if(!e.target.closest("#menu,#menu-btn"))closeMenu();
});
document.addEventListener("keydown",e=>{
  if(e.key==="/"&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();ACT.openSearch()}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches('[role="button"][data-act],[role="link"][data-go]')&&e.target.click){e.preventDefault();e.target.click()}
  if(e.key==="Escape"&&V.disp){V.disp=false;drawTools();const sb=$("#t-settings");if(sb)sb.focus()}
  if(e.key==="Escape"){const m=$("#menu"),inside=m&&!m.hidden&&m.contains(document.activeElement);closeMenu();if(inside)$("#menu-btn").focus()}
});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.store){setPath(t.dataset.store,t.value)}if(t.dataset.in&&IN[t.dataset.in])IN[t.dataset.in](t,e)});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.ch&&CH[t.dataset.ch])CH[t.dataset.ch](t,e)});

ACT.setShow=b=>{S.show=+b.dataset.v;S.chosen=true;V.exLvl=null;applySettings();rerender();if($("#dlg").open)exRedraw()};
ACT.mgTog=b=>mgSet(b.closest(".mg"),b.getAttribute("aria-expanded")!=="true");
ACT.menu=b=>{const m=$("#menu"),open=m.hidden;if(open)mgOpenCurrent();m.hidden=!open;$$('[data-act="menu"]').forEach(x=>x.setAttribute("aria-expanded",String(open)));if(open){const f=m.querySelector("button");f&&f.focus()}};
ACT.preset=b=>{const k=b.dataset.k;
  if(k==="first")Object.assign(S,{show:1,recall:false});
  else if(k==="revise")Object.assign(S,{show:2,recall:true});
  else Object.assign(S,{clear:true,calm:true});
  S.chosen=true;V.disp=false;applySettings();rerender();toast({first:"Set up for a first time through",revise:"Set up for revising",plain:"Plain and steady: clear reading, calmer motion"}[k])};
ACT.toggleDisp=()=>{V.disp=!V.disp;drawTools();if(V.disp){const f=$("#disp-panel button");f&&f.focus()}};
ACT.setSize=b=>{S.size=b.dataset.v;applySettings();setStick()};
ACT.setSpacing=b=>{S.spacing=b.dataset.v;applySettings();setStick()};
ACT.setOv=b=>{S.ov=b.dataset.v;applySettings()};
IN.ovStr=t=>{S.ovA=+t.value;const o=$("#overlay");o.style.setProperty("--ov-a",String(S.ovA/100));t.nextElementSibling.textContent=S.ovA+"%";saveSoon()};
ACT.setTheme=b=>{S.theme=b.dataset.v;applySettings();if(S.theme==="allyear")try{curtainRise()}catch(e){}};
ACT.tglS=b=>{S[b.dataset.k]=!S[b.dataset.k];applySettings();setStick();if(["recall","first","cnotes","big","words"].includes(b.dataset.k))rerender();if(b.dataset.k==="morning")try{eggMorning(S.morning)}catch(e){console.error(e)}};
ACT.tglTimed=()=>{S.timed=timedOn()?"off":"on";applySettings();rerender()};
ACT.setYear=b=>{S.year=b.dataset.v;S.timed="auto";S.chosen=true;applySettings();rerender()};
ACT.stepsBtn=()=>{if(ROUTE.v==="steps")go(V.fullKey&&V.fullKey!=="steps"?V.fullKey:"home");else go("steps")};
ACT.setRecall=()=>{S.recall=!S.recall;applySettings();rerender();if($("#dlg").open)exRedraw()};
ACT.uncover=b=>{b.classList.toggle("shown")};
ACT.tStart=b=>{const id=b.dataset.id,m=+b.dataset.m;if(T&&T.id===id){T.running=!T.running}else{T={id,left:m*60,tot:m*60,running:true}}$$(`[data-act="tStart"][data-id="${id}"]`).forEach(x=>x.textContent=(T.running?"Pause":"Resume")+" timer")};
ACT.tReset=b=>{const id=b.dataset.id,m=+b.dataset.m;T={id,left:m*60,tot:m*60,running:false};$$(`[data-wax="${id}"]`).forEach(c=>c.style.setProperty("--p",1));$$(`[data-clock="${id}"]`).forEach(c=>{c.textContent=fmt(T.left);c.classList.remove("low")});$$(`[data-act="tStart"][data-id="${id}"]`).forEach(x=>x.textContent="Start timer")};
ACT.closeDlg=()=>{$("#dlg").close()};
ACT.copy=b=>{copyText(b.dataset.t||b.textContent.trim())};
ACT.markStudied=b=>{const id=b.dataset.p;U.studied[id]=!U.studied[id];save();if(U.studied[id])toastQ("read");rerender()};
