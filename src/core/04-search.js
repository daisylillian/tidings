/* ================= SEARCH ================= */
/* Every page, person, line, moment, method, game and tool, and the whole text of the novella. The best fit comes first; a word that is not found
   is tried again with one or two letters put right. */
let INDEX=[];
function buildIndex(){
  INDEX=[];
  Object.keys(PAGE_TITLES).forEach(v=>{if(v!=="home")INDEX.push({k:"Page",t:PAGE_TITLES[v],s:"",go:v})});
  INDEX.push({k:"Page",t:"Title page",s:"",go:"home"});
  ACTL.forEach(a=>INDEX.push({k:"Stave",t:a.title||actLabel(a.n),s:arr(a.onstage).map(b=>typeof b==="string"?b:(pick(b,"t","text","beat","what")||"")).join(" ").slice(0,160),go:"act."+a.n,a:a.n}));
  PPL.forEach(p=>INDEX.push({k:"Character",t:p.name,s:[p.also,p.tag,p.role].filter(Boolean).join(" · "),go:"person."+p.id}));
  IDL.forEach(i=>INDEX.push({k:"Theme",t:i.name,s:i.line||"",go:"idea."+i.id}));
  CTX.forEach(c=>INDEX.push({k:"Context",t:c.title,s:c.fact||"",go:"context"}));
  QB.forEach(q=>INDEX.push({k:"Quotation",t:q.text,s:whoName(q.who,q)+", "+actLabel(q.act)+(q.moment?", "+q.moment:""),q:q.ex?q.id:"",go:q.ex?"":"quotes",a:q.act}));
  Object.keys(SUB).forEach(sec=>SUB[sec]().forEach(([go,l])=>{if(!INDEX.some(x=>x.go===go))INDEX.push({k:"Tool",t:l,s:"",go})}));
  RVL.forEach(r=>INDEX.push({k:"Rival readings",t:r.q,s:"Two readings, and the lines for each",go:"ideas..rivals"}));
  Object.keys(TRM).forEach(k=>{const t=TERM(k);INDEX.push({k:"Term",t:t.term||k,s:t.def||"",go:"glossary"})});
  PQL.forEach(p=>INDEX.push({k:"Past question",t:p.q,s:[p.year,p.series].filter(Boolean).join(" "),go:"steps.essay."+p.id}));
  DBT.forEach(d=>INDEX.push({k:"Debate",t:d.q,s:d.known||"",go:"ideas..debates"}));
  CRIT.forEach(c=>INDEX.push({k:"Reader’s view",t:c.name,s:c.where+", "+c.year,go:"critics"}));
  FXS.forEach(f=>INDEX.push({k:"Common mix-up",t:f.wrong,s:f.right||"",go:"context..fixes"}));
  FRM.forEach(f=>INDEX.push({k:"Sentence frame",t:f.label,s:f.text||"",go:"exam..frames"}));
  PRL.forEach(p=>INDEX.push({k:"Practice question",t:p.q,s:p.g,go:"steps.essay."+p.id}));
  SBST.forEach(s=>INDEX.push({k:"Step",t:s.n+". "+(s.h||s.t||""),s:String(s.goal||"").slice(0,120),go:"steps."+s.id}));
  SBQ.forEach(q=>INDEX.push({k:"Step",t:"Quotation: "+String(q.quote||"").slice(0,60),s:String(q.say||"").slice(0,120),go:"steps.quotes."+q.qid}));
  TXT.forEach(t=>t.p.forEach((p,k)=>INDEX.push({k:"In the text",t:"",h:p,s:actLabel(t.n)+", "+t.title,go:"read."+t.n,a:t.n})));
  SBPE.forEach(p=>INDEX.push({k:"Step",t:"Character: "+whoName(p.id),s:String(p.who||"").slice(0,120),go:"steps.people."+p.id}));
  indexTools();SWORDS=null;
}
/* the games, the writing tools and the pieces that have a page but no tab of their own; they are listed by files that load after this one, so
   they are read when the index is built */
