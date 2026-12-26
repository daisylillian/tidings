/* ================= WRITE: AO CHECK =================
   #write.check. A list of words cannot tell a good paragraph from a weak one, so the pupil does the judging: one sentence at a time, what does it do? Each job done lights a candle (ART.jobCandle).
   When every sentence has a job there is one thing to do next, and a check of what a page can be sure of: the quotations, very long sentences and capitals.
   Three paragraphs to practise on (AOCHECK.examples), with our own answers. The pupil's paragraph is U.notes.aocheck.text; its jobs are U.notes.aocheck.j {the sentence: [jobs]}. An example's are in memory only. */
const AC_JOBS=[["p","My point","Point","AO1","An idea that answers the question","quill"],["q","Evidence","Evidence","AO1","A quotation, or an exact moment","book"],["e","What the words do","Words","AO2","How a word, an image or the order of events works on us","lens"],
 ["c","Context","Context","AO3","A fact about 1843 that changes the line","workhouse"],["l","Elsewhere in the novella","Elsewhere","AO1","An earlier or a later moment","chain"],["r","Tells the story","","","It says what happens, and nothing more","fiddle"]];
/* what to do next, most useful first: [heading, what to do, a sentence to start from, where to go] */
const AC_NEXT={
 p:["Say what you are arguing","The paragraph has no point of its own yet. Begin with an idea that answers the question.","Dickens presents ___ as ___.",["write.thesis","Thesis builder"]],
 q:["Add a short quotation","Choose two to five words from the novella and fold them into a sentence of your own.","When Scrooge says “___”, he ___.",["quotes","Find a line"]],
 e:["Say what the words do","You have the evidence. Now take one word of it and say what it makes a reader think or feel.","The word “___” suggests ___, because ___.",["write.upgrade","Sentence upgrade"]],
 r:["Cut some of the story","The examiner knows what happens. Turn one of those sentences into evidence for your point, or cross it out.","This matters because ___.",["write.drc","Draft, revise, compare"]],
 l:["Go somewhere else in the novella","The question asks about the whole novella. Find the same idea earlier or later, and say what has changed.","By Stave 5 the same ___ has become ___.",["write.leap","Out of the extract"]],
 c:["Could a fact help here?","Not every paragraph needs one. Add context only if it changes how one of your lines reads.","For readers in 1843, ___ would have sounded ___.",["write.context","Fold in the context"]]};
const AC_EGS=()=>arr(AOC&&AOC.examples);
const acS=()=>V.ac||(V.ac={who:"me",go:false,i:0,jobs:{},ours:false});
const acSplit=t=>String(t||"").replace(/\b(Mrs?|Dr|St)\.\s+/g,"$1.\u0001").split(/(?<=[.!?])\s+|(?<=[.!?][”"])\s+(?=[A-Z])/).map(x=>x.replace(/\u0001/g," ").trim()).filter(Boolean);
const acText=()=>{const s=acS();return s.who==="me"?String(nb("aocheck.text")||""):AC_EGS()[+s.who].text};
const acJobs=()=>{const s=acS(),j=s.who==="me"?nb("aocheck.j"):s.jobs[s.who];return isObj(j)?j:{}};
const acOf=t=>arr(acJobs()[t]).filter(k=>AC_JOBS.some(j=>j[0]===k));
/* the nearest line in the bank to a quotation that is not word for word */
function acNear(q){const w=NORMQ(q).toLowerCase().match(/[a-z’']+/g)||[];if(w.length<3)return "";let best="",at=.59;QB.forEach(x=>{const b=new Set(NORMQ(x.text).toLowerCase().match(/[a-z’']+/g)||[]),n=w.filter(y=>b.has(y)).length/w.length;if(n>at){at=n;best=x.text}});return best}
const acCandle=(lit,i)=>`<svg viewBox="0 0 60 120" aria-hidden="true" focusable="false">${lit?`<circle class="acc-g" cx="30" cy="${24+i%2*10}" r="22"/><path class="acc-f" d="M30 ${6+i%2*10}C38 ${18+i%2*10} 38 ${30+i%2*10} 30 ${34+i%2*10}C22 ${30+i%2*10} 22 ${18+i%2*10} 30 ${6+i%2*10}Z"/>`:""}<path class="acc-k" d="M30 ${34+i%2*10}V${42+i%2*10}"/><path class="acc-w" d="M22 ${42+i%2*10}Q30 ${38+i%2*10} 38 ${42+i%2*10}V98H22Z"/><path class="acc-h" d="M12 98H48L42 112H18Z"/></svg>`;
function acCandles(L){const on=new Set(L.flatMap(acOf));
  return `<ul class="acc" aria-label="What the paragraph does">${AC_JOBS.slice(0,5).map(([k,,t,ao],i)=>`<li class="${on.has(k)?"lit":""}">${acCandle(on.has(k),i)}<b>${t}</b><span class="ao-tag">${ao}</span><span class="sr">${on.has(k)?"lit":"not lit yet"}</span></li>`).join("")}</ul>`}
