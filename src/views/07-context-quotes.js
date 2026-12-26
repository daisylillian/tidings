/* ================= VIEWS: context and quotations ================= */
const ERAS=typeof SITE!=="undefined"&&SITE.eras||[];
/* a Did-you-know item is a string or {title, text, label}; the label says how well documented it is */
const dykItem=x=>typeof x==="string"?{title:"",text:x,label:"",sym:""}:{title:x&&x.title||"",text:pick(x,"t","text","fact")||"",label:x&&x.label||"",sym:x&&x.sym||""};
/* a fact's picture: the stamp its content names (sym), if the look has one */
const dykSym=d=>{const s=d.sym&&typeof ART!=="undefined"&&ART.symbol&&ART.symbol[d.sym];return s?`<span class="dyk-em" aria-hidden="true">${s}</span>`:""};
const dykText=x=>dykItem(x).text;
const dykHTML=x=>{const d=dykItem(x);return d.text?`<li class="dyk-item">${dykSym(d)}<span>${d.title?`<b>${esc(d.title)}.</b> `:""}${rich(d.text)}</span></li>`:""};
/* a fact slip at the foot of a page: no page has one now (6 Dec 2026). The facts live on Context, under Did you know?,
   as on the other sites. Add a route here to bring a slip back to that page. */
const DYK_ON=[];
function dykSlip(r){
  const m=$("#main .view");if(!m||!DYK_ON.includes(r.v)||(r.a&&SUBROUTES.includes(r.v))||$(".dyk-slip",m))return;
  const dyk=DYKS.filter(x=>dykText(x));if(!dyk.length)return;
  let h=0;for(const c of String(r.key))h=(h*31+c.charCodeAt(0))>>>0;
  const d=dykItem(dyk[(h+dayIndex())%dyk.length]);
  const html=`<aside class="dyk-slip" aria-label="Did you know?">${dykSym(d)}<div><p class="dyk-h">Did you know?</p><p>${d.title?`<b>${esc(d.title)}.</b> `:""}${rich(d.text)}</p></div></aside>`;
  const ns=$(".nextstep",m);if(ns)ns.insertAdjacentHTML("beforebegin",html);else m.insertAdjacentHTML("beforeend",html)}
/* common mix-ups: {wrong, right} */
const fixHTML=f=>`<li class="fix"><details><summary><span class="fix-wrong">${rich(f.wrong||"",{plain:true})}</span><span class="fix-ask">What would you say instead?</span></summary><p class="fix-right"><b>Better:</b> ${rich(f.right||"")}</p></details></li>`;
const ctxCard=c=>`<article class="ctx-card" data-era="${esc(c.era)}">${plateArt("ctx."+c.id,"ctx-plate")}<h4 class="lh">${esc(c.title)} <span class="ao-tag">AO3</span></h4><p class="fact">${rich(c.fact||"")}</p>${c.why?`<p class="why"><b>Why it matters in the novella:</b> ${rich(c.why)}</p>`:""}</article>`;
/* ---------- Context, as Hereafter's (Daisy, 12 Dec 2026): tabs (Cards, Common mix-ups, Did you know?), a search and one-tap
   era filters, then a list of cards beside one open card (or All cards). Each card: its plate, the facts, “So what? How it
   changes the reading”, the lines it touches, a sentence to weave it in yourself, and Could you use it in an essay?
   Kept in U.notes: ctx.<id> (1 not yet, 2 shaky, 3 got it), ctxseen.<id>, ctxw.<id> (your woven sentence). ---------- */
