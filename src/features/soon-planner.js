/* ================= I HAVE A TEST SOON · REVISION PLANNER =================
   soon: SOON {intro, plans[{id,title,tag,steps[{k,m,n,t,say}]}], sixSentences[], doNow[{q,a}], five[quote ids], checklist[], panic[]}.
   Ticks and the done-today mark live in U.notes.soon; the planner's ticks in U.notes.rp. */
const hold=html=>`<span class="cover force" role="button" tabindex="0" data-act="uncover" aria-label="Tap to show the answer"><span class="cover-in">${html}</span></span>`;
const qa=(x,qk,ak)=>typeof x==="string"?{q:x,a:""}:{q:pick(x,qk,"q","prompt","p","ask")||"",a:pick(x,ak,"a","answer","model")||""};
const soonWk=()=>{const w=nb("soon");return isObj(w)?w:{}};
/* one job on each page (#soon.<route>.<job>), with the work inside it, so that nothing has to be found. What the pupil answers inside a job (which
   ones they knew) is kept in V.sn until the page is closed; what they write is kept in U.notes.snr, by question. */
const SN_PLANS=arr((SOONC||{}).plans);
const snSt=id=>V.sn&&V.sn.id===id?V.sn:(V.sn={id,seed:Math.floor(Date.now()/6e4),d:{},done:{}});
/* a pile of cards: the front, the back, then Knew it or Not yet; the ones not known are shown again at the end of the job */
function snPile(st,key,items,front,back,one){const D=st.d[key]||(st.d[key]={i:0,open:false,no:[]}),n=D.of=items.length;
  if(D.i>=n)return `<p class="sn-big">${n-D.no.length} of ${n}.${D.no.length?"":" All of them."}</p>${D.no.length?`<h4 class="lh">Say these once more</h4><ul class="sn-no">${D.no.map(i=>`<li>${front(items[i])}${back(items[i])}</li>`).join("")}</ul>`:""}`;
  return `<div class="sn-card"><p class="note">${one} ${D.i+1} of ${n}</p><div class="sn-f">${front(items[D.i])}</div>${D.open?`<div class="sn-a" role="status">${back(items[D.i])}</div><div class="row"><button type="button" class="btn pri" id="sn-y" data-act="snMark" data-key="${key}" data-ok="1" data-next>I knew it</button><button type="button" class="btn" data-act="snMark" data-key="${key}">Not yet</button></div>`:`<div class="row"><button type="button" class="btn pri" id="sn-s" data-act="snShow" data-key="${key}" data-next>Show me</button></div>`}</div>`}