function acFacts(t,L){const r=aoScan(t),bad=r.quotes.filter(q=>!(bankFind(q)||inText(q))&&wcount(q)>1),good=r.quotes.length-bad.length,out=[];
  if(good)out.push(`${good} quotation${good===1?" is":"s are"} word for word.`);
  bad.forEach(q=>{const n=acNear(q);out.push(`“${esc(q)}” is not in the novella in those words.${n?` Did you mean “${esc(n)}”?`:" Check it against the text."}`)});
  if(!r.quotes.length)out.push("There are no quotation marks in it.");
  if(r.long)out.push(`${r.long} sentence${r.long===1?" is":"s are"} over 40 words. Read ${r.long===1?"it":"them"} aloud: would two sentences be clearer?`);
  if(r.lower)out.push(`${r.lower} sentence${r.lower===1?" starts":"s start"} with a small letter.`);
  return `<div class="ac-facts"><h4 class="lh">What this page can check for you</h4><ul>${out.map(x=>`<li>${x}</li>`).join("")}</ul><p class="note">${r.words} words, ${L.length} sentence${L.length===1?"":"s"}. It cannot tell whether the idea is a good one. You can.</p></div>`}
function acNext(L){const all=L.flatMap(acOf),has=k=>all.includes(k),tell=L.filter(t=>acOf(t).join()==="r").length;
  const k=!has("p")?"p":!has("q")?"q":!has("e")?"e":tell>1||tell&&L.length<4?"r":!has("l")?"l":!has("c")?"c":"";
  if(!k)return `<div class="ac-next"><h4 class="ph3">Every candle is lit.</h4><p>Now read it aloud. Does each sentence follow from the one before, and does the last one answer the question?</p><p class="row">${goBtn("write.carry","Carry it on","pri")}</p></div>`;
  const [h,t,s,g]=AC_NEXT[k];return `<div class="ac-next"><p class="ac-one">One thing to do next</p><h4 class="ph3">${h}</h4><p>${t}</p><p class="ac-stem">${esc(s)}</p><p class="row">${goBtn(g[0],g[1],"sm")}</p></div>`}
