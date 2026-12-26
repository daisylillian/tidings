/* ================= VIEWS: the novella, the staves, and the text to read ================= */
const actCard=a=>{const done=U.studied["act."+a.n];
  return `<button type="button" class="card act-card${done?" done":""}" data-go="act.${a.n}">${artOf("cover",a.n)?`<span class="act-cov" aria-hidden="true">${artOf("cover",a.n)}</span>`:""}<span class="act-no">${esc(actLabel(a.n))}</span><b>${esc(a.title||actLabel(a.n))}</b><span>${esc(String(pick(a,"reveals","turning")||"").slice(0,150))}</span>${done?`<span class="chip">Read</span>`:""}</button>`};
VIEWS.play=(a,b)=>{
  if(a==="games")return VIEWS.games(b,"");
  const stage=ACTL.filter(x=>arr(x.stage).length),irony=ACTL.filter(x=>arr(x.irony).length);
  return `${timelineHTML(a,b)}
  ${panel("ways","Ways in",`<p class="note">Choose where to start.</p><div class="cards tools"><button type="button" class="card" data-go="people"><b>A character</b><span>Who they are, and how they change.</span></button><button type="button" class="card" data-go="quotes"><b>A line</b><span>Pick one and explode it.</span></button><button type="button" class="card" data-go="ideas"><b>A theme</b><span>Responsibility, poverty, greed, kindness, change.</span></button><button type="button" class="card" data-go="trace"><b>A thread</b><span>Follow one character or theme through every stave.</span></button><button type="button" class="card" data-go="steps"><b>A question</b><span>Start from an exam question and work backwards.</span></button></div>`)}
  ${typeof threadHTML==="function"?panel("whole","The whole novella on one thread",`<p class="note">Every dot is a line in the quotation bank, in order, stave by stave. Choose a character or a theme in Trace and their lines light up.</p>${threadHTML([])}<p class="row">${goBtn("trace","Trace something","sm pri")}</p>`):""}
  ${panel("stagecraft","How Dickens tells it: the narrator, the ghosts, the cold",stage.length?stage.map(x=>`<div class="stage-block"><h4 class="lh">${esc(actLabel(x.n))}</h4>${plist(x.stage)}</div>`).join(""):"",{})}
  ${panel("irony","Echoes across the book",irony.length?irony.map(x=>`<div class="stage-block"><h4 class="lh">${esc(actLabel(x.n))}</h4>${plist(x.irony)}</div>`).join(""):"",{d:2})}
  ${nextStep([ACTL[0]&&["Start with "+actLabel(ACTL[0].n),"What happens, how it is told, and the lines to know.",`data-go="act.${ACTL[0].n}"`],["Meet the characters","Who they are, and who changes.",`data-go="people"`]])}`};
/* the stave told once: a picture for each moment, with what happens under it. In plain words at Must know (READING), with the lines themselves above that (onstage, one entry for each moment) */
const moHTML=x=>{const P=PRT[x.n],on=arr(x.onstage);if(!P)return `<ol class="beats">${on.map(b=>`<li class="beat">${richBeat(b)}</li>`).join("")}</ol>`;
  return `<ol class="mo-list">${P.parts.map((m,i)=>{const R=(typeof READING!=="undefined"&&READING[x.n+"."+(i+1)])||{};return `<li><button type="button" class="mo" data-go="read.${x.n}.p${i+1}">${slideArt(x.n,i+1)}<span class="mo-n">${x.n}.${i+1}</span><b>${esc(m.t)}</b><span class="mo-go">Read it →</span></button><p class="mo-s">${S.show>1&&on[i]?richBeat(on[i]):esc(R.sum||"")}</p></li>`}).join("")}</ol>`};