const snPart=t=>{const w=String(t).split(" ");return [w.slice(0,5).join(" "),w.slice(5).join(" ")]};
const snPQ=(st,key)=>{const used=Object.entries(st.d).filter(([k])=>k!=="q"+key&&k[0]==="q").map(([,v])=>v),L=PQL.filter(q=>!used.includes(q.id));return PQ(st.d["q"+key]||(st.d["q"+key]=(shuffleStable(L,st.seed+(+key||0))[0]||PQL[0]).id))};
const snLines=(n,st,at)=>shuffleStable(QB.filter(q=>q.ex&&!q.sd),st.seed+at).slice(0,n);
const snQ=p=>`<blockquote class="pq-focus"><p class="pq-q">${rich(p.q)}</p></blockquote>`;
const SN={
 six:(j,st,i)=>snPile(st,"j"+i,arr(SOONC.sixSentences),t=>`<p class="sn-line">${esc(snPart(t)[0])} …</p>`,t=>`<p>${rich(t)}</p>`,"Part"),
 ask:(j,st,i)=>snPile(st,"j"+i,shuffleStable(arr(SOONC.doNow).concat((typeof LISTEN!=="undefined"?LISTEN:[]).filter(x=>frAllowed(x.s))),st.seed).slice(0,j.n||5),x=>`<p class="sn-line">${rich(x.q)}</p>`,x=>`<p>${rich(x.a)}</p>`,"Question"),
 who:(j,st,i)=>snPile(st,"j"+i,snLines(j.n||6,st,i),q=>`<p class="sn-line">“${esc(q.text)}”</p>`,q=>`<p><b>${esc(whoName(q.who,q))}, ${esc(actLabel(q.act))}.</b> ${rich(q.ex.says||"")}</p>`,"Line"),
 five:(j,st,i)=>snPile(st,"j"+i,shuffleStable(arr(SOONC.five).filter(q=>QUOTE(q)),st.seed+i).slice(0,j.n||3).map(QUOTE),q=>`<p class="sn-line">“${esc(q.text)}”</p><p class="note">${esc(whoName(q.who,q))}, ${esc(actLabel(q.act))}</p>`,q=>`<p>${rich(q.ex.says||"")}</p>`,"Line"),
 look:(j,st,i)=>snPile(st,"j"+i,snLines(j.n||2,st,i),q=>`<p class="sn-line">“${esc(q.text)}”</p><p class="note">${esc(whoName(q.who,q))}, ${esc(actLabel(q.act))}</p><ol class="sn-l">${LENSES.slice(0,3).map(l=>`<li><b>${esc(l[1])}.</b> ${esc(lensAsk(q,l[0]))}</li>`).join("")}</ol>`,q=>`<p>${rich(q.ex.says||"")}</p><p>${rich(q.ex.does||q.ex.how||"")}</p>`,"Line"),
 pq:(j,st,i)=>{const p=snPQ(st,i),o=(typeof OPENERS!=="undefined"?OPENERS:[]).find(x=>x.pq===p.id),w=o&&o.ways.find(x=>x.k==="argue");return `${snQ(p)}${ta("notes.snr.ans."+p.id,"Dickens …",3,"Your answer in one sentence")}<p class="row"><button type="button" class="btn sm" data-act="snOther" data-key="${i}">A different question</button></p>${w?`<details class="fold"><summary>One way to say it</summary><div class="fold-body"><p>${rich(w.t)}</p><p class="note">${rich(w.why)}</p></div></details>`:""}`},
 plan:(j,st,i)=>{const p=snPQ(st,i);return `${snQ(p)}<div class="sn-plan">${[["a","My answer","Dickens suggests that …"],["b","In the extract","A few words, and what they show"],["c","Another stave","A moment before the extract, or after it"],["d","And another","Choose one that changes your answer a little"]].map(([k,h,ph])=>`<div><h4 class="lh">${h}</h4>${ta("notes.snr.plan."+p.id+"_"+k,ph,2,h)}</div>`).join("")}</div><p class="row"><button type="button" class="btn sm" data-act="snOther" data-key="${i}">A different question</button></p>`},
 write:(j,st,i)=>{const p=PQ(st.d["q"+(i-1)])||snPQ(st,i),pl=k=>nb("snr.plan."+p.id+"_"+k);return `${snQ(p)}${["a","b","c","d"].some(pl)?`<details class="fold" open><summary>Your plan</summary><div class="fold-body"><ul class="list">${["a","b","c","d"].map(pl).filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></details>`:""}${ta("notes.snr.para."+p.id,"Start with the point. Then a few words from the novella.",9,"Your paragraph")}`},
 model:(j,st)=>{const ms=MOD.filter(m=>!isEssay(m)&&m.text),m=ms[st.seed%Math.max(1,ms.length)];if(!m)return "";const A=annotate(m.text,m.ao),pq=PQ(m.qid);return `${pq?snQ(pq):""}<article class="model"><p class="model-text">${A.html}</p>${A.notes}${m.lift?`<p class="lift"><b>What would lift it:</b> ${rich(m.lift)}</p>`:""}</article><p class="note">Written for this guide, not marked by AQA.</p>`},
 check:()=>snTicks(),
 calm:()=>`<ol class="sn-l sn-calm">${arr(SOONC.panic).map(x=>`<li>${rich(x)}</li>`).join("")}</ol>`};
const snTicks=()=>{const wk=soonWk(),ck=isObj(wk.ck)?wk.ck:{};return `<ul class="tasks soon-ck">${arr(SOONC.checklist).map((t,i)=>`<li><label><input type="checkbox" data-ch="soonTick" data-i="${i}"${ck[i]?" checked":""}> <span>${rich(t)}</span></label></li>`).join("")}</ul>`};
const snMins=p=>p.steps.reduce((a,x)=>a+x.m,0);
const snPic=(n,done,o)=>typeof ART!=="undefined"&&ART.belfry?ART.belfry(n,done,o):"";
VIEWS.soon=(a,b)=>{const P=SN_PLANS.find(p=>p.id===a),S_=SOONC||{};
  if(!P){const six=arr(S_.sixSentences),five=arr(S_.five).filter(q=>QUOTE(q)),wk=soonWk();
   return `${head("When time is short","I have a test soon",S_.intro||"")}
   <div class="sn-g">${SN_PLANS.map(p=>`<button type="button" class="sn-go" data-go="soon.${p.id}.1"><span class="sn-m" aria-hidden="true">${snFace(snMins(p))}</span><span><b>${esc(p.title)}</b><i>${esc(p.tag)}</i><span>${p.steps.map(x=>esc(x.t)).join(". ")}.</span></span></button>`).join("")}</div>
   ${wk.n?`<p class="note">You have finished ${wk.n} ${wk.n===1?"session":"sessions"} here.</p>`:""}
   ${panel("six","The novella in six sentences",six.length?spoilGate(`${sixList(six)}<p class="row">${goBtn("recap","One stave in two minutes","sm")}</p>`,"This gives away the whole story. Open it when you have read it."):"")}
   ${panel("five","Five lines to keep",five.length?qcards(five):"")}
   ${panel("checklist","Before you go in",arr(S_.checklist).length?`<p class="note">Tick what is true.</p>${snTicks()}`:"")}
   ${panel("panic","If you panic",arr(S_.panic).length?plist(S_.panic):"")}
   ${nextStep([["Make a plan","More than a week to go? Share the jobs out.",`data-go="planner"`],["Review today","The questions you are due to see again.",`data-go="games.review"`]])}`}
  const st=snSt(P.id),n=P.steps.length,total=snMins(P),at=b==="done"?n:Math.max(0,Math.min(n-1,(+b||1)-1)),nd=Object.keys(st.done).length,j=P.steps[at];
  const pic=`<aside class="sn-side"><div class="sn-pic" id="sn-pic" data-m="${total}" data-id="soon-${P.id}">${snPic(n,b==="done"?n:nd,{at:b==="done"?-1:at,now:V.snRing})}</div>${b==="done"?"":clockHTML("soon-"+P.id,total)}<ol class="sn-steps">${P.steps.map((x,i)=>`<li class="${st.done[i]?"done":""}"><button type="button" class="link" data-go="soon.${P.id}.${i+1}"${i===at?' aria-current="step"':""}>${esc(x.t)}</button> <span class="note">${x.m} min</span></li>`).join("")}</ol></aside>`;
  if(b==="done"){const no=[];Object.entries(st.d).forEach(([k,v])=>{if(isObj(v)&&arr(v.no).length)no.push(v.no.length)});const m=no.reduce((x,y)=>x+y,0);
   return `${head("Test soon",P.title+": done.",P.id==="night"?"Now stop, and go to bed. Sleep helps you to keep what you have just learned.":P.id==="morning"?"You are ready. Read the question twice before you write.":"Every bell has rung.")}
   <div class="sn">${pic}<section class="sn-w"><p class="sn-big">${m?`You said not yet to ${m} ${m===1?"thing":"things"}. Look at ${m===1?"it":"those"} first next time.`:"You knew everything you were asked."}</p><p>${P.id==="ten"?"Another ten minutes tomorrow will do more for you than an hour today.":P.id==="thirty"?"What you wrote is in My notebook, ready to copy.":P.id==="night"?"Your two plans are in My notebook if you want them in the morning.":"You know this story. You have told it again this morning."}</p>
    <div class="row">${P.id==="morning"||P.id==="night"?goBtn("home","Title page","pri"):goBtn("games.review","Review today","pri")}${goBtn("soon","Test soon")}${goBtn("book","My notebook")}</div></section></div>`}
  const work=(SN[j.k]||(()=>""))(j,st,at),D=st.d["j"+at],mid=D&&D.i<(D.of||0);
  return `${head("Test soon",P.title+".",P.tag+". About "+total+" minutes in all.")}
  <div class="sn">${pic}<section class="sn-w" aria-labelledby="sn-h"><p class="note">Job ${at+1} of ${n}, about ${j.m} minutes</p><h3 class="h3" id="sn-h">${esc(j.t)}</h3><p class="sn-say">${rich(j.say)}</p>${spoilGate(work,"This session goes through the whole story. Open it when you have read to the end.")}
   <div class="row sn-n">${at?`<button type="button" class="btn" data-go="soon.${P.id}.${at}">Back</button>`:""}<button type="button" class="btn${mid?"":" pri"}" id="sn-next" data-act="snDone" data-i="${at}">${at===n-1?"Done. Ring the last bell":"Done. Next: "+esc(P.steps[at+1].t.replace(/^./,c=>c.toLowerCase()))}</button></div></section></div>`};
/* a small clock face with its minutes shaded, for the four routes */
const snFace=m=>{const a=Math.min(m,59.9)/60*2*Math.PI,x=30+22*Math.sin(a),y=30-22*Math.cos(a);return `<svg viewBox="0 0 60 60" focusable="false"><circle cx="30" cy="30" r="27" class="sn-c1"/><path d="M30 30V8A22 22 0 ${m>30?1:0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z" class="sn-c2"/>${Array.from({length:12},(_,i)=>`<path d="M30 5.500V9" transform="rotate(${i*30} 30 30)" class="sn-c3"/>`).join("")}<path d="M30 30L${x.toFixed(1)} ${y.toFixed(1)}M30 30V13" class="sn-c4"/><circle cx="30" cy="30" r="2.400" class="sn-c5"/></svg>`};
/* the hand of the church clock goes round once in the time the route takes */
const snHand=()=>{const e=document.getElementById("sn-pic");if(!e)return;const run=T&&T.id===e.dataset.id?1-T.left/(+e.dataset.m*60):0;e.style.setProperty("--turn",(run*360).toFixed(1)+"deg")};
AFTER.soon=()=>{snHand();V.snRing=null};setInterval(()=>{if(ROUTE.v==="soon"&&T&&T.running)snHand()},1000);
const snRe=id=>{const y=scrollY;rerender();scrollTo(0,y);const e=id&&document.getElementById(id);if(e)e.focus({preventScroll:true})};
ACT.snShow=b=>{V.sn.d[b.dataset.key].open=true;snRe("sn-y")};
ACT.snMark=b=>{const D=V.sn.d[b.dataset.key];if(!b.dataset.ok)D.no.push(D.i);D.i++;D.open=false;snRe(document.getElementById("sn-s")?"sn-s":"");const e=document.getElementById("sn-s")||document.getElementById("sn-next");if(e)e.focus({preventScroll:true})};
ACT.snOther=b=>{const k="q"+b.dataset.key,now=V.sn.d[k],i=PQL.findIndex(q=>q.id===now);V.sn.d[k]=PQL[(i+1)%PQL.length].id;snRe()};
ACT.snDone=b=>{const st=V.sn,P=SN_PLANS.find(p=>p.id===st.id),i=+b.dataset.i;st.done[i]=1;V.snRing=i;
  if(i===P.steps.length-1){const w=soonWk();w.last=new Date().toDateString();w.n=(w.n||0)+1;nbSet("soon",w);save();if(T&&T.id==="soon-"+P.id)T=null;go("soon."+P.id+".done")}else go("soon."+P.id+"."+(i+2))};
CH.soonTick=t=>{const w=soonWk();w.ck=isObj(w.ck)?w.ck:{};if(t.checked)w.ck[t.dataset.i]=true;else delete w.ck[t.dataset.i];nbSet("soon",w);save()};
/* ---------- planner ---------- */
/* A job: t what to do, s the short name for the calendar, go its page, pic a small picture, m the minutes, pr how much it matters when time is
   short (1 most). was: the ids of older jobs it replaces, so that ticks made before still count.
   Each kind of job is spread over its own part of the plan: the story first, characters and themes mixed through it, more exam practice towards the end. */
const RP_KINDS=[["story","The story",0,.5],["people","Characters",.04,.72],["themes","Themes",.12,.86],["lines","Quotations",.2,.94],["exam","The exam",.25,1]];
function rpTasks(first){const J=(id,t,s,go,pic,m,pr,was)=>({id,t,s,go,pic,m:m||10,pr:pr||2,was}),sy=k=>artOf("symbol",k),P=(ids,s,t,pr)=>{const l=ids.map(PERSON).filter(Boolean);return l.length?[J(l.length>1?"pp."+ids.join("-"):"p."+ids[0],t||"Know "+l.map(p=>p.name).join(" and ")+": one line, one reading",s||l[0].name,"person."+l[0].id,faceArt(l[0].id),10,pr,l.length>1?l.map(p=>"p."+p.id):null)]:[]};
  const G={
  story:ACTL.map(a=>J("act."+a.n,"Read "+actLabel(a.n)+" and keep two lines",actLabel(a.n),"act."+a.n,(ART.initial&&ART.initial(a.n,String(a.n)))||sy("book"),10,1.6)).concat([J("recap","The story in two minutes, one stave after another","The whole story","recap",sy("lantern"),10,1)],CTX.length?[J("ctx","Context: three cards, and a line each one explains","Context","context",sy("workhouse"),10,2)]:[],TXT.length?[J("read","Read one stave straight through, and notice the lines you know","Read a stave","read",sy("candle"),25,3)]:[]),
  people:[].concat(P(["scrooge"],"Scrooge","",1.1),P(["marley"],"Marley"),P(["bob","mrsc"],"Bob and Mrs Cratchit","",1.2),P(["fred"]),P(["tim"],"","",1.3),P(["past"],"Christmas Past"),P(["present"],"Christmas Present"),P(["future"],"Yet to Come"),P(["fan","belle"],"Fan and Belle"),P(["fezziwig"],"Fezziwig"),P(["children"],"","",1.2),P(["collectors","joe"],"The collectors, and old Joe","",3)),
  themes:IDL.map((x,i)=>J("i."+x.id,"The theme of "+midTheme(x.name)+": three moments",x.name,"idea."+x.id,artOf("idea",x.id),10,i<4?1.3:2)),
  lines:[J("eight","Eight lines that suit most questions: cover them and say them","Eight lines","games.eight",sy("tree"),10,1),J("g.who","Play Who said it?","Who said it?","games.who",sy("ghost"),10,3),J("heart","Learn one line by heart","One by heart","games.heart",sy("flame"),10,2),J("g.order","Order the story, both ways","Order the story","games.order",sy("watch"),10,2)].concat(INT_L.length?[J("g.int","Interrogation: answer, then compare with the model","Interrogation","games.interrogate",sy("quill"),10,3)]:[]),
  exam:(PQL.length?[J("decode","Take a past question apart","Take a question apart","decode",sy("envelope"),10,1),J("plan1","Plan a full question in Step by step","Plan a question","steps",sy("stairs"),15,1)]:[]).concat(MOD.length?[J("models","Read the same question at grades 5, 7 and 9","Three models","models",sy("wreath"),10,2)]:[],
   [J("para","Write one paragraph, then mark it with the AO check","Write a paragraph","write.check",sy("quill"),20,1.1),J("xtr","Pick three quotations from an extract and link them to other staves","Work on an extract","extract",sy("lens"),15,1.1),J("essay","Read a whole essay, and say what each paragraph does","A whole essay","essays",sy("journal"),15,2),J("timed","Write a full answer in fifty minutes","The full 50 minutes","write.timed",sy("lamp"),50,2),J("plan2","Plan a question on a theme you have been avoiding","Plan another","write.plan",sy("paper"),15,2)])};
  return RP_KINDS.flatMap(([k,,from,to])=>{const l=G[k],a=k===first?0:from,b=k===first?.4:to;return l.map((t,i)=>[a+(i+.5)/l.length*(b-a),Object.assign(t,{k})])}).sort((x,y)=>x[0]-y[0]).map(x=>x[1])}
const rpDone=(d,t)=>!!d[t.id]||!!(t.was&&t.was.every(id=>d[id]));
const rpState=()=>{const r=nb("rp");return r&&typeof r==="object"?r:{}};
const isoDay=d=>{const p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())};
/* The plan is worked out again each time from what is left, so a missed day needs no catching up: its jobs are shared among the days still to come.
   Today's list is settled once (r.day), so that ticking a job does not bring another. r.off: days of the week with no revision. */