function indexTools(){const add=(k,t,s,go,pic)=>{const was=INDEX.find(x=>x.go===go&&x.t===t);if(was)Object.assign(was,{k,s,pic});else INDEX.push({k,t,s,go,pic})};
  gameCards.forEach(([k,t,d,ok])=>{let on=false;try{on=ok()}catch(e){}if(on)add("Game",t,d,"games."+k,["game",k])});
  if(typeof WRITE_CARDS!=="undefined")WRITE_CARDS.forEach(([k,t,d,ok])=>{if(ok())add("Writing",t,d,"write."+k,["write",k])});
  Object.keys(PRT).forEach(n=>arr(PRT[n].parts).forEach((m,i)=>INDEX.push({k:"Moment",t:m.t,s:actLabel(n)+", part "+(i+1),go:"read."+n+".p"+(i+1),a:+n})));
  if(typeof HELP!=="undefined")HELP.forEach(h=>INDEX.push({k:"Help",t:h.title,s:arr(h.body).join(" ").replace(/<[^>]+>/g,"").slice(0,150),go:h.go||"help"}));
  if(typeof BOARDS!=="undefined"){const c=INDEX.find(x=>x.go==="classroom");if(c)c.s="Boards for the front of the room: "+BOARDS.map(b=>b[1]).join(", ")}
  INDEX.forEach(x=>{const go=String(x.go||""),m=/^(person|idea)\.(\w+)$/.exec(go);if(m)x.pic=[m[1]==="person"?"face":"idea",m[2]];x.n=sNorm(x.t);x.m=sNorm(x.s+" "+(x.h||""))})}
/* capitals, accents and the two kinds of apostrophe make no difference */
const sNorm=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’‘']/g,"").replace(/[^a-z0-9]+/g," ").trim();
/* how well an entry fits: the whole title, its beginning, a word in it, then what is said about it; the text of the novella comes last */
function sScore(x,q,words){const W=" "+x.n,all=words.every(w=>W.includes(" "+w)||x.n.includes(w));let v=x.n===q?100:x.n.startsWith(q)?80:(W+" ").includes(" "+q)?66:all?50:words.every(w=>(x.n+" "+x.m).includes(w))?24:0;
  if(!v)return 0;return v+({Page:9,Character:16,Theme:8,Game:7,Writing:7,Tool:6,Quotation:5,Moment:5,Context:4,Term:4}[x.k]||(x.h?-14:0))}
/* one letter wrong, missing, extra or swapped counts as one step */
function sSteps(a,b){if(Math.abs(a.length-b.length)>2)return 9;const D=[];for(let i=0;i<=a.length;i++){D[i]=[i];for(let j=1;j<=b.length;j++)D[i][j]=i?Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1),i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]?D[i-2][j-2]+1:99):j}return D[a.length][b.length]}
let SWORDS=null;
function sGuess(words){if(!SWORDS){const c={};INDEX.forEach(x=>(x.n+" "+(x.h?"":x.m)).split(" ").forEach(w=>{if(w.length>3)c[w]=(c[w]||0)+(x.h?1:4)}));INDEX.forEach(x=>{if(x.h)x.m.split(" ").forEach(w=>{if(w.length>3)c[w]=(c[w]||0)+1})});SWORDS=c}
  let far=false;const out=words.map(w=>{if(w.length<4||SWORDS[w]||Object.keys(SWORDS).some(k=>k.startsWith(w)))return w;let b="",bs=9;const lim=w.length>6?2:1;for(const k in SWORDS){const d=sSteps(w,k);if(d<=lim&&(d<bs||(d===bs&&SWORDS[k]>(SWORDS[b]||0)))){b=k;bs=d}}if(b){far=true;return b}return w});return far?out.join(" "):""}
