const MAP_FIRST=typeof SITE!=="undefined"&&SITE.first||{};
/* the numbered parts of the text (staves), in order */
const STV=()=>ACTL.map(a=>a.n).filter(n=>/^\d+$/.test(String(n))).map(Number);
const hasEnd=()=>!!ACTN("end");
function whoFirst(w){return MAP_FIRST[w]||String(whoName(w)||w).split(" ")[0]}
/* ================= VIEWS: Trace and the whole-text thread · Arcs and the people map · Rival readings · Weigh the evidence · Interpretation clinic =================
   #trace[.person.<id> | .idea.<id>] · #arcs · panel “rivals” on #ideas · #quotes.weigh · #quotes.clinic
   Content: ARCS, ARC_STOPS, RELATIONS (arcs.js), RIVALS, WEIGH, CLINIC (argue.js). Choices are kept in U.notes.rv / U.notes.weigh / U.notes.clinic.
   Arcs and the map are readings, never measurements, and say so. */

/* ---------- Trace (Hereafter's model, 7 Dec 2026): the whole play as one line at the top, the traced lines lit and joined; pick a person or an idea; then the thread itself, step by step, each line with what it shows and Look closer; then How it changes and an essay question. A person's thread is their key lines (PEOPLE key, else the lines they speak); an idea's is its curated moments (IDEAS through, else every line tagged with it). ---------- */
const TRACE_WHO=(typeof SITE!=="undefined"&&SITE.trace)||PPL.map(p=>p.id);
function traceMatch(kind,id){return QB.filter(q=>kind==="person"?q.who===id:arr(q.themes).includes(id)).map(q=>q.id)}
function traceTitle(kind,id){return kind==="person"?whoName(id):themeName(id)}
/* the steps of a thread, in story order (by where each line falls in the text): {q, act, moment} */
const MOTIF=id=>MOT.find(m=>m.id===id);
function traceSteps(kind,id){
  let ids=[];
  if(kind==="idea"){const i=IDEA(id),th=i?arr(i.through).filter(t=>t&&t.qid&&QUOTE(t.qid)):[];ids=th.length?th.map(t=>t.qid):traceMatch(kind,id)}
  else if(kind==="motif"){const m=MOTIF(id);ids=m?arr(m.qids).filter(x=>QUOTE(x)):[]}
  else{const p=PERSON(id),key=p?arr(p.key).filter(x=>QUOTE(x)):[];ids=key.length?key:traceMatch(kind,id)}
  const pos=x=>{const q=QUOTE(x),p=partOf(x);return (q.act==="p"?0:+q.act)*1e4+(p?p.pi*10+p.k:QB.indexOf(q))};
  return [...new Set(ids)].sort((a,b)=>pos(a)-pos(b)).map(x=>{const q=QUOTE(x),p=partOf(x);return {q:x,act:q.act==="p"?"p":+q.act,moment:p?p.t:(q.moment||""),ref:p?p.ref:"",part:p}})}
/* the telescope (Hereafter's): the whole novella on one line, stave by stave, one point for every moment; the moments on
   the thread are lit and joined by arcs. Over each stave, its numeral and its one word. */
function traceScope(steps,W,ph){
  const L=ph?12:40,R=ph?12:40,Y=ph?74:92,acts=STV(),gap=ph?10:26;
  const cnt=acts.map(n=>PRT[n]?PRT[n].parts.length:1),tot=cnt.reduce((s,x)=>s+x,0),step=(W-L-R-gap*(acts.length-1))/tot;
  const X={};let x=L;acts.forEach((n,i)=>{for(let k=0;k<cnt[i];k++){X[n+"."+(k+1)]=x+step*.5;x+=step}x+=gap});
  if(!ph)traceScope.x=X;
  const lit=new Set(steps.map(st=>st.ref).filter(Boolean)),order=[...new Set(steps.map(st=>st.ref).filter(r=>r&&X[r]))];
  const T=k=>(.1+k*(nb("tr_all")?.28:.1)).toFixed(2)+"s";   /* the thread draws itself in order, as in Hereafter (12 Dec 2026) */
  let s=`<svg class="tr-scope-svg${ph?" tr-ph":" tr-wide"}" viewBox="0 0 ${W} ${ph?104:128}" aria-hidden="true" focusable="false"><line class="tr-base" x1="${L-14}" x2="${W-R+14}" y1="${Y}" y2="${Y}"/>`;
  acts.forEach((n,i)=>{const a=X[n+".1"]-step/2,b=X[n+"."+cnt[i]]+step/2,lock=!frAllowed(n),P=PRT[n];
    s+=`<g class="tr-band${lock?" locked":""}"><path class="tr-brk" d="M${(a+4).toFixed(1)} ${ph?30:40}V${ph?24:32}H${(b-4).toFixed(1)}V${ph?30:40}"/><text class="tr-al" x="${((a+b)/2).toFixed(1)}" y="${ph?18:24}" text-anchor="middle"><tspan class="tr-rn">${romanN(n)}</tspan>${!ph&&P&&P.tag?` <tspan class="tr-tg">${esc(P.tag)}</tspan>`:""}</text>`;
    for(let k=1;k<=cnt[i];k++){const r=n+"."+k,on=lit.has(r)&&!lock;s+=`<circle class="${on?"tr-dot":"tr-pt"}"${on?` style="--d:${T(Math.max(0,order.indexOf(r)-1))}"`:""} cx="${X[r].toFixed(1)}" cy="${Y}" r="${on?(ph?4.6:6.5):(ph?3:4.6)}"/>`+(ph?"":`<text class="tr-ref${on?" on":""}" x="${X[r].toFixed(1)}" y="${Y+24}" text-anchor="middle">${r}</text>`)}
    s+=`</g>`});
  const pts=order.filter(r=>frAllowed(+r.split(".")[0])).map(r=>X[r]);
  for(let k=1;k<pts.length;k++){const a=pts[k-1],b=pts[k],h=Math.min(ph?22:34,8+Math.abs(b-a)*.18);s+=`<path class="tr-arc" pathLength="1" style="--d:${T(k-1)}" d="M${a.toFixed(1)} ${Y} Q${((a+b)/2).toFixed(1)} ${(Y-2*h).toFixed(1)} ${b.toFixed(1)} ${Y}"/>`}
  return s+`</svg>`}
