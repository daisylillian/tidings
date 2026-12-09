/* ================= VIEWS: the novella, the staves, and the text to read ================= */
const actCard=a=>{const done=U.studied["act."+a.n];
  return `<button type="button" class="card act-card${done?" done":""}" data-go="act.${a.n}">${artOf("cover",a.n)?`<span class="act-cov" aria-hidden="true">${artOf("cover",a.n)}</span>`:""}<span class="act-no">${esc(actLabel(a.n))}</span><b>${esc(a.title||actLabel(a.n))}</b><span>${esc(String(pick(a,"reveals","turning")||"").slice(0,150))}</span>${done?`<span class="chip">Read</span>`:""}</button>`};
VIEWS.play=(a,b)=>{
  if(a==="games")return VIEWS.games(b,"");
  const stage=ACTL.filter(x=>arr(x.stage).length),irony=ACTL.filter(x=>arr(x.irony).length);
  return `${head(SITE.text,"The novella","A short novel in five staves, published for Christmas 1843. Open a stave to see what happens, how Dickens tells it, and the lines to know, or read the whole text.")}
  ${panel("acts","The five staves",ACTL.length?`<div class="cards acts">${ACTL.map(actCard).join("")}</div>`:empty("No staves written yet"))}
  ${TXT.length?panel("read","Read the novella",`<p class="note">The whole text, stave by stave. The lines in the quotation bank are marked: tap one to look closer.</p><div class="cards tools">${TXT.map(t=>`<button type="button" class="card" data-go="read.${t.n}"><b>${esc(actLabel(t.n))}</b><span>${esc(t.title)}</span></button>`).join("")}</div>`):""}
  ${panel("ways","Ways in",`<p class="note">There is more than one way into a story. Start where you are most curious.</p><div class="cards tools"><button type="button" class="card" data-go="people"><b>A character</b><span>Who they are, and how they change.</span></button><button type="button" class="card" data-go="quotes"><b>A line</b><span>Pick one and look closer.</span></button><button type="button" class="card" data-go="ideas"><b>A theme</b><span>Responsibility, poverty, greed, kindness, change.</span></button><button type="button" class="card" data-go="trace"><b>A thread</b><span>Follow one character or theme through every stave.</span></button><button type="button" class="card" data-go="steps"><b>A question</b><span>Start from an exam question and work backwards.</span></button></div>`)}
  ${typeof threadHTML==="function"?panel("whole","The whole novella on one thread",`<p class="note">Every dot is a line in the quotation bank, in order, stave by stave. Choose a character or a theme in Trace and their lines light up.</p>${threadHTML([])}<p class="row">${goBtn("trace","Trace something","sm pri")}</p>`):""}
  ${panel("stagecraft","How Dickens tells it: the narrator, the ghosts, the cold",stage.length?stage.map(x=>`<div class="stage-block"><h4 class="lh">${esc(actLabel(x.n))}</h4>${plist(x.stage)}</div>`).join(""):"",{})}
  ${panel("irony","Echoes across the book",irony.length?irony.map(x=>`<div class="stage-block"><h4 class="lh">${esc(actLabel(x.n))}</h4>${plist(x.irony)}</div>`).join(""):"",{d:2})}
  ${nextStep([ACTL[0]&&["Start with "+actLabel(ACTL[0].n),"What happens, how it is told, and the lines to know.",`data-go="act.${ACTL[0].n}"`],["Meet the characters","Who they are, and who changes.",`data-go="people"`]])}`};
