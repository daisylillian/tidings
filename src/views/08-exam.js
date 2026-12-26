/* ================= VIEWS: exam room, past questions, decoder, model answers ================= */
const aoClass=ao=>"ao-"+String(ao||"").replace(/[^\w]/g,"");
const aoRows=()=>arr(EXM.aos);
/* a decoder part is {part, means, ask, slip} (or a plain string): h is its heading, t what it means */
const decItem=(d,i)=>typeof d==="string"?{h:"Step "+((i||0)+1),t:d,ask:"",slip:""}:{h:pick(d,"part","h","title","step","name")||"Step "+((d&&d.n)||(i||0)+1),t:pick(d,"means","t","text","what","d")||"",ask:pick(d,"ask")||"",slip:pick(d,"slip")||""};
/* past questions: year is a number or "Specimen"; a series already says the year ("June 2017"), so it is not repeated */
const isNumYear=y=>/^\d+$/.test(String(y));
const yearsOf=list=>[...new Set(list.map(p=>String(p.year)))].sort((a,b)=>(isNumYear(b)?+b:-1)-(isNumYear(a)?+a:-1));
const pqLine=p=>p.practice?"Practice question"+(p.g?" · "+p.g:""):[p.series,p.series&&String(p.series).includes(String(p.year))?"":p.year,p.paper,p.n&&p.n!=="?"?"Question "+(+p.n||p.n):""].filter(Boolean).join(" · ");
const pqName=p=>p.practice?"Practice "+p.id.slice(3)+" ("+p.g+")":String(p.year);
const pqBadge=p=>p.practice?`<span class="badge pend" title="Written for this guide">Practice, not an AQA past question</span>`:p.verified===false?`<span class="badge pend" title="This question was reported but has not been checked against the paper">Reported, not checked against the paper</span>`:"";
/* in a menu a question is named by its focus, which is what tells one from another: every one of them begins "Starting with this extract" */
const pqText=(p,len)=>{const q=p.focus||p.q;return q.length>len?q.slice(0,len).replace(/[\s,]+\S*$/,"")+"…":q};
/* the question as a block: its line, its words, any "write about" bullets and any note */
const pqBlock=p=>`<blockquote class="pq-focus${p.x&&xtrRef(p.x)?" pic":""}">${p.x?xtrPic(p.x,"pq-pic"):""}<p class="pq-meta">${esc(pqLine(p))} ${pqBadge(p)}</p><p class="pq-q">${rich(p.q)}</p>${arr(p.bullets).length?`<p class="pq-wa">Write about:</p>${plist(p.bullets,"pq-bullets")}`:""}${p.ext?`<p class="pq-ext"><span class="lab">The extract</span> ${esc(p.ext)}</p>`:""}${p.note?`<p class="note">${esc(p.note)}</p>`:""}</blockquote>`;
const pqOpt=(p,cur)=>`<option value="${esc(p.id)}"${cur===p.id?" selected":""}>${esc(pqName(p)+": "+pqText(p,84))}</option>`;
function pqSelect(id,cur,all,withPractice){return `<label class="qf-f" for="${id}"><span class="lab">Question</span><select id="${id}" data-ch="${id}">${all?`<option value="">All questions</option>`:""}${withPractice&&PRL.length?`<optgroup label="Past papers">${PQL.map(p=>pqOpt(p,cur)).join("")}</optgroup><optgroup label="Practice questions (not AQA)">${PRL.map(p=>pqOpt(p,cur)).join("")}</optgroup>`:PQL.map(p=>pqOpt(p,cur)).join("")}</select></label>`}
const pqCard=(p,btns)=>`<li class="pastq" data-id="${esc(p.id)}"><p class="pq-meta">${esc(pqLine(p))} ${pqBadge(p)}</p><p class="pq-q">${rich(p.q)}</p>${arr(p.bullets).length?`<p class="pq-wa">Write about:</p>${plist(p.bullets,"pq-bullets")}`:""}${p.ext?`<p class="pq-ext"><span class="lab">The extract</span> ${esc(p.ext)}</p>`:""}${p.focus&&!p.practice?`<p class="note">Focus: ${esc(p.focus)}</p>`:""}${p.note?`<p class="note">${esc(p.note)}</p>`:""}<div class="row">${btns}</div></li>`;
const frameHTML=t=>rich(t).replace(/\[([^\]]+)\]/g,'<span class="slot">[$1]</span>');
const pracGroups=()=>[...new Set(PRL.map(p=>p.g))].map(g=>({g,list:PRL.filter(p=>p.g===g)}));
VIEWS.exam=()=>{
  const rows=aoRows(),total=rows.filter(r=>String(r.ao).toUpperCase()!=="AO4").reduce((n,r)=>n+(+r.marks||0),0);
  const adv=arr(EXM.advice).filter(Boolean),advLabels=[...new Set(adv.map(a=>a&&a.label).filter(Boolean))];
  const paper=EXM.paper,pf=isObj(paper)?arr(paper.facts):[];
  const lv=LVS.slice().sort((a,b)=>a.lvl-b.lvl);
  return `${head(SITE.paper,"Exam room","One question on "+SITE.text+", starting with an extract and moving out to the whole novella. Know what each mark is for before you decide what to write.")}
  ${panel("paper","The paper",isObj(paper)?`${paper.name?`<p><b>${esc(paper.name)}</b></p>`:""}${arr(paper.glance).length?`<ul class="gl">${paper.glance.map(g=>`<li><span class="gl-p" aria-hidden="true">${artOf("symbol",g[0])}</span><b>${esc(g[1])}</b><span>${esc(g[2])}${g[3]?` <i>Advice, not a rule.</i>`:""}</span></li>`).join("")}</ul>`:""}${ART.examclock?`<div class="pap" data-d="2"><div>${plist(pf)}</div><figure class="pap-c">${ART.examclock}<figcaption>One way to spend the time. Advice, not an AQA rule.</figcaption></figure></div>`:plist(pf)}`:loose(paper)||empty("The paper details are not written yet"))}
  ${panel("aos","What the marks are for",rows.length?`<div class="matrix-wrap"><table class="aos"><thead><tr><th scope="col">Objective</th><th scope="col">Marks</th><th scope="col">What it asks for</th></tr></thead><tbody>${rows.map(r=>`<tr class="${aoClass(r.ao)}"><th scope="row"><span class="ao-tag">${esc(r.ao)}</span></th><td><b class="ao-n">${esc(r.marks)}</b>${ART.coins?ART.coins(+r.marks):""}</td><td>${r.plain?`<b class="ao-pl">${rich(r.plain)}</b><span data-d="2"> ${rich(r.means||"")}</span>`:rich(r.means||"")}</td></tr>`).join("")}</tbody></table></div>${total&&rows.some(r=>String(r.ao).toUpperCase()==="AO4")?`<p class="note">AO1 to AO3 add up to ${total} marks. AO4, spelling, punctuation and grammar, is marked in addition.</p>`:""}${EXM.note?`<p>${rich(EXM.note)}</p>`:""}`:"")}
  ${panel("levels","Levels of response",lv.length||EXM.levels?`${EXM.levels?`<p>${rich(EXM.levels)}</p>`:""}${lv.length?`${climbHTML(lv)}<details class="fold"><summary>All six in a table</summary><div class="fold-body matrix-wrap"><table class="levels"><thead><tr><th scope="col">Level</th><th scope="col">Marks</th><th scope="col">In plain English</th></tr></thead><tbody>${lv.map(l=>`<tr class="lvl-${esc(l.lvl)}"><th scope="row">Level ${esc(l.lvl)}<span class="lv-c" aria-hidden="true">${Array.from({length:6},(_,i)=>CANDLE(i<l.lvl?"on":"no")).join("")}</span></th><td>${esc(l.marks)}</td><td>${rich(l.desc||"")}${l.key?` <span class="lvl-key">Key word: ${kw(l.key)}</span>`:""}</td></tr>`).join("")}</tbody></table></div></details><p class="note">These descriptions summarise the levels in plain English. The exam board’s mark scheme has its own wording.</p>`:""}`:"")}
  ${panel("advice","Advice (not an exam rule)",adv.length?`<p class="advice-label">${advLabels.length===1?badge(advLabels[0])+" ":`<span class="badge lab-note">Advice</span> `}AQA does not require any of these.</p>${advLabels.length===1?plist(adv.map(a=>isObj(a)?pick(a,"text","t")||"":a),"advice cols-2"):plist(adv,"advice cols-2")}`:"")}
  ${arr(EXM.check).length?panel("check","Before you finish",`<p class="note">Six questions to ask in the last few minutes, from what examiners reward. Fix the first one you cannot say yes to.</p><ol class="list cols-2">${arr(EXM.check).map(c=>`<li>${rich(c)}</li>`).join("")}</ol>`):""}
  ${panel("lenses","Five lenses for any line",`<p class="note">Explode a line asks the same five questions, and so does Step 4 of Step by step. Once you ask them without being told, you can switch the prompts off.</p>${lensStrip()}<p class="row">${goBtn("quotes","Try one on a quotation","sm")}</p>`)}
  ${panel("frames","Sentence frames",FRM.length?`<p class="advice-label"><span class="badge lab-note">Support, not a formula</span> Frames to start from. Replace every [slot] with something about this question, and drop any part that does not help.</p><div class="fold-2">${FRM.map(f=>fold(esc(f.label||"A frame"),`<p class="frame">${frameHTML(f.text||"")}</p>`)).join("")}</div>`:"")}
  ${panel("examiner","What examiners have said",EXR.length?`<p class="advice-label"><span class="badge lab-note">Summary, not a quotation</span> The points below come from AQA examiners’ reports, put into plain English. The reports themselves have the exact wording.</p><div class="fold-2">${EXR.map((x,i)=>fold(`<b>${esc(x.year)}</b>: examiners’ report`,`<p><b>What they said:</b> ${rich(x.says||"")}</p>${x.use?`<p><b>How to use it:</b> ${cover(rich(x.use))}</p>`:""}`,{open:i===0})).join("")}</div>`:"")}
  ${nextStep([["Pick a past question","Then plan it in Step by step.",`data-go="pastq"`],["I have a test soon","Ten minutes, thirty, or the night before.",`data-go="soon"`]])}`};
