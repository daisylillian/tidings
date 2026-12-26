/* ================= A PARAGRAPH IN SLIPS =================
   #write.slips   One paragraph, cut up (SLIPS, src/content/slips.js), in four short tasks: put it in order, name each sentence's job, colour it in
   by objective, then colour in a paragraph of your own. What is finished is kept under U.notes.slips.<id> {order, jobs, aos, mine}, and the pupil's
   own paragraph under U.notes.slips_text.<id>. The rest is held for the visit in V.sl. */
const SLP=typeof SLIPS!=="undefined"?SLIPS:[],SLJ=typeof SLIP_JOBS!=="undefined"?SLIP_JOBS:[];
const SL_ST=[["order","Put it in order"],["jobs","Name the jobs"],["aos","Colour it in"],["mine","Your own"]],SL_LV={plain:"Clear",fuller:"Fuller",stretch:"Stretch"};
WRITE_CARDS.push(["slips","A paragraph in slips","A good paragraph, cut into sentences. Put it back together and see what each one is for.",()=>SLP.length>0]);
WRITE_GROUPS[1][2].splice(1,0,"slips");
const slDone=(id,k)=>!!(nb("slips."+id)||{})[k];
const slTick=(id,k)=>{nbSet("slips."+id+"."+k,k==="mine"?nb("slips."+id+".mine")||[]:1);save()};
const slNew=(i,st)=>{const n=SLP[i].s.length;return {i,st:st||"order",put:Array(n).fill(null),pin:Array(n).fill(false),say:"",j:0,miss:"",pen:"1",ink:Array(n).fill(""),seen:false}};
const slNow=()=>V.sl||(V.sl=slNew(Math.max(0,SLP.findIndex(x=>!slDone(x.id,"aos")))));
const slSents=t=>String(t||"").replace(/\s+/g," ").trim().split(/(?<!\b(?:Mr|Mrs|Dr|St)\.)(?<=[.!?]["”’]?)\s+(?=["“‘A-Z])/).map(x=>x.trim()).filter(Boolean);
const AO_IN={1:"your answer and your evidence",2:"what words and methods do",3:"the world the novella was written in"};
const slPens=T=>`<div class="sl-pens" role="group" aria-label="Choose a pen">${["1","2","3"].map(k=>`<button type="button" class="sl-pen p${k}" data-act="slPen" data-k="${k}" aria-pressed="${T.pen===k}"><b>AO${k}</b> <span>${AO_IN[k]}</span></button>`).join("")}</div>`;
const slHead=x=>`<div class="lp-from sl-top">${gtSlide(x.m,true,"",true)}<div><p class="lp-pq">The question</p><p class="lp-q">${esc(x.q)}</p></div></div>`;
const SL_VIEW={
 order(x,T){const loose=shuffleStable(x.s.map((_,k)=>k),pkSeed(x.id)+3).filter(k=>!T.put.includes(k)),full=!loose.length,won=T.pin.every(Boolean);
  return `<p class="sl-do">${won?"That is the paragraph. Read it through once, aloud if you can.":"Tap the slips in the order you would write them. Tap one on the page to take it off again."}</p>
  <div class="sl-two${won?" won":""}">${won?"":`<ul class="sl-loose" aria-label="Loose slips">${loose.map(k=>`<li><button type="button" class="sl-s" data-act="slPut" data-k="${k}">${esc(x.s[k].t)}</button></li>`).join("")||`<li class="note">All five are on the page.</li>`}</ul>`}
   <ol class="sl-page" aria-label="Your paragraph">${T.put.map((k,i)=>`<li${T.pin[i]?` class="pin"`:""}>${k==null?`<span class="sl-gap"></span>`:T.pin[i]?`<span class="sl-s">${esc(x.s[k].t)}</span> `:`<button type="button" class="sl-s" data-act="slBack" data-k="${i}">${esc(x.s[k].t)}</button>`}</li>`).join("")}</ol></div>
  <div role="status">${T.say?`<p class="gfb sl-say">${T.say}</p>`:""}</div>
  <div class="row">${won?`<button type="button" class="btn pri" data-act="slSt" data-k="jobs">Next: what does each sentence do?</button>`:full?`<button type="button" class="btn pri" data-act="slCheck">Check the order</button>`:""}</div>`},
 jobs(x,T){const n=x.s.length,end=T.j>=n;
  return `<p class="sl-do">${end?"Five sentences, and each one has its own work to do.":"What is the marked sentence doing?"}</p>
  <ol class="sl-page sl-jobs" aria-label="The paragraph">${x.s.map((s,i)=>`<li class="${i===T.j?"now":i<T.j?"done":""}"${i===T.j?' aria-current="true"':""}><span class="sl-s">${esc(s.t)}</span>${i<T.j?`<b class="sl-j">${esc(SLJ.find(j=>j[0]===s.job)[1])}</b>`:""}</li>`).join("")}</ol>
  <div role="status">${T.miss?`<p class="gfb sl-say">Not that one. ${esc(SLJ.find(j=>j[0]===T.miss)[2].replace(/^It /,"That kind of sentence "))} Look again at this one.</p>`:""}</div>
  ${end?`<div class="row"><button type="button" class="btn pri" data-act="slSt" data-k="aos">Next: colour it in</button></div>`:`<div class="choices sl-ch" role="group" aria-label="Its job">${SLJ.map(j=>`<button type="button" class="opt" data-act="slJob" data-k="${j[0]}"${T.miss===j[0]?" disabled":""}><b>${esc(j[1])}</b> <small>${esc(j[2])}</small></button>`).join("")}</div>`}`},
 aos(x,T){const all=T.ink.every(Boolean),ok=(s,k)=>s.ao===k||s.or===k;
  return `<p class="sl-do">Choose a pen, then tap each sentence that is mostly doing that. Many sentences do a little of everything, so choose the main thing.</p>${slPens(T)}
  <ol class="sl-page sl-ink" aria-label="The paragraph">${x.s.map((s,i)=>{const k=T.ink[i],r=T.seen&&k;return `<li class="${k?"p"+k:""}${r?ok(s,k)?" yes":" no":""}"><button type="button" class="sl-s" data-act="slInk" data-k="${i}"><span>${esc(s.t)}</span>${k?` <b class="sl-ao">AO${k}</b>`:""}</button>${r?`<p class="note">${ok(s,k)?"":`<b>AO${s.ao}.</b> `}${esc(s.why)}</p>`:""}</li>`}).join("")}</ol>
  <div class="row">${T.seen?`<button type="button" class="btn pri" data-act="slSt" data-k="mine">Now colour in your own</button>`:`<button type="button" class="btn pri" data-act="slInkCheck"${all?"":" disabled"}>Check the colours</button>`}</div>
  ${T.seen?`<p class="note">The three objectives are AQA’s. Which one a sentence mostly serves is a judgement, and an examiner reads the whole answer, not one sentence at a time.</p>`:""}`},
 mine(x,T){const path="notes.slips_text."+x.id,S=slSents(nb("slips_text."+x.id)),ink=arr(nb("slips."+x.id+".mine")),cut=T.cut&&S.length>0,all=cut&&S.every((_,i)=>ink[i]),n=k=>S.filter((_,i)=>ink[i]===k).length,none=["1","2","3"].filter(k=>!n(k));
  return `<p class="sl-do">${esc(x.next)}</p><p class="note">Write one paragraph. Give an answer, a short quotation, a close look at one word, and one other thing. Then cut it up and colour it in.</p>
  ${cut?`${slPens(T)}<ol class="sl-page sl-ink" aria-label="Your paragraph">${S.map((s,i)=>`<li class="${ink[i]?"p"+ink[i]:""}"><button type="button" class="sl-s" data-act="slMine" data-k="${i}"><span>${esc(s)}</span>${ink[i]?` <b class="sl-ao">AO${ink[i]}</b>`:""}</button></li>`).join("")}</ol>
   <div role="status">${all?`<p class="gfb sl-say">${S.length} sentence${S.length===1?"":"s"}: ${["1","2","3"].map(k=>`AO${k}, ${n(k)}`).join("; ")}. ${none.length?`Nothing is coloured for AO${none.join(" or AO")}. ${none.includes("2")?"Choose one word from your quotation and say what it suggests.":none.includes("3")?"That can be fine in one paragraph. If you add some, make it explain a line and do not leave it on its own.":"Say plainly what you think, and give a line that shows it."}`:"All three are here. Now check that each sentence follows from the one before."}</p>`:""}</div>
   <div class="row"><button type="button" class="btn" data-act="slCut" data-v="">Change the writing</button><button type="button" class="btn" data-act="copy" data-t="${esc(nb("slips_text."+x.id))}">Copy it</button>${goBtn("write.check","Scan it for more","sm")}</div>`
  :`${ta(path,"Dickens presents …",7,"Your paragraph")}<div class="row"><button type="button" class="btn pri" data-act="slCut" data-v="1">Cut it into sentences</button></div>`}`}};
