/* ================= A MOMENT ON THE BOARD, AND READ WITH ME =================
   · Classroom board "A moment" (TMOMENTS, src/content/teachmoments.js): the slide, a starter and one question for the class; what a good
     answer reaches and the usual muddle stay covered. The same notes stand beside the text in Read the novella while Teacher notes are on.
   · #with.<stave>.<moment>: Read with me. One moment, a few sentences at a time in large type, its hard words first, with its slide.
     The place is kept in U.notes.withme {"1-3": card}. */
const TMO=typeof TMOMENTS!=="undefined"?TMOMENTS:{};
const tmList=()=>ACTL.flatMap(a=>{const n=actNo(a.n),P=PRT[n];return P&&(!clsUp()||n<=+clsUp())&&!(clsFocus().k==="act"&&+clsFocus().id!==n)?P.parts.map((m,i)=>({ref:n+"."+(i+1),t:m.t})):[]}).filter(x=>TMO[x.ref]);
function tmBoard(){const L=tmList();if(!L.length)return empty("No moments yet");
  const i=Math.max(0,L.findIndex(x=>x.ref===V.clsT)),x=L[i],T=TMO[x.ref],[n,k]=x.ref.split(".");
  return `<div class="row"><label class="qf-f" for="cls-t"><span class="lab">Moment</span><select id="cls-t" data-ch="clsT">${L.map(y=>`<option value="${y.ref}"${y.ref===x.ref?" selected":""}>${esc(y.ref+" "+y.t)}</option>`).join("")}</select></label></div>
   <div class="tm">${slideArt(n,k,"tm-pic")}<div><h3 class="lh">To start</h3><p class="tm-s">${rich(T.start)}</p><h3 class="lh">To talk about</h3><p class="board-big tm-q">${rich(T.ask)}</p>
    <p>${hold(rich(T.hear))}</p></div></div>
   <div class="tm-t"><h3 class="lh">The usual muddle</h3><p>${hold(rich(T.muddle))}</p></div>
   <p class="row">${i>0?`<button type="button" class="btn" data-act="tmGo" data-k="${L[i-1].ref}">← ${esc(L[i-1].ref)}</button>`:""}${i<L.length-1?`<button type="button" class="btn" data-act="tmGo" data-k="${L[i+1].ref}">${esc(L[i+1].ref+" "+L[i+1].t)} →</button>`:""}${goBtn("read."+n+".p"+k,"The text","sm")}</p>`}
CH.clsT=t=>{V.clsT=t.value;tqRedraw()};
ACT.tmGo=b=>{V.clsT=b.dataset.k;tqRedraw()};
ACT.tmBoard=b=>{V.clsT=b.dataset.k;V.cls="moment";V.clsF={k:"all",id:""};V.clsUp="";go("classroom")};
BOARDS.splice(1,0,["moment","A moment"]);
{const _b=boardBody;boardBody=k=>k==="moment"?tmBoard():_b(k)}
/* the notes beside the text */
function tmSide(ref){const T=TMO[ref];if(!T||!sbTeachOn())return "";
  return `<section class="tm-side"><p class="lab">Teaching this moment</p><p><b>To start.</b> ${rich(T.start)}</p><p><b>To talk about.</b> ${rich(T.ask)}</p><p><b>A good answer.</b> ${rich(T.hear)}</p><p><b>The usual muddle.</b> ${rich(T.muddle)}</p><button type="button" class="btn sm" data-act="tmBoard" data-k="${ref}">Put it on the board</button></section>`}

/* ---------- Read with me ---------- */
const RW_MAX=46,RW_C={},rwLen=s=>s.split(/\s+/).length,rwKey=(n,k)=>n+"-"+k;
/* whole sentences; Mr., Mrs. and St. do not end one */
function rwSent(p){const out=[];let from=0;
  for(const m of p.matchAll(/[.!?]+[”’)]*\s+(?=[“‘A-Z(])/g)){if(/\b(?:Mr|Mrs|Dr|St)\.\s+$/.test(p.slice(0,m.index+m[0].length)))continue;out.push(p.slice(from,m.index+m[0].length).trim());from=m.index+m[0].length}
  const last=p.slice(from).trim();if(last)out.push(last);return out}
/* the moment as cards of a few whole sentences; short paragraphs share a card */
function rwCards(n,k){const key=rwKey(n,k);if(RW_C[key])return RW_C[key];
  const T=TXT.find(t=>+t.n===+n),R=T&&partRanges(n)[k-1];if(!R)return [];const out=[];let cur=null,words=0;
  for(let i=R[0];i<=R[1];i++)rwSent(T.p[i].replace(/ \/ /g," ")).forEach((s,j)=>{const w=rwLen(s);
    if(cur&&words+w<=RW_MAX){if(j===0)cur.push([s]);else cur[cur.length-1].push(s);words+=w}else{cur=[[s]];words=w;out.push(cur)}});
  return RW_C[key]=out}