/* every past question in one list, newest first: the year stands once beside its question, with where its extract comes from,
   and one row of chips narrows the list to a theme. A question you have begun says so. The two bullets are the same on every
   paper, so they are said once above the list; Plan it and Decode it still print them in full. */
const pqBegun=id=>{const e=nb("sbs.essay."+id);return !!e&&typeof e==="object"&&Object.values(e).some(Boolean)};
const hasX=p=>p.x&&typeof XTR!=="undefined"&&XTR.some(e=>e.id===p.x);
/* the opening words are the same every year, so they are drawn small and the part that changes is drawn large */
const pqSplit=q=>{const m=/^(Starting with [^,]+, (?:explore )?how (?:does )?Dickens (?:presents?|uses?) )(.+)$/.exec(q);return m?`<span class="pq-stem">${esc(m[1])}</span><span class="pq-foc">${rich(m[2])}</span>`:rich(q)};
const pqRow=p=>`<li class="pqr${p.m||p.x&&xtrRef(p.x)?" pic":""}" data-id="${esc(p.id)}">${p.m?(frAllowed(+p.m[0])?slideArt(p.m[0],p.m.slice(2),"pqr-pic"):""):p.x?xtrPic(p.x,"pqr-pic"):""}<div><p class="pq-q">${pqSplit(p.q)}</p>${p.ext?`<p class="pqr-m"><span class="lab">The extract</span> ${esc(p.ext)}</p>`:""}</div>
   <div class="row">${goBtn("steps.essay."+p.id,pqBegun(p.id)?"Carry on":"Plan it","sm pq-go")}${goBtn("decode."+p.id,"Decode it","sm pq-lk")}${hasX(p)?goBtn("extract."+p.x,"Read the extract","sm pq-lk"):""}${pkOf(p.id)?goBtn("games.pick."+p.id,"Pick evidence","sm pq-lk"):""}${MOD.some(m=>m.qid===p.id)?goBtn("models."+p.id,"See models","sm pq-lk"):""}</div></li>`;