VIEWS.act=a=>{
  const x=ACTN(a);if(!x)return `${head("The novella",actLabel(a||""))}${empty("This stave is not written yet","Try the list of staves.")}${goBtn("play","The novella")}`;
  if(!frAllowed(x.n))return `${head(actLabel(x.n),x.title||actLabel(x.n),"")}${frLocked(x.n)}`;
  const i=ACTL.indexOf(x),prev=ACTL[i-1],next=ACTL[i+1],done=!!U.studied["act."+x.n];
  const pl=plainOf("act",x.n),reveals=pl?pl.change:x.reveals,turning=pl?pl.turn:x.turning;
  const kq=arr(x.key).filter(q=>QUOTE(q));
  const hasText=TXT.some(t=>String(t.n)===String(x.n));
  return `${ART.frieze&&ART.frieze[actNo(x.n)]?`<div class="fz-w">${ART.frieze[actNo(x.n)]}<div class="fz-at">${arr(ART.friezeAt[actNo(x.n)]).map(([m,at])=>{const t=PRT[x.n]&&PRT[x.n].parts[m-1];return t?`<button type="button" style="left:${at}%" data-go="read.${x.n}.p${m}" aria-label="${esc(x.n+"."+m+" "+t.t)}"><b>${x.n}.${m}</b><span>${esc(t.t)}</span></button>`:""}).join("")}</div></div>`:""}${head(actLabel(x.n),x.title||actLabel(x.n),pick(x,"summary","lede")||"",x.n)}
  <div class="row act-bar"><button type="button" class="btn sm" data-act="markStudied" data-p="act.${x.n}" aria-pressed="${done}">${done?"Marked as read":"Mark as read"}</button>${hasText?goBtn("read."+x.n,"Read the stave","sm")+goBtn("with."+x.n+".1","Read with me","sm"):""}${prev?goBtn("act."+prev.n,"← "+actLabel(prev.n),"sm"):""}${next?goBtn("act."+next.n,actLabel(next.n)+" →","sm"):""}</div>
  ${panel("onstage","What happens",moHTML(x)+plainNote("act",x.n))}
  ${panel("learn","What changes, and the turning point",`<div class="two-up">${reveals?`<div><h4 class="lh">What changes</h4><p>${cover(rich(reveals))}</p></div>`:""}${turning?`<div><h4 class="lh">The turning point</h4><p>${cover(rich(turning))}</p></div>`:""}</div>`)}
  ${panel("stagecraft","How Dickens tells it",plist(pl?pl.how:x.stage,"stage")+(VIEW_GAMES.elbow?`<p class="row">${goBtn("games.elbow","Find the narrator","sm")} ${goBtn("games.desk","How is it said?","sm")}</p>`:""))}
  ${panel("irony","Echoes across the book",plist(x.irony),{d:2})}
  ${panel("key","The lines to know",kq.length?qcards(kq):"")}
  ${panel("stretch","A question to argue",argueQ("act."+x.n,x.stretch),{d:3})}
  ${nextStep([next?["Go on to "+actLabel(next.n),"The next stave.",`data-go="act.${next.n}"`]:["Plan an essay","Pick a past question and plan it in Step by step.",`data-go="steps"`],kq[0]?["Explode a line",`Take apart one of the lines to know.`,`data-act="explode" data-q="${kq[0]}"`]:null])}`};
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
/* one paragraph: bank lines as Explode buttons, glossed words, speech marked */
function readPara(p,marks,seen){const hits=[],gl=rdSet("gl")||"tap",hl=rdSet("hl")||"bank";
  marks.forEach(m=>{const at=p.indexOf(m.s);if(at>=0&&!hits.some(h=>at<h.e&&at+m.s.length>h.b))hits.push({b:at,e:at+m.s.length,id:m.id,k:"q"})});
  if(gl!=="off")glRx().forEach(g=>{if(seen.has(g.w))return;const r=g.rx.exec(p);if(!r)return;const at=r.index,e=at+r[0].length;if(hits.some(h=>at<h.e&&e>h.b))return;seen.add(g.w);hits.push({b:at,e,g,k:"g"})});
  hits.sort((x,y)=>x.b-y.b);let out="",i=0;const side=[];
  hits.forEach(h=>{out+=esc(p.slice(i,h.b));const t=esc(p.slice(h.b,h.e));
    if(h.k==="q")out+=`<span role="button" tabindex="0" class="iq rd-q" data-act="explode" data-q="${h.id}" title="Explode this line">${t}</span>`;
    else{out+=`<span role="button" tabindex="0" class="rd-g" data-act="rdGloss" aria-expanded="false" aria-label="${t}: what it means">${t}</span><span class="rd-gm" hidden>${esc(h.g.m)}</span>`;side.push(h.g)}
    i=h.e});
  out+=esc(p.slice(i));
  if(hl==="speech")out=out.replace(/“([^”]*)”/g,'<span class="rd-sp">“$1”</span>');
  return {html:out,side}}