function rpShare(st,today,left){const done=st.done||{},off=arr(st.off),all=rpTasks(st.first),by=id=>all.find(t=>t.id===id),days=[];
  for(let d=0;d<left;d++){const dt=new Date(today.getFullYear(),today.getMonth(),today.getDate()+d);days.push({dt,iso:isoDay(dt),off:off.includes(dt.getDay()),jobs:[]})}
  let undone=all.filter(t=>!rpDone(done,t));const open=days.filter(x=>!x.off),t0=days[0],cap=Math.max(1,open.length)*3;
  /* a few days left: the jobs that matter most, three a day, and nothing over twenty minutes long */
  const cut=undone.length>cap;if(cut){const keep=new Set(undone.filter(t=>open.length>3||t.m<=20).sort((a,b)=>a.pr-b.pr).slice(0,cap));undone=undone.filter(t=>keep.has(t))}
  if(t0&&!t0.off){const key=t0.iso+"|"+st.date+"|"+off.join("")+(st.first?"|"+st.first:"");if(!isObj(st.day)||st.day.k!==key){st.day={k:key,ids:undone.slice(0,Math.ceil(undone.length/Math.max(1,open.length))).map(t=>t.id)};nbSet("rp",st);saveSoon()}
   t0.jobs=arr(st.day.ids).map(by).filter(Boolean);undone=undone.filter(t=>!st.day.ids.includes(t.id))}
  const rest=open.filter(x=>x!==t0),per=undone.length/Math.max(1,rest.length);rest.forEach((x,i)=>x.jobs=undone.slice(Math.round(i*per),Math.round((i+1)*per)));
  return {days,all,done,cut}}