V.cx=V.cx||{tab:"cards",cur:"",era:"",mode:"one",q:""};
const cxEraLab=k=>{const e=ERAS.find(([x])=>x===k);return e?String(e[1]).split(":")[0]:"More"};
const cxList=()=>{const s=(V.cx.q||"").trim().toLowerCase();return CTX.filter(c=>(!V.cx.era||c.era===V.cx.era)&&(!s||(c.title+" "+c.fact+" "+(c.why||"")).toLowerCase().includes(s)))};
/* the bank lines a card quotes, in its facts or its So what */
const cxLines=c=>{const out=[],t=(c.fact||"")+" "+(c.why||"");(t.match(/[“«]([^”»]{3,})[”»]/g)||[]).forEach(m=>{const s=m.slice(1,-1).trim();const q=QB.find(q=>q.text.includes(s)||s.includes(q.text));if(q&&!out.includes(q.id))out.push(q.id)});return out};
const cxMark=id=>+nb("ctx."+id)||0;
/* Without the fact, with the fact (WITHFACT): a line and its picture in poor light, with the reading somebody would give who did not know
   this. Add the fact, and the light comes up on what it changes. V.cxw holds what has been lit on this visit. */
const cxWith=c=>{const w=typeof WITHFACT!=="undefined"&&WITHFACT[c.id],so=c.why?`<div class="cx-so"><p class="cx-lab">${w?"With the fact":"So what? How it changes the reading"}</p>${w&&w.now?`<p>${rich(w.now)}</p>`:""}<p>${rich(c.why)}</p></div>`:"";
  if(!w||!frAllowed(+w.m[0]))return so;const on=!!(V.cxw||{})[c.id];
  return `<div class="cx-at${on?" on":""}"><div class="cx-atp">${slideArt(w.m[0],w.m.slice(2))}<p class="cx-atl">“${esc(w.line)}”</p></div>
   <div class="cx-att" role="status"><div class="cx-wo"><p class="cx-lab">Without the fact</p><p>${esc(w.without)}</p></div>${on?so:`<p><button type="button" class="btn pri" data-act="cxLight" data-k="${esc(c.id)}">Now add the fact</button></p>`}</div></div>`};
ACT.cxLight=b=>{(V.cxw=V.cxw||{})[b.dataset.k]=1;const at=b.closest(".cx-at"),c=CTX.find(x=>x.id===b.dataset.k),t=document.createElement("div");t.innerHTML=cxWith(c);
  /* the picture stays, so that its light can come up; only the words are drawn again */
  $(".cx-att",at).innerHTML=$(".cx-att",t).innerHTML;at.classList.add("on");const so=$(".cx-so",at);if(so){so.tabIndex=-1;try{so.focus({preventScroll:true})}catch(e){}}};
const cxCard=(c,i,n)=>{const m=cxMark(c.id),ls=cxLines(c),nx=cxList()[i+1];
  return `<article class="cx-card" aria-labelledby="cx-t-${esc(c.id)}">
   <div class="cx-top">${plateArt("ctx."+c.id,"cx-plate")}<div><p class="cx-kick">${esc(cxEraLab(c.era))} · ${i+1} of ${n} <span class="ao-tag">AO3</span></p><h3 class="cx-title" id="cx-t-${esc(c.id)}">${esc(c.title)}</h3></div></div>
   ${(()=>{const t=String(c.fact||""),pl=S.show===1&&typeof CTX_PLAIN!=="undefined"&&CTX_PLAIN[c.id];if(pl)return `<p class="cx-sum">${rich(pl)}</p><details class="cx-facts"><summary>The facts in full</summary><p>${rich(t)}</p></details>`;const i=t.search(/(?<=[.!?])\s+(?=[A-Z“‘])/);return i>0?`<p class="cx-sum">${rich(t.slice(0,i))}</p><details class="cx-facts" open><summary>The facts</summary><p>${rich(t.slice(i).trim())}</p></details>`:`<p class="cx-sum">${rich(t)}</p>`})()}
   ${cxWith(c)}
   ${wdFact(c)}
   <details class="cx-weave"><summary><span class="cx-lab">Have a go</span> Weave it into a sentence about a line</summary>${ta("notes.ctxw."+c.id,"Name the line, say what it shows, then let this context explain why.",3,"Your sentence weaving in "+c.title)}</details>
   ${(()=>{const d=DYKS.find(x=>x&&x.ctx===c.id);if(!d)return "";const it=dykItem(d);return `<div class="cx-dyk">${dykSym(it)}<div><p class="cx-lab">Did you know?</p><p>${it.title?`<b>${esc(it.title)}.</b> `:""}${rich(it.text)}</p></div></div>`})()}
   ${ls.length?`<div class="cx-see"><p class="cx-lab">See it in the novella</p><div class="row">${ls.map(qchip).join("")}</div></div>`:""}
   <div class="cx-use" role="group" aria-label="Could you use it in an essay?"><span class="cx-lab">Could you use it in an essay?</span>${[[1,"Not yet"],[2,"Shaky"],[3,"Got it"]].map(([v,l])=>`<button type="button" class="tog cx-m cx-m${v}" data-act="cxMark" data-k="${esc(c.id)}" data-v="${v}" aria-pressed="${m===v}">${l}</button>`).join("")}</div>
   ${nx?`<p class="cx-next"><button type="button" class="cx-nb" data-act="cxOpen" data-k="${esc(nx.id)}"><span>Next</span>${esc(nx.title)}</button></p>`:""}
  </article>`};