/* the six levels, climbed: one idea written six times (CLIMB). The picture stays in place and only the boy, the lamps and the words change */
const CLM=typeof CLIMB!=="undefined"?CLIMB:[];
const clmText=n=>{const c=CLM[n-1],l=LVS.find(x=>+x.lvl===n)||{};return `<p class="clm-t">${rich(c.t,{plain:true})}</p><div class="clm-g"><p><b>Level ${n}, ${esc(l.marks||"")} marks.</b> ${esc(c.did)}</p><p>${c.up?`<b>To climb:</b> ${esc(c.up)}`:"<b>The top.</b> Now keep it up for a whole answer, in the extract and in the rest of the novella."}</p></div>`};
const climbHTML=lv=>{if(CLM.length!==6||!ART.climb)return "";const n=V.clm||1;
  return `<div class="clm" id="clm"><div class="clm-p">${ART.climb(n)}</div><div class="clm-n" role="group" aria-label="Choose a level">${lv.map(l=>`<button type="button" data-act="clmGo" data-n="${l.lvl}" aria-pressed="${+l.lvl===n}">Level ${l.lvl}<small>${esc(l.marks)} marks</small></button>`).join("")}</div><div id="clm-t" aria-live="polite">${clmText(n)}</div><p class="note">One idea, written six times for this guide. AQA gives a level to a whole answer, never to one sentence.</p></div>`};