const RP_DAYS=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
/* the walk to the day: a footprint for each job, dark once it is done, and Bob at the last of them */
function rpWalk(n,tot,left){const w=900,x0=58,x1=770,at=i=>[x0+(x1-x0)*(i+.5)/tot,92+7*Math.sin(i/tot*9)+(i%2?5:-5)],f=v=>v.toFixed(1),me=n?at(n-1):[x0-26,92];
  return `<svg class="rp-walk st" viewBox="0 0 ${w} 128" role="img" aria-label="${left==null?`A walk of ${tot} footprints, one for each job, to a church in the snow`:`${n} of ${tot} jobs done, ${left} ${left===1?"day":"days"} to go`}"><path class="rw-s" d="M0 74Q160 58 330 72T640 66T900 72V128H0Z"/><path class="rw-l" d="M0 74Q160 58 330 72T640 66T900 72"/>
   <g class="rw-c" transform="translate(796 4)"><path d="M0 76V34L22 10L44 34V76Z"/><path d="M22 10V-1M17 4H27"/><path class="rw-g" d="M15 76V60A7 7 0 0 1 29 60V76Z"/><circle class="rw-g" cx="22" cy="36" r="7"/><path d="M22 32V36H25"/></g>
   ${Array.from({length:tot},(_,i)=>{const [x,y]=at(i);return `<g class="rw-f${i<n?" on":""}" transform="translate(${f(x)} ${f(y)}) rotate(${i%2?6:-6})"><ellipse rx="5.6" ry="2.5"/><ellipse cx="-7.4" rx="2.1" ry="1.8"/></g>`}).join("")}
   ${ART.walker?`<g transform="translate(${f(me[0]+9)} ${f(me[1]+4)}) scale(.72)">${ART.walker}</g>`:""}</svg>`}