/* one line of a thread */
const trLine=(k,tid)=>st=>{const q=QUOTE(st.q),says=q.ex&&q.ex.says;
  return `<li class="tr-step" data-who="${esc(q.who)}"><blockquote class="tr-q">“${esc(q.text)}”</blockquote>${k==="person"&&q.who===tid?"":`<p class="tr-who">${esc(whoName(q.who,q))}</p>`}${says?`<p class="tr-says">${rich(says)}</p>`:""}${lensBtn(q.id).replace('class="btn lens"','class="btn sm lens"')}</li>`};
VIEWS.trace=(kind,id)=>{
  /* with nothing chosen, open on Scrooge's own thread, as Hereafter opens on a motif, never on an empty picker (fifth pass) */
  const chose=!!kind;   /* the opening thread is not something the pupil did: it earns no seal (cross-site set F) */
  if(!kind&&PERSON("scrooge")){kind="person";id="scrooge"}
  const k=kind==="idea"?"idea":kind==="person"?"person":kind==="motif"?"motif":"",tid=k?id:"";
  const ok=k==="person"?!!PERSON(tid)||TRACE_WHO.includes(tid):k==="idea"?!!IDEA(tid):k==="motif"?!!MOTIF(tid):false;
  const steps=ok?traceSteps(k,tid):[],open=steps.filter(st=>frAllowed(st.act)),hid=steps.length-open.length;
  const name=ok?(k==="motif"?MOTIF(tid).name:traceTitle(k,tid)):"";
  /* one kind at a time, chosen by a face or a small picture (26 Dec 2026) */
  const kinds=[["person","Characters"],["idea","Themes"],["motif","Motifs"]].filter(x=>x[0]!=="motif"||MOT.length),kt=V.trk&&V.trk.r===k+tid?V.trk.k:k||"person";
  const tile=(kd,x,label,pic)=>`<button type="button" class="tr-tile" data-go="trace.${kd}.${x}" aria-pressed="${k===kd&&tid===x}"><span class="tr-tp" aria-hidden="true">${pic}</span><span>${esc(label)}</span></button>`;
  const pick=`<div class="tr-pick"><div class="tr-kinds"><span class="seg" role="group" aria-label="What to follow">${segBtns("trKind",kt,kinds)}</span><span class="note">${{person:"People who change, or who show the way",idea:"Ideas the novella argues about",motif:"Images and words that come back"}[kt]}</span></div>
   <div class="tr-tiles" data-kd="${kt}">${kt==="person"?TRACE_WHO.filter(w=>PERSON(w)||QB.some(q=>q.who===w)).map(w=>tile("person",w,whoName(w).replace(/^The Ghost of /,""),faceArt(w))).join(""):kt==="idea"?IDL.map(i=>tile("idea",i.id,i.name,artOf("idea",i.id))).join(""):MOT.map(m=>tile("motif",m.id,m.name,artOf("symbol",m.pic))).join("")}</div></div>`;
  const scope=`<div class="tr-scope"><p class="tr-scope-h"><span>The whole novella, one point for each moment</span>${ok?`<button type="button" class="tr-follow" data-go="trace" aria-label="Stop following ${esc(name)}">Following: ${esc(name)} <span aria-hidden="true">×</span></button>`:""}</p><div class="tr-line-w">${traceScope(ok?steps:[],1000)}${ok?twKnots(open):""}</div>${traceScope(ok?steps:[],420,1)}</div>`;
  let trail="";
  if(ok){
    const p=k==="person"?PERSON(tid):null,i=k==="idea"?IDEA(tid):null,m=k==="motif"?MOTIF(tid):null;
    const line=p?(p.tag||p.nick||""):i?(i.line||""):m?m.line:"";
    const ln=trLine(k,tid);
    /* the thread runs stave by stave: the numeral on the left, then each moment once, with its picture and every line that comes from it */
    const mom=l=>{const st=l[0],r=st.ref.split("."),pic=st.ref?slideArt(r[0],r[1]):"";return `<li class="tr-m${pic?"":" bare"}">${pic?`<button type="button" class="tr-pic" data-go="read.${st.part.n}.${st.part.pi+1}" aria-label="Read ${esc(st.moment)}">${pic}<b>${esc(st.ref)}</b></button>`:""}<div class="tr-body"><h5>${esc(st.moment)}</h5><ol class="tr-ls">${l.map(ln).join("")}</ol></div></li>`};
    const items=[...new Set(open.map(st=>st.act))].map(n=>{const P=PRT[n],l=open.filter(st=>st.act===n),key=st=>st.ref+"|"+st.moment;return `<li class="tr-st"><p class="tr-sn"><b>${n==="p"?"P":romanN(n)}</b><span>${n==="p"?"The preface":esc(P&&P.tag||actLabel(n))}</span></p><ol class="tr-cards">${[...new Set(l.map(key))].map(x=>mom(l.filter(st=>key(st)===x))).join("")}</ol></li>`}).join("");
    const f=open[0]&&QUOTE(open[0].q),l=open.length>1&&QUOTE(open[open.length-1].q),fr=open[0]&&open[0].ref,lr=open.length>1&&open[open.length-1].ref;
    const short=q=>{const t=q.text.split(/(?<=[.!?])\s/)[0];return t.length>80?t.slice(0,78)+"…":t};
    const qn=k==="person"?`Starting with this extract, explore how ${SITE.author} presents ${name} in ${SITE.text}.`:`Starting with this extract, explore how ${SITE.author} uses ${k==="motif"?"the motif of "+name.toLowerCase():"ideas about "+name.toLowerCase()} in ${SITE.text}.`;
    trail=`<section class="tr-trail" aria-labelledby="tr-name">
     <div class="tr-head"><div><h3 class="tr-name" id="tr-name">${esc(name)}.</h3>${line?`<p class="tr-line">${rich(line)}</p>`:""}</div><div class="tw-bar no-print"><span class="seg" role="group" aria-label="How to show the thread">${segBtns("twAll",nb("tr_all")?"1":"",[["","One moment at a time"],["1","All at once"]])}</span></div><p class="tr-count"><b>${open.length}</b><span>line${open.length===1?"":"s"}</span></p></div>
     ${hid?`<p class="note">${hid} more line${hid===1?" is":"s are"} in staves you have not read yet.</p>`:""}
     ${nb("tr_all")?`<ol class="tr-steps">${items}</ol>`:`<section class="tw" id="tw" aria-label="The thread, one moment at a time">${twStage(k,tid,open,ln)}</section>`}
     ${f?`<div class="tr-essay"><div><h4>How it changes</h4><p>${m&&m.change?rich(m.change)+" ":""}It begins with “${esc(short(f))}” (${esc(fr||"")})${l?` and ends with “${esc(short(l))}” (${esc(lr||"")})`:""}. Say in one sentence what has changed between those two moments, and why ${SITE.author} wants readers to notice.</p>${ta("notes.trace_say."+k+"_"+tid,"At first … By the end …, because Dickens wants …",2,"How it changes, in one sentence")}</div>
      <div><h4>An exam-style question</h4><p class="tr-qn">${esc(qn)}</p><p class="note">Pick one line to look at closely, as if it were in the extract, and two more from other staves. This is advice, not an AQA rule.</p></div></div>`:""}
     <div class="row">${k==="person"?goBtn("person."+tid,"Read about "+name,"sm"):k==="idea"?goBtn("idea."+tid,"Read about this theme","sm"):""}${goBtn("write.plan","Plan an essay on it","sm pri")}</div></section>`;
    if(chose&&!nb("trace."+k+"_"+tid)){nbSet("trace."+k+"_"+tid,1);bump("trace")}
  }
  return `<h2 class="h2 sr" id="trace-h" tabindex="-1">Trace</h2>${scope}${pick}${trail||`<p class="note tr-empty">Choose a character, a theme or a motif. Its moments light up on the whole novella, and the thread opens below.</p>`}${fwDoor()}`};