WRITE_VIEWS.slips=()=>{if(!SLP.length)return `${head("Write","A paragraph in slips","")}${empty("Not written yet")}`;
  const T=slNow(),x=SLP[T.i];if(!frAllowed(+x.m[0])&&frLocked)return `${head("Write","A paragraph in slips","")}${frLocked(+x.m[0])}`;
  return `${head("Write","A paragraph in slips","A good paragraph has been cut into its sentences. Put it back together, then see what each sentence is for.")}
  <div class="sl-pick" role="group" aria-label="Choose a paragraph">${SLP.map((y,i)=>frAllowed(+y.m[0])?`<button type="button" class="tog" data-act="slPick" data-k="${i}" aria-pressed="${i===T.i}">${i+1}. ${SL_LV[y.lvl]}${slDone(y.id,"aos")?" ✓":""}</button>`:"").join("")}</div>
  <section class="panel flat sl" data-print="slips">${slHead(x)}
   <div class="sl-steps" role="group" aria-label="Four tasks">${SL_ST.map(([k,t],i)=>`<button type="button" class="sl-step" data-act="slSt" data-k="${k}"${T.st===k?' aria-current="step"':""}><i aria-hidden="true">${i+1}</i>${t}${slDone(x.id,k)&&(k!=="mine"||wcount(nb("slips_text."+x.id)))?`<span class="sl-tk"> ✓</span>`:""}</button>`).join("")}</div>
   ${SL_VIEW[T.st](x,T)}</section>
  ${T.st==="mine"&&T.cut?nextStep([T.i<SLP.length-1?["The next paragraph",SL_LV[SLP[T.i+1].lvl]+": "+SLP[T.i+1].q,`data-act="slPick" data-k="${T.i+1}"`]:["Draft, revise, compare","Take your paragraph further.",`data-go="write.drc"`],["Lose the frame","One move, with less help each time.",`data-go="write.fade"`]]):""}`};
