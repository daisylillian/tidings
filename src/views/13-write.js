/* ================= VIEW: Write =================
   #write (hub) · write.thesis · write.plan · write.upgrade · write.check · write.drc · write.timed
   Content: THESIS, UPGRADES, REVISE_TASKS, AOCHECK (src/content/write.js). Work saves under U.notes (thesis_text, plan2, up, aocheck, drc, timed).
   Shapes and timings are labelled advice: they are not AQA rules. The scan in AO check looks for evidence of each objective; it is not a mark. */
const wqid=()=>{const q=V.wq||nb("wq")||nb("stepsQ")||(PQL[0]&&PQL[0].id)||(PRL[0]&&PRL[0].id)||"";return PQ(q)?q:((PQL[0]||PRL[0]||{}).id||"")};
const keepFocus=id=>{rerender();const e=document.getElementById(id);if(e)try{e.focus({preventScroll:true})}catch(x){}};
/* a question is named by its focus: "2025: the importance of kindness" */
const pqLabel=p=>{const q=String(p.focus||p.q).replace(/\s+/g," ");return (p.year||(p.practice?"Practice":""))+": "+(q.length>84?q.slice(0,84).replace(/\s+\S*$/,"")+"…":q)};
function questionPick(id,label){const all=PQL.concat(PRL),cur=wqid();
  return `<label class="qf-f" for="${id}"><span class="lab">${esc(label||"Question")}</span><select id="${id}" data-ch="wqSet">${all.map(p=>`<option value="${esc(p.id)}"${p.id===cur?" selected":""}>${esc(pqLabel(p))}</option>`).join("")}</select></label>`}
CH.wqSet=t=>{V.wq=t.value;nbSet("wq",t.value);keepFocus(t.id)};
const qBlock=()=>{const p=PQ(wqid());return p?`<blockquote class="pq-focus"><p class="pq-q">${rich(p.q)}</p></blockquote>`:""};
const wcount=s=>{s=String(s||"").trim();return s?s.split(/\s+/).length:0};
const WRITE_CARDS=[["thesis","Thesis builder","Build one sentence that answers the question.",()=>!!THS],["plan","Essay planner","A stance, three paragraphs and a rival reading, for one question.",()=>true],
 ["upgrade","Sentence upgrade","Turn a weak sentence into a strong one, two steps at a time.",()=>UPG.length>0],["open","First sentences","Three ways to begin an answer. Choose the one with somewhere to go.",()=>typeof OPENERS!=="undefined"&&OPENERS.length>0],["leap","Out of the extract","Where to go next in the novella, and how to join the two.",()=>typeof LEAPS!=="undefined"&&LEAPS.length>0],["context","Fold in the context","One fact, three sentences. Which one uses it?",()=>typeof FOLDIN!=="undefined"&&FOLDIN.length>0],["check","AO check","Paste a paragraph and see what it does, and what it does not yet.",()=>true],
 ["fix","Find and fix","An answer with mistakes that examiners often report. Find each one, say what is wrong and fix it.",()=>typeof FIXIT!=="undefined"&&FIXIT.length>0],["twoq","Two questions, one extract","The same lines, chosen for two different questions.",()=>typeof TWOQ!=="undefined"&&TWOQ.length>0],
 ["worked","Worked examples","The six steps of an essay worked through on a real question. The example fades as you go.",()=>STP.length>0],["drc","Draft, revise, compare","Write a paragraph, improve it with one move, then compare the two.",()=>true],["timed","50-minute practice","Plan, write and check against the clock.",()=>true]];
const WRITE_GROUPS=[["Plan it","Decide what you think, then choose the moments that prove it.",["thesis","plan","twoq"]],["Write it","See how a paragraph is made, then make your own better.",["worked","open","leap","context","upgrade","drc"]],["Check it","Find what is missing while there is still time to fix it.",["check","fix","timed"]]];
/* has this tool anything saved in it? */
const wrBegun=k=>{const v=nb({thesis:"thesis_text",plan:"plan2",worked:"worked",upgrade:"up_text",drc:"drc",check:"aocheck",fix:"fix",timed:"timed",context:"foldin_text",open:"openers_text",leap:"leap_text",carry:"carry_text",ledger:"ledger",argue:"argue",fade:"fade_text",slips:"slips_text"}[k]||"none"),some=x=>x&&typeof x==="object"?Object.values(x).some(some):typeof x==="string"?x.trim()!=="":false;return some(v)};
VIEWS.write=(a)=>{
  const f=WRITE_VIEWS[a];if(f)return f();
  const card=([k,t,d,ok])=>`<button type="button" class="wcard" data-go="write.${k}"${ok()?"":" disabled"}>${artOf("write",k)?`<span class="wc-pic" aria-hidden="true">${artOf("write",k)}</span>`:""}<span class="wc-t"><b>${esc(t)}</b><span>${esc(d)}</span>${k==="timed"&&!timedOn()?`<small>Off for now</small>`:wrBegun(k)?`<small>Begun. Carry on.</small>`:""}</span></button>`;
  return `${head(SITE.text,"Write","Tools for the writing itself. Each one saves what you type.")}
  <p class="advice-label"><span class="badge lab-note">Advice, not an AQA rule</span> Work down the page: plan, write, check. Or go straight to the part you find hardest.</p>
  ${WRITE_GROUPS.map(([h,note,ks])=>`<section class="wgroup" aria-labelledby="wg-${ks[0]}"><div class="wg-h"><h3 id="wg-${ks[0]}">${h}</h3><p>${note}</p></div><div class="wcards">${ks.map(k=>WRITE_CARDS.find(c=>c[0]===k)).filter(Boolean).map(card).join("")}</div></section>`).join("")}`};
const WRITE_VIEWS={};

/* ---------- Thesis builder ---------- */
const thMethods=()=>arr(THS&&THS.methods).map(id=>({id,t:(TERM(id)||{}).term||id}));
const thPeople=()=>(THS.personRoles?PPL.filter(x=>THS.personRoles[x.id]):PPL).map(x=>[x.id,x.name]);
function thState(){return V.th||(V.th={frame:"a",kind:"person",focus:thPeople()[0]?thPeople()[0][0]:"",idea:"R",pi:0,method:(THS&&THS.methods&&THS.methods[0])||""})}
function thSentence(){
  const s=thState(),F=THS.frames.find(x=>x.k===s.frame)||THS.frames[0];
  const p=s.kind==="person"?PERSON(s.focus):null,i=IDEA(s.kind==="idea"?s.focus:s.idea);
  const focus=s.kind==="person"?(p?p.name:s.focus):(i?i.name:s.focus);
  const role=s.kind==="person"?((THS.personRoles&&p&&THS.personRoles[p.id])||THS.roles[p&&p.arc]||THS.roles.between):(THS.ideaRoles[i&&i.id]||"something the novella puts on trial");
  const purp=arr(THS.purposes[i&&i.id]);const pu=purp[Math.min(s.pi,purp.length-1)]||"that the novella asks us to look at how we treat each other";
  const m=(TERM(s.method)||{}).term||s.method;
  return F.t.replace("{focus}",focus).replace("{role}",role).replace("{method}",(THS.how&&THS.how[s.method])||m.toLowerCase()).replace("{purpose}",pu)}