/* ---------- Walk a thread: one moment at a time, with its picture, its lines and a question that looks back at the one before. V.tw holds the place for the visit;
   All at once (nb tr_all) lists the whole thread, as before. The knots on the long line open a moment too. ---------- */
const twMoms=open=>{const L=[];open.forEach(st=>{const k=st.ref+"|"+st.moment,m=L.find(x=>x.k===k);if(m)m.l.push(st);else L.push({k,ref:st.ref,act:st.act,t:st.moment,l:[st]})});return L};
const twAt=(key,n)=>{if(!V.tw||V.tw.k!==key)V.tw={k:key,i:0};return Math.min(V.tw.i,n-1)};
const twKnots=open=>`<div class="tr-knots">${twMoms(open).map((m,i)=>m.ref&&traceScope.x[m.ref]?`<button type="button" data-act="twTo" data-i="${i}" style="left:${(traceScope.x[m.ref]/10).toFixed(2)}%" aria-label="${esc(m.ref+" "+m.t)}"></button>`:"").join("")}</div>`;
/* what to ask of two moments side by side */
const TW_ASK={person:["What has changed since then?","Is this the same side of them, or a new one?","What has made the difference?"],idea:["Does this line agree with that one, or answer it?","What does this one add?","Who is right, here or there?"],motif:["Does it mean the same thing now?","Who has it here, and who had it there?","Is it warmer or darker than before?"]};
function twStage(k,id,open,ln){const M=twMoms(open);if(!M.length)return "";const i=twAt(k+"."+id,M.length),m=M[i],b=M[i-1],q=b&&QUOTE(b.l[b.l.length-1].q),r=m.ref.split("."),pic=m.ref?slideArt(r[0],r[1]):"",pt=m.l[0].part;
  return `<div class="tw-g${pic?"":" bare"}">${pic?`<button type="button" class="tr-pic" data-go="read.${pt.n}.${pt.pi+1}" aria-label="Read ${esc(m.t)}">${pic}<b>${esc(m.ref)}</b></button>`:""}
   <div class="tw-b"><p class="tw-w">${m.act==="p"?"The preface":esc(actLabel(m.act))}</p><h4 class="tw-t">${esc(m.t)}</h4><ol class="tr-ls">${m.l.map(ln).join("")}</ol></div></div>
   ${q?`<p class="tw-ask"><b>Look back.</b> Before this it was <q>${esc(q.text)}</q> (${esc(b.ref||"the preface")}). ${TW_ASK[k][(i-1)%3]}</p>`:`<p class="tw-ask"><b>The thread starts here.</b> Keep this line in mind: the next one may answer it.</p>`}
   <div class="row tw-n no-print"><button type="button" class="btn" data-act="twStep" data-n="-1"${i?"":" disabled"}>Back</button><button type="button" class="btn pri" data-act="twStep" data-n="1">${i<M.length-1?"Next moment":"How it changes"}</button><span class="tw-c">${i+1} of ${M.length}</span></div>`}