/* the first letter of a stave is an engraved initial; the letter itself stays in the text for copying and reading aloud */
const openingLetter=(h,n)=>{const m=h.match(/^((?:<[^>]+>|[“‘])*)([A-Z])/),s=m&&initial(n,m[2]);return s?`<span class="rd-ini" aria-hidden="true">${s}</span>${m[1]}<span class="rd-l">${m[2]}</span>${h.slice(m[0].length)}`:h};
function readPartHTML(t,k,hit){const R=partRanges(t.n),[a,b]=R[k]||R[0],marks=readMarks(t.n),seen=new Set(),gl=rdSet("gl")||"tap";
  return t.p.slice(a,b+1).map((p,j)=>{const n=a+j+1,P=readPara(p,marks,seen);if(!k&&!j)P.html=openingLetter(P.html,t.n);
    return `<div class="rd-row${hit===n?" rd-hit":""}" id="rd-${t.n}-${n}"><button type="button" class="rd-n" data-act="rdPara" data-n="${t.n}" data-p="${n}" aria-label="Paragraph ${n}: make it an extract" title="Make this an extract">${n}</button><p class="rd-p">${P.html}</p>${gl==="margin"&&P.side.length?`<aside class="rd-mg">${P.side.map(g=>`<p><b>${esc(g.w)}</b> ${esc(g.m)}</p>`).join("")}</aside>`:""}</div>${stopAfter(t.n+"."+(k+1),p)}`}).join("")}
