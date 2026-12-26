/* ================= VIEW: Extract to essay (#extract[.<xid>[.<focus>]]) =================
   After Hereafter's page of the same name (9 Dec 2026). A real extract from the novella (EXTRACTS: a stave and a run of
   paragraphs from TEXT) printed as the paper prints it, with a glossary beside it, and an exam-style question on a chosen
   focus (a theme, a character or a motif). Then one step at a time (X_STEPS): pick up to three sentences and say what each
   shows, the shape of the sentences, the moments before and after it on the same thread (from Trace), an argument, the
   essay against a 50-minute clock with the plan above it, and a check. Work is kept under U.notes.ext.<xid>. */
const XTR=typeof EXTRACTS!=="undefined"?EXTRACTS:[];
/* a reader's own extract, from Read the novella: c<stave>-<from>-<to> (paragraph indexes), at most twelve paragraphs.
   Its context line is the moment's own summary; its glossary is drawn from GLOSS. */
function xCustom(id){const m=/^c(\d)-(\d+)-(\d+)$/.exec(id||"");if(!m)return null;const n=+m[1],T=TXT.find(t=>+t.n===n);if(!T)return null;
  const from=Math.max(0,Math.min(+m[2],T.p.length-1)),to=Math.max(from,Math.min(+m[3],from+11,T.p.length-1));
  const R=partRanges(n);let k=0;R.forEach(([a],i)=>{if(from>=a)k=i});const RD=(typeof READING!=="undefined"&&READING[n+"."+(k+1)])||{},P=PRT[n];
  const body=T.p.slice(from,to+1).join(" "),gl=(typeof GLOSS!=="undefined"?GLOSS:[]).filter(([w])=>body.includes(w)).slice(0,6);
  return {id:"c"+n+"-"+from+"-"+to,n,from,to,own:true,title:"Your extract: "+(P&&P.parts[k]?P.parts[k].t:actLabel(n)),ctx:RD.sum||"",focus:(IDL[0]||{}).id||"",gloss:gl}}
const XT=id=>XTR.find(x=>x.id===id)||xCustom(id);
const XTR_ALL=()=>XTR;
/* focus values: a theme id (R…), "p-<person>" or "m-<motif>" */
function xFocusList(){return [["Themes",IDL.map(i=>[i.id,i.name])],["Characters",PPL.filter(p=>traceSteps("person",p.id).length>2).map(p=>["p-"+p.id,p.name])],["Motifs",MOT.map(m=>["m-"+m.id,m.name])]]}
/* q-<past question> is the question AQA set on this extract; the thread it follows is the extract’s own focus */
const xPq=f=>/^q-/.test(f)?PQ(f.slice(2)):null;
function xFocusKind(f){if(xPq(f))return xFocusKind((XTR.find(x=>x.pq===f.slice(2))||{}).focus||"T");return /^p-/.test(f)?["person",f.slice(2)]:/^m-/.test(f)?["motif",f.slice(2)]:["idea",f]}
function xPhrase(f){if(xPq(f))return xPq(f).focus;const [k,id]=xFocusKind(f);if(k==="person")return whoName(id);if(k==="motif"){const m=MOTIF(id);return m?m.name.toLowerCase():id}const n=themeName(id);return n.charAt(0).toLowerCase()+n.slice(1)}
/* the extract's sentences, paragraph by paragraph: a sentence ends at . ! or ? (with any closing quotation mark) before a space and a capital or an opening mark */
function xParas(x){const T=TXT.find(t=>+t.n===+x.n);if(!T)return [];let k=0;
  /* “Mr.” and the like do not end a sentence. The numbers are saved with a pupil's picks, so a joined sentence keeps its first number and lists the others (also) */
  return T.p.slice(x.from,x.to+1).map(p=>p.split(/(?<=[.!?][”’]?)\s+(?=[“‘A-Z])/).map(s=>({k:k++,s})).reduce((L,o)=>{const l=L[L.length-1];if(l&&/\b(Mr|Mrs|Dr|St)\.$/.test(l.s)){l.s+=" "+o.s;(l.also||(l.also=[])).push(o.k)}else L.push(o);return L},[]))}