const clmLamps=()=>$$("#clm .cl-l").forEach(l=>l.classList.toggle("on",+l.dataset.k<=(V.clm||1)));
ACT.clmGo=b=>{const n=V.clm=+b.dataset.n;$("#clm svg.cl").style.setProperty("--n",n);clmLamps();$("#clm-t").innerHTML=clmText(n);$$("#clm .clm-n button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))};
{const _a=AFTER.exam;AFTER.exam=(a,b)=>{if(_a)_a(a,b);clmLamps()}}
VIEWS.pastq=a=>{const sw=PRL.length?`<div class="pq-sw"><span class="seg" role="group" aria-label="Which questions">${[["pastq","AQA’s questions"],["pastq.practice","Practice questions"]].map(([k,l])=>`<button type="button" data-go="${k}" aria-pressed="${(a==="practice")===(k!=="pastq")}">${l}</button>`).join("")}</span></div>`:"";
  if(a==="practice"&&PRL.length)return `${head(SITE.paper,"Practice questions","Ten more to plan, written for this guide.")}${sw}<p class="pq-both"><b>These are not AQA’s.</b> They are in the style of the paper, for when you have used up the real ones. Each has the same two halves: the idea in the scene, and in the rest of the novella.</p>
   <div class="pqyl">${pracGroups().map(g=>`<section class="pqy prac" aria-labelledby="pn-g${esc(g.g)}"><div class="pqy-h"><h3 id="pn-g${esc(g.g)}">${esc(g.g)}</h3></div><ul class="pqy-l">${g.list.map(pqRow).join("")}</ul></section>`).join("")}</div>${nextStep([["AQA’s own questions","Nine years of them, with their extracts.",`data-go="pastq"`],["Extract to essay","A question with its extract, a step at a time.",`data-go="extract"`]])}`;
  const ths=IDL.filter(i=>arr(i.pastq).some(id=>PQL.some(p=>p.id===id))),th=ths.find(i=>i.id===V.pqT),list=th?PQL.filter(p=>th.pastq.includes(p.id)):PQL,notes=[...new Set(list.map(p=>p.note).filter(Boolean))];
  const year=y=>{const ps=list.filter(p=>String(p.year)===y),f=ps[0];
    return `<section class="pqy" aria-labelledby="pn-y${esc(y)}"><div class="pqy-h"><h3 id="pn-y${esc(y)}">${esc(y)}</h3><p>${[String(f.series||"").replace(y,"").replace(/^Specimen paper$/,"").trim(),f.n&&f.n!=="?"?"Question "+(+f.n||f.n):"",ps.some(p=>p.verified===false)?"Reported":""].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join(" ")}</p></div><ul class="pqy-l">${ps.map(pqRow).join("")}</ul></section>`};
  return `${head(SITE.paper,"Past questions","Choose a question, plan it, and see how it is built.")}
  ${sw}${PQL.length?`<p class="pq-both"><b>Every question has two halves.</b> Write about the idea in the extract, and about the same idea in the rest of the novella.</p>
  <div class="qfc">${qfcRow("Theme",[["","Any theme"]].concat(ths.map(i=>[i.id,i.name||themeName(i.id)])),th?th.id:"","pqTheme")}</div><p class="qf-count" role="status">Showing ${list.length} of ${PQL.length} questions</p><div class="pqyl">${yearsOf(list).map(year).join("")}</div>${notes.map(n=>`<p class="pqy-n"><b>Reported:</b> ${esc(n.charAt(0).toLowerCase()+n.slice(1))}</p>`).join("")}`:empty("No past questions written yet")}
  ${PRL.length?nextStep([["Practice questions","More questions written for this guide, not set by the exam board.",`data-go="pastq.practice"`],["Plan one","Take a question through Step by step.",`data-go="steps"`]]):""}`};
const qfcRow=(label,opts,cur,act)=>`<div class="qfc-r" role="group" aria-label="${esc(label)}"><span class="qfc-l">${esc(label)}</span><span class="qfc-o">${opts.map(([v,l])=>`<button type="button" class="qchipf" data-act="${act}" data-k="${esc(v)}" aria-pressed="${cur===v}">${esc(l)}</button>`).join("")}</span></div>`;
ACT.pqTheme=b=>{V.pqT=b.dataset.k;rerender();const x=$$('[data-act="pqTheme"]').find(e=>e.dataset.k===V.pqT);if(x)x.focus({preventScroll:true})};
/* The decoder: the question as it stands on the paper, in four phrases to tap. Each opens its own card: the extract and where it falls, what
   the verb asks for, the idea in plain words (DECODED), and the rest of the novella (lines from EIGHT that suit this question).
   The pupil's answers are in U.notes.decode.<question>.<1 to 4>. V.dq is the phrase that is open. */
const DQX=typeof DECODED!=="undefined"?DECODED:{};
function dqParts(p){const m=/^(Starting with [^,]+(?:, [^,]+)*?,) (explore how Dickens \w+|how does Dickens \w+) (.*?)( in A Christmas Carol\.|\.|\?)$/.exec(p.q);
  return m?{x:m[1],how:m[2],idea:m[3],end:m[4]}:{x:"Starting with this extract,",how:"explore how Dickens presents",idea:p.focus||p.q,end:""}}
const dqStave=p=>{const r=p.x?xtrRef(p.x):"";if(r)return +r[0];const m=/Stave (\d)/.exec(p.q);return m?+m[1]:0};
const DQ_VERBS=["shows","contrasts","repeats","hints","exposes","holds back"];
function dqCard(p,n){const d=DEC.find(x=>+x.n===n)||{},own=DQX[p.id],st=dqStave(p),q=dqParts(p),box=ta("notes.decode."+p.id+"."+n,["What happens here, and where does it fall in the story?","What does Dickens want us to think or feel?","My answer, in one sentence","The two moments I would use"][n-1],2,"Your answer for part "+n);
  const strip=`<span class="pm-st" aria-hidden="true">${[1,2,3,4,5].map(k=>`<i class="${(n===1)===(k===st)?"on":""}">${k}</i>`).join("")}</span>`;
  const slip=t=>t?`<p class="dq-slip"><b>A common slip:</b> ${cover(rich(t))}</p>`:"";
  if(n===1)return `<h3 class="h3">Use the extract, and start there if you like</h3>${p.x?xtrPic(p.x,"dq-pic"):""}<div class="dq-strip">${strip}<p>${p.ext?esc(p.ext):st?"It is in "+esc(actLabel(st))+".":""}</p></div><p>${rich(d.means)}</p><p><b>Ask:</b> ${rich(d.ask)}</p>${box}${hasX(p)?`<p class="row">${goBtn("extract."+p.x,"Read the extract AQA printed","sm")}</p>`:""}${slip(d.slip)}`;
  if(n===2)return `<h3 class="h3">Write about what Dickens does</h3><p>${rich(d.means)}</p><p class="dq-verbs">${DQ_VERBS.map(v=>`<span>Dickens ${v} …</span>`).join("")}</p><p><b>Ask:</b> ${rich(d.ask)}</p>${box}${slip(d.slip)}`;
  if(n===3)return `<h3 class="h3">${own?"In plain words":"The idea to argue about"}</h3>${own?`<p class="dq-plain">${esc(own.plain)}</p><p>These words could cover:</p><ul class="list">${own.idea.map(t=>`<li>${rich(t)}</li>`).join("")}</ul>`:`<p>${rich(d.means)}</p>`}<p><b>Ask:</b> ${rich(d.ask)}</p>${box}${slip(own?own.slip:d.slip)}`;
  const x=p.x?xtrRef(p.x):"",L=[],seen=new Set([x]);E8.filter(e=>e.on[p.id]&&frAllowed(QUOTE(e.qid).act)).forEach(e=>{const r=partRef(e.qid);if(r&&!seen.has(r)&&L.length<4&&!L.some(o=>o[1][0]===r[0]&&L.length>2)){seen.add(r);L.push([e,r])}});
  return `<h3 class="h3">Go beyond the extract</h3><div class="dq-strip">${strip}<p>${st?`The extract is in ${esc(actLabel(st))}. The rest of your evidence comes from what you remember.`:"The rest of your evidence comes from what you remember."}</p></div><p>${rich(d.means)}</p><p><b>Ask:</b> ${rich(d.ask)}</p>${box}
   ${L.length?fold("Moments that would help",`<ul class="dq-l">${L.map(([e,r])=>`<li>${slideArt(r[0],r.slice(2))}<div><p>${qchip(e.qid)}</p><p>${rich(e.on[p.id])}</p></div></li>`).join("")}</ul>`):""}${slip(d.slip)}`}
VIEWS.decode=a=>{
  const p=PQ(a)||PQL[0];if(!p||!DEC.length)return `${head(SITE.paper,"Question decoder","")}${empty("The decoder is not written yet")}`;
  const q=dqParts(p),n=V.dq||1,done=k=>String((nb("decode."+p.id)||{})[k]||"").trim()!=="";
  const b=(k,t)=>`<button type="button" class="dq-b${done(k)?" done":""}" data-act="dqGo" data-n="${k}" aria-pressed="${n===k}"><sup>${k}</sup>${esc(t)}</button>`;
  const b2=(t,i)=>{const w=/^(.*?)( in the novel as a whole\.?)$/.exec(t);return i&&w?`${esc(w[1])} ${b(4,w[2].trim())}`:esc(t)};
  const whole=arr(p.bullets).some((t,i)=>i&&/in the novel as a whole\.?$/.test(t));
  return `${head(SITE.paper,"Question decoder","Take the question apart before you write a word, so that you answer the one on the paper.")}
  <div class="row">${pqSelect("dec-q",p.id,false,true)}</div>
  <div class="dq"><section class="dq-paper" aria-label="The question"><p class="pq-meta">${esc(pqLine(p))} ${pqBadge(p)}</p><p class="dq-q">${b(1,q.x)} ${b(2,q.how)} ${b(3,q.idea)}${esc(q.end)}</p>${arr(p.bullets).length?`<p class="pq-wa">Write about:</p><ul class="dq-w">${p.bullets.map((t,i)=>`<li>${b2(t,i)}</li>`).join("")}</ul>`:""}${whole?"":`<p>${b(4,"in the novel as a whole")}</p>`}<p class="note">Tap each part of the question.</p></section>
  <section class="dq-card" data-n="${n}" id="dq-card" aria-live="polite"><p class="dq-n" aria-hidden="true">${n}</p>${dqCard(p,n)}<div class="row">${n>1?`<button type="button" class="btn" data-act="dqGo" data-n="${n-1}">Back</button>`:""}${n<4?`<button type="button" class="btn pri" data-act="dqGo" data-n="${n+1}">Next part</button>`:goBtn("write.plan","Now plan it","pri")}</div></section></div>
  ${nextStep([["Plan this question","Take it through Step by step.",`data-go="steps.essay.${p.id}"`],["See the models","How a question is answered at different grades.",`data-go="models${MOD.some(m=>m.qid===p.id)?"."+p.id:""}"`]])}`};
ACT.dqGo=b=>{V.dq=+b.dataset.n;const p=PQ(ROUTE.a)||PQL[0];if(V.dq===4)V.wq=p.id;const y=scrollY;rerender();scrollTo(0,y);const c=document.getElementById("dq-card"),e=$(`.dq-b[data-n="${V.dq}"]`);if(e)e.focus({preventScroll:true});if(c&&(innerWidth<900||c.getBoundingClientRect().top<0))c.scrollIntoView({block:"start",behavior:"auto"})};
CH["dec-q"]=t=>{V.dq=1;go("decode."+t.value)};

/* ---------- model answers, annotated by objective ---------- */
function annotate(text,aos){text=String(text||"");const spans=[];
  arr(aos).forEach(x=>{if(!x||!x.span)return;const i=text.indexOf(x.span);if(i>=0&&!spans.some(s=>i<s.e&&i+x.span.length>s.i))spans.push({i,e:i+x.span.length,ao:x.ao,note:x.note,k:spans.length+1})});
  spans.sort((a,b)=>a.i-b.i);let out="",at=0;
  spans.forEach(s=>{out+=esc(text.slice(at,s.i))+`<mark class="ao ${aoClass(s.ao)}" tabindex="0" title="${esc((s.ao||"")+": "+(s.note||""))}"><sup>${s.k}</sup>${esc(text.slice(s.i,s.e))}</mark>`;at=s.e});
  out+=esc(text.slice(at));
  const notes=spans.map(s=>`<li class="${aoClass(s.ao)}"><span class="ao-tag">${esc(s.ao||"")}</span> <b>${s.k}</b> <span>${rich(s.note||"")}</span></li>`).join("");
  const loose_=arr(aos).filter(x=>x&&x.span&&!spans.some(s=>s.ao===x.ao&&s.note===x.note)).map(x=>`<li class="${aoClass(x.ao)}"><span class="ao-tag">${esc(x.ao||"")}</span> <b></b> <span>${rich(x.note||"")}</span></li>`).join("");
  return {html:out,notes:(notes||loose_)?`<ol class="ao-notes">${notes}${loose_}</ol>`:""}}
const GRADES=(()=>{const g=[...new Set(MOD.map(m=>+m.grade).filter(Boolean))].sort((a,b)=>a-b);return g.length>1?g:[4,6,8,9]})();
const isEssay=m=>m&&(m.essay||m.full||Array.isArray(m.paras));
function modelCard(m,guess,prev){const A=annotate(m.text,m.ao);
  const gk="g."+m.qid+"."+m.grade+"."+(m.text||"").length;const done=V.gs[gk];
  return `<article class="model${guess?" guess":""}" data-grade="${esc(m.grade)}">
   <div class="model-top">${guess?`<span class="chip">Which grade?</span>`:`<span class="chip grade">Grade ${esc(m.grade)}</span>`}</div>
   ${prev&&prev.lift?`<p class="mod-from"><b>The advice at grade ${esc(prev.grade)} was:</b> ${rich(prev.lift)} <i>Look for it here.</i></p>`:""}<p class="model-text">${A.html}</p>
   ${guess?`<div class="guess-row" role="group" aria-label="Guess the grade">${GRADES.map(g=>`<button type="button" class="btn sm${done&&+done.pick===g?(done.ok?" right":" wrong"):""}" data-act="guessGrade" data-k="${esc(gk)}" data-g="${g}" data-t="${esc(m.grade)}" ${done?"disabled":""}>${g}</button>`).join("")}</div><div class="guess-out" aria-live="polite">${done?`<p><b>${done.ok?"Yes":"Not quite"}: this is grade ${esc(m.grade)}.</b> ${m.lift?rich(m.lift):""}</p>${A.notes}`:""}</div>`
        :`${A.notes}${m.lift?`<p class="lift"><b>What would lift it:</b> ${rich(m.lift)}</p>`:""}`}
  </article>`}
/* the one full model essay: ESSAY {qid, label, note, q, plan[], paras[{kind, text, ao[]}], why} */
function essayHTML(){const e=ESY;if(!e||!arr(e.paras).length)return "";const pq=PQ(e.qid);
  const paras=arr(e.paras).map((x,i)=>{const A=annotate(x.text,x.ao);
    return `<article class="essay-para"><h4 class="lh">${esc(x.kind||"Paragraph "+(i+1))}</h4><p class="model-text">${A.html}</p>${A.notes?fold("What each marked phrase does",A.notes):""}</article>`}).join("");
  return `<p class="advice-label">${badge("Teaching illustration")} ${rich(e.note||"")}</p>
  <blockquote class="pq-focus"><p class="pq-meta">${pq?esc(pqLine(pq)):"Model question"}</p><p class="pq-q">${rich(e.q||(pq&&pq.q)||"")}</p></blockquote>
  ${arr(e.plan).length?fold("The plan behind it",`<ol class="list plan-list">${arr(e.plan).map(x=>`<li>${rich(x)}</li>`).join("")}</ol>`):""}
  <div class="essay">${paras}</div>
  ${e.why?`<h4 class="lh">Why it works</h4><p>${cover(rich(e.why))}</p>`:""}
  ${pq?`<p class="row">${goBtn("steps.essay."+pq.id,"Plan this question yourself","sm")}</p>`:""}`}
/* Guess the grade: mixed up once for each question, or the order would give the answer away */
function mgOrder(qid,ms){const o=V.mgO||(V.mgO={});if(!o[qid]||o[qid].length!==ms.length)o[qid]=shuffle(ms.map((_,i)=>i));return o[qid].map(i=>ms[i])}
VIEWS.models=a=>{
  const qid=a||V.mq||(MOD[0]&&MOD[0].qid)||"";V.mq=qid;
  const ms=MOD.filter(m=>m.qid===qid&&!isEssay(m)).sort((x,y)=>x.grade-y.grade);
  const p=PQ(qid);const guess=V.mg==="guess";const sc=nb("play.grade")||{right:0,total:0,best:0};
  const withModels=[...new Set(MOD.map(m=>m.qid).concat(ESY&&ESY.qid?[ESY.qid]:[]))].map(PQ).filter(Boolean);
  const essay=essayHTML();
  /* one paragraph at a time: a grade to read and a step up to the next, or all of them together */
  const mgAll=V.mGrade==="all",mSel=ms.find(m=>String(m.grade)===String(V.mGrade))||ms[S.show===3?ms.length-1:S.show===2?Math.floor((ms.length-1)/2):0],mIx=ms.indexOf(mSel),mUp=ms[mIx+1];
  const graded=!ms.length?"":guess?mgOrder(qid,ms).map(m=>modelCard(m,1)).join(""):`<div class="row mg-pick" role="group" aria-label="Which grade to read"><span class="lab">Grade</span><span class="seg">${segBtns("setGrade",mgAll?"all":String(mSel.grade),ms.map(m=>[String(m.grade),String(m.grade)]).concat([["all","All of them"]]))}</span></div>${mgAll?ms.map(m=>modelCard(m)).join(""):modelCard(mSel,0,ms[mIx-1])+(mUp?`<p class="row"><button type="button" class="btn" data-act="setGrade" data-v="${esc(mUp.grade)}">Now read the grade ${esc(mUp.grade)} paragraph</button></p>`:"")}`;
  return `${head(SITE.paper,"Model answers","Paragraphs at different grades, marked up by objective. They are models to learn from, not the only way to write.")}
  ${MODN?`<p class="advice-label"><span class="badge lab-note">Teaching illustrations</span> ${rich(MODN)}</p>`:""}
  <div class="row">${withModels.length?`<label class="qf-f" for="mod-q"><span class="lab">Question</span><select id="mod-q" data-ch="mod-q">${withModels.map(x=>pqOpt(x,qid)).join("")}</select></label>`:""}
   <span class="seg" role="group" aria-label="Mode">${segBtns("setMg",V.mg||"read",[["read","Read the models"],["guess","Guess the grade"]])}</span></div>
  ${p?pqBlock(p):""}
  <p class="note aokey">${[["AO1","response and quotation"],["AO2","language, form and structure"],["AO3","context"]].concat(aoRows().some(r=>String(r.ao).toUpperCase()==="AO4")?[["AO4","accuracy"]]:[]).map(([a,t])=>`<span><span class="ao-tag ao-${a}">${a}</span> ${t}</span>`).join("")}<span>Tap an underlined phrase to see its note.</span></p>
  ${guess?`<p class="note" role="status">Your guesses: ${sc.right} right of ${sc.total}${sc.best?`, best run ${sc.best}`:""}.</p>`:""}
  ${panel("paras",guess?"Guess the grade":"Paragraphs by grade",graded||empty("No graded paragraphs for this question yet",essay&&ESY.qid===qid?" The full model essay for it is below.":" Pick another question from the list."))}
  ${panel("essay",(ESY&&ESY.label)||"A full model essay",essay)}
  ${nextStep([p?["Plan this question","Take it through Step by step.",`data-go="steps.essay.${qid}"`]:null,["Question decoder","Take a question apart first.",`data-go="decode${qid?"."+qid:""}"`]])}`};
CH["mod-q"]=t=>go("models."+t.value);
ACT.setGrade=b=>{V.mGrade=b.dataset.v;const y=scrollY;rerender();scrollTo(0,y)};
ACT.setMg=b=>{V.mg=b.dataset.v;rerender()};
ACT.guessGrade=b=>{const k=b.dataset.k,g=+b.dataset.g,t=+b.dataset.t,ok=g===t;V.gs[k]={pick:g,ok};
  const s=nb("play.grade")||{right:0,total:0,best:0,run:0};s.total++;if(ok){s.right++;s.run=(s.run||0)+1;s.best=Math.max(s.best||0,s.run)}else s.run=0;nbSet("play.grade",s);save();rerender()};