VIEWS.act=a=>{
  const x=ACTN(a);if(!x)return `${head("The novella",actLabel(a||""))}${empty("This stave is not written yet","Try the list of staves.")}${goBtn("play","The novella")}`;
  if(!frAllowed(x.n))return `${head(actLabel(x.n),x.title||actLabel(x.n),"")}${frLocked(x.n)}`;
  const i=ACTL.indexOf(x),prev=ACTL[i-1],next=ACTL[i+1],done=!!U.studied["act."+x.n];
  const beats=arr(x.onstage);
  const kq=arr(x.key).filter(q=>QUOTE(q));
  const hasText=TXT.some(t=>String(t.n)===String(x.n));
  return `${coverArt(String(x.n))}${head(actLabel(x.n),x.title||actLabel(x.n),pick(x,"summary","lede")||"")}
  <div class="row act-bar"><button type="button" class="btn sm" data-act="markStudied" data-p="act.${x.n}" aria-pressed="${done}">${done?"Marked as read":"Mark as read"}</button>${hasText?goBtn("read."+x.n,"Read the stave","sm"):""}${prev?goBtn("act."+prev.n,"← "+actLabel(prev.n),"sm"):""}${next?goBtn("act."+next.n,actLabel(next.n)+" →","sm"):""}</div>
  ${panel("onstage","What happens",beats.length?`<ol class="beats">${beats.map(b=>`<li class="beat">${richBeat(b)}</li>`).join("")}</ol>`:"")}
  ${hasText&&PRT[x.n]?panel("moments","The moments, one by one",`<ol class="mo-list">${PRT[x.n].parts.map((m,i)=>{const R=(typeof READING!=="undefined"&&READING[x.n+"."+(i+1)])||{};return `<li><button type="button" class="mo" data-go="read.${x.n}.p${i+1}">${artOf("symbol",R.sym)?`<span class="mo-sym" aria-hidden="true">${artOf("symbol",R.sym)}</span>`:""}<span class="mo-n">${x.n}.${i+1}</span><b>${esc(m.t)}</b>${R.sum?`<span class="mo-s">${esc(R.sum)}</span>`:""}<span class="mo-go">Read it →</span></button></li>`}).join("")}</ol>`):""}
  ${panel("learn","What changes, and the turning point",(x.reveals?`<h4 class="lh">What changes</h4><p>${cover(rich(x.reveals))}</p>`:"")+(x.turning?`<h4 class="lh">The turning point</h4><p>${cover(rich(x.turning))}</p>`:""))}
  ${panel("stagecraft","How Dickens tells it",plist(x.stage,"stage"))}
  ${panel("irony","Echoes across the book",plist(x.irony),{d:2})}
  ${panel("key","The lines to know",kq.length?qcards(kq):"")}
  ${panel("stretch","Stretch",x.stretch?`<p class="xb-q">${rich(x.stretch)}</p>`:"",{d:3})}
  ${nextStep([next?["Go on to "+actLabel(next.n),"The next stave.",`data-go="act.${next.n}"`]:["Plan an essay","Pick a past question and take it one step at a time.",`data-go="steps"`],kq[0]?["Look closer at a line",`Take apart one of the lines to know.`,`data-act="explode" data-q="${kq[0]}"`]:null])}`};
/* ---------- Read the novella (#read.<stave>[.p<part>|.<paragraph>]), after Hereafter's Play page (9 Dec 2026) ----------
   One moment at a time (the parts in parts.js), never the whole stave in one scroll. Across the top, every moment in the
   novella as a numbered button, by stave. The page itself: the moment's symbol, title and what happens (READING), then the
   text with three reading aids: glosses (GLOSS: tap, margin or off), a highlight (the bank lines, or the speech, so the
   narrator's voice stands out) and Read aloud. Beside it: one thing to notice, the extracts that fall here (Extract to
   essay), the lines to know, and the moment in numbers. Any paragraph can be turned into an extract. Settings live under
   U.notes.read (gl, hl). The preface opens Stave 1.1. */
const RDG=typeof READING!=="undefined"?READING:{},GLS=typeof GLOSS!=="undefined"?GLOSS:[];
const readMarks=n=>QB.filter(q=>String(q.act)===String(n)).flatMap(q=>String(q.text).split(/\s*…\s*|\s+\/\s+/).map(s=>s.trim()).filter(s=>s.length>=8).map(s=>({s,id:q.id})));
const glRx=(()=>{let R=null;return ()=>{if(R)return R;const L=GLS.slice().sort((a,b)=>b[0].length-a[0].length);
  R=L.map(([w,m])=>({w,m,rx:new RegExp("(?<![\\w’-])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\w-])",/^[A-Z’]/.test(w)?"":"i")}));return R}})();
/* the parts of a stave as [from,to] paragraph ranges */
function partRanges(n){const T=TXT.find(t=>+t.n===+n);if(!T)return [];const st=partStarts(n);if(!st.length||st.some(s=>s<0))return [[0,T.p.length-1]];
  return st.map((a,i)=>[i===0?0:a,(st[i+1]!=null?st[i+1]:T.p.length)-1])}