/* a question after its paragraph (STOPS, stops.js) */
const stopAfter=(ref,p)=>rdSet("st")==="off"||typeof STOPS==="undefined"?"":(STOPS[ref]||[]).filter(s=>p.includes(s[0])).map(s=>`<details class="rd-stop"><summary>${ART.stopLight||""}<span>${rich(s[1],{plain:true})}</span></summary><p>${rich(s[2],{plain:true})}</p></details>`).join("");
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
  const picker=`<nav class="rd-pick" aria-label="Every moment in the novella">${all.map(x=>`<div class="rd-pk-s${+x.n===+t.n?" on":""}"><button type="button" class="rd-pk-n" data-go="read.${x.n}.p1" aria-label="${esc(actLabel(x.n))}" title="${esc(actLabel(x.n))}">${romanN(+x.n)}</button>${partRanges(x.n).map((_,i)=>`<button type="button" style="--k:${i}" data-go="read.${x.n}.p${i+1}" aria-current="${+x.n===+t.n&&i===k}" aria-label="${esc(pname([x.n,i]))}" title="${esc(pname([x.n,i]))}">${i+1}</button>`).join("")}</div>`).join("")}</nav>`;
  const xs=XTR_ALL().filter(x=>+x.n===+t.n&&x.from<=pb&&x.to>=pa),qs=QB.filter(q=>{const o=partOf(q.id);return o&&+o.n===+t.n&&o.k===k}).map(q=>q.id);
  const w=partWords(t,k),gl=rdSet("gl")||"tap",hl=rdSet("hl")||"bank";
  if(hit)setTimeout(()=>{const e=document.getElementById("rd-"+t.n+"-"+hit);if(e)e.scrollIntoView({block:"center"})},60);
  const pre=k===0&&+t.n===1&&typeof TEXT_PREFACE!=="undefined"?`<div class="rd-pre"><p class="lab">Preface</p><p>${readPara(TEXT_PREFACE,readMarks("p"),new Set()).html}</p><p class="rd-sig">Their faithful Friend and Servant,<br><span data-egg="sig">C. D.</span><br>December, 1843.</p></div>`:"";
  const pg=rdPaged(),hd=`<header class="rd-head">${slideArt(t.n,k+1,"rd-slide")}<div><p class="lab">${esc(actLabel(t.n))} · ${esc(t.title)} · ${esc(ref)}</p><h3 class="rd-h" id="rd-h">${esc(pt)}</h3>${RD.sum?`<p class="rd-sum">${rich(RD.sum)}</p>`:""}</div></header>`;
  /* on a phone the picture and the words come first, and the choices stand under the page */
  const ph=pg&&innerWidth<=640,tools=`<div class="rd-tools">
     <span class="seg" role="group" aria-label="How the text is laid out">${segBtns("rdPg",pg?"pages":"scroll",[["pages","Pages"],["scroll","Scroll"]])}</span>
     ${"speechSynthesis" in window?`<button type="button" class="tog" data-act="rdAloud" data-egg="aloud" aria-pressed="false">Read aloud</button>`:""}
     <button type="button" class="tog" data-go="with.${t.n}.${k+1}">Read with me</button>${typeof ipFor==="function"&&ipFor(ref)?`<button type="button" class="tog" data-go="parts.${ipFor(ref).id}">In parts</button>`:""}
     <details class="rd-opt"${V.rdOpt?" open":""}><summary>Options</summary><div>
      <span class="lab" id="rd-gl">Hard words</span><span class="seg" role="group" aria-labelledby="rd-gl">${segBtns("rdGl",gl,[["tap","Tap"],["margin","Beside"],["off","Off"]])}</span>
      <span class="lab" id="rd-hl">Mark</span><span class="seg" role="group" aria-labelledby="rd-hl">${segBtns("rdHl",hl,[["bank","Lines to know"],["speech","Speech"]])}</span>
      <span class="lab" id="rd-st">Questions</span><span class="seg" role="group" aria-labelledby="rd-st">${segBtns("rdSt",rdSet("st")||"on",[["on","On"],["off","Off"]])}</span></div></details>
    </div>`;
  return `${head("Read the novella","Every word, as Dickens wrote it.",Object.keys(momentSeen()).length>3?"":"Tap an underlined word for its meaning, a marked line to explode it, or a paragraph number to make an extract of it.")}
  ${picker}
  <div class="rd-wrap">
   <article class="rd-page" aria-labelledby="rd-h">
    ${pg?"":hd}
    ${ph?"":tools}
    ${pg?"":utBox(t.n,pa,pb)}
    ${pg?`<div class="rd-book" data-ref="${ref}"${next?` data-nx="${next[0]}.${next[1]+1}" data-nt="${esc(pname(next))}"`:""}><i class="pg-f" aria-hidden="true"></i><i class="pg-f r" aria-hidden="true"></i>`:""}<div class="reader rd-text${pg?" rd-pages":""}${hl==="speech"?" rd-speech":""}${gl==="margin"?" rd-margin":""}"${pg?` tabindex="0" role="group" aria-label="The text, in pages"`:""}>${pg?hd:""}${pre}${readPartHTML(t,k,hit)}${pg?`<p class="rd-endm" aria-hidden="true">❧</p>`:""}</div>${pg?`</div>${pgBar(next&&pname(next),prev&&pname(prev))}${ph?tools:""}${utBox(t.n,pa,pb)}`:""}
    <footer class="rd-foot">${prev?`<button type="button" class="btn sm" data-go="read.${prev[0]}.p${prev[1]+1}">← ${esc(pname(prev))}</button>`:"<span></span>"}${next?`<button type="button" class="btn sm pri" data-go="read.${next[0]}.p${next[1]+1}">${esc(pname(next))} →</button>`:goBtn("act."+t.n,"About this stave","sm pri")}</footer>
   </article>
   <aside class="rd-side" aria-label="About this moment">${tmSide(ref)}
    ${RD.look?`<section><p class="lab">Notice</p><p class="rd-look">${rich(S.show===1&&RD.see||RD.look)}</p></section>`:""}
    ${xs.length?`<section><p class="lab">Extracts from here</p>${xs.map(x=>`<button type="button" class="rd-x" data-go="extract.${x.id}"><span>${esc(x.title||("Paragraphs "+(x.from+1)+"–"+(x.to+1)))}</span><small>Extract to essay →</small></button>`).join("")}</section>`:""}
    ${qs.length?`<section><p class="lab">Lines to know here</p><div class="rd-qs">${qs.map(qchip).join("")}</div></section>`:""}
    <section><p class="lab">This moment</p><p class="rd-num"><b>${w.toLocaleString("en-GB")}</b> words · about ${Math.max(1,Math.round(w/180))} minutes aloud · ${pb-pa+1} paragraphs</p>${goBtn("act."+t.n,"About "+actLabel(t.n),"sm")}</section>
   </aside>
  </div>`};