VIEWS.context=()=>{
  const dyk=DYKS.filter(x=>dykText(x)),eras=ERAS.filter(([k])=>CTX.some(c=>c.era===k));
  if(V.cx.tab==="cards"&&V.cx.mode!=="all"){const L0=cxList(),c0=L0.find(c=>c.id===V.cx.cur)||L0[0];if(c0&&!nb("ctxseen."+c0.id))nbSet("ctxseen."+c0.id,1)}
  const seen=CTX.filter(c=>nb("ctxseen."+c.id)).length,got=CTX.filter(c=>cxMark(c.id)===3).length;
  const tab=(k,l,sub)=>`<button type="button" class="cx-tab" role="tab" data-act="cxTab" data-k="${k}" aria-selected="${V.cx.tab===k}">${l}<small>${sub}</small></button>`;
  let body="";
  if(V.cx.tab==="fixes")body=FXS.length?`<p class="note">None of these is right, and all of them turn up in essays. Put each one right in your head, then open it to compare.</p><ul class="list fixes">${FXS.map(fixHTML).join("")}</ul>`:empty("No mix-ups written yet");
  else if(V.cx.tab==="dyk")body=dyk.length?`<ul class="list dyk">${dyk.map(dykHTML).join("")}</ul>`:empty("Nothing here yet");
  else{const L=cxList();let cur=L.find(c=>c.id===V.cx.cur)||L[0];
    const chips=`<div class="cx-filt"><label class="sr" for="cx-q">Search the context cards</label><input class="inp cx-q" id="cx-q" type="search" data-in="cxQ" value="${esc(V.cx.q||"")}" placeholder="Search the cards"><span class="cx-chips" role="group" aria-label="Which context">${[["","All"]].concat(eras.map(([k])=>[k,cxEraLab(k)])).map(([k,l])=>`<button type="button" class="qchipf" data-act="cxEra" data-k="${esc(k)}" aria-pressed="${V.cx.era===k}">${esc(l)}</button>`).join("")}</span>
     <span class="seg cx-mode" role="group" aria-label="How many cards"><button type="button" data-act="cxMode" data-k="one" aria-pressed="${V.cx.mode!=="all"}">One card</button><button type="button" data-act="cxMode" data-k="all" aria-pressed="${V.cx.mode==="all"}">All cards</button></span></div>`;
    if(!L.length)body=chips+empty("No card matches","Try another word or All.");
    else if(V.cx.mode==="all")body=chips+`<div class="ctx-list">${L.map(ctxCard).join("")}</div>`;
    else body=chips+`<div class="cx-wrap"><nav class="cx-list" aria-label="Context cards"><p class="cx-lab">${L.length} card${L.length===1?"":"s"}</p><ul>${L.map(c=>`<li><button type="button" class="cx-li" data-act="cxOpen" data-k="${esc(c.id)}" aria-current="${c===cur}"><span class="cx-li-e" aria-hidden="true">${artOf("plate","ctx."+c.id)||""}</span><span class="cx-li-t">${esc(c.title)}<small>${esc(cxEraLab(c.era))}</small></span><i class="cx-li-m cx-m${cxMark(c.id)}" aria-hidden="true"></i></button></li>`).join("")}</ul></nav>
      <div class="cx-open" id="cx-open">${cxCard(cur,L.indexOf(cur),L.length)}</div></div>`}
  return `${head(SITE.text,"Context","Context earns marks (AO3) only when it changes how you read a line. Each card gives you a fact, and a line that it helps to explain.")}
  <div class="cx-prog" aria-label="${seen} of ${CTX.length} explored, ${got} got it"><span class="cx-dots" aria-hidden="true">${CTX.map(c=>`<i class="cx-m${cxMark(c.id)}${nb("ctxseen."+c.id)?" seen":""}"></i>`).join("")}</span><span>${seen} of ${CTX.length} explored · ${got} got it</span></div>
  <div class="cx-tabs" role="tablist" aria-label="Context">${tab("cards","Cards",CTX.length+" cards")}${FXS.length?tab("fixes","Common mix-ups",FXS.length+" to fix"):""}${dyk.length?tab("dyk","Did you know?",dyk.length+" facts"):""}</div>
  <div class="cx-body" role="tabpanel">${body}</div>
  ${nextStep([["Explode a line with its context","Context belongs in the explosion too.",`data-go="quotes"`],["Past questions","See which ones ask for context.",`data-go="pastq"`]])}`};