const rdSet=k=>nb("read."+k);
/* one paragraph: bank lines as Look closer buttons, glossed words, speech marked */
function readPara(p,marks,seen){const hits=[],gl=rdSet("gl")||"tap",hl=rdSet("hl")||"bank";
  marks.forEach(m=>{const at=p.indexOf(m.s);if(at>=0&&!hits.some(h=>at<h.e&&at+m.s.length>h.b))hits.push({b:at,e:at+m.s.length,id:m.id,k:"q"})});
  if(gl!=="off")glRx().forEach(g=>{if(seen.has(g.w))return;const r=g.rx.exec(p);if(!r)return;const at=r.index,e=at+r[0].length;if(hits.some(h=>at<h.e&&e>h.b))return;seen.add(g.w);hits.push({b:at,e,g,k:"g"})});
  hits.sort((x,y)=>x.b-y.b);let out="",i=0;const side=[];
  hits.forEach(h=>{out+=esc(p.slice(i,h.b));const t=esc(p.slice(h.b,h.e));
    if(h.k==="q")out+=`<button type="button" class="iq rd-q" data-act="explode" data-q="${h.id}" title="Look closer">${t}</button>`;
    else{out+=`<button type="button" class="rd-g" data-act="rdGloss" aria-expanded="false" aria-label="${t}: what it means">${t}</button><span class="rd-gm" hidden>${esc(h.g.m)}</span>`;side.push(h.g)}
    i=h.e});
  out+=esc(p.slice(i));
  if(hl==="speech")out=out.replace(/“([^”]*)”/g,'<span class="rd-sp">“$1”</span>');
  return {html:out,side}}
function readPartHTML(t,k,hit){const R=partRanges(t.n),[a,b]=R[k]||R[0],marks=readMarks(t.n),seen=new Set(),gl=rdSet("gl")||"tap";
  return t.p.slice(a,b+1).map((p,j)=>{const n=a+j+1,P=readPara(p,marks,seen);
    return `<div class="rd-row${hit===n?" rd-hit":""}" id="rd-${t.n}-${n}"><button type="button" class="rd-n" data-act="rdPara" data-n="${t.n}" data-p="${n}" aria-label="Paragraph ${n}: make it an extract" title="Make this an extract">${n}</button><p class="rd-p">${P.html}</p>${gl==="margin"&&P.side.length?`<aside class="rd-mg">${P.side.map(g=>`<p><b>${esc(g.w)}</b> ${esc(g.m)}</p>`).join("")}</aside>`:""}</div>`}).join("")}