const xSent=x=>xParas(x).flat();
function xPicks(id){const p=nb("ext."+id+".picks");if(!Array.isArray(p)||!p.length)return [];
  const S_=xSent(XT(id)||{}),N="ext."+id+".m";   /* a pick saved on the second half of a sentence, before the halves were joined, moves to the whole one with its note */
  return [...new Set(p.map(k=>{const o=S_.find(s=>s.also&&s.also.includes(k));if(!o)return k;if(!nb(N+o.k)&&nb(N+k))nbSet(N+o.k,nb(N+k));return o.k}))]}
const xGloss=x=>arr(x.gloss);
/* the paper: header, the line about where we are, the extract (each sentence a button), the glossary, the question */
function xPaper(x,f){const picks=xPicks(x.id),ph=xPhrase(f),P=xPq(f),A=x.pq&&PQ(x.pq);
  const body=xParas(x).map(ps=>`<p>${ps.map(({k,s})=>`<span class="xs${picks.includes(k)?" on":""}" role="button" tabindex="0" data-act="xPick" data-k="${k}" aria-pressed="${picks.includes(k)}">${esc(s)}</span>`).join(" ")}</p>`).join("");
  return `<div class="xp-paper"><div class="xp-top"><span>Section B · The 19th-century novel</span><span>${P?`AQA, ${esc(P.series)}${P.n?", Question "+(+P.n):""}`:A?`AQA extract, ${esc(A.series)}, with a practice question`:"Practice extract"}</span></div>
   <p class="xp-lead"><b>Read the following extract from Stave ${romanN(+x.n)} of <i>A Christmas Carol</i> and then answer the question that follows.</b></p>
   <p class="xp-ctx"><span class="lab">At this point in the novella</span> ${esc(x.ctx)}</p>
   <div class="xp-cols"><div class="xp-text">${body}</div>${xGloss(x).length?`<details class="xp-gl"${innerWidth>760?" open":""}><summary class="lab">Glossary (${xGloss(x).length})</summary><dl>${xGloss(x).map(([w,m])=>`<div><dt>${esc(w)}</dt><dd>${esc(m)}</dd></div>`).join("")}</dl></details>`:""}</div>
   <div class="xpq-q">${P?`<p><b>${rich(P.q,{plain:true})}</b></p><p>Write about:</p><ul>${P.bullets.map(b=>`<li>${rich(b,{plain:true})}</li>`).join("")}</ul>`:`<p><b>Starting with this extract, explore how Dickens presents ${esc(ph)} in <i>A Christmas Carol</i>.</b></p><p>Write about:</p><ul><li>how Dickens presents ${esc(ph)} in this extract</li><li>how Dickens presents ${esc(ph)} in the novel as a whole.</li></ul>`}<p class="xp-m">[30 marks]</p></div></div>`}
/* the telescope: the thread's moments before and after the extract */
function xTele(x,f){const [k,id]=xFocusKind(f),steps=traceSteps(k,id).filter(st=>st.part&&st.act!=="p");
  const at=st=>st.act*1e4+st.part.pi,lo=+x.n*1e4+x.from,hi=+x.n*1e4+x.to;
  const before=steps.filter(st=>at(st)<lo).slice(-3),after=steps.filter(st=>at(st)>hi).slice(0,3);
  const li=st=>{const q=QUOTE(st.q),says=q.ex&&q.ex.says;return `<li><p class="xt-ref"><b>${esc(st.ref)}</b> ${esc(st.moment)}</p><p class="xt-q">${qchip(st.q)}</p>${says?`<p class="xt-s">${rich(says)}</p>`:""}</li>`};
  const col=(t,l)=>`<div class="xt-col"><p class="lab">${t}</p>${l.length?`<ol class="xt-list">${l.map(li).join("")}</ol>`:`<p class="note">Nothing on this thread ${t==="Before the extract"?"comes before":"comes after"} it. Use the other side, or try another focus.</p>`}</div>`;
  return `<p class="note">These moments come before and after this extract, and each has something to say about ${esc(xPhrase(f))}. Use at least two: one that sets the extract up, one it leads to.</p><div class="xt-cols">${col("Before the extract",before)}${col("After the extract",after)}</div><p class="row">${goBtn("trace."+k+"."+id,"Follow the whole thread in Trace","sm")}</p>`}
