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
  ${panel("learn","What changes, and the turning point",(x.reveals?`<h4 class="lh">What changes</h4><p>${cover(rich(x.reveals))}</p>`:"")+(x.turning?`<h4 class="lh">The turning point</h4><p>${cover(rich(x.turning))}</p>`:""))}
  ${panel("stagecraft","How Dickens tells it",plist(x.stage,"stage"))}
  ${panel("irony","Echoes across the book",plist(x.irony),{d:2})}
  ${panel("key","The lines to know",kq.length?qcards(kq):"")}
  ${panel("stretch","Stretch",x.stretch?`<p class="xb-q">${rich(x.stretch)}</p>`:"",{d:3})}
  ${nextStep([next?["Go on to "+actLabel(next.n),"The next stave.",`data-go="act.${next.n}"`]:["Plan an essay","Pick a past question and take it one step at a time.",`data-go="steps"`],kq[0]?["Look closer at a line",`Take apart one of the lines to know.`,`data-act="explode" data-q="${kq[0]}"`]:null])}`};
/* ---------- Read the novella: the whole text, with bank quotations marked as Look closer buttons ---------- */
const readMarks=n=>QB.filter(q=>String(q.act)===String(n)).flatMap(q=>String(q.text).split(/\s*…\s*|\s+\/\s+/).map(s=>s.trim()).filter(s=>s.length>=8).map(s=>({s,id:q.id})));
function readPara(p,marks){const hits=[];
  marks.forEach(m=>{const at=p.indexOf(m.s);if(at>=0&&!hits.some(h=>at<h.e&&at+m.s.length>h.b))hits.push({b:at,e:at+m.s.length,id:m.id})});
  hits.sort((x,y)=>x.b-y.b);let out="",i=0;
  hits.forEach(h=>{out+=esc(p.slice(i,h.b))+`<button type="button" class="iq rd-q" data-act="explode" data-q="${h.id}" title="Look closer">${esc(p.slice(h.b,h.e))}</button>`;i=h.e});
  return out+esc(p.slice(i))}
VIEWS.read=(a,b)=>{
  const t=TXT.find(x=>String(x.n)===String(a))||TXT[0];if(!t)return `${head("The novella","Read the novella")}${empty("The text is not here yet")}`;
  if(!frAllowed(t.n))return `${head(actLabel(t.n),t.title,"")}${frLocked(t.n)}`;
  const i=TXT.indexOf(t),prev=TXT[i-1],next=TXT[i+1],marks=readMarks(t.n);
  const pre=i===0&&typeof TEXT_PREFACE!=="undefined"?`<div class="rd-pre"><h3 class="ph3">Preface</h3><p>${esc(TEXT_PREFACE)}</p></div>`:"";
  if(b)setTimeout(()=>{const e=document.getElementById("rd-"+t.n+"-"+b);if(e)e.scrollIntoView({block:"center"})},60);
  return `${head("Read the novella",actLabel(t.n)+": "+t.title,"The text as Dickens published it. Marked lines are in the quotation bank: tap one to look closer.")}
  <div class="row act-bar">${TXT.map(x=>`<button type="button" class="btn sm" data-go="read.${x.n}" aria-current="${x===t}">${esc(actLabel(x.n))}</button>`).join("")}${goBtn("act."+t.n,"About this stave","sm")}</div>
  <article class="reader" aria-label="${esc(actLabel(t.n))}">${pre}${t.p.map((p,k)=>{const st=partStarts(t.n),pk=st.indexOf(k),P=PRT[t.n];return (pk>=0&&P?`<h3 class="rd-part" id="part-${t.n}-${pk+1}"><span>${t.n}.${pk+1}</span> ${esc(P.parts[pk].t)}</h3>`:"")+`<p class="rd-p${b&&+b===k+1?" rd-hit":""}" id="rd-${t.n}-${k+1}">${readPara(p,marks)}</p>`}).join("")}</article>
  <div class="row act-bar">${prev?goBtn("read."+prev.n,"← "+actLabel(prev.n),"sm"):""}${next?goBtn("read."+next.n,actLabel(next.n)+" →","sm pri"):goBtn("act."+t.n,"About this stave","sm pri")}</div>`};
