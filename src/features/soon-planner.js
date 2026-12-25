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
 ask:(j,st,i)=>snPile(st,"j"+i,shuffleStable(arr(SOONC.doNow),st.seed).slice(0,j.n||5),x=>`<p class="sn-line">${rich(x.q)}</p>`,x=>`<p>${rich(x.a)}</p>`,"Question"),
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
   ${panel("six","The novella in six sentences",six.length?spoilGate(`<ol class="six">${six.map(t=>`<li>${rich(t)}</li>`).join("")}</ol><p class="row">${goBtn("recap","One stave in two minutes","sm")}</p>`,"This gives away the whole story. Open it when you have read it."):"")}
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
/* t what to do, s the short name for the calendar. Mixed, so that no week is all characters: a stave, a person, a theme, the exam, a game */
function rpTasks(){const J=(id,t,s,go)=>({id,t,s,go}),G=[
  ACTL.map(a=>J("act."+a.n,"Read "+actLabel(a.n)+" and keep two lines",actLabel(a.n),"act."+a.n)).concat(CTX.length?[J("ctx","Context: one fact from each card, and why it matters","Context","context")]:[],TXT.length?[J("read","Read one stave straight through, and notice the lines you know","Read a stave","read")]:[]),
  PPL.map(p=>J("p."+p.id,"Know "+p.name+": one line, one reading",p.name,"person."+p.id)),
  IDL.map(i=>J("i."+i.id,"The theme of "+i.name.toLowerCase()+": three moments",i.name,"idea."+i.id)),
  (PQL.length?[J("decode","Decode two past questions","Decode questions","decode"),J("plan1","Plan a full question in Step by step","Plan a question","steps")]:[]).concat(MOD.length?[J("models","Read two models and guess the grade","Two models","models")]:[]),
  [J("g.who","Play Who said it?","Who said it?","games.who"),J("g.order","Order the story, both ways","Order the story","games.order"),J("review","Review today, and your notebook","Review today","games.review")].concat(INT_L.length?[J("g.int","Interrogation: answer, then compare with the model","Interrogation","games.interrogate")]:[])];
  const T=[],max=Math.max(...G.map(g=>g.length));for(let i=0;i<max;i++)G.forEach(g=>{const at=Math.floor(i*g.length/max),was=i?Math.floor((i-1)*g.length/max):-1;if(at!==was&&g[at])T.push(g[at])});return T}
const rpState=()=>{const r=nb("rp");return r&&typeof r==="object"?r:{}};
const isoDay=d=>{const p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())};
/* The plan is worked out again each time from what is left, so a missed day needs no catching up: its jobs are shared among the days still to come.
   Today's list is settled once (r.day), so that ticking a job does not bring another. r.off: days of the week with no revision. */
function rpShare(st,today,left){const done=st.done||{},off=arr(st.off),all=rpTasks(),by=id=>all.find(t=>t.id===id),days=[];
  for(let d=0;d<left;d++){const dt=new Date(today.getFullYear(),today.getMonth(),today.getDate()+d);days.push({dt,iso:isoDay(dt),off:off.includes(dt.getDay()),jobs:[]})}
  let undone=all.filter(t=>!done[t.id]);const open=days.filter(x=>!x.off),t0=days[0];
  if(t0&&!t0.off){const key=t0.iso+"|"+st.date+"|"+off.join("");if(!isObj(st.day)||st.day.k!==key){st.day={k:key,ids:undone.slice(0,Math.ceil(undone.length/Math.max(1,open.length))).map(t=>t.id)};nbSet("rp",st);saveSoon()}
   t0.jobs=arr(st.day.ids).map(by).filter(Boolean);undone=undone.filter(t=>!st.day.ids.includes(t.id))}
  const rest=open.filter(x=>x!==t0),per=undone.length/Math.max(1,rest.length);rest.forEach((x,i)=>x.jobs=undone.slice(Math.round(i*per),Math.round((i+1)*per)));
  return {days,all,done}}