ACT.cxTab=b=>{V.cx.tab=b.dataset.k;rerender()};
ACT.cxEra=b=>{V.cx.era=b.dataset.k;rerender()};
ACT.cxMode=b=>{V.cx.mode=b.dataset.k;rerender()};
ACT.cxOpen=b=>{V.cx.cur=b.dataset.k;V.cx.mode="one";rerender();const li=$('.cx-li[aria-current="true"]');if(li&&li.parentElement.parentElement.scrollWidth>li.parentElement.parentElement.clientWidth){const ul=li.closest("ul");ul.scrollLeft=li.offsetLeft-ul.offsetLeft-8}const o=$("#cx-open");if(o){const r=o.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)o.scrollIntoView({block:"start"});const h=$(".cx-title",o);if(h){h.tabIndex=-1;try{h.focus({preventScroll:true})}catch(e){}}}};
ACT.cxMark=b=>{const id=b.dataset.k,v=+b.dataset.v;nbSet("ctx."+id,cxMark(id)===v?0:v);saveSoon();rerender()};
IN.cxQ=t=>{V.cx.q=t.value;clearTimeout(IN.cxQ.t);IN.cxQ.t=setTimeout(()=>{const pos=t.selectionStart;rerender();const n=$("#cx-q");if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}},250)};

/* ---------- quotations: filter by character, stave, theme ---------- */
/* Must know opens on the core lines alone, until a filter is touched or all of them are asked for */
const qfAny=()=>{const f=V.qf;return !!(f.ch||f.act||f.th||f.kept||(f.q||"").trim())};
const qfCoreOn=()=>V.qf.core==null?S.show===1&&!qfAny():!!V.qf.core;
function qfList(){const f=V.qf,s=(f.q||"").trim().toLowerCase();
  return QB.filter(q=>(!f.ch||q.who===f.ch)&&(!f.act||String(q.act)===String(f.act))&&(!f.th||arr(q.themes).includes(f.th))&&(!f.kept||isKept(q.id))&&(!qfCoreOn()||q.core)&&(!s||(q.text+" "+whoName(q.who,q)+" "+(q.moment||"")).toLowerCase().includes(s)))}