/* a guess is written as the guide writes it, capitals and all */
const sSpell=g=>{for(const x of INDEX){if(x.h||!(" "+x.n+" ").includes(" "+g+" "))continue;const m=new RegExp("(^|[^A-Za-z])("+g.split("").join("[’‘']?").replace(/ /g,"[^A-Za-z]+")+")(?![a-z])","i").exec(x.t);if(m)return m[2]}return g};
const sPic=x=>{const p=x.pic;if(!p)return "";const a=p[0]==="face"?faceArt(p[1]):artOf(p[0],p[1]);return a?`<span class="s-i" aria-hidden="true">${a}</span>`:""};
/* the words that were typed, marked where they are found */
const sMark=(t,words)=>{let o=esc(t);if(!words.length)return o;const r=words.filter(w=>w.length>1).map(w=>w.split("").join("[’‘']?")).join("|");return r?o.replace(new RegExp("("+r+")(?![^&<]*;)","gi"),"<mark>$1</mark>"):o};
function sFind(raw){const q=sNorm(raw),words=q.split(" ").filter(Boolean);if(!words.length)return {l:[],words};
  const l=INDEX.filter(x=>x.a==null||frAllowed(x.a)).map(x=>[sScore(x,q,words),x]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]),seen=new Set(),out=[];
  for(const [,x] of l){const k=(x.go||x.q)+"|"+x.n;if(seen.has(k))continue;seen.add(k);out.push(x);if(out.length>=30)break}return {l:out,words}}
const sRow=(x,words)=>{let t=x.t;if(x.h){const i=Math.max(0,x.h.toLowerCase().search(new RegExp(words[0].split("").join("[’‘']?"))));const b=Math.max(0,i-40);t=(b?"…":"")+x.h.slice(b,b+110)+(b+110<x.h.length?"…":"")}
  return `<button type="button" ${x.q?`data-act="searchQuote" data-q="${x.q}"`:`data-go="${x.go}"`} role="listitem"><span class="k">${esc(x.k)}</span>${sPic(x)}<span><span class="t">${sMark(t,words)}</span><span class="s">${sMark(x.s||"",words)}</span></span></button>`};
/* before anything is typed: a few good places to go */
const sStart=()=>{const pick=[["pastq","Past questions",["symbol","envelope"]],["games","Games",["game","quiz"]],["people","Characters",["symbol","hat"]],["ideas","Themes",["symbol","holly"]],["quotes","Quotations",["symbol","quill"]],["planner","Revision planner",["symbol","calendar"]]];
  return `<p class="note s-try">Try a name (Fred), a line (prisons), a method (simile), a game or a page.</p><div class="s-go">${pick.map(([go,t,pic])=>`<button type="button" data-go="${go}">${sPic({pic})}<b>${t}</b></button>`).join("")}</div>`};
ACT.openSearch=()=>{const d=$("#sdlg");d.innerHTML=`<div class="dlg-top"><h2 class="h2s">Search</h2><button type="button" class="x" data-act="closeS">Close</button></div><input class="inp" id="s-in" data-in="search" placeholder="A character, a line, a method, a game…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Search" style="margin-top:12px"><p class="sr" role="status" id="s-n"></p><div class="sres" id="s-res" role="list">${sStart()}</div>`;openDlg(d);setTimeout(()=>{const i=$("#s-in");i&&i.focus()},20)};
ACT.closeS=()=>$("#sdlg").close();
ACT.searchQuote=b=>{$("#sdlg").close();openExplode(b.dataset.q)};
IN.search=t=>{const r=$("#s-res"),say=$("#s-n");if(!sNorm(t.value)){r.innerHTML=sStart();say.textContent="";return}
  let f=sFind(t.value),note="";if(!f.l.length){const g=sGuess(f.words);if(g){f=sFind(g);if(f.l.length)note=`<p class="note s-did">Nothing for “${esc(t.value.trim())}”. Here is <b>${esc(sSpell(g))}</b>.</p>`}}
  say.textContent=f.l.length?f.l.length+(f.l.length===30?" or more":"")+" found":"No matches";
  r.innerHTML=note+(f.l.map(x=>sRow(x,f.words)).join("")||`<p class="note s-did">No matches. Try one word, or the beginning of it.</p>`)};
/* Enter in the search box: a typed secret is checked (secrets.js), then the first result opens */
document.addEventListener("keydown",e=>{
  if(e.key!=="Enter"||!e.target||e.target.id!=="s-in")return;
  const v=e.target.value;let hit=false;try{hit=eggType(v,true)}catch(x){console.error(x)}
  if(hit){e.preventDefault();$("#sdlg").close();return}
  const f=$("#s-res>button");if(f){e.preventDefault();f.click()}
});