const partWords=(t,k)=>{const [a,b]=partRanges(t.n)[k]||[0,0];return t.p.slice(a,b+1).join(" ").split(/\s+/).filter(Boolean).length};
VIEWS.read=(a,b)=>{
  const t=TXT.find(x=>String(x.n)===String(a))||TXT[0];if(!t)return `${head("The novella","Read the novella")}${empty("The text is not here yet")}`;
  if(!frAllowed(t.n))return `${head(actLabel(t.n),t.title,"")}${frLocked(t.n)}`;
  const R=partRanges(t.n),P=PRT[t.n];let k=0,hit=0;
  if(/^p\d+$/.test(b||""))k=Math.min(R.length-1,Math.max(0,+b.slice(1)-1));else if(/^\d+$/.test(b||"")){hit=+b;R.forEach(([x],i)=>{if(hit-1>=x)k=i})}
  const ref=t.n+"."+(k+1),pt=P&&P.parts[k]?P.parts[k].t:t.title,RD=RDG[ref]||{},[pa,pb]=R[k];
  const all=TXT.filter(x=>frAllowed(x.n)),flat=[];all.forEach(x=>partRanges(x.n).forEach((_,i)=>flat.push([x.n,i])));
  const at=flat.findIndex(([n,i])=>+n===+t.n&&i===k),prev=flat[at-1],next=flat[at+1];
  const pname=([n,i])=>{const Q=PRT[n];return n+"."+(i+1)+" · "+(Q&&Q.parts[i]?Q.parts[i].t:actLabel(n))};
  const picker=`<nav class="rd-pick" aria-label="Every moment in the novella">${all.map(x=>`<div class="rd-pk-s"><span class="rd-pk-n" aria-hidden="true">${romanN(+x.n)}</span>${partRanges(x.n).map((_,i)=>`<button type="button" data-go="read.${x.n}.p${i+1}" aria-current="${+x.n===+t.n&&i===k}" aria-label="${esc(pname([x.n,i]))}" title="${esc(pname([x.n,i]))}">${i+1}</button>`).join("")}</div>`).join("")}</nav>`;
  const xs=XTR_ALL().filter(x=>+x.n===+t.n&&x.from<=pb&&x.to>=pa),qs=QB.filter(q=>{const o=partOf(q.id);return o&&+o.n===+t.n&&o.k===k}).map(q=>q.id);
  const w=partWords(t,k),gl=rdSet("gl")||"tap",hl=rdSet("hl")||"bank";
  if(hit)setTimeout(()=>{const e=document.getElementById("rd-"+t.n+"-"+hit);if(e)e.scrollIntoView({block:"center"})},60);
  const pre=k===0&&+t.n===1&&typeof TEXT_PREFACE!=="undefined"?`<div class="rd-pre"><p class="lab">Preface</p><p>${readPara(TEXT_PREFACE,readMarks("p"),new Set()).html}</p><p class="rd-sig">Their faithful Friend and Servant,<br><span data-egg="sig">C. D.</span><br>December, 1843.</p></div>`:"";
  return `${head("Read the novella","Every word, as Dickens wrote it.","One moment at a time. Tap an underlined word for its meaning, a marked line to look closer, or a paragraph number to make an extract of it.")}
  ${picker}
  <div class="rd-wrap">
   <article class="rd-page" aria-labelledby="rd-h">
    <header class="rd-head">${artOf("symbol",RD.sym)?`<span class="rd-sym" aria-hidden="true">${artOf("symbol",RD.sym)}</span>`:""}<div><p class="lab">${esc(actLabel(t.n))} · ${esc(t.title)} · ${esc(ref)}</p><h3 class="rd-h" id="rd-h">${esc(pt)}</h3>${RD.sum?`<p class="rd-sum">${rich(RD.sum)}</p>`:""}</div></header>
    <div class="rd-tools">
     <span class="lab" id="rd-gl">Glosses</span><span class="seg" role="group" aria-labelledby="rd-gl">${segBtns("rdGl",gl,[["tap","Tap"],["margin","Margin"],["off","Off"]])}</span>
     <span class="lab" id="rd-hl">Mark</span><span class="seg" role="group" aria-labelledby="rd-hl">${segBtns("rdHl",hl,[["bank","Lines to know"],["speech","Speech"]])}</span>
     ${"speechSynthesis" in window?`<button type="button" class="tog" data-act="rdAloud" data-egg="aloud" aria-pressed="${!!V.rdAloud}">${V.rdAloud?"Stop reading":"Read aloud"}</button>`:""}
    </div>
    <div class="reader rd-text${hl==="speech"?" rd-speech":""}${gl==="margin"?" rd-margin":""}">${pre}${readPartHTML(t,k,hit)}</div>
    <footer class="rd-foot">${prev?`<button type="button" class="btn sm" data-go="read.${prev[0]}.p${prev[1]+1}">← ${esc(pname(prev))}</button>`:"<span></span>"}${next?`<button type="button" class="btn sm pri" data-go="read.${next[0]}.p${next[1]+1}">${esc(pname(next))} →</button>`:goBtn("act."+t.n,"About this stave","sm pri")}</footer>
   </article>
   <aside class="rd-side" aria-label="About this moment">
    ${RD.look?`<section><p class="lab">Notice</p><p class="rd-look">${rich(RD.look)}</p></section>`:""}
    ${xs.length?`<section><p class="lab">Extracts from here</p>${xs.map(x=>`<button type="button" class="rd-x" data-go="extract.${x.id}"><span>${esc(x.title||("Paragraphs "+(x.from+1)+"–"+(x.to+1)))}</span><small>Extract to essay →</small></button>`).join("")}</section>`:""}
    ${qs.length?`<section><p class="lab">Lines to know here</p><div class="rd-qs">${qs.map(qchip).join("")}</div></section>`:""}
    <section><p class="lab">This moment</p><p class="rd-num"><b>${w.toLocaleString("en-GB")}</b> words · about ${Math.max(1,Math.round(w/180))} minutes aloud · ${pb-pa+1} paragraphs</p>${goBtn("act."+t.n,"About "+actLabel(t.n),"sm")}</section>
   </aside>
  </div>`};
ACT.rdGloss=b=>{const m=b.nextElementSibling;if(!m)return;const on=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",on);m.hidden=!on};
ACT.rdGl=b=>{nbSet("read.gl",b.dataset.v);save();rerender()};
ACT.rdHl=b=>{nbSet("read.hl",b.dataset.v);save();rerender()};
ACT.rdPara=b=>{const n=+b.dataset.n,p=+b.dataset.p,len=(TXT.find(t=>+t.n===n)||{p:[]}).p.length,to=Math.min(p+3,len)-1;go("extract.c"+n+"-"+(p-1)+"-"+to)};
ACT.rdAloud=()=>{try{if(V.rdAloud){speechSynthesis.cancel();V.rdAloud=false;rerender();return}
  const txt=[...document.querySelectorAll("#main .rd-p")].map(e=>e.textContent.replace(/\s+/g," ")).join(" ");if(!txt)return;
  speechSynthesis.cancel();const ch=txt.match(/[^.!?]+[.!?”’]*\s*/g)||[txt];V.rdAloud=true;
  ch.forEach((c,i)=>{const u=new SpeechSynthesisUtterance(c);u.lang="en-GB";u.rate=+S.rate||.95;if(i===ch.length-1)u.onend=()=>{V.rdAloud=false;rerender()};speechSynthesis.speak(u)});rerender()}catch(e){}};