/* the lines gathered under a picture of the moment they come from: dual coding, and a better way to find a line than its first word */
function qfScenes(l){const G=[];l.forEach(q=>{const p=partOf(q.id),ref=p?p.ref:"",g=G.find(x=>x.ref===ref);if(g)g.l.push(q);else G.push({ref,n:q.act,k:p?p.k+1:0,t:p?p.t:q.act==="p"?"The preface":actLabel(q.act),l:[q]})});
  let n=0;const show=V.qfAll||l.length<=16?G:G.filter(g=>{const on=n<11;n+=g.l.length;return on}),left=show.length<G.length;
  return `<div class="qg-all">${show.map(g=>{const pic=g.k&&frAllowed(g.n)?slideArt(g.n,g.k):"";return `<section class="qg" data-ref="${esc(g.ref)}"><div class="qg-h">${pic?`<button type="button" class="qg-pic" data-go="lantern.${esc(g.ref)}" aria-label="Open ${esc(g.t)} in the magic lantern">${pic}</button>`:""}<h3>${g.ref?`<small>${esc(g.ref)}</small> `:""}${esc(g.t)}</h3></div><div class="quotes">${g.l.map(q=>qcard(q.id)).join("")}</div></section>`}).join("")}</div>${left?`<button type="button" class="btn q-more" data-act="qfMore">Show all ${l.length} lines</button>`:""}`}
ACT.qfMore=()=>{const n=$$("#qf-body .qg").length;V.qfAll=true;qfRedraw();const g=$$("#qf-body .qg")[n],f=g&&$("button",g);if(f)try{f.focus({preventScroll:true})}catch(e){}};
function qfBody(){const l=qfList();return `<p class="qf-count" id="qf-count" role="status">${V.qf.core==null&&qfCoreOn()?`The ${l.length} lines to learn first. They answer the most questions.`:`Showing ${l.length} of ${QB.length} quotation${QB.length===1?"":"s"}`}</p>${l.length?qfScenes(l):empty("Nothing matches those filters","Try clearing one.")}${V.qf.core==null&&qfCoreOn()?`<button type="button" class="btn" data-act="qfEvery">Show all ${QB.length} lines</button>`:""}`}
ACT.qfEvery=()=>{V.qf.core=false;V.qfAll=true;const y=scrollY;rerender();scrollTo(0,y);const c=$("#qf-count");if(c){c.tabIndex=-1;c.focus({preventScroll:true})}};
/* Show all: the rest of a long list of quotation cards; the first card it shows takes the focus. The bank remembers it while you filter. */
ACT.qMore=b=>{const g=b.previousElementSibling;if(!g)return;if(b.closest("#qf-body"))V.qfAll=true;g.classList.remove("q-few");const f=g.querySelector(".q-x button");b.remove();if(f)try{f.focus()}catch(e){}};
/* What a pupil knows of a line: right once in a game lights its window (1), right again once it was due keeps it lit (2). Read from the review boxes. */
const lineLit=id=>{const b=Math.max(...["who.","gap."].map(k=>{const r=U.rc[k+id];return r?r.b:0}));return b>=2?2:b?1:0};
/* A window for every line: a house for each stave, which is also the stave filter (art/70-street.js). Lines that another filter leaves out go dark. */
const stMatch=q=>{const f=V.qf,s=(f.q||"").trim().toLowerCase();return !(f.ch||f.th||f.kept||s)?null:(!f.ch||q.who===f.ch)&&(!f.th||arr(q.themes).includes(f.th))&&(!f.kept||isKept(q.id))&&(!s||q.text.toLowerCase().includes(s))};
function streetInner(){const acts=["p","1","2","3","4","5"].filter(n=>QB.some(q=>String(q.act)===n)),lit=QB.filter(q=>lineLit(q.id)).length;
  return `<div class="stn">${acts.map(n=>{const l=QB.filter(q=>String(q.act)===n),ok=n==="p"||frAllowed(n),k=l.filter(q=>lineLit(q.id)).length,on=String(V.qf.act)===n,m=l.filter(q=>stMatch(q)).length,any=stMatch(l[0])!=null,nm=n==="p"?"Preface":actLabel(n);
   return `<button type="button" class="stn-h stn-${n}" id="st-${n}" data-act="qfStave" data-k="${n}" aria-pressed="${on}" aria-label="${esc(n==="p"?"The preface":nm)}: ${l.length} ${l.length===1?"line":"lines"}, ${k} lit${any?`, ${m} that match`:""}"${ok?"":" disabled"}>${ART.street[n](l.map(q=>({s:lineLit(q.id),m:stMatch(q)})))}<span class="stn-n">${esc(nm)}<small>${any?m+" of "+l.length:k?k+" lit":l.length===1?"1 line":l.length+" lines"}</small></span></button>`}).join("")}</div>
  <p class="stn-t note">${lit?`<b>${lit} of ${QB.length} windows lit.</b> Get a line right again another day and it burns brighter.`:"There is a window for every line. Get the line right in a game and it lights."} <button type="button" class="link" data-go="games.${lit?"review":"gap"}">${lit?"Light some more":"Light the first"}</button></p>`}