WRITE_VIEWS.check=()=>{
  const s=acS(),me=s.who==="me",t=acText(),L=acSplit(t),eg=me?null:AC_EGS()[+s.who],go_=(s.go||!me)&&L.length>0;
  const top=`${head("Write","AO check","Take a paragraph one sentence at a time and say what each one does. A candle is lit for every job.")}
   <p class="row ac-who"><span class="seg" role="group" aria-label="Which paragraph">${segBtns("acWho",s.who,[["me","My paragraph"]].concat(AC_EGS().map((x,i)=>[String(i),x.name])))}</span></p>`;
  if(!go_)return `${top}<div class="ac"><section class="ac-l aocheck"><label class="lab" for="${fid("notes.aocheck.text")}">Your paragraph</label>${ta("notes.aocheck.text","Type or paste a paragraph of your own.",9,"Your paragraph")}<p class="row"><button type="button" class="btn pri" data-act="acGo">Go through it</button></p>${s.short?`<p class="note" role="status">Write a sentence or two first. If you have nothing yet, try one of ours.</p>`:""}</section>
   <section class="ac-r">${acCandles([])}<p class="note">Five jobs that good paragraphs do. One sentence can do two of them, and not every paragraph needs all five.</p></section></div>${nowUse("check")}`;
  const i=Math.min(s.i,L.length-1),c=L[i],mine=acOf(c),done=L.every(x=>acOf(x).length),ours=eg&&s.ours?arr(eg.jobs):null,nm=k=>AC_JOBS.find(j=>j[0]===k)[1].toLowerCase();
  const warn=mine.includes("q")&&!/[“"«]/.test(c)?"There is no quotation in this sentence. That is fine if it names an exact moment.":mine.includes("e")&&!/[“"«]/.test(c+(L[i-1]||""))?"Which words? There is no quotation in this sentence or the one before it.":"";
  return `${top}<div class="ac"><section class="ac-l"><p class="ac-p">${L.map((x,j)=>`<button type="button" class="ac-s${acOf(x).length?" did "+acOf(x).map(k=>"j-"+k).join(" "):""}" data-act="acAt" data-i="${j}" aria-pressed="${j===i}">${esc(x)}</button>`).join(" ")}</p>
   <div class="ac-ask"><h3 class="ph3" id="ac-h" tabindex="-1">Sentence ${i+1} of ${L.length}. What does it do?</h3><div class="ac-j" role="group" aria-label="Jobs">${AC_JOBS.map(([k,h,,ao,d,pic])=>`<button type="button" data-act="acJob" data-k="${k}" aria-pressed="${mine.includes(k)}"><span class="ac-i" aria-hidden="true">${artOf("symbol",pic)}</span><span><b>${h}</b><small>${d}</small></span></button>`).join("")}</div>
   ${warn?`<p class="note" role="status">${warn}</p>`:""}
   ${ours?`<p class="ac-ours" role="status"><b>We said:</b> ${ours[i].map(nm).join(", and ")}. ${esc(arr(eg.why)[i]||"")}</p>`:""}
   <p class="row">${i?`<button type="button" class="btn" data-act="acAt" data-i="${i-1}">Back</button>`:""}${i<L.length-1?`<button type="button" class="btn${mine.length?" pri":""}" data-act="acAt" data-i="${i+1}">Next sentence</button>`:""}${eg&&done&&!s.ours?`<button type="button" class="btn pri" data-act="acOurs">Compare with our answers</button>`:""}${me?`<button type="button" class="btn" data-act="acEdit">Change my paragraph</button>`:""}</p></div></section>
   <section class="ac-r">${acCandles(L)}${done?`<div role="status">${acNext(L)}</div>${acFacts(t,L)}${ours&&eg.say?`<p class="ac-say">${rich(eg.say)}</p>`:""}`:`<p class="note">${L.filter(x=>acOf(x).length).length} of ${L.length} sentences done.</p>`}</section></div>${done&&me?nowUse("check"):""}`};
const acDraw=f=>{const y=scrollY;rerender();scrollTo(0,y);const e=f&&$(f);if(e)e.focus({preventScroll:true})};
ACT.acGo=()=>{const s=acS();s.short=wcount(acText())<8;s.go=!s.short;s.i=0;acDraw(s.go?"#ac-h":"#main .aocheck textarea")};
ACT.acEdit=()=>{acS().go=false;acDraw("#main .aocheck textarea")};
ACT.acWho=b=>{const s=acS();s.who=b.dataset.v;s.i=0;s.ours=false;s.short=false;acDraw(`[data-act="acWho"][data-v="${s.who}"]`)};
ACT.acAt=b=>{acS().i=+b.dataset.i;acDraw("#ac-h")};
ACT.acOurs=()=>{const s=acS();s.ours=true;s.i=0;acDraw("#ac-h")};
/* ‘Tells the story’ is what is left when a sentence does none of the others, so it stands alone */
ACT.acJob=b=>{const s=acS(),L=acSplit(acText()),c=L[Math.min(s.i,L.length-1)],k=b.dataset.k,o=acJobs(),was=acOf(c),now=was.includes(k)?was.filter(x=>x!==k):k==="r"?["r"]:was.filter(x=>x!=="r").concat(k),n={};
  L.forEach(x=>{const v=x===c?now:arr(o[x]);if(v.length)n[x]=v});if(s.who==="me"){nbSet("aocheck.j",n);save()}else s.jobs[s.who]=n;acDraw(`[data-act="acJob"][data-k="${k}"]`)};