/* the text and the task: side by side on a wide screen, and one at a time on a narrow one, each keeping its own place */
const xSideBtn=(k,t)=>`<button type="button" data-act="xSide" data-k="${k}" aria-pressed="${(V.xside==="w"?"w":"t")===k}">${esc(t)}</button>`;
ACT.xSide=b=>{const w=b.closest(".xs2"),k=b.dataset.k,was=w.dataset.side;if(k===was)return;const Y=V.xy||(V.xy={});Y[was]=scrollY;V.xside=k;w.dataset.side=k;
  w.querySelectorAll(".xs2-b button").forEach(x=>x.setAttribute("aria-pressed",x===b));const top=w.getBoundingClientRect().top+scrollY-4;scrollTo({top:Y[was]<top?Y[was]:Math.max(top,Y[k]||0),behavior:"instant"})};
VIEWS.extract=(a,b)=>{
  if(!XTR.length)return `${head(SITE.paper,"Extract to essay","")}${empty("No extracts yet")}`;
  const x=XT(a)||XT(nb("ext.last"))||XTR[0],f=b||nb("ext."+x.id+".focus")||(x.pq?"q-"+x.pq:x.focus),picks=xPicks(x.id),S_=xSent(x);
  const opts=(x.pq?[["From the paper",[["q-"+x.pq,PQ(x.pq).focus.replace(/^./,c=>c.toUpperCase())+" (AQA’s question)"]]]]:[]).concat(xFocusList()).map(([g,l])=>`<optgroup label="${g}">${l.map(([v,n])=>`<option value="${esc(v)}"${v===f?" selected":""}>${esc(n)}</option>`).join("")}</optgroup>`).join("");
  const Q=x.pq&&PQ(x.pq);
  return `${head("","Extract to essay.","An exam question with its extract in front of you. Take it a step at a time, or go straight to the step you need.")}
  <section class="xq"><div class="xq-now">${xtrPic(x.id,"xq-pic")}<div><p class="xq-y">${x.own?"Your own extract":Q?`AQA, ${esc(Q.series)}`:"For practice"} · ${esc(actLabel(x.n))}</p><h3>${esc(x.title)}</h3><p class="row"><button type="button" class="btn sm" data-act="xOpen" aria-expanded="${!!V.xOpen}" aria-controls="xq-all">${V.xOpen?"Close the list":"Choose another"}</button><button type="button" class="btn sm" data-act="xRand">Surprise me</button></p></div></div>
   <label class="qf-f" for="x-focus"><span class="lab">The question asks about</span><select id="x-focus" data-ch="xFocus">${opts}</select></label>
   <div id="xq-all"${V.xOpen?"":" hidden"}>${V.xOpen?xChoose(x):""}</div></section>
  ${frAllowed(x.n)?`<div class="xs2" data-side="${V.xside==="w"?"w":"t"}"><div class="xs2-b" role="group" aria-label="Show the extract or your work">${xSideBtn("t","The extract")}${xSideBtn("w",picks.length?`Your work (${picks.length})`:"Your work")}</div>
  <div class="xs2-t" role="region" aria-label="The extract and the question" tabindex="0">${xPaper(x,f)}</div><div class="xs2-w">${xWork(x,f,picks,S_)}</div></div>`:frLocked(x.n)}
  ${nextStep([["A model answer","Paragraphs at different grades, marked up.",`data-go="models"`],["Trace the thread","Every moment on it, in order.",`data-go="trace"`]])}`};
/* ---------- the steps ----------
   One at a time beside the extract. A step is ticked when there is something in it; nothing has to be done in order. nb("ext.<id>.step") remembers the place. */
const X_STEPS=[["pick","Pick","lens","Pick up to three quotations"],["shape","Shape","sliders","Look at the shape of the sentences"],["tele","Connect","stairs","Connect it to the whole novella"],["arg","Argue","scales","Answer the question in a sentence or two"],["write","Write","quill","Write your answer"],["check","Check","card","Check what you have written"]];
const X_CHECKS=["The extract, closely","The novella as a whole","The question answered in every paragraph","Short, exact quotations","Context that changes a reading"];
const xN=(x,k)=>nb("ext."+x.id+"."+k),xSaid=(x,k)=>String(xN(x,k)||"").trim();
const xSteps=x=>X_STEPS.filter(([k])=>k!=="shape"||typeof icBox==="function"&&icBox(x));
const xDone=(x,k)=>k==="pick"?xPicks(x.id).some(i=>xSaid(x,"m"+i)):k==="shape"?!!xN(x,"seen"):k==="tele"?!!xSaid(x,"link"):k==="arg"?!!xSaid(x,"arg"):k==="write"?wcount(xSaid(x,"essay"))>=60:arr(xN(x,"ticks")).length>=X_CHECKS.length;
const xAt=x=>{const L=xSteps(x),k=xN(x,"step");return L.some(s=>s[0]===k)?k:L[0][0]};
/* what the earlier steps gave you, set out above the writing */
function xPlan(x,picks,S_){const L=[];if(xSaid(x,"arg"))L.push(["Your argument",esc(xSaid(x,"arg"))]);picks.forEach(k=>{const s=(S_.find(o=>o.k===k)||{}).s;if(s)L.push(["From the extract",`“${esc(s.length>110?s.slice(0,108).replace(/\s\S*$/,"")+" …":s).replace(/^“+|”+$/g,"")}”${xSaid(x,"m"+k)?` <i>${esc(xSaid(x,"m"+k))}</i>`:""}`])});if(xSaid(x,"link"))L.push(["From the rest of the novella",esc(xSaid(x,"link"))]);
  return L.length?`<details class="fold xw-plan" open><summary>Your plan</summary><dl class="fold-body">${L.map(([t,h])=>`<div><dt>${t}</dt><dd>${h}</dd></div>`).join("")}</dl></details>`:""}