const qfPick=(f,label,all,cur,opts)=>`<label class="qfs"><span>${esc(label)}</span><select data-ch="qfPick" data-f="${f}">${[["",all]].concat(opts).map(([v,l])=>`<option value="${esc(v)}"${String(cur||"")===String(v)?" selected":""}>${esc(l)}</option>`).join("")}</select></label>`;
VIEWS.quotes=()=>{
  const WO=SITE.speakers||[],whos=[...new Set(QB.map(q=>q.who))].sort((a,b)=>(WO.indexOf(a)+1||50)-(WO.indexOf(b)+1||50));
  return `${head("","Quotes","Short lines from the novella, in order. Explode takes a line apart, Read it shows it in the novella, and Keep puts it in your notebook. ❦ marks the core lines: they answer the most questions.")}
  <div class="qfs-top">${ART.street?`<section class="stn-w" id="qf-street" aria-label="Choose a stave">${streetInner()}</section>`:""}
  ${innerWidth<700&&!qfAny()?'<details class="qfc-f"><summary>Choose by speaker, theme or word</summary>':"<div>"}<div class="qfs-r" role="search" aria-label="Filter the quotations">
   ${qfPick("ch","Who says it","Everyone",V.qf.ch,whos.map(w=>[w,whoName(w)]))}${qfPick("th","Theme","Any theme",V.qf.th,IDL.map(i=>[i.id,i.name]))}
   <label class="qfs qfs-w"><span>Words</span><input class="inp" id="qf-q" type="search" data-in="qfQ" value="${esc(V.qf.q||"")}" placeholder="Search the lines"></label>
   <span class="qfs-b"><button type="button" class="qchipf" data-act="qfCore" aria-pressed="${qfCoreOn()}" title="The lines that work for the most questions">❦ Core lines only</button><button type="button" class="qchipf" data-act="qfKept" aria-pressed="${!!V.qf.kept}">Kept only</button><button type="button" class="link" data-act="qfClear">Clear filters</button></span></div>${innerWidth<700&&!qfAny()?"</details>":"</div>"}</div>
  <div id="qf-body">${qfBody()}</div>`};
const qfRedraw=()=>{const b=$("#qf-body"),st=$("#qf-street"),at=document.activeElement&&st&&st.contains(document.activeElement)?document.activeElement.id:"";if(b)b.innerHTML=qfBody();if(st){st.innerHTML=streetInner();const e=at&&document.getElementById(at);if(e)e.focus({preventScroll:true})}const c=$('#main [data-act="qfCore"]');if(c)c.setAttribute("aria-pressed",String(qfCoreOn()))};
/* a house chooses its stave; the same house again goes back to the whole street */
ACT.qfStave=b=>{const k=b.dataset.k;V.qf.act=String(V.qf.act)===k?"":k;qfRedraw()};
CH.qfPick=t=>{const f=t.dataset.f;if(f in V.qf){V.qf[f]=t.value;qfRedraw()}};
IN.qfQ=t=>{V.qf.q=t.value;qfRedraw()};
ACT.qfCore=b=>{V.qf.core=!qfCoreOn();b.setAttribute("aria-pressed",String(V.qf.core));qfRedraw()};
ACT.qfKept=b=>{V.qf.kept=!V.qf.kept;b.setAttribute("aria-pressed",String(V.qf.kept));qfRedraw()};
ACT.qfClear=()=>{V.qf={ch:"",act:"",th:"",kept:false,q:""};V.qfAll=false;rerender()};