/* ---------- the class board: the same paragraphs, one sentence at a time; the class shows one to six fingers ---------- */
const jbS=()=>{const L=AC_EGS();if(!V.clsJb||!L[V.clsJb.x])V.clsJb={x:0,i:0};return V.clsJb};
function jbBoard(){const L=AC_EGS();if(!L.length)return empty("There are no paragraphs yet");const s=jbS(),x=L[s.x],S_=acSplit(x.text),i=Math.min(s.i,S_.length-1),nm=k=>{const n=AC_JOBS.findIndex(j=>j[0]===k);return `${n+1}, ${AC_JOBS[n][1].toLowerCase()}`},last=i===S_.length-1;
  return `<div class="bd-jb"><p class="bd-jb-p">${S_.map((t,j)=>`<span${j===i?' class="now"':""}>${esc(t)}</span>`).join(" ")}</p>
   <p class="board-q">What does the marked sentence do? Show that many fingers.</p><ol class="bd-jb-j">${AC_JOBS.map(([,h,,,d])=>`<li><b>${h}</b><span>${d}</span></li>`).join("")}</ol>
   <dl class="bd-qa"><div><dt>We said</dt><dd>${hold(`${x.jobs[i].map(nm).join("; and ")}. ${esc(x.why[i])}`)}</dd></div>${last?`<div><dt>What should the writer do next?</dt><dd>${hold(rich(x.say,{plain:true}))}</dd></div>`:""}</dl>
   <p class="row">${i?`<button type="button" class="btn" data-act="jbAt" data-i="${i-1}">Back</button>`:""}${last?"":`<button type="button" class="btn pri" data-act="jbAt" data-i="${i+1}">Next sentence</button>`}<button type="button" class="btn" data-act="clsNew" data-k="job">Another paragraph</button></p></div>`}
ACT.jbAt=b=>{jbS().i=+b.dataset.i;const y=scrollY;rerender();scrollTo(0,y);const e=$('#board [data-act="jbAt"].pri')||$('#board [data-act="jbAt"]');if(e)e.focus({preventScroll:true})};
{const _n=ACT.clsNew;ACT.clsNew=b=>{if(b.dataset.k==="job")V.clsJb={x:(jbS().x+1)%AC_EGS().length,i:0};_n(b)}}
if(AC_EGS().length){BOARDS.push(["job","What is it doing?"]);const g=CLS_GROUPS[1][1];g.splice(g.indexOf("model")+1,0,"job");const _b=boardBody;boardBody=function(k){return k==="job"?jbBoard():_b.apply(this,arguments)}}
/* ---------- the same on paper: a tick for each job, and our answers upside down at the foot ---------- */
if(AC_EGS().length)SHEETS.push(["jobs","What does each sentence do?","A paragraph taken apart, and what is missing.",()=>AC_EGS().map((x,i)=>[String(i),x.name]),k=>{const x=AC_EGS()[+k]||AC_EGS()[0],S_=acSplit(x.text);
  return shTop("What does each sentence do?","Tick every job that a sentence does. Some do two. Then say what the writer should do next.")+`<table class="sh-t sh-jb"><thead><tr><th scope="col">The sentence</th>${AC_JOBS.map(j=>`<th scope="col">${j[2]||"Story"}</th>`).join("")}</tr></thead><tbody>${S_.map((t,i)=>`<tr><td>${i+1}. ${esc(t)}</td>${"<td></td>".repeat(6)}</tr>`).join("")}</tbody></table>
   <section><h3>What is missing, or what is there too much of?</h3>${shLines(2)}</section><section><h3>Write the paragraph again, better.</h3>${shLines(8)}</section><p class="sh-up">Ours: ${x.jobs.map((j,i)=>`${i+1}. ${j.map(q=>AC_JOBS.find(a=>a[0]===q)[1].toLowerCase()).join(" and ")}`).join("; ")}. ${rich(x.say,{plain:true})}</p>`}]);