WRITE_VIEWS.thesis=()=>{
  if(!THS)return `${head("Write","Thesis builder","")}${empty("The thesis builder is not written yet")}`;
  const s=thState(),sent=thSentence(),qid=wqid(),path="notes.thesis_text."+qid;
  return `${head("Write","Thesis builder","A thesis is one sentence that answers the question. Choose the parts, read the sentence, then make it your own.")}
  <p class="advice-label"><span class="badge lab-note">A frame, not an AQA rule</span> The frames help you start. A good thesis argues something, and an examiner can see it in every paragraph.</p>
  <section class="panel flat thesis"><div class="row">${questionPick("th-q")}</div>${qBlock()}
   <div class="row" role="group" aria-label="Frame">${THS.frames.map(f=>`<button type="button" class="tog" data-act="thSet" data-k="frame" data-v="${f.k}" aria-pressed="${s.frame===f.k}">${esc(f.label)}</button>`).join("")}</div>
   <div class="row" role="group" aria-label="What to write about"><span class="seg">${segBtns("thKind",s.kind,[["person","A person"],["idea","An idea"]])}</span>
    <label class="qf-f" for="th-focus"><span class="lab">${s.kind==="person"?"Character":"Theme"}</span><select id="th-focus" data-ch="thFocus">${(s.kind==="person"?thPeople():IDL.map(x=>[x.id,x.name])).map(([v,l])=>`<option value="${v}"${s.focus===v?" selected":""}>${esc(l)}</option>`).join("")}</select></label>
    ${s.kind==="person"?`<label class="qf-f" for="th-idea"><span class="lab">Idea it carries</span><select id="th-idea" data-ch="thIdea">${IDL.map(x=>`<option value="${x.id}"${s.idea===x.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></label>`:""}
    <label class="qf-f" for="th-method"><span class="lab">Method</span><select id="th-method" data-ch="thMethod">${thMethods().map(m=>`<option value="${esc(m.id)}"${s.method===m.id?" selected":""}>${esc(m.t)}</option>`).join("")}</select></label></div>
   <div class="row" role="group" aria-label="What it argues">${arr(THS.purposes[s.kind==="person"?s.idea:s.focus]).map((t,i)=>`<button type="button" class="tog" data-act="thSet" data-k="pi" data-v="${i}" aria-pressed="${s.pi===i}">${esc(t)}</button>`).join("")}</div>
   <div class="th-out">${(a=>a?`<span class="th-f" aria-hidden="true">${a}</span>`:"")(s.kind==="person"?artOf("person",s.focus)&&faceArt(s.focus):artOf("idea",s.focus))}<p class="thesis-out" aria-live="polite">${rich(sent)}</p></div><div class="row"><button type="button" class="btn sm" data-act="copy" data-t="${esc(sent)}">Copy the sentence</button></div>
   <label class="lab" for="${fid(path)}">Make it yours</label>${ta(path,"Rewrite it in your own words, with a tentative verb (suggests, may show) and one idea only.",3,"Your thesis")}
  </section>`};
ACT.thSet=b=>{const s=thState();s[b.dataset.k]=b.dataset.k==="pi"?+b.dataset.v:b.dataset.v;rerender()};
ACT.thKind=b=>{const s=thState();s.kind=b.dataset.v;s.focus=s.kind==="person"?(thPeople()[0]||[""])[0]:(IDL[0]?IDL[0].id:"");s.pi=0;rerender()};
CH.thFocus=t=>{const s=thState();s.focus=t.value;s.pi=0;keepFocus(t.id)};CH.thIdea=t=>{const s=thState();s.idea=t.value;s.pi=0;keepFocus(t.id)};CH.thMethod=t=>{thState().method=t.value;keepFocus(t.id)};

/* ---------- Essay planner ---------- */
const PLAN_BOXES=[["stance","Stance","One sentence that answers the question (your thesis)."],["p1","Paragraph 1: a moment and a line","What does this moment prove? Add a short quotation."],["p2","Paragraph 2: a different moment","What does this one add that the first did not?"],["p3","Paragraph 3: a third moment or the ending","What changes, or what does not?"],["rival","A rival reading","What would someone who disagreed say, and what do they notice?"],["end","Last sentence","Where your argument ends up. Do not retell the story."]];
WRITE_VIEWS.plan=()=>{
  const qid=wqid();
  return `${head("Write","Essay planner","Six boxes for one question: a stance, three moments, a rival reading and a last sentence. It saves as you type.")}
  <p class="advice-label"><span class="badge lab-note">Advice, not an AQA rule</span> Three moments from different parts of the novella is a sound shape, and so are other shapes. Plan for five minutes, not fifteen.</p>
  <section class="panel flat plan2" data-print="plan"><div class="row no-print">${questionPick("pl-q")}</div>${qBlock()}${pmReach(qid)}
   ${PLAN_BOXES.map(([k,h,p])=>`<div class="plan-box" data-box="${k}"><label class="lab" for="${fid("notes.plan2."+qid+"."+k)}">${esc(h)}</label>${/^p\d/.test(k)?pmBox(qid,k):""}${ta("notes.plan2."+qid+"."+k,p,3,h)}</div>`).join("")}
   <div class="row no-print"><button type="button" class="btn" data-act="planCopy">Copy my plan</button><button type="button" class="btn" data-act="printPage" data-what="plan">Print</button>${goBtn("write.thesis","Build a thesis first","sm")}${goBtn("trace","Trace a person for evidence","sm")}</div></section>`};
ACT.planCopy=()=>{const q=wqid(),o=nb("plan2."+q)||{};const p=PQ(q);copyText((p?p.q+"\n\n":"")+PLAN_BOXES.map(([k,h])=>{const v=/^p\d/.test(k)&&pmGet(q,k);return h+"\n"+(v?"("+actLabel(+v[0])+": "+pmName(v)+") ":"")+(o[k]||"")}).join("\n\n"))};

/* ---------- Worked examples: the six jobs of an essay, worked through, with the example fading (all of it, half of it, mine first) ---------- */
const WX_FADES=[["full","Worked"],["half","Half covered"],["own","Mine first"]];
const wxFade=()=>{const f=nb("fade");return WX_FADES.some(x=>x[0]===f)?f:"full"};
function wxLine(l,cov){l=String(l);const m=l.match(/^([^:“”«».]{1,30}):\s+([\s\S]+)$/);const f=h=>cov===2?hold(h):cov?cover(h):h;
  if(m)return `<b class="ex-lab">${esc(m[1])}:</b> ${f(rich(m[2]))}`;return f(rich(l))}
function wxExample(s,fade){const ex=s.example;if(!isObj(ex))return "";
  const pq=s.n===STP[0].n&&ex.pq&&PQ(ex.pq),lines=arr(ex.lines),mom=arr(ex.moments).filter(m=>m&&QUOTE(m.q)&&frAllowed(QUOTE(m.q).act)),one=ex.q&&QUOTE(ex.q)&&frAllowed(QUOTE(ex.q).act);
  const setup=!!one||mom.length>0,parts=[];
  if(pq)parts.push(`<h3 class="lh">The question in the example</h3>`+pqBlock(pq)+(pq.x&&typeof XTR!=="undefined"&&XTR.some(e=>e.id===pq.x)?`<p class="row">${goBtn("extract."+pq.x,"Read the extract","sm")}</p>`:""));
  if(one)parts.push(`<h3 class="lh">The line</h3>${qcard(ex.q,{themes:false})}`);
  if(mom.length)parts.push(`<h3 class="lh">The three moments</h3><ol class="moments">${mom.map(m=>`<li class="moment">${qcard(m.q,{themes:false})}<p class="moment-why">${wxLine(m.why||"",fade==="full"?true:2)}</p></li>`).join("")}</ol>`);
  if(lines.length)parts.push(`<ul class="list ex-lines">${lines.map((l,i)=>`<li>${wxLine(l,fade==="full"?(i>0||setup):(fade==="own"||i>0||setup?2:false))}</li>`).join("")}</ul>`);
  return parts.join("")}
WRITE_VIEWS.worked=()=>{
  const fade=wxFade(),qid=wqid();
  return `${head("Write","Worked examples","The six jobs of an essay, worked through on the June 2023 question about greed. At first you read the whole example. Then half of it is covered. Then you try it first, and tap to compare.")}
  <div class="row fade-row" role="group" aria-label="How much of the example to show"><span class="lab">The example</span><span class="seg">${segBtns("wxFade",fade,WX_FADES)}</span></div>
  ${fade==="own"?`<p class="note">Try each step on your own question first, in the box. Then tap the covered lines to compare.</p>`:""}
  <div class="wx-mine"><div class="row">${questionPick("wx-q","Your question, for the “Your turn” boxes")}</div>${qBlock()}</div>
  ${STP.map(s=>{const body=wxExample(s,fade);return fold(`<b>${esc(s.n+". "+(s.title||""))}</b>${s.tag?` <i>${esc(s.tag)}</i>`:""}`,`${plist(pick(s,"what","do"),"what")}${body}<label class="lab" for="${fid("notes.worked."+qid+"."+s.n)}">Your turn</label>${ta("notes.worked."+qid+"."+s.n,"Try it on your question. It saves as you type.",3,"Your turn: "+(s.title||"step "+s.n))}${s.slip?`<p class="wx-slip"><b>A common slip:</b> ${esc(s.slip)}</p>`:""}${s.teacher&&sbTeachOn()?`<p class="wx-slip"><b>Teaching this step:</b> ${esc(s.teacher)}</p>`:""}`,{open:s.n===STP[0].n,cls:"wx"})}).join("")||empty("No steps written yet")}`};
ACT.wxFade=b=>{nbSet("fade",b.dataset.v);save();rerender()};

/* ---------- Sentence upgrade ---------- */
WRITE_VIEWS.upgrade=()=>{
  if(!UPG.length)return `${head("Write","Sentence upgrade","")}${empty("No sentences yet")}`;
  const st=gstate("upg",()=>({i:0}));st.i=Math.max(0,Math.min(st.i,UPG.length-1));const u=UPG[st.i],shown=nb("up."+u.id),stage=+shown||0;
  return `${head("Write","Sentence upgrade","Take a weak sentence and make it better in two steps: first add a quotation, then say what it does.")}
  <section class="panel flat upgrade">${gtable(u.m?gtSlide(u.m,true,"",true):"",`<p class="count">Sentence ${st.i+1} of ${UPG.length}</p><p class="up-weak"><span class="badge lab-note">The sentence</span> ${esc(u.weak)}</p>
   <label class="lab" for="${fid("notes.up_text."+u.id)}">Your upgrade</label>${ta("notes.up_text."+u.id,"Add a short quotation, then say what it does.",3,"Your upgrade")}
   <div class="row"><button type="button" class="btn${stage<1?" pri":""}" data-act="upShow" data-s="1" aria-pressed="${stage>=1}">${stage>=1?"Hide":"Show"} step one: a quotation</button><button type="button" class="btn${stage===1?" pri":""}" data-act="upShow" data-s="2" aria-pressed="${stage>=2}"${stage<1?" disabled":""}>${stage>=2?"Hide":"Show"} step two: what it does</button></div>
   ${stage>=1?`<div class="gfb"><p class="lab">Better</p><p>${rich(u.better.t)}</p><p class="note">${arr(u.better.moves).map(esc).join(" · ")}</p></div>`:""}
   ${stage>=2?`<div class="gfb"><p class="lab">Best: one possible version, not the only one</p><p>${rich(u.best.t)}</p><p class="note">${arr(u.best.moves).map(esc).join(" · ")}${arr(u.best.ao).length?" · "+arr(u.best.ao).map(a=>`<span class="ao-tag">${esc(a)}</span>`).join(" "):""}</p></div>`:""}
   <div class="row">${st.i>0?`<button type="button" class="btn" data-act="upGo" data-d="-1">← Previous</button>`:""}${st.i<UPG.length-1?`<button type="button" class="btn" data-act="upGo" data-d="1">Next →</button>`:""}</div>`)}</section>${stage>=2&&st.i===UPG.length-1?nowUse("upgrade"):""}`};
ACT.upShow=b=>{const u=UPG[GS.upg.i],cur=+nb("up."+u.id)||0,s=+b.dataset.s;nbSet("up."+u.id,cur>=s?s-1:s);save();rerender()};
ACT.upGo=b=>{GS.upg.i+=+b.dataset.d;rerender()};

/* ---------- AO check: a scan for evidence of each objective, not a mark ---------- */
/* a word may take a usual ending, but ‘may’ is not found in ‘Mayor’ */
const AO_END="(?:s|es|d|ed|ing|al|ally|ly|ian|ians|n|ns|[’']s)?(?![a-z])";
function aoScan(text){
  const t=String(text||""),low=t.toLowerCase(),words=wcount(t),sents=t.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(Boolean);
  const quotes=[...t.matchAll(/[“"«]([^”"»]{2,})[”"»]/g)].map(m=>m[1]);
  const has=l=>arr(l).filter(w=>new RegExp("(^|[^a-z])"+w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+AO_END,"i").test(low));
  const terms=termList().map(x=>x.term).filter(x=>x&&!/^(novella|stave|extract|narrative|text)$/i.test(x)&&new RegExp("(^|[^a-z])"+x.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+AO_END,"i").test(low));
  const long=sents.filter(x=>wcount(x)>40).length,lower=sents.filter(x=>/^[a-z]/.test(x)).length;
  return {words,sents:sents.length,quotes,inBank:quotes.filter(q=>!!bankFind(q)||inText(q)).length,hedge:has(AOC.hedge),effect:has(AOC.effect),ctx:has(AOC.context),link:has(AOC.link),terms,long,lower}}
WRITE_VIEWS.check=()=>{
  if(!AOC)return `${head("Write","AO check","")}${empty("The AO check is not written yet")}`;
  const ex=V.aoEx&&AOC.example,text=ex||nb("aocheck.text")||"",r=V.aoScan?aoScan(text):null;
  const row=(ao,label,ok,say,fix)=>`<li class="ao-row ${ok?"yes":"not-yet"}"><span class="ao-tag">${ao}</span> <b>${esc(label)}</b>: ${ok?say:fix}</li>`;
  return `${head("Write","AO check","Paste or type a paragraph and press Scan. It looks for evidence of each objective in your words. It does not give a mark, and it cannot read your ideas.")}
  <section class="panel flat aocheck">${ex?`<p class="lab">An example to practise on</p>`:`<label class="lab" for="${fid("notes.aocheck.text")}">Your paragraph</label>${ta("notes.aocheck.text","Type or paste a paragraph from your own writing.",8,"Your paragraph")}`}
   ${ex&&r?awMarks(text,r):""}<div class="row">${ex?"":`<button type="button" class="btn pri" data-act="aoScan">Scan it</button>`}${AOC.example?`<button type="button" class="btn" data-act="aoEg" aria-pressed="${!!ex}">${ex?"Go back to my paragraph":"Try it on an example"}</button>`:""}${goBtn("write.drc","Draft, revise, compare","sm")}</div>
   ${r?(r.words<8?`<p class="note">That is a little short to scan.</p>`:`<div class="gfb aw-res" role="status">${ex?"":awMarks(text,r)}<p><b>${r.words} words in ${r.sents} sentence${r.sents===1?"":"s"}.</b> A scan for evidence of each objective, not a mark.</p><ul class="ao-list">
    ${row("AO1","An argument and evidence",r.quotes.length>0&&r.hedge.length>0,`${r.quotes.length} quotation${r.quotes.length===1?"":"s"}${r.inBank?` (${r.inBank} found in the novella)`:""} and a tentative word (${esc(r.hedge.slice(0,3).join(", "))}).`,`${r.quotes.length?"":"No short quotation found in quotation marks. "}${r.hedge.length?"":"No tentative word found (may, suggests, perhaps). "}Both help an examiner see your own argument.`)}
    ${row("AO2","What the language does",r.effect.length>0&&r.terms.length>0,`${esc(r.effect.slice(0,3).join(", "))} and a named method (${esc(r.terms.slice(0,3).join(", "))}).`,`${r.effect.length?"":"No verb that says what the writing does (suggests, exposes, undercuts). "}${r.terms.length?"":"No method named. A term helps only when it explains an effect."}`)}
    ${row("AO3","Context that changes the reading",r.ctx.length>0,`context words found (${esc(r.ctx.slice(0,3).join(", "))}). Check each one changes how a line reads.`,"No context found. Ask: what did readers in 1843 know about the poor, the workhouse and Christmas?")}
    ${row("Link","A link to the whole novella",r.link.length>0,`a linking word (${esc(r.link.slice(0,3).join(", "))}).`,"No link to an earlier or later moment found.")}
    ${row(aoRows().some(r=>String(r.ao).toUpperCase()==="AO4")?"AO4":"Clear","Accurate writing",r.long===0&&r.lower===0,"no very long sentences and every sentence starts with a capital.",`${r.long?r.long+" sentence"+(r.long===1?"":"s")+" over 40 words. ":""}${r.lower?r.lower+" sentence"+(r.lower===1?"":"s")+" starting with a small letter.":""}`)}</ul>
    ${r.quotes.length&&r.quotes.length>r.inBank?`<p class="note">${r.quotes.length-r.inBank} quotation${r.quotes.length-r.inBank===1?"":"s"} not found in the novella. Check them against the text.</p>`:""}</div>${nowUse("check")}`):""}</section>`};
ACT.aoScan=()=>{V.aoScan=true;rerender()};

/* ---------- Draft, revise, compare ---------- */
WRITE_VIEWS.drc=()=>{
  const qid=wqid(),o=nb("drc."+qid)||{},mv=RVT.find(x=>x.k===o.move);
  const a=o.v1||"",b=o.v2||"";
  const stat=s=>{const q=[...String(s).matchAll(/[“"«]([^”"»]{2,})[”"»]/g)].length;const sc=aoScan(s);return `${wcount(s)} words · ${q} quotation${q===1?"":"s"} · ${sc.hedge.length} tentative word${sc.hedge.length===1?"":"s"} · ${sc.ctx.length} context word${sc.ctx.length===1?"":"s"}`};
  return `${head("Write","Draft, revise, compare","Write one paragraph. Make it better with one move. Then compare the two, and say what changed.")}
  <section class="panel flat drc"><div class="row">${questionPick("dr-q")}</div>${qBlock()}
   <div class="dc-two"><div class="drc-step"><h3 class="lh">1. Draft</h3><label class="lab" for="${fid("notes.drc."+qid+".v1")}">Your first go</label>${ta("notes.drc."+qid+".v1","One paragraph, in about ten minutes.",6,"Your draft")}</div>
   <div class="drc-step"><h3 class="lh">2. Revise with one move</h3><div class="row" role="group" aria-label="A move">${RVT.map(m=>`<button type="button" class="tog" data-act="drcMove" data-k="${m.k}" aria-pressed="${o.move===m.k}">${esc(m.h)}</button>`).join("")}</div>${mv?`<p><b>${esc(mv.h)}.</b> ${rich(mv.t)}</p>${dcMove(mv)}`:`<p class="note">Choose one move and do it properly.</p>`}
    <label class="lab" for="${fid("notes.drc."+qid+".v2")}">Your rewritten paragraph</label>${ta("notes.drc."+qid+".v2","Write it again with the move.",6,"Your rewritten paragraph")}</div></div>
   <div class="drc-step"><h3 class="lh">3. Compare</h3>${a&&b?(D=>`<div class="drc-compare"><div><p class="lab">Draft</p><p class="dc-p">${D.a}</p><p class="note">${stat(a)}</p></div><div><p class="lab">Rewritten</p><p class="dc-p">${D.b}</p><p class="note">${stat(b)}</p></div></div><p class="dc-sum" role="status">${D.add||D.cut?`You added or changed <b>${D.add} word${D.add===1?"":"s"}</b> and took out <b>${D.cut}</b>.`:"The two are the same so far."}</p>`)(dcDiff(a,b)):`<p class="note">Write both versions and they will sit side by side here, with what you changed marked.</p>`}
    <label class="lab" for="${fid("notes.drc."+qid+".why")}">What changed, and is it better?</label>${ta("notes.drc."+qid+".why","One or two sentences.",3,"What changed")}
    <div class="row">${goBtn("write.check","Scan the rewritten paragraph","sm")}</div></div></section>${a&&b&&String(o.why||"").trim()?nowUse("drc"):""}`};
ACT.drcMove=b=>{nbSet("drc."+wqid()+".move",b.dataset.k);rerender()};

/* ---------- 50-minute practice (Paper 1: two essays in 1 hour 45; the clock id stays timed45): plan, write, check against the clock (timed tasks) ---------- */
WRITE_VIEWS.timed=()=>{
  if(!timedOn())return `${head("Write","50-minute practice","")}<section class="panel flat">${empty("Timed tasks are off","Year 10 meets timed writing later. Switch it on when you are ready.")}<div class="row"><button type="button" class="btn pri" data-act="tglTimed">Turn timed tasks on</button>${goBtn("write.plan","Plan an essay instead")}</div></section>`;
  const qid=wqid(),path="notes.timed."+qid+".text",txt=nb("timed."+qid+".text")||"";
  return `${head("Write","50-minute practice","One question and 50 minutes, as in Section B. Plan, write, then check.")}
  <p class="advice-label"><span class="badge lab-note">Advice, not an AQA rule</span> The candle shows one way to divide fifty minutes. Use what suits you.</p>
  <section class="panel flat timed"><div class="row">${questionPick("tm-q")}</div>${qBlock()}
   <div class="tc" id="timed-tc" data-stage="${timedStage()}"><div class="tc-wax" data-wax="timed45" style="--p:${T&&T.id==="timed45"?(T.left/T.tot).toFixed(4):1}" aria-hidden="true"><i></i><b></b></div><ol class="tc-l">${[["Read and plan","7 minutes"],["Write","40 minutes"],["Check","3 minutes"]].map(([h,m])=>`<li><b>${h}</b> <span>${m}</span></li>`).join("")}</ol></div>
   <div class="tc-row">${clockHTML("timed45",50)}<p class="timed-stage" id="timed-stage" role="status" aria-live="polite">${timedStageText()}</p></div>
   <label class="lab" for="${fid(path)}">Your essay</label>${ta(path,"Plan in the margin or on paper, then write.",18,"Your essay")}
   <p class="note"><span id="timed-wc">${wcount(txt)}</span> words</p><div class="row">${goBtn("write.check","Scan a paragraph","sm")}${goBtn("write.plan","Open the planner","sm")}</div></section>`};
const timedStage=()=>{if(!T||T.id!=="timed45"||T.left<=0)return 0;const m=(T.tot-T.left)/60;return m<7?1:m<47?2:3};
function timedStageText(){if(!T||T.id!=="timed45")return "Press Start when you are ready. Plan first.";const used=50*60-T.left,m=used/60;
  return T.left<=0?"Time. Put your pen down.":m<7?"Read and plan (first seven minutes).":m<47?"Write (until about forty-seven minutes).":"Check: spelling, punctuation and one sentence you could sharpen."}
setInterval(()=>{const s=document.getElementById("timed-stage");if(!s)return;const t=timedStageText(),c=document.getElementById("timed-tc");if(s.textContent!==t)s.textContent=t;if(c)c.dataset.stage=timedStage()},1000);
document.addEventListener("input",e=>{if(e.target.matches&&e.target.matches("textarea.ta[data-store$='.text']")&&e.target.dataset.store.indexOf("notes.timed.")===0){const w=document.getElementById("timed-wc");if(w)w.textContent=wcount(e.target.value)}});

/* ---------- Find and fix (FIXIT, FIX_TYPES, fixit.js; fifth pass, 9 Dec 2026), after Hereafter's Find and fix ----------
   An answer to a past question, with the mistakes AQA's examiner reports name. Tap a sentence, say what kind of mistake
   it is, then Check. The best score per answer is kept in U.notes.fix.<id> ("found/total"), the pupil's own fixes in
   U.notes.fixta.<id>.<sentence>. At Must know the kinds of mistake are open and each answer says how many there are. */
const FXL=typeof FIXIT!=="undefined"?FIXIT:[],FXT=typeof FIX_TYPES!=="undefined"?FIX_TYPES:{};
const fxS=()=>V.fx||(V.fx={i:0,flag:{},act:null,checked:false,shown:false});
const fxSents=E=>{const L=[];E.p.forEach((para,pi)=>para.forEach((s,si)=>L.push({id:pi+"-"+si,s})));return L};
const fxBest=id=>{const v=nb("fix."+id);return typeof v==="string"&&/^\d{1,2}\/\d{1,2}$/.test(v)?v:""};
WRITE_VIEWS.fix=()=>{
  if(!FXL.length)return `${head("Write","Find and fix","")}${empty("Find and fix is not written yet")}`;
  const F=fxS(),E=FXL[Math.min(F.i,FXL.length-1)],S=fxSents(E),errs=S.filter(x=>x.s.k),P=PQ(E.pq),nf=Object.keys(F.flag).length;
  const sent=x=>{const fl=F.flag[x.id],c=["fx-s"];if(fl!=null)c.push("flag");if(F.act===x.id)c.push("act");
    if(F.checked){if(x.s.k&&fl!=null)c.push("found");else if(x.s.k)c.push("missed");else if(fl!=null)c.push("wrong")}
    const tag=fl?`<span class="fx-tag">${esc(FXT[fl][0])}</span>`:"";
    return F.checked?`<span class="${c.join(" ")}">${rich(x.s.t,{plain:true})}${tag}</span>`:`<button type="button" class="${c.join(" ")}" data-act="fxSent" data-id="${x.id}" aria-pressed="${fl!=null}">${rich(x.s.t,{plain:true})}${tag}</button>`};
  let h=`${head("Write","Find and fix","Each answer has mistakes of the kinds examiners point out every year. Find them, name them, then fix them.")}
  <div class="row fx-pick" role="group" aria-label="Choose an answer">${FXL.map((x,k)=>`<button type="button" class="tog" data-act="fxPick" data-i="${k}" aria-pressed="${k===F.i}">${esc(x.n)}${fxBest(x.id)?` <span class="fx-best">${esc(fxBest(x.id))}</span>`:""}</button>`).join("")}</div>
  ${P?`<blockquote class="pq-focus"><p class="lab">${esc(String(P.series||P.year))}</p><p class="pq-q">${rich(P.q)}</p></blockquote>`:""}
  <p class="fx-do">This answer has <b>${errs.length} mistakes</b>. Tap a sentence you think is wrong, then choose what kind of mistake it is. When you have found them all, press <b>Check</b>.</p>
  <details class="fx-types"${S_SHOW()===1?" open":""}><summary>The kinds of mistake</summary><ul>${Object.keys(FXT).map(k=>`<li><b>${esc(FXT[k][0])}.</b> ${esc(FXT[k][1])}</li>`).join("")}</ul></details>
  <div class="fx-essay">${E.p.map((para,pi)=>`<p>${para.map((s,si)=>sent({id:pi+"-"+si,s})).join(" ")}</p>`).join("")}</div>`;
  if(F.act&&!F.checked){const x=S.find(y=>y.id===F.act);
    h+=`<div class="fx-kind" role="group" aria-labelledby="fx-kh"><p class="lab" id="fx-kh">What kind of mistake is it?</p><p class="fx-picked">${rich(x.s.t.length>110?x.s.t.slice(0,108)+"…":x.s.t,{plain:true})}</p><div class="row">${Object.keys(FXT).map(k=>`<button type="button" class="tog" data-act="fxKind" data-k="${k}" aria-pressed="${F.flag[F.act]===k}" title="${esc(FXT[k][1])}">${esc(FXT[k][0])}</button>`).join("")}<button type="button" class="tog fx-un" data-act="fxKind" data-k="">Not a mistake after all</button></div></div>`}
  h+=`<div class="row fx-row">${F.checked?`<button type="button" class="btn" data-act="fxAgain">Try again</button>`:`<button type="button" class="btn pri" data-act="fxCheck"${nf?"":" disabled"}>Check (${nf} flagged)</button>`}<button type="button" class="btn" data-act="fxShow">Show all the mistakes</button>${F.i<FXL.length-1?`<button type="button" class="btn" data-act="fxPick" data-i="${F.i+1}">Next answer →</button>`:""}</div>`;
  if(F.checked){const found=errs.filter(x=>F.flag[x.id]!=null),named=errs.filter(x=>F.flag[x.id]===x.s.k),wrong=S.filter(x=>!x.s.k&&F.flag[x.id]!=null);
    h+=`<div class="fx-fb${found.length===errs.length&&!wrong.length?" ok":""}" role="status"><p><b>You found ${found.length} of ${errs.length}</b>, and named ${named.length} correctly.${wrong.length?` ${wrong.length===1?"One of your flags was a sentence that does its job, so it takes one off your score.":wrong.length+" of your flags were sentences that do their job, so each takes one off your score."}`:""}</p></div>
    <ol class="fx-fixes">${errs.map(x=>{const fl=F.flag[x.id];return `<li class="${fl!=null?"got":"miss"}"><p class="fx-bad"><span class="lab">${fl!=null?"Found":"Missed"} · ${esc(FXT[x.s.k][0])}${fl&&fl!==x.s.k?` (you said: ${esc(FXT[fl][0])})`:""}</span><s>${esc(x.s.t)}</s></p><p class="fx-why">${esc(x.s.why)}</p>
      <label class="lab" for="${fid("notes.fixta."+E.id+"."+x.id)}">Your fix</label>${ta("notes.fixta."+E.id+"."+x.id,"Write the sentence again so that it works…",2,"Your fix")}
      <details class="fx-good"><summary>Show a fix</summary><p>${rich(x.s.fix)}</p></details></li>`}).join("")}</ol>
    ${wrong.length?`<div class="fx-fine"><p class="lab">These sentences do their job</p><ul>${wrong.map(x=>`<li><b>${rich(x.s.t,{plain:true})}</b> ${esc(x.s.why||"")}</li>`).join("")}</ul></div>`:""}`}
  return h+nextStep([["Two questions, one extract","Choose the lines a question needs.",`data-go="write.twoq"`],["Sentence upgrade","Make one weak sentence strong.",`data-go="write.upgrade"`]])};
const S_SHOW=()=>+S.show||1;
ACT.fxPick=b=>{V.fx={i:+b.dataset.i,flag:{},act:null,checked:false,shown:false};rerender()};
ACT.fxSent=b=>{const F=fxS();F.act=b.dataset.id;rerender();const k=document.querySelector(".fx-kind button");if(k)k.focus()};
ACT.fxKind=b=>{const F=fxS(),id=F.act;if(!id)return;if(b.dataset.k)F.flag[id]=b.dataset.k;else delete F.flag[id];F.act=null;rerender();const s=document.querySelector(`.fx-s[data-id="${id}"]`);if(s)s.focus()};
ACT.fxCheck=()=>{const F=fxS(),E=FXL[F.i],S=fxSents(E),n=S.filter(x=>x.s.k).length,found=S.filter(x=>x.s.k&&F.flag[x.id]!=null).length,wrong=S.filter(x=>!x.s.k&&F.flag[x.id]!=null).length,sc=Math.max(0,found-wrong);
  F.checked=true;F.act=null;const prev=fxBest(E.id),pn=prev?+prev.split("/")[0]:-1;if(!F.shown&&sc>pn){nbSet("fix."+E.id,sc+"/"+n);save()}rerender();const f=document.querySelector(".fx-fb");if(f)f.scrollIntoView({block:"nearest"})};
ACT.fxAgain=()=>{const F=fxS();V.fx={i:F.i,flag:{},act:null,checked:false,shown:false};rerender()};
ACT.fxShow=()=>{const F=fxS(),E=FXL[F.i];fxSents(E).forEach(x=>{if(x.s.k&&F.flag[x.id]==null)F.flag[x.id]=x.s.k});F.checked=true;F.shown=true;F.act=null;rerender()};

/* ---------- Two questions, one extract (TWOQ): the same lines, chosen for different questions (examiners' advice: task first) ---------- */
const TQL=typeof TWOQ!=="undefined"?TWOQ:[];
const tqS=()=>V.tq||(V.tq={i:0,pick:{},checked:false});
WRITE_VIEWS.twoq=()=>{
  if(!TQL.length)return `${head("Write","Two questions, one extract","")}${empty("Not written yet")}`;
  const T=tqS(),Q=TQL[Math.min(T.i,TQL.length-1)],X=XT(Q.x),P=Q.qs.map(PQ),lab=["Question A","Question B","Both"];
  const done=Object.keys(T.pick).length,right=Q.lines.filter((l,i)=>T.pick[i]===l.to).length;
  return `${head("Write","Two questions, one extract","The same extract can answer different questions, but not with the same lines. For each line, choose the question it serves best.")}
  <div class="row" role="group" aria-label="Choose an extract">${TQL.map((x,k)=>{const e=XT(x.x);return `<button type="button" class="tog" data-act="tqPick" data-i="${k}" aria-pressed="${k===T.i}">${esc(e?e.title:x.x)}</button>`}).join("")}</div>
  <div class="tq-qs">${P.map((p,j)=>p?`<blockquote class="pq-focus tq-q"><p class="lab">${lab[j]} · ${esc(String(p.series||p.year))}</p><p class="pq-q">${rich(p.q)}</p></blockquote>`:"").join("")}</div>
  ${X?`<p class="tq-x">From <b>${esc(X.title)}</b>, ${esc(actLabel(X.n))}. ${goBtn("extract."+X.id,"Read the whole extract","sm")}</p>`:""}
  <p class="advice-label tq-hint" data-d="1"><span class="badge lab-note">A way to think</span> ${esc(Q.hint)}</p>
  <ol class="tq-lines">${Q.lines.map((l,i)=>{const p=T.pick[i];return `<li class="${T.checked?(p===l.to?"ok":"no"):""}"><p class="tq-l">“${esc(l.q)}”</p><div class="seg" role="group" aria-label="Which question does it serve?">${lab.map((t,v)=>`<button type="button" data-act="tqSet" data-l="${i}" data-v="${v}" aria-pressed="${p===v}"${T.checked?" disabled":""}>${t}</button>`).join("")}</div>${T.checked?`<p class="tq-why"><b>${p===l.to?"Yes":"Better: "+lab[l.to]}.</b> ${esc(l.why)}</p>`:""}</li>`}).join("")}</ol>
  <div class="row">${T.checked?`<button type="button" class="btn" data-act="tqAgain">Try again</button>`:`<button type="button" class="btn pri" data-act="tqCheck"${done?"":" disabled"}>Check (${done} of ${Q.lines.length} chosen)</button>`}${T.i<TQL.length-1?`<button type="button" class="btn" data-act="tqPick" data-i="${T.i+1}">Next extract →</button>`:""}</div>
  ${T.checked?`<div class="fx-fb${right===Q.lines.length?" ok":""}" role="status"><p><b>${right} of ${Q.lines.length}</b> matched. The point is the choosing: in the exam, pick the three or four lines that do most for the question you have, and leave the rest.</p></div>`:""}
  ${nextStep([["Find and fix","Spot the mistakes examiners see every year.",`data-go="write.fix"`],["Extract to essay","Take one extract all the way to an answer.",`data-go="extract"`]])}`};
ACT.tqPick=b=>{V.tq={i:+b.dataset.i,pick:{},checked:false};rerender()};
ACT.tqSet=b=>{const T=tqS();T.pick[+b.dataset.l]=+b.dataset.v;rerender();const f=document.querySelector(`[data-act="tqSet"][data-l="${b.dataset.l}"][data-v="${b.dataset.v}"]`);if(f)f.focus()};
ACT.tqCheck=()=>{tqS().checked=true;rerender()};
ACT.tqAgain=()=>{const T=tqS();V.tq={i:T.i,pick:{},checked:false};rerender()};

/* ---------- Fold in the context: which version of a sentence uses its fact? ---------- */
const FDL=typeof FOLDIN!=="undefined"?FOLDIN:[];
/* three versions of one sentence to choose from; once one is chosen, each says what it is and why */
const wayCards=(ways,pick,good,names,act,label)=>`<div class="fd-w" role="group" aria-label="${esc(label)}">${ways.map((w,k)=>`<button type="button" class="opt fd-o${pick!==""?(w.k===good?" right":+pick===k?" wrong":""):""}" data-act="${act}" data-k="${k}"${pick!==""?" disabled":""}>${pick!==""?`<b>${names[w.k]}</b>`:""}<span>${rich(w.t,{plain:true})}</span>${pick!==""?`<small>${rich(w.why,{plain:true})}</small>`:""}</button>`).join("")}</div>`;
const FD_K={fold:"Folded in",bolt:"Stuck on the end",vague:"Too general"};
const fdS=()=>V.fd||(V.fd={i:Math.max(0,FDL.findIndex(x=>!(nb("foldin")||{})[x.id])),pick:""});
WRITE_VIEWS.context=()=>{if(!FDL.length)return `${head("Write","Fold in the context","")}${empty("Not written yet")}`;
  const T=fdS(),x=FDL[T.i],done=nb("foldin")||{},c=CTX.find(y=>y.id===x.ctx),pic=gtSlide(x.m,true,"",true);
  return `${head("Write","Fold in the context","Context earns marks (AO3) when it helps to explain something in the text. One fact, three sentences: choose the one that uses it.")}
  <div class="qfc">${qfcRow("Point",FDL.map((y,k)=>[String(k),y.focus+(done[y.id]?" ✓":"")]),String(T.i),"fdGo")}</div>
  <section class="panel flat">${gtable(pic,`<div class="fd-f"><h3 class="lh">The fact</h3><p>${rich(x.fact)}</p></div>
   ${wayCards(x.ways,T.pick,"fold",FD_K,"fdPick","Three ways to use it")}`)}
   ${T.pick!==""?`<div class="fd-n"><h3 class="lh">Now you</h3><p>${rich(x.now)}</p>${ta("notes.foldin_text."+x.id,"Dickens … because …",3,"Your sentence with the context folded in")}<p class="note">Read it back without the fact. If the point is weaker, the fact is doing its job.</p><div class="row">${T.i<FDL.length-1?`<button type="button" class="btn pri" data-act="fdGo" data-k="${T.i+1}">Next point</button>`:""}${c?goBtn("context","Find another fact","sm"):""}</div></div>`:""}</section>
  ${nextStep([["Sentence upgrade","Make a weak sentence stronger, two steps at a time.",`data-go="write.upgrade"`],["Past questions","Try it on a real question.",`data-go="pastq"`]])}`};
ACT.fdGo=b=>{V.fd={i:+b.dataset.k,pick:""};rerender();window.scrollTo(0,0)};
ACT.fdPick=b=>{const T=fdS(),x=FDL[T.i],ok=x.ways[+b.dataset.k].k==="fold";T.pick=b.dataset.k;if(ok){nbSet("foldin."+x.id,1);save()}const y=scrollY;rerender();scrollTo(0,y)};

/* ---------- First sentences: three openings for each past question ---------- */
const OPN=typeof OPENERS!=="undefined"?OPENERS.filter(x=>PQ(x.pq)):[];
const OP_K={argue:"This one argues",answer:"True, and it stops there",off:"This one tells or drifts"};
WRITE_VIEWS.open=()=>{if(!OPN.length)return `${head("Write","First sentences","")}${empty("Not written yet")}`;
  const T=V.op||(V.op={i:Math.max(0,OPN.findIndex(x=>x.pq===wqid())),pick:""}),x=OPN[T.i],p=PQ(x.pq);
  return `${head("Write","First sentences","Three ways to begin the same answer. A strong first sentence says something that the rest of the essay has to prove. Which one is it?")}
  <div class="row"><label class="qf-f" for="op-q"><span class="lab">Question</span><select id="op-q" data-ch="opQ">${OPN.map((y,k)=>`<option value="${k}"${k===T.i?" selected":""}>${esc(pqName(PQ(y.pq))+": "+pqText(PQ(y.pq),84))}</option>`).join("")}</select></label></div>
  <section class="panel flat">${gtable(gtSlide(x.m,true,"",true),`<div class="fd-f"><h3 class="lh">The question</h3><p>${rich(p.q)}</p></div>
   ${wayCards(x.ways,T.pick,"argue",OP_K,"opPick","Three first sentences")}`)}
   ${T.pick!==""?`<div class="fd-n"><h3 class="lh">Now you</h3><p>Write a first sentence for this question that somebody could disagree with. Yours can be better than all three.</p>${ta("notes.openers_text."+x.pq,"Dickens suggests that …",3,"Your first sentence")}<p class="note">Advice: AQA sets no form for an opening. One or two sentences are enough, and then begin.</p><div class="row">${T.i<OPN.length-1?`<button type="button" class="btn pri" data-act="opGo" data-k="${T.i+1}">Next question</button>`:""}${goBtn("steps.essay."+x.pq,"Plan this question","sm")}</div></div>`:""}</section>
  ${nextStep([["Thesis builder","Put a one-sentence answer together from its parts.",`data-go="write.thesis"`],["Whole essays","See where a strong first sentence can go.",`data-go="essays"`]])}`};
ACT.opPick=b=>{V.op.pick=b.dataset.k;const y=scrollY;rerender();scrollTo(0,y)};
ACT.opGo=b=>{V.op={i:+b.dataset.k,pick:""};rerender();scrollTo(0,0)};CH.opQ=t=>{V.op={i:+t.value,pick:""};keepFocus("op-q")};

/* ---------- Out of the extract: from the printed passage to the rest of the novella ---------- */
const LPS=typeof LEAPS!=="undefined"?LEAPS.filter(x=>PQ(x.pq)):[];
const LP_K={best:"The strongest join",also:"This works too",hard:"Possible, but harder"};
const lpAt=ref=>{const [n,k]=ref.split("."),P=PRT[n]&&PRT[n].parts[k-1];return actLabel(n)+(P?": "+P.t:"")};
WRITE_VIEWS.leap=()=>{if(!LPS.length)return `${head("Write","Out of the extract","")}${empty("Not written yet")}`;
  const T=V.lp||(V.lp={i:Math.max(0,LPS.findIndex(x=>x.pq===wqid())),pick:""}),x=LPS[T.i],p=PQ(x.pq),on=T.pick!=="",order=shuffleStable([0,1,2],pkSeed(x.pq)+5);
  return `${head("Write","Out of the extract","The question asks about the extract and the whole novella. Start from a line you have been given, choose where to go next, and say what joins the two.")}
  <div class="row"><label class="qf-f" for="lp-q"><span class="lab">Question</span><select id="lp-q" data-ch="lpQ">${LPS.map((y,k)=>`<option value="${k}"${k===T.i?" selected":""}>${esc(pqName(PQ(y.pq))+": "+pqText(PQ(y.pq),84))}</option>`).join("")}</select></label></div>
  <section class="panel flat lp"><div class="lp-from">${gtSlide(x.m,true,esc(lpAt(x.m)),true)}<div><p class="lp-pq">${rich(p.q)}</p><h3 class="lh">In the extract</h3><blockquote class="lp-q">“${esc(x.from)}”</blockquote><p>${rich(x.see)}</p></div></div>
   <h3 class="lh lp-ask">Where would you go next?</h3>
   <div class="choices lp-to" role="group" aria-label="Three places to go next">${order.map(k=>{const o=x.to[k];return `<button type="button" class="opt lp-o${on?(o.k==="best"?" right":""):""}${+T.pick===k&&on?" mine":""}" data-act="lpPick" data-k="${k}"${on?" disabled":""}><span class="lp-pic" aria-hidden="true">${slideArt(...o.m.split("."))}</span><span class="lp-t"><small>${esc(lpAt(o.m))}</small><span class="lp-l">“${esc(o.q)}”</span>${on?`<b>${LP_K[o.k]}${+T.pick===k?" (your choice)":""}</b><span>${rich(o.t,{plain:true})}</span>`:""}</span></button>`}).join("")}</div>
   ${on?`<div class="lp-br" role="status"><h3 class="lh">How the two join</h3><p>${rich(x.bridge[0])} <span class="lp-j">${rich(x.bridge[1])}</span> ${rich(x.bridge[2])}</p><p class="note">The underlined words are the join. They say what has changed, or what has stayed the same, between the two moments.</p></div>
   <div class="fd-n"><h3 class="lh">Now you</h3><p>Join the extract to the place you chose, or to one of your own.</p>${ta("notes.leap_text."+x.pq,"In the extract … By Stave … this has …",3,"Your sentence that joins the extract to the rest of the novella")}<p class="note">Advice: AQA sets no ratio of extract to whole text. Going out and coming back several times often reads better than doing one and then the other.</p><div class="row">${T.i<LPS.length-1?`<button type="button" class="btn pri" data-act="lpGo" data-k="${T.i+1}">Next question</button>`:""}<button type="button" class="btn" data-go="read.${x.m.split(".")[0]}.p${x.m.split(".")[1]}">Read this moment</button></div></div>`:""}</section>
  ${nextStep([["Link it","Match lines from different staves.",`data-go="games.link"`],["Extract to essay","Take one extract all the way to an answer.",`data-go="extract"`]])}`};
ACT.lpPick=b=>{V.lp.pick=b.dataset.k;const y=scrollY;rerender();scrollTo(0,y)};
ACT.lpGo=b=>{V.lp={i:+b.dataset.k,pick:""};rerender();scrollTo(0,0)};CH.lpQ=t=>{V.lp={i:+t.value,pick:""};keepFocus("lp-q")};