/* redraw in place, and put the reader back where they were working */
const slDraw=sel=>{const y=scrollY;rerender();scrollTo(0,y);const e=sel&&$(sel);if(e)e.focus({preventScroll:true})};
ACT.slPick=b=>{V.sl=slNew(+b.dataset.k);rerender();scrollTo(0,0)};
ACT.slSt=b=>{const T=slNow(),k=b.dataset.k;V.sl=Object.assign(slNew(T.i,k),{cut:k==="mine"&&arr(nb("slips."+SLP[T.i].id+".mine")).length>0});slDraw(".sl-do+* button,.sl textarea")};
ACT.slPut=b=>{const T=slNow(),i=T.put.indexOf(null);if(i<0)return;T.put[i]=+b.dataset.k;T.say="";slDraw(T.put.includes(null)?".sl-loose button":'[data-act="slCheck"]')};
ACT.slBack=b=>{const T=slNow();T.put[+b.dataset.k]=null;T.say="";slDraw(".sl-loose button")};
ACT.slCheck=()=>{const T=slNow(),x=SLP[T.i],bad=T.put.map((k,i)=>k===i?-1:i).filter(i=>i>=0),ORD=["first","second","third","fourth","fifth","sixth"];
  T.pin=T.put.map((k,i)=>k===i);
  if(!bad.length){slTick(x.id,"order");T.say="";slDraw('[data-act="slSt"].btn');return}
  const at=bad[0],ok=T.pin.filter(Boolean).length;T.put=T.put.map((k,i)=>T.pin[i]?k:null);
  T.say=`<b>${ok?ok+(ok===1?" is":" are")+" in the right place, and pinned.":"None is in its place yet."}</b> A clue for the ${ORD[at]} slip: ${esc(x.s[at].clue)}`;slDraw(".sl-loose button")};
ACT.slJob=b=>{const T=slNow(),x=SLP[T.i],k=b.dataset.k;if(x.s[T.j].job===k){T.j++;T.miss="";if(T.j>=x.s.length)slTick(x.id,"jobs")}else T.miss=k;slDraw(T.j>=x.s.length?'.sl .btn.pri':".sl-ch .opt:not([disabled])")};
ACT.slPen=b=>{slNow().pen=b.dataset.k;slDraw(`.sl-pen[data-k="${b.dataset.k}"]`)};
ACT.slInk=b=>{const T=slNow(),i=+b.dataset.k;T.seen=false;T.ink[i]=T.ink[i]===T.pen?"":T.pen;slDraw(`[data-act="slInk"][data-k="${i}"]`)};
ACT.slInkCheck=()=>{const T=slNow();T.seen=true;slTick(SLP[T.i].id,"aos");slDraw('.sl .btn.pri')};
ACT.slCut=b=>{const T=slNow(),x=SLP[T.i],t=nb("slips_text."+x.id)||"";if(b.dataset.v&&wcount(t)<12){toast("Write a few sentences first.");return}
  T.cut=!!b.dataset.v;if(T.cut){const S=slSents(t),old=arr(nb("slips."+x.id+".mine"));nbSet("slips."+x.id+".mine",S.map((_,i)=>old[i]||""));save()}slDraw(T.cut?".sl-ink button":".sl textarea")};
ACT.slMine=b=>{const T=slNow(),x=SLP[T.i],i=+b.dataset.k,m=arr(nb("slips."+x.id+".mine")).slice();m[i]=m[i]===T.pen?"":T.pen;nbSet("slips."+x.id+".mine",m);save();slDraw(`[data-act="slMine"][data-k="${i}"]`)};