/* ---------- glossary: TERMS {id: {term, g (group), def, eg (a quotation id), use (a sentence showing it in an answer)}} ---------- */
const termList=()=>Object.keys(TRM).map(k=>Object.assign({id:k},TERM(k))).filter(t=>t&&t.term);
/* the bank lines whose Look closer names this method (QUOTES[].ex.method holds TERMS keys) */
const glLines=k=>QB.filter(q=>q.ex&&arr(q.ex.method).includes(k)&&frAllowed(q.act)).map(q=>q.id);
/* a dictionary row: the word and its meaning always in sight, the example and how to use it when it is opened */
const termHTML=t=>{const ls=glLines(t.id).filter(i=>i!==t.eg);return `<details class="gl-item" id="gl-${esc(t.id)}" data-t="${esc((t.term+" "+(t.def||"")).toLowerCase())}"><summary><b>${esc(t.term)}</b> <span>${rich(t.def||"",{plain:true})}</span></summary><div class="gl-in">${typeof mwAll==="function"&&mwAll().some(m=>m.id===t.id)?`<p><button type="button" class="btn sm" data-act="mwOpen" data-k="${esc(t.id)}">Watch it work</button></p>`:""}${t.eg&&QUOTE(t.eg)?`<p class="gl-eg"><span class="lab">See it in</span> ${qchip(t.eg)}</p>`:""}${t.use?`<p class="gl-use"><span class="lab">How you might use it</span> ${cover(rich(t.use))}</p>`:""}${ls.length?`<details class="gl-more" data-d="2"><summary>Every line it is named in (${ls.length})</summary><p class="gl-lines">${ls.map(qchip).join("")}</p></details>`:""}<p><button type="button" class="link" data-act="addWord" data-w="${esc(t.term)}" data-m="${esc(t.def||"")}">Keep this word</button></p></div></details>`};
VIEWS.glossary=()=>{
  const ts=termList(),gs=[...new Set(ts.map(t=>t.g||"Terms"))];
  return `${head("Words for the exam","Glossary","Every term the guide uses, with its meaning. Open a word for a line to see it in and a way to use it. Name a method only to explain what it does here.")}
  ${typeof methodsBox==="function"?methodsBox():""}
  <div class="qfc gl-chips" role="group" aria-label="Show one group"><div class="qfc-r"><span class="qfc-l">Group</span><span class="qfc-o">${[["","All"]].concat(gs.map(g=>[g,g])).map(([v,l])=>`<button type="button" class="qchipf" data-act="glGroup" data-k="${esc(v)}" aria-pressed="${(V.glG||"")===v}">${esc(l)}</button>`).join("")}</span></div></div>
  <p class="row"><label class="sr" for="gl-q">Filter terms</label><input class="inp" id="gl-q" type="search" data-in="glFilter" placeholder="Filter, for example irony"><span class="note" id="gl-count" role="status">${ts.filter(t=>!V.glG||(t.g||"Terms")===V.glG).length} terms</span></p>
  ${gs.filter(g=>!V.glG||V.glG===g).map(g=>panel("g-"+pcls(g).toLowerCase(),g+" ("+ts.filter(t=>(t.g||"Terms")===g).length+")",`<div class="glossary">${ts.filter(t=>(t.g||"Terms")===g).map(termHTML).join("")}</div>`)).join("")||empty("No terms written yet")}
  ${nextStep([["Explode a line","Each quotation names its methods.",`data-go="quotes"`],["Sentence frames","Use a term to say what a choice does.",`data-go="exam..frames"`]])}`};
ACT.glGroup=b=>{V.glG=b.dataset.k||"";rerender()};
IN.glFilter=t=>{const q=t.value.trim().toLowerCase();let n=0;$$("#main .gl-item").forEach(d=>{const on=!q||d.dataset.t.includes(q);d.hidden=!on;if(on)n++});
  $$("#main details.panel").forEach(p=>{const any=!!$$(".gl-item",p).some(x=>!x.hidden);p.hidden=!any;if(q&&any)p.open=true});
  const c=$("#gl-count");if(c)c.textContent=n+" term"+(n===1?"":"s")};