/* the moments opened in the reader, so the title page can offer the next one (U.notes.read.seen) */
AFTER.read=(a,b)=>{const c=$('.rd-pick button[aria-current="true"]');const m=c&&/^read\.(\d)\.p(\d+)$/.exec(c.dataset.go);if(!m)return;const o=momentSeen(),k=m[1]+"."+m[2];if(!o[k]){o[k]=1;nbSet("read.seen",o)}};
ACT.rdGloss=b=>{const m=b.nextElementSibling;if(!m)return;const on=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",on);m.hidden=!on};
ACT.rdGl=b=>{nbSet("read.gl",b.dataset.v);save();rerender()};
ACT.rdSt=b=>{nbSet("read.st",b.dataset.v);save();rerender()};
ACT.rdHl=b=>{nbSet("read.hl",b.dataset.v);save();rerender()};
ACT.rdPara=b=>{const n=+b.dataset.n,p=+b.dataset.p,len=(TXT.find(t=>+t.n===n)||{p:[]}).p.length,to=Math.min(p+3,len)-1;go("extract.c"+n+"-"+(p-1)+"-"+to)};
/* ---------- Untangle a sentence (UNTANGLE, untangle.js), after Hereafter's Way in (fifth pass, 9 Dec 2026) ----------
   In the reader, folded above the text: one of Dickens's long sentences from this moment. The pupil taps who (or what)
   acts, then the action, then to whom, what or where; then the sentence comes back in plain order, in everyday words,
   and with one thing about how it is built. For this visit only (V.ut); nothing is saved. */
const UNT=typeof UNTANGLE!=="undefined"?UNTANGLE:[];
const UT_R=["w","v","o"],UT_K=["who","does","to whom or what"];
const utPlain=q=>q.replace(/\{([^|}]+)\|[wvo]\}/g,"$1");
/* tokens: [text, role or "", trailing punctuation] */
function utToks(q){const T=[],rx=/\{([^|}]+)\|([wvo])\}|(\S+)/g;let m;
  while((m=rx.exec(q))){if(m[1]!=null)T.push([m[1],m[2],""]);else if(/^[^A-Za-z’‘“]+$/.test(m[3])&&T.length)T[T.length-1][2]+=m[3];else T.push([m[3],"",""])}return T}
/* the sentences whose paragraph falls in paragraphs a..b of stave n */
const utFor=(n,a,b)=>{const T=TXT.find(t=>+t.n===+n);if(!T)return [];return UNT.filter(u=>{const s=utPlain(u.q);for(let i=a;i<=b;i++)if(T.p[i]&&T.p[i].includes(s))return true;return false})};
const utS=key=>{const s=V.ut||(V.ut={});return s[key]||(s[key]={i:0,step:0,miss:"",shown:false,txt:""})};
function utInner(key,L){const s=utS(key),d=L[s.i%L.length],T=utToks(d.q),K=d.k||UT_K,done=s.shown||s.step>=3,seen=r=>done||UT_R.indexOf(r)<s.step;
  let h=`<p class="ut-count">Sentence ${s.i%L.length+1} of ${L.length}</p>`;
  if(!done)h+=`<p class="ut-ask" id="ut-ask-${key}"><b>${esc(d.a[s.step])}</b> Tap the word${UT_R[s.step]==="w"?" that answers":"s that answer"} it.</p>`;
  h+=`<p class="ut-line"${done?"":` role="group" aria-labelledby="ut-ask-${key}"`}>${T.map((t,i)=>{const r=t[1]&&seen(t[1])?t[1]:"",lab=r?`<span class="sr"> (${esc(K[UT_R.indexOf(r)])})</span>`:"";
    return done?`<span class="ut-t${r?" ut-"+r:""}">${esc(t[0])}${lab}</span>${esc(t[2])}`:`<button type="button" class="ut-t${r?" ut-"+r:""}" data-act="utTok" data-i="${i}">${esc(t[0])}${lab}</button>${esc(t[2])}`}).join(" ")}</p>
   <p class="ut-key" aria-hidden="true">${UT_R.map((r,j)=>`<span class="ut-${r}">${esc(K[j])}</span>`).join("")}</p>
   <p class="ut-miss" role="status">${esc(s.miss)}</p>`;
  if(!done)return h+`<div class="row"><button type="button" class="btn sm" data-act="utShow">Just show me</button></div>`;
  const part=r=>T.filter(t=>t[1]===r).map(t=>t[0]).join(" … ");
  h+=`<p class="lab">In plain order</p><p class="ut-plain">${UT_R.map(r=>`<span class="ut-${r}">${esc(part(r))}</span>`).join(' <span aria-hidden="true">→</span> ')}</p>
   <p class="lab">In everyday words</p><p class="ut-p">${esc(d.p)}</p>
   ${d.why?`<p class="lab">How it is built</p><p class="ut-why">${esc(d.why)}</p>`:""}
   <label class="lab" for="ut-in-${key}">Now say it your way</label><textarea id="ut-in-${key}" data-in="utTxt" rows="2" placeholder="In my words…">${esc(s.txt)}</textarea>
   <div class="row"><button type="button" class="btn sm" data-act="utCopy">Copy</button>${L.length>1?`<button type="button" class="btn sm" data-act="utNext">Another sentence</button>`:""}<span class="ut-note">Nothing is saved or marked.</span></div>`;
  return h}