const RP_DAYS=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
VIEWS.planner=()=>{
  const st=rpState(),today=new Date();today.setHours(0,0,0,0);
  const to=st.date?new Date(st.date+"T00:00:00"):null,left=to&&!isNaN(to)?Math.round((to-today)/DAY):null,ok=left!=null&&left>0;
  const job=(t,d)=>`<li><label><input type="checkbox" data-ch="rpTick" data-id="${esc(t.id)}"${d[t.id]?" checked":""}> <span>${esc(t.t)}</span></label> <button type="button" class="link" data-go="${t.go}">Open</button></li>`;
  let main="",cal="";
  if(left===0)main=`<h3 class="h3">Today is the day.</h3><p>Leave the plan. Have seven calm minutes instead.</p><p class="row">${goBtn("soon.morning.1","The morning of","pri")}</p>`;
  else if(left!=null&&left<0)main=`<h3 class="h3">That date has passed.</h3><p>How did it go? Choose another when you have one.</p>`;
  else if(!ok)main=`<h3 class="h3">When is it?</h3><p>Choose the date of your test or exam. The jobs in this guide are shared out among the days you have, about ten minutes each.</p>`;
  else{const N=Math.min(left,42),R_=rpShare(st,today,N),{days,all,done}=R_,n=all.filter(t=>done[t.id]).length,t0=days[0],shown=t0.jobs.filter(t=>!done[t.id]).length;
   main=`<h3 class="h3">${left===1?"One day to go.":left+" days to go."}</h3>${t0.off?`<p>Nothing today. You asked for ${RP_DAYS[today.getDay()]==="Sat"||RP_DAYS[today.getDay()]==="Sun"?"the weekend":"this day"} off.</p>`:t0.jobs.length?`<h4 class="lh">Today${shown?`, about ${shown*10} minutes`:": all done"}</h4><ul class="tasks rp-today">${t0.jobs.map(t=>job(t,done)).join("")}</ul>`:`<p>${n===all.length?"Every job is done. Play a game, or have an evening off.":"Nothing today. Rest, or play a game."}</p>`}
    <p class="note" role="status">${n} of ${all.length} jobs done. If you miss a day, its jobs are shared out again.</p>`;
   const lead=(days[0].dt.getDay()+6)%7,cell=(x,i)=>`<li class="rp-c${i===0?" now":""}${x.off?" off":""}"><p class="rp-d"><span class="rp-w">${RP_DAYS[x.dt.getDay()]} </span>${x.dt.getDate()}${i===0||x.dt.getDate()===1?` <span>${x.dt.toLocaleDateString("en-GB",{month:"short"})}</span>`:""}</p>${x.off?`<p class="note">Off</p>`:x.jobs.map(t=>`<button type="button" class="rp-j${done[t.id]?" done":""}" data-go="${t.go}">${esc(t.s||t.t)}</button>`).join("")}</li>`;
   cal=`<ol class="rp-cal" aria-label="Your plan, day by day">${`<li class="rp-c pad" aria-hidden="true"></li>`.repeat(lead)}${days.map(cell).join("")}${left<=42?`<li class="rp-c exam"><p class="rp-d"><span class="rp-w">${RP_DAYS[to.getDay()]} </span>${to.getDate()} <span>${to.toLocaleDateString("en-GB",{month:"short"})}</span></p><p class="rp-e"><span aria-hidden="true">${artOf("symbol","bells")}</span>The day</p></li>`:""}</ol>${left>42?`<p class="note">These are the next six weeks. There is time to go round twice.</p>`:""}`}
  return `${head("Before the test","Revision planner","Choose a date, and the jobs are shared out among the days you have.")}
  <div class="rp"><section class="rp-now">${main}</section><section class="rp-set"><label class="qf-f" for="rp-date"><span class="lab">Test or exam date</span><input class="inp" type="date" id="rp-date" data-ch="rpDate" value="${esc(st.date||"")}" min="${isoDay(today)}"></label>
   <fieldset class="rp-off"><legend class="lab">Days off</legend>${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" data-ch="rpOff" data-d="${d}"${arr(st.off).includes(d)?" checked":""}> ${RP_DAYS[d]}</label>`).join("")}</fieldset></section></div>
  ${cal}
  ${nextStep([["I have a test soon","Ten minutes, thirty, or the night before.",`data-go="soon"`],["Past questions","Plan one.",`data-go="pastq"`]])}`};
CH.rpOff=t=>{const r=rpState(),d=+t.dataset.d,o=arr(r.off).filter(x=>x!==d);if(t.checked&&o.length<6)o.push(d);r.off=o.sort();nbSet("rp",r);save();rerender()};
CH.rpDate=t=>{const r=rpState();r.date=t.value;nbSet("rp",r);save();rerender()};
CH.rpTick=t=>{const r=rpState();r.done=r.done||{};if(t.checked)r.done[t.dataset.id]=true;else delete r.done[t.dataset.id];nbSet("rp",r);save();const m=$(".plan-day");rerender()};