function xWork(x,f,picks,S_){const L=xSteps(x),at=xAt(x),i=L.findIndex(s=>s[0]===at),nx=L[i+1],ph=esc(xPhrase(f));
  const B={pick:()=>`<p>Tap a sentence in the extract to pick it. Look for a word that carries the idea, a list, a comparison, or a change of mood.</p>${picks.length?`<ol class="xm-list">${picks.map(k=>{const s=(S_.find(o=>o.k===k)||{}).s||"",bank=QB.filter(q=>q.act==x.n&&s.includes(q.text)).map(q=>q.id);
      return `<li><blockquote class="xm-q">${esc(s)}</blockquote>${bank.length?`<p class="row">${bank.map(qchip).join("")}</p>`:""}${ta("notes.ext."+x.id+".m"+k,"What does it show about "+xPhrase(f)+"? Pick out one word and say what it does.",2,"Your note on this quotation")}</li>`}).join("")}</ol>`:`<p class="note">No quotations picked yet.</p><p class="row">${typeof PENCIL!=="undefined"?goBtn("pencil"+(PENCIL.some(p=>p.x===x.id)?"."+x.id:""),"Watch somebody mark "+(PENCIL.some(p=>p.x===x.id)?"this one":"an extract"),"sm"):""}</p>`}`,
   shape:()=>icBox(x),
   tele:()=>`${xTele(x,f)}<div class="xw-say"><p class="lh">Which two will you use, and what do they add?</p>${ta("notes.ext."+x.id+".link","Before this, … Later, …",2,"The moments you will use from the rest of the novella")}</div>`,
   arg:()=>`<ul class="xa-frames"><li>Dickens presents ${ph} as ___, because ___.</li><li>In this extract ___; across the novella this becomes ___.</li>${S.show>2?"<li>The obvious reading is ___; it is complicated by ___.</li>":""}</ul>${ta("notes.ext."+x.id+".arg","My argument…",3,"Your argument")}`,
   write:()=>`${xPlan(x,picks,S_)}<p class="note"><b>Advice, not an AQA rule:</b> allow about 50 minutes, planning first, and keep the same for Shakespeare.</p>${clockHTML("x45",50,"")}${ta("notes.ext."+x.id+".essay","Start with your argument, not a stock opening.",14,"Your answer")}<p class="note"><span id="x-wc">${wcount(nb("ext."+x.id+".essay"))}</span> words. Kept in this browser only.</p>`,
   check:()=>`<p>Read your answer once for each of these. Tick it when you can point to the place.</p><ul class="x-ticks">${X_CHECKS.map((t,j)=>`<li><label><input type="checkbox" data-ch="xTick" data-i="${j}"${arr(nb("ext."+x.id+".ticks")).includes(j)?" checked":""}> ${esc(t)}</label></li>`).join("")}</ul>
    <p class="x-aos"><span class="lab">How it is marked</span> <span class="chip">AO1 · Argue (12)</span><span class="chip">AO2 · Analyse (12)</span><span class="chip">AO3 · Context (6)</span></p><p class="row">${goBtn("write.check","Check one paragraph","sm")}${goBtn("models","See how others did it","sm")}</p>`};
  return `<nav class="xw-n" aria-label="Steps">${L.map(([k,t,pic])=>`<button type="button" data-act="xStep" data-k="${k}"${k===at?` aria-current="step"`:""}><span class="xw-i" aria-hidden="true">${artOf("symbol",pic)||""}</span><span>${t}${xDone(x,k)?` <b class="xw-d" title="Done">✓<span class="sr"> done</span></b>`:""}</span></button>`).join("")}</nav>
   <section class="xw-s" data-step-k="${at}"><h3 id="pn-${at}" tabindex="-1">${L[i][3]}</h3>${B[at]()}<p class="row xw-x">${nx?`<button type="button" class="btn pri" data-act="xStep" data-k="${nx[0]}">Next: ${nx[1].toLowerCase()}</button>`:""}</p></section>`}