function utBox(n,a,b){const L=utFor(n,a,b);if(!L.length)return "";const key=n+"-"+a;
  return `<details class="rd-ut" data-ut="${key}"${V.utOpen===key?" open":""}><summary><span class="rd-ut-ic" aria-hidden="true">↻</span><span><b>Untangle a sentence</b><small>Dickens writes long sentences. Find who does what, and this one becomes clear.</small></span></summary><div class="rd-ut-in">${utInner(key,L)}</div></details>`}
const utBoxOf=b=>{const box=b.closest(".rd-ut");if(!box)return null;const key=box.dataset.ut;if(key==="all")return {box,key,L:utAll().map(x=>x.u)};const [n,a]=key.split("-").map(Number),R=partRanges(n),r=R.find(([x])=>x===a)||[a,a];return {box,key,L:utFor(n,r[0],r[1])}};
const utRedraw=(o,focus)=>{const inner=o.box.querySelector(".rd-ut-in");inner.innerHTML=utInner(o.key,o.L);const f=focus&&inner.querySelector(focus);if(f)f.focus()};
ACT.utTok=b=>{const o=utBoxOf(b);if(!o)return;const s=utS(o.key),d=o.L[s.i%o.L.length],T=utToks(d.q),t=T[+b.dataset.i],r=UT_R[s.step];if(!t||!r)return;
  /* the same word earlier in the sentence (he … he) is just as right as the marked one */
  if(t[1]===r||(!t[1]&&T.some(x=>x[1]===r&&x[0].toLowerCase()===t[0].toLowerCase()))){s.step++;s.miss=s.step<3?"Yes. Next: "+d.a[s.step]:"Untangled.";utRedraw(o,s.step>=3?".ut-plain":`[data-i="${b.dataset.i}"]`);return}
  s.miss=r==="w"?"Not that one. Look for who or what is doing the action: it may come after the verb.":r==="v"?"Not that one. Look for the action word: it may come first, or be in two parts.":"Not that one. Look for who, what or where the action is done to.";
  utRedraw(o,`[data-i="${b.dataset.i}"]`)};
ACT.utShow=b=>{const o=utBoxOf(b);if(!o)return;utS(o.key).shown=true;utS(o.key).miss="";utRedraw(o,".ut-plain")};
ACT.utNext=b=>{const o=utBoxOf(b);if(!o)return;const s=utS(o.key);Object.assign(s,{i:s.i+1,step:0,miss:"",shown:false,txt:""});utRedraw(o,".ut-t")};
ACT.utCopy=b=>{const o=utBoxOf(b);if(!o)return;const v=(o.box.querySelector("textarea")||{}).value||"";if(v.trim())copyText(v.trim());else{const ta=o.box.querySelector("textarea");if(ta)ta.focus()}};
IN.utTxt=t=>{const o=utBoxOf(t);if(o)utS(o.key).txt=t.value};
document.addEventListener("toggle",e=>{const d=e.target;if(d instanceof HTMLDetailsElement&&d.classList.contains("rd-opt"))V.rdOpt=d.open;if(d instanceof HTMLDetailsElement&&d.classList.contains("rd-ut"))V.utOpen=d.open?d.dataset.ut:null},true);