const rwWords=c=>{const s=c.flat().join(" "),seen=new Set();return glRx().filter(g=>{if(seen.has(g.m)||!g.rx.test(s))return false;seen.add(g.m);return true}).filter((g,i,l)=>!l.some(x=>x!==g&&x.w.length>g.w.length&&x.w.includes(g.w))).slice(0,5)};
const rwList=w=>w.length?`<dl class="rw-w">${w.map(g=>`<div><dt>${esc(g.w)}</dt><dd>${esc(g.m)}</dd></div>`).join("")}</dl>`:"";
VIEWS.with=(a,b)=>{const n=+a||1,k=+b||1,ref=n+"."+k,P=PRT[n],key=rwKey(n,k);
  if(!P||!P.parts[k-1])return `${head("Read the novella","Read with me","")}${empty("There is no such moment")}${goBtn("read","Read the novella")}`;
  if(!frAllowed(n))return `${head(actLabel(n),"Read with me","")}${frLocked(n)}`;
  const C=rwCards(n,k),RD=RDG[ref]||{},N=C.length+2,i=Math.max(0,Math.min(N-1,+((nb("withme")||{})[key])||0)),c=C[i-1];
  const next=P.parts[k]?[n,k+1]:PRT[n+1]&&frAllowed(n+1)?[n+1,1]:null,all=C.flatMap(rwWords),first=all.filter((g,j)=>all.findIndex(x=>x.m===g.m)===j).slice(0,6),qs=QB.filter(q=>partRef(q.id)===ref);
  let body;
  if(i===0)body=`<h3 class="h3">Before you read</h3><p class="rw-p">${rich(RD.sum||"")}</p>${first.length?`<h4 class="lh">Words you will meet</h4>${rwList(first)}`:""}`;
  else if(i===N-1)body=`<h3 class="h3">What just happened?</h3><p class="rw-p">Say it in one sentence, out loud or below. Then check.</p>${ta("notes.withme_say."+key,"First … Then …",2,"What happened, in one sentence")}<p>${hold(rich(RD.sum||""))}</p>${RD.look?`<h4 class="lh">One thing to think about</h4><p>${rich(RD.look)}</p>`:""}${qs.length?`<h4 class="lh">Lines to know from here</h4><div class="row">${qs.slice(0,3).map(q=>qchip(q.id)).join("")}</div>`:""}`;
  else body=c.map(p=>`<p class="rw-p rw-x">${esc(p.join(" "))}</p>`).join("")+rwList(rwWords(c));
  const pct=(i/(N-1)*100).toFixed(1);
  return `${head("Read with me",P.parts[k-1].t+".","A few sentences at a time, with the hard words explained. These are Dickens’s own words, and nothing is left out.")}
  <section class="rw"><figure class="rw-pic">${slideArt(n,k)}<figcaption>${esc(actLabel(n)+", moment "+ref)}</figcaption></figure>
   <div class="rw-b"><div class="rw-t" id="rw-t" tabindex="-1">${body}</div>
   <div class="rw-bar" role="img" aria-label="Card ${i+1} of ${N}"><i style="width:${pct}%"></i></div>
   <div class="row rw-n"><button type="button" class="btn" id="rw-back" data-act="rwGo" data-k="${i-1}"${i?"":" disabled"}>Back</button>${i<N-1?`<button type="button" class="btn pri" id="rw-next" data-act="rwGo" data-k="${i+1}">${i===0?"Start reading":i===N-2?"Finish":"Next"}</button>`:next?`<button type="button" class="btn pri" data-go="with.${next[0]}.${next[1]}">Next moment</button>`:""}${"speechSynthesis" in window&&i>0&&i<N-1?`<button type="button" class="btn" data-act="rwSay">Read it to me</button>`:""}${i===N-1?`<button type="button" class="btn" data-act="rwGo" data-k="0">Read it again</button>`:""}${goBtn("read."+n+".p"+k,"The whole page","sm")}</div></div></section>`};
ACT.rwGo=b=>{try{speechSynthesis.cancel()}catch(e){}
  nbSet("withme."+rwKey(+ROUTE.a||1,+ROUTE.b||1),+b.dataset.k);save();const y=scrollY;rerender();scrollTo(0,y);
  const t=$("#rw-t");if(t){t.focus({preventScroll:true});if(t.getBoundingClientRect().top<0)t.scrollIntoView({block:"start"})}};
ACT.rwSay=()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance($$("#main .rw-x").map(e=>e.textContent).join(" "));u.lang="en-GB";u.rate=+S.rate||.95;speechSynthesis.speak(u)}catch(e){}};
document.addEventListener("keydown",e=>{if(ROUTE.v!=="with"||e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest("input,textarea,select,dialog")))return;
  const b=e.key==="ArrowRight"?$("#rw-next"):e.key==="ArrowLeft"?$("#rw-back"):null;if(b&&!b.disabled){e.preventDefault();b.click()}});

/* ---------- Stave 1: the fog. It lies over the street on the stave's page and lifts a little with every moment opened in the novella
   (momentSeen). Opening the moment where the old bell begins to swing sets the masthead bell swinging, once. ---------- */
const FOG_N=()=>PRT[1]?PRT[1].parts.length:0,fogSeen=()=>Object.keys(momentSeen()).filter(k=>k.startsWith("1.")).length;
{const _a=VIEWS.act;VIEWS.act=(a,b)=>{const h=_a(a,b);if(String(a)!=="1"||!h.includes('class="fz-w"'))return h;const n=Math.min(fogSeen(),FOG_N()),t=FOG_N();
  return h.replace('<div class="fz-at">',()=>`<div class="fog" aria-hidden="true" style="--fog:${(1-n/t).toFixed(2)}"><i></i><i></i><i></i></div><div class="fz-at">`)
   .replace('<header class="head',()=>`<p class="fog-n">${n>=t?"The fog has lifted. You have opened every moment in Stave 1.":`“The fog came pouring in at every chink and keyhole”. It lifts as you read: ${n} of ${t} moments opened.`}</p><header class="head`)}}
{const _r=AFTER.read;AFTER.read=(a,b)=>{if(_r)_r(a,b);if(a+"."+b!=="1.p5"||V.fogBell)return;
  V.fogBell=1;setTimeout(()=>{if(ROUTE.v!=="read")return;R.dataset.swing="";setTimeout(()=>{delete R.dataset.swing},4200)},900)}}