const twLit=()=>{const i=V.tw?V.tw.i:0,all=nb("tr_all");$$("#main .tr-knots button").forEach((b,j)=>{if(!all&&j===i)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")});
  $$("#main .tr-scope-svg").forEach(g=>$$(".tr-arc",g).forEach((a,j)=>a.classList.toggle("tr-later",!all&&j>=i)))};
const twDraw=n=>{const k=ROUTE.a||"person",id=ROUTE.a?ROUTE.b:"scrooge",e=$("#tw");if(!e)return;e.innerHTML=twStage(k,id,traceSteps(k,id).filter(st=>frAllowed(st.act)),trLine(k,id));e.dataset.way=n<0?"back":"on";twLit()};
ACT.trKind=b=>{V.trk={k:b.dataset.v,r:(ROUTE.a||"person")+(ROUTE.a?ROUTE.b:"scrooge")};rerender();const e=$(`#main [data-act="trKind"][data-v="${b.dataset.v}"]`);if(e)e.focus({preventScroll:true})};
ACT.twAll=b=>{nbSet("tr_all",b.dataset.v?1:0);save();const y=scrollY;rerender();scrollTo(0,y);const e=$(`#main [data-act="twAll"][data-v="${b.dataset.v}"]`);if(e)e.focus({preventScroll:true})};
ACT.twStep=b=>{const d=+b.dataset.n,n=$$("#main .tr-wide~.tr-knots button").length,f=document.activeElement===b;if(d>0&&/How it/.test(b.textContent)){const t=$(".tr-essay textarea");if(t){t.scrollIntoView({block:"center",behavior:S.calm?"auto":"smooth"});t.focus({preventScroll:true})}return}
  V.tw.i=Math.max(0,V.tw.i+d);twDraw(d);if(f){const e=$(`#tw [data-n="${d}"]:not([disabled])`)||$("#tw [data-n=\"1\"]");if(e)e.focus({preventScroll:true})}
  const r=$("#tw").getBoundingClientRect();if(r.top<0||r.top>innerHeight*.7)$("#tw").scrollIntoView({block:"start",behavior:S.calm?"auto":"smooth"})};
ACT.twTo=b=>{const i=+b.dataset.i;if(nb("tr_all")){const m=$$("#main .tr-m")[i];if(m)m.scrollIntoView({block:"center",behavior:S.calm?"auto":"smooth"});return}const w=i-V.tw.i;V.tw.i=i;twDraw(w)};
AFTER.trace=(o=>(...x)=>{if(o)o(...x);twLit()})(AFTER.trace);
document.addEventListener("keydown",e=>{if(ROUTE.v!=="trace"||!/^Arrow(Left|Right)$/.test(e.key)||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||(e.target.closest&&e.target.closest("input,textarea,select")))return;const b=$(`#tw [data-n="${e.key==="ArrowRight"?1:-1}"]`);if(b&&!b.disabled&&!/How it/.test(b.textContent)){e.preventDefault();ACT.twStep(b)}});
/* the bead thread: one node per bank line, part by part (The novella page) */
function threadHTML(lit){
  const L=new Set(lit);
  const acts=STV();
  return `<ol class="thread" aria-label="The whole novella, one node for every quotation in the bank">${acts.map(n=>{
   const qs=QB.filter(q=>+q.act===n),a=ACTN(n);const on=qs.filter(q=>L.has(q.id)).length;
   return `<li class="thread-act${on?" lit":""}" data-act-n="${n}"><div class="thread-head"><span class="thread-dot" aria-hidden="true"></span><b>${esc(actLabel(n))}</b>${a&&a.title?` <span class="note">${esc(a.title)}</span>`:""}${on?` <span class="chip">${on} line${on===1?"":"s"}</span>`:""}</div>
   <ul class="thread-nodes">${qs.map(q=>`<li><button type="button" class="th-node${L.has(q.id)?" lit":""}" data-act="explode" data-q="${q.id}" data-who="${esc(q.who)}" title="${esc(whoName(q.who,q)+": "+q.text)}"${frAllowed(q.act)?"":" disabled"}><span class="sr">${esc(whoName(q.who,q)+": "+q.text)}</span></button></li>`).join("")}</ul></li>`}).join("")}</ol>`}

/* ---------- Arcs: how far each character cares for others, at the end of each stave (a reading, not a measurement) ---------- */
/* drawn to the width of the screen, so the words stay readable on a phone; each line carries its own name at the end */
function arcChart(on){
  const ph=innerWidth<720,W=ph?360:780,H=ph?300:380,L=26,B=ph?28:52,T=14,Rg=18+Math.max(...ARCS_L.map(a=>a.label.length))*7.6,xs=ARC_ST.length,iw=W-L-Rg,ih=H-T-B;
  const X=i=>L+(xs>1?i*iw/(xs-1):0),Y=v=>T+ih-(v/10)*ih;
  const grid=[0,5,10].map(v=>`<line class="arc-grid" x1="${L}" x2="${W-Rg}" y1="${Y(v)}" y2="${Y(v)}"/><text class="arc-y" x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join("");
  const two=s=>{const w=s.split(" ");let k=1,best=1e9;for(let n=1;n<w.length;n++){const d=Math.abs(w.slice(0,n).join(" ").length-w.slice(n).join(" ").length);if(d<best){best=d;k=n}}return [w.slice(0,k).join(" "),w.slice(k).join(" ")]};
  const labs=ARC_ST.map((s,i)=>{const [a,b]=two(s),x=X(i).toFixed(1),an=i===0?"start":"middle",x0=i===0?L:x;return ph?`<text class="arc-x" x="${x}" y="${H-8}" text-anchor="middle">${i+1}</text>`:`<text class="arc-x" text-anchor="${an}"><tspan x="${x0}" y="${H-28}">${esc(a)}</tspan><tspan x="${x0}" y="${H-12}">${esc(b)}</tspan></text>`}).join("");
  const shown=ARCS_L.filter(a=>on[a.who]),ends=shown.map(a=>({a,y:Y(a.pts[a.pts.length-1].v)})).sort((p,q)=>p.y-q.y),gap=ph?15:18;
  ends.forEach((e,i)=>{if(i)e.y=Math.max(e.y,ends[i-1].y+gap)});
  for(let i=ends.length-1,lim=T+ih+4;i>=0;i--){if(ends[i].y>lim)ends[i].y=lim;lim=ends[i].y-gap}
  const lines=shown.map(a=>`<g class="arc-g" data-who="${esc(a.who)}"><polyline class="arc-line" fill="none" points="${a.pts.map((p,i)=>X(i).toFixed(1)+","+Y(p.v).toFixed(1)).join(" ")}"/>${a.pts.map((p,i)=>`<circle class="arc-pt" cx="${X(i).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="5"><title>${esc(a.label+", "+ARC_ST[i]+": "+p.v+" out of 10")}</title></circle>`).join("")}<text class="arc-end" x="${(X(xs-1)+11).toFixed(1)}" y="${(ends.find(e=>e.a===a).y+4).toFixed(1)}">${esc(a.label)}</text></g>`).join("");
  return `<svg class="arc-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="A reading of how far each chosen character cares for others, from 0 to 10, at the end of each stave">${grid}${labs}${lines}</svg>`}
/* the people map, after Hereafter's (9 Dec 2026): Scrooge at the centre, everyone else round him, each in a ring with
   their emblem and their name beneath; lines coloured and dashed by kind. A chosen person lights their own ties. */
function relationMap(sel){
  const nodes=relNodes(),hub=nodes.includes("scrooge")?"scrooge":nodes[0],rest=nodes.filter(w=>w!==hub);
  const W=600,H=600,cx=W/2,cy=H/2-8,rx=W/2-46,ry=H/2-66,pos={};pos[hub]=[cx,cy];
  rest.forEach((w,i)=>{const t=-Math.PI/2+(i+.5)*2*Math.PI/rest.length;pos[w]=[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
  const size=w=>w===hub?[104,130]:[68,85],near=w=>!sel||w===sel||REL.some(r=>(r.a===sel&&r.b===w)||(r.b===sel&&r.a===w));
  const dim=r=>sel&&r.a!==sel&&r.b!==sel,P=ART.person||{},ties=REL.filter(r=>pos[r.a]&&pos[r.b]);
  const face=w=>{const [a,b]=size(w),[x,y]=pos[w];return (P[w]||P._||"").replace(/ role="img"/,"").replace(/ aria-label="[^"]*"/,"").replace(/\{\{u\}\}/g,"-"+(++artN)).replace("<svg ",`<svg x="${(x-a/2).toFixed(0)}" y="${(y-b/2).toFixed(0)}" width="${a}" height="${b}" style="width:${a}px;height:${b}px" aria-hidden="true" `)};
  return `<svg class="people-map pm2 pm3" viewBox="0 0 ${W} ${H}" role="group" aria-label="Who is tied to whom: choose a character to see their ties">
   ${ties.slice().sort((a,b)=>(dim(b)?1:0)-(dim(a)?1:0)).map(r=>`<line class="rel rel-${esc(r.kind)}${dim(r)?" dim":""}${sel&&!dim(r)?" lit":""}" data-kind="${esc(r.kind)}" x1="${pos[r.a][0].toFixed(0)}" y1="${pos[r.a][1].toFixed(0)}" x2="${pos[r.b][0].toFixed(0)}" y2="${pos[r.b][1].toFixed(0)}"><title>${esc(whoName(r.a)+" and "+whoName(r.b)+": "+r.label)}</title></line>`).join("")}
   ${nodes.map(w=>{const [a,b]=size(w),[x,y]=pos[w];return `<g class="map-node${sel===w?" on":""}${near(w)?"":" faint"}${w===hub?" hub":""}" data-who="${w}" data-act="mapPick" role="button" tabindex="0" aria-pressed="${sel===w}" aria-label="${esc(whoName(w))}"><ellipse class="mn-ring" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${a/2+3}" ry="${b/2+3}"/>${face(w)}<text x="${x.toFixed(0)}" y="${(y+b/2+20).toFixed(0)}" text-anchor="middle">${esc(whoFirst(w))}</text></g>`}).join("")}</svg>`}
const REL_KINDS={family:"Family",work:"Work",love:"Love",care:"Charity and care"};
const relNodes=()=>{const ids=[...new Set(REL.flatMap(r=>[r.a,r.b]))];const o=PPL.map(p=>p.id);return ids.sort((a,b)=>(o.indexOf(a)+1||99)-(o.indexOf(b)+1||99))};
VIEWS.arcs=()=>{
  const on=isObj(V.arcOn)?V.arcOn:(V.arcOn=Object.fromEntries(ARCS_L.map(a=>[a.who,true])));
  const sel=V.mapSel||"",rels=REL.filter(r=>!sel||r.a===sel||r.b===sel);
  const who=V.arcWho&&ARCS_L.find(a=>a.who===V.arcWho)?V.arcWho:(ARCS_L[0]&&ARCS_L[0].who),A=ARCS_L.find(a=>a.who===who);
  return `${head(SITE.text,"Arcs and the map","How each character changes, and who is tied to whom. Start with your own view of Scrooge, then compare it.")}
  ${typeof warmBox==="function"?panel("warm","How warm is Scrooge?",warmBox()):""}
  ${panel("arcs","How far do they care for others?",ARCS_L.length?`<p class="advice-label"><span class="badge lab-note">One reading, not a measurement</span> Zero is caring for no one but yourself. Ten is treating everyone as a fellow-passenger. You are meant to disagree with some of these numbers, and say why.</p>
   <div class="row arc-pick" role="group" aria-label="Who to show">${ARCS_L.map(a=>`<button type="button" class="tog" data-act="arcTog" data-who="${a.who}" aria-pressed="${!!on[a.who]}" data-who-c="${a.who}">${esc(a.label)}</button>`).join("")}</div>
   <div class="arc-two"><div class="arc-wrap">${arcChart(on)}<ol class="arc-key">${ARC_ST.map((s,i)=>`<li><b>${i+1}</b> ${esc(s)}</li>`).join("")}</ol></div>
   <div class="arc-say"><h4 class="lh">Why these numbers?</h4><div class="row" role="group" aria-label="Whose reasons">${ARCS_L.map(a=>`<button type="button" class="btn sm${a.who===who?" pri":""}" data-act="arcWho" data-who="${a.who}">${esc(a.label)}</button>`).join("")}</div>
   ${A?`<ol class="arc-why">${A.pts.map((p,i)=>`<li><b>${esc(ARC_ST[i])}: ${p.v}</b> ${rich(p.why)}</li>`).join("")}</ol>`:""}</div></div>
   <details class="fold"><summary>The same numbers as a table</summary><div class="fold-body matrix-wrap"><table class="matrix"><thead><tr><th scope="col">Character</th>${ARC_ST.map((s,i)=>`<th scope="col">${i+1}</th>`).join("")}</tr></thead><tbody>${ARCS_L.map(a=>`<tr><th scope="row">${esc(a.label)}</th>${a.pts.map(p=>`<td>${p.v}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`:empty("No arcs written yet"))}
  ${panel("map","Who is tied to whom",REL.length?`<p class="advice-label"><span class="badge lab-note">A map of the novella’s ties</span> Choose a character to see only their ties. Lines are coloured by kind.</p>
   <div class="row" role="group" aria-label="Whose ties">${relNodes().map(w=>`<button type="button" class="tog" data-act="mapPick" data-who="${w}" aria-pressed="${sel===w}">${esc(whoFirst(w))}</button>`).join("")}${sel?`<button type="button" class="btn sm" data-act="mapPick" data-who="">Show everyone</button>`:""}</div>
   <div class="map-two"><div class="map-wrap">${relationMap(sel)}</div>
   <ul class="rel-list">${rels.map(r=>`<li class="rel-item" data-kind="${esc(r.kind)}"><b>${esc(whoName(r.a))} and ${esc(whoName(r.b))}.</b> <span class="chip">${esc(REL_KINDS[r.kind]||r.kind)}</span> ${esc(r.label)}. ${rich(r.note||"")}</li>`).join("")}</ul></div>`:empty("No ties written yet"))}
  ${nextStep([["Trace one character","Follow them line by line.",`data-go="trace"`],["Order the story","Scrooge’s life, as it happened and as Dickens tells it.",`data-go="games.order"`]])}`};
ACT.arcTog=b=>{const o=V.arcOn||(V.arcOn={});o[b.dataset.who]=!o[b.dataset.who];rerender()};
ACT.arcWho=b=>{V.arcWho=b.dataset.who;rerender()};
ACT.mapPick=b=>{const w=b.dataset.who||b.getAttribute("data-who")||"";V.mapSel=V.mapSel===w?"":w;rerender()};
document.addEventListener("keydown",e=>{const g=e.target.closest&&e.target.closest(".map-node");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();ACT.mapPick(g)}});

/* ---------- Rival readings: two readings and the lines that fit each. Sort the evidence, then check ---------- */
function rivalsHTML(){
  return RVL.map(r=>fold(`<b>${esc(r.q)}</b>`,`<div class="rv-pair"><div class="rv-a"><p class="mono">${esc(r.a.label)}</p><p>${rich(r.a.text)}</p></div><div class="rv-b"><p class="mono">${esc(r.b.label)}</p><p>${rich(r.b.text)}</p></div></div>
   <p class="note">Sort each line: which reading does it fit best, or does it fit both? Your sort is saved, and each one can be checked.</p>
   <ul class="rv-ev">${arr(r.ev).filter(x=>QUOTE(x.qid)&&frAllowed(QUOTE(x.qid).act)).map(x=>{const pk=nb("rv."+r.id+"."+x.qid);
    return `<li class="rv-line" data-pick="${esc(pk||"")}"><p>${qchip(x.qid)}</p><div class="row" role="group" aria-label="Which reading does this line fit?">${[["a","Reading A"],["b","Reading B"],["both","Both"]].map(([k,l])=>`<button type="button" class="opt sm${pk===k?" on":""}" data-act="rvPick" data-r="${esc(r.id)}" data-q="${x.qid}" data-k="${k}" aria-pressed="${pk===k}">${l}</button>`).join("")}</div>${pk?`<p class="note"><b>${pk===x.side?"That fits.":"One other way to sort it: "+(x.side==="both"?"both":"Reading "+x.side.toUpperCase())+"."}</b> ${rich(x.note||"")}</p>`:""}</li>`}).join("")}</ul>
   <p class="note">The best answers choose one reading and still say what the other notices.</p>`,{cls:"rv-fold"})).join("")}
ACT.rvPick=b=>{nbSet("rv."+b.dataset.r+"."+b.dataset.q,b.dataset.k);save();rerender()};
/* the ideas page gets a Rival readings panel (after the debates) */
{const _ideas=VIEWS.ideas;VIEWS.ideas=(a,b)=>{const h=_ideas(a,b);if(!RVL.length)return h;const i=h.lastIndexOf('<section class="nextstep">');
  const pn=panel("rivals","Rival readings",`<p class="note">Questions where two readings both have evidence. Sort the lines for each, then compare.</p>${rivalsHTML()}`,{d:2});
  return i<0?h+pn:h.slice(0,i)+pn+h.slice(i)}}

/* ---------- Weigh the evidence: a claim that says too much, three lines, one of which argues against it ---------(lines shown in a shuffled order per claim, so the odd one out is not always in the same place) ---------- */
const weighPool=()=>WGH.filter(w=>arr(w.lines).every(id=>QUOTE(id)&&frAllowed(QUOTE(id).act)));
function weighView(){
  const pool=weighPool();if(!pool.length)return `${head("Quotes","Weigh the evidence","")}${empty("No claims yet")}`;
  const st=gstate("weigh",()=>({i:0,ans:null,score:0}));st.i=Math.min(st.i,pool.length);
  if(st.i>=pool.length)return `${head("Quotes","Weigh the evidence","")}<section class="panel flat gend"><p class="big">${st.score} of ${pool.length}</p><p>Tentative words and a fairer claim do more work than a loud one.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="weigh">Again</button>${goBtn("quotes.clinic","Interpretation clinic")}</div></section>${nowUse("weigh")}`;
  const w=pool[st.i];if(!st.ord||st.ord.k!==w.id)st.ord={k:w.id,o:shuffle(w.lines.map((_,i)=>i))};const shown=st.ord.o.map(i=>({id:w.lines[i],i}));
  return `${head("Quotes","Weigh the evidence","Here is a claim that says too much. Three lines might support it, but one of them argues against it. Find the one, then say the claim more fairly.")}
  <section class="panel flat weigh"><p class="count">Claim ${st.i+1} of ${pool.length}. Score ${st.score}.</p><p class="weigh-claim">${rich(w.claim)}</p>
   <p class="note">Which line argues against it?</p>
   <ul class="weigh-lines">${shown.map(({id,i})=>`<li>${qcard(id,{themes:false,extra:`<button type="button" class="btn sm${st.ans===i?(i===w.against?" right":" wrong"):(st.ans!=null&&i===w.against?" right":"")}" data-act="weighPick" data-i="${i}"${st.ans!=null?" disabled":""}>This one argues against it</button>`})}</li>`).join("")}</ul>
   ${st.ans!=null?`<div class="gfb" role="status"><p>${saySo(st.ans===w.against,st.i+w.fairer)} ${rich(w.why)}</p><p><b>A fairer claim:</b> ${cover(rich(w.fairer))}</p></div><div class="row"><button type="button" class="btn pri" data-act="weighNext">${st.i+1>=pool.length?"See my score":"Next claim"}</button></div>`:""}</section>`}
ACT.weighPick=b=>{const st=GS.weigh,pool=weighPool(),w=pool[st.i];if(st.ans!=null)return;st.ans=+b.dataset.i;const ok=st.ans===w.against;if(ok)st.score++;bump("weigh");rerender()};
ACT.weighNext=()=>{const st=GS.weigh;st.i++;st.ans=null;rerender()};

/* ---------- Interpretation clinic: repair a sentence that says too much ---------- */
const clinicPool=()=>CLN;
function clinicView(){
  const pool=clinicPool();if(!pool.length)return `${head("Quotes","Interpretation clinic","")}${empty("No patients yet")}`;
  const st=gstate("clinic",()=>({i:0}));st.i=Math.max(0,Math.min(st.i,pool.length-1));const c=pool[st.i],done=nb("clinic."+c.id);
  return `${head("Quotes","Interpretation clinic","A sentence that says too much needs fixing. Rewrite it so a careful reader would accept it, then compare with one repair.")}
  <section class="panel flat clinic"><p class="count">Patient ${st.i+1} of ${pool.length}</p><p class="clinic-bad"><span class="badge lab-note">The sentence</span> ${esc(c.bad)}</p>
   <label class="lab" for="${fid("notes.clinic_text."+c.id)}">Your repair</label>${ta("notes.clinic_text."+c.id,"Add a tentative word, a short quotation, and say what the line does.",4,"Your repair")}
   <div class="row"><button type="button" class="btn pri" data-act="clinicShow" aria-pressed="${!!done}">${done?"Hide the repair":"Show one repair"}</button>${st.i>0?`<button type="button" class="btn" data-act="clinicGo" data-d="-1">← Previous</button>`:""}${st.i<pool.length-1?`<button type="button" class="btn" data-act="clinicGo" data-d="1">Next →</button>`:""}</div>
   ${done?`<div class="gfb"><p class="lab">One repair, not the only one</p><p>${rich(c.fix)}</p><p class="note"><b>What changed:</b> ${rich(c.why)}</p></div>`:""}</section>${done&&st.i===pool.length-1?nowUse("clinic"):""}`}
ACT.clinicShow=()=>{const st=GS.clinic,c=clinicPool()[st.i];const was=nb("clinic."+c.id);nbSet("clinic."+c.id,was?0:1);if(!was){bump("clinic");toastQ("right")}save();rerender()};
ACT.clinicGo=b=>{GS.clinic.i+=+b.dataset.d;rerender()};
{const _q=VIEWS.quotes;VIEWS.quotes=(a,b)=>a==="weigh"?weighView():a==="clinic"?clinicView():_q(a,b)}