/* before there is a date: what a plan is made of, one tile for each kind of job */
const RP_WHAT={story:"Know what happens, and in what order.",people:"What each one is for, and a line that proves it.",themes:"Three moments for each big idea.",lines:"The few quotations that suit most questions.",exam:"Take questions apart, plan them, then write."};
const rpHours=m=>{const h=Math.round(m/30)/2;return h<1?"about "+m+" minutes":"about "+(h%1?Math.floor(h)+"½":h)+" hour"+(h===1?"":"s")};
const rpMade=all=>`<section class="rp-mk"><h3 class="h3">What goes into it</h3><p>${all.length} short jobs. Most take ten minutes, and you can stop after any of them.</p><ul>${RP_KINDS.map(([k,t])=>{const l=all.filter(x=>x.k===k);return `<li><span class="rp-mkp" aria-hidden="true">${l.slice(0,3).map(x=>`<span>${x.pic||""}</span>`).join("")}</span><b>${t}</b><span class="note">${l.length} jobs, ${rpHours(l.reduce((a,x)=>a+x.m,0))}</span><span>${RP_WHAT[k]}</span></li>`}).join("")}</ul></section>`;
VIEWS.planner=()=>{
  const st=rpState(),today=new Date();today.setHours(0,0,0,0);
  const to=st.date?new Date(st.date+"T00:00:00"):null,left=to&&!isNaN(to)?Math.round((to-today)/DAY):null,ok=left!=null&&left>0;
  const ic=t=>t.pic?`<span class="rp-i" aria-hidden="true">${t.pic}</span>`:"";
  const job=(t,d)=>`<li><label><input type="checkbox" data-ch="rpTick" data-id="${esc(t.id)}"${rpDone(d,t)?" checked":""}> ${ic(t)}<span>${esc(t.t)}</span></label><span class="rp-m">${t.m} min</span> <button type="button" class="link" data-go="${t.go}">Open</button></li>`;
  let main="",cal="",walk="";
  if(left===0)main=`<h3 class="h3">Today is the day.</h3><p>Leave the plan. Have seven calm minutes instead.</p><p class="row">${goBtn("soon.morning.1","The morning of","pri")}</p>`;
  else if(left!=null&&left<0)main=`<h3 class="h3">That date has passed.</h3><p>How did it go? Choose another when you have one.</p>`;
  else if(!ok){const all=rpTasks();walk=rpWalk(0,all.length,null);cal=rpMade(all);main=`<h3 class="h3">When is it?</h3><p>Choose the date of your test or exam. If you don’t know it yet, guess: you can change it whenever you like.</p><p class="row">${[[7,"In a week"],[21,"In three weeks"],[42,"In six weeks"]].map(([n,t])=>`<button type="button" class="btn" data-act="rpIn" data-n="${n}">${t}</button>`).join("")}</p>`}
  else{const N=Math.min(left,42),{days,all,done,cut}=rpShare(st,today,N),n=all.filter(t=>rpDone(done,t)).length,t0=days[0],todo=t0.jobs.filter(t=>!rpDone(done,t)),due=dueToday();
   main=`<h3 class="h3">${left===1?"One day to go.":left+" days to go."}</h3>${t0.off?`<p>Nothing today. You asked for ${RP_DAYS[today.getDay()]==="Sat"||RP_DAYS[today.getDay()]==="Sun"?"the weekend":"this day"} off.</p>`:t0.jobs.length?`<h4 class="lh">Today${todo.length?`, about ${todo.reduce((a,t)=>a+t.m,0)} minutes`:": all done"}</h4><ul class="tasks rp-today">${t0.jobs.map(t=>job(t,done)).join("")}</ul>`:`<p>${n===all.length?"Every job is done. Play a game, or have an evening off.":"Nothing today. Rest, or play a game."}</p>`}
    ${due?`<p class="rp-due">${due} ${due===1?"question is":"questions are"} due in <button type="button" class="link" data-go="games.review">Review today</button>.</p>`:""}
    <p class="note" role="status">${cut?`There isn’t time for everything, so these are the jobs that matter most. ${n} done so far.`:`${n} of ${all.length} jobs done. If you miss a day, its jobs are shared out again.`}</p>`;
   walk=rpWalk(n,all.length,left);
   const lead=(days[0].dt.getDay()+6)%7,cell=(x,i)=>`<li class="rp-c${i===0?" now":""}${x.off?" off":""}"><p class="rp-d"><span class="rp-w">${RP_DAYS[x.dt.getDay()]} </span>${x.dt.getDate()}${i===0||x.dt.getDate()===1?` <span>${x.dt.toLocaleDateString("en-GB",{month:"short"})}</span>`:""}</p>${x.off?`<p class="note">Off</p>`:x.jobs.map(t=>`<button type="button" class="rp-j${rpDone(done,t)?" done":""}" data-go="${t.go}">${ic(t)}<span>${esc(t.s||t.t)}</span></button>`).join("")}</li>`;
   cal=`<section data-print="planner"><h3 class="lh rp-pt">A Christmas Carol: my plan up to ${to.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</h3><ol class="rp-cal" aria-label="Your plan, day by day">${`<li class="rp-c pad" aria-hidden="true"></li>`.repeat(lead)}${days.map(cell).join("")}${left<=42?`<li class="rp-c exam"><p class="rp-d"><span class="rp-w">${RP_DAYS[to.getDay()]} </span>${to.getDate()} <span>${to.toLocaleDateString("en-GB",{month:"short"})}</span></p><p class="rp-e"><span aria-hidden="true">${artOf("symbol","bells")}</span>The day</p></li>`:""}</ol></section>${left>42?`<p class="note">These are the next six weeks. There is time to go round twice.</p>`:""}<p class="row"><button type="button" class="btn sm" data-act="printPage" data-what="planner">Print the plan</button></p>`}
  return `${head("Before the test","Revision planner","Choose a date, and the jobs are shared out among the days you have.")}
  ${walk}<div class="rp"><section class="rp-now">${main}</section><section class="rp-set"><label class="qf-f" for="rp-date"><span class="lab">Test or exam date</span><input class="inp" type="date" id="rp-date" data-ch="rpDate" value="${esc(st.date||"")}" min="${isoDay(today)}"></label>
   <fieldset class="rp-off"><legend class="lab">Days off</legend>${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" data-ch="rpOff" data-wd="${d}"${arr(st.off).includes(d)?" checked":""}> ${RP_DAYS[d]}</label>`).join("")}</fieldset>
   ${ok?`<label class="qf-f rp-first" for="rp-first"><span class="lab">Start with what you are least sure of</span><select id="rp-first" data-ch="rpFirst"><option value="">A mixture of everything</option>${RP_KINDS.map(([k,t])=>`<option value="${k}"${st.first===k?" selected":""}>${t}</option>`).join("")}</select></label>`:""}</section></div>
  ${cal}
  ${nextStep([["I have a test soon","Ten minutes, thirty, or the night before.",`data-go="soon"`],["Past questions","Plan one.",`data-go="pastq"`]])}`};
ACT.rpIn=b=>{const r=rpState(),d=new Date();d.setDate(d.getDate()+(+b.dataset.n));r.date=isoDay(d);nbSet("rp",r);save();rerender();const e=document.getElementById("rp-date");if(e)e.focus({preventScroll:true})};
CH.rpFirst=t=>{const r=rpState();if(t.value)r.first=t.value;else delete r.first;nbSet("rp",r);save();rerender();const e=document.getElementById("rp-first");if(e)e.focus({preventScroll:true})};
CH.rpOff=t=>{const r=rpState(),d=+t.dataset.wd,o=arr(r.off).filter(x=>x!==d);if(t.checked&&o.length<6)o.push(d);r.off=o.sort();nbSet("rp",r);save();rerender()};
CH.rpDate=t=>{const r=rpState();r.date=t.value;nbSet("rp",r);save();rerender()};
CH.rpTick=t=>{const r=rpState();r.done=r.done||{};if(t.checked)r.done[t.dataset.id]=true;else{delete r.done[t.dataset.id];const j=rpTasks().find(x=>x.id===t.dataset.id);if(j&&j.was)j.was.forEach(id=>delete r.done[id])}nbSet("rp",r);save();rerender();const e=$(`#main .rp-today input[data-id="${t.dataset.id}"]`);if(e)e.focus({preventScroll:true})};