/* choosing: the papers, then practice, each with its picture; an old practice extract only where there is work saved on it */
function xChoose(x){const t=e=>{const Q=e.pq&&PQ(e.pq),w=nb("ext."+e.id);return `<li><button type="button" class="xq-t" data-act="xGo" data-k="${e.id}"${e.id===x.id?` aria-current="true"`:""}>${xtrPic(e.id,"xq-tp")}<span class="xq-ty">${Q?esc(String(Q.year)):esc(actLabel(e.n))}${w&&(arr(w.picks).length||w.essay)?" · begun":""}</span><b>${esc(e.title)}</b></button></li>`},ok=XTR.filter(e=>frAllowed(e.n));
  const g=(h,L)=>L.length?`<h4 class="lh">${h}</h4><ul class="xq-l">${L.map(t).join("")}</ul>`:"";
  return g("From AQA’s papers",ok.filter(e=>e.pq))+g("For practice",ok.filter(e=>!e.pq&&(!e.old||e.id===x.id||nb("ext."+e.id))))}
const xNow=()=>XT(ROUTE.a)||XT(nb("ext.last"))||XTR[0];
ACT.xOpen=()=>{V.xOpen=!V.xOpen;const y=scrollY;rerender();scrollTo(0,y);const b=$('#main [data-act="xOpen"]');if(b)b.focus({preventScroll:true})};
ACT.xGo=b=>{V.xOpen=false;V.xside="t";nbSet("ext.last",b.dataset.k);save();if(ROUTE.a===b.dataset.k&&!ROUTE.b)rerender();else go("extract."+b.dataset.k)};
ACT.xStep=b=>{const x=xNow(),k=b.dataset.k;nbSet("ext."+x.id+".step",k);if(k==="shape")nbSet("ext."+x.id+".seen",1);save();const y=scrollY;rerender();scrollTo(0,y);const h=$("#pn-"+k);if(h){h.focus({preventScroll:true});const r=$(".xw-n").getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)$(".xw-n").scrollIntoView({block:"start",behavior:"auto"})}};
CH.xFocus=t=>{const x=xNow();nbSet("ext."+x.id+".focus",t.value);go("extract."+x.id+"."+t.value)};
CH.xTick=t=>{const x=xNow(),k="ext."+x.id+".ticks",l=arr(nb(k)).filter(i=>i!==+t.dataset.i);if(t.checked)l.push(+t.dataset.i);nbSet(k,l);saveSoon()};
ACT.xRand=()=>{const cur=ROUTE.a||nb("ext.last"),o=XTR.filter(x=>x.id!==cur&&!x.old&&frAllowed(x.n)),x=o[Math.floor(Math.random()*o.length)]||XTR[0];nbSet("ext.last",x.id);go("extract."+x.id)};
ACT.xPick=b=>{const x=xNow(),k=+b.dataset.k,p=xPicks(x.id);let n;
  if(p.includes(k))n=p.filter(i=>i!==k);else if(p.length>=3){toast("Three is plenty: tap one you have picked to let it go");return}else n=p.concat(k);
  nbSet("ext."+x.id+".picks",n);nbSet("ext."+x.id+".step","pick");nbSet("ext.last",x.id);saveSoon();const y=scrollY;rerender();scrollTo(0,y)};
document.addEventListener("keydown",e=>{const s=e.target.closest&&e.target.closest(".xs");if(s&&(e.key==="Enter"||e.key===" ")){e.preventDefault();ACT.xPick(s)}});
document.addEventListener("input",e=>{const t=e.target;if(t.matches&&t.matches("textarea.ta[data-store$='.essay']")&&String(t.dataset.store).indexOf("notes.ext.")===0){const w=document.getElementById("x-wc");if(w)w.textContent=wcount(t.value)}});
