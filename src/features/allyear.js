/* ================= ALL THE YEAR =================
   Scrooge promises to keep Christmas all the year; the novella does not show it. Here is a tall house with a window for each month of 1844 (ALLYEAR,
   src/content/allyear.js). A window can be opened once its month has come; "look ahead" opens the rest. Windows already opened are kept in U.notes.allyear.seen,
   and an answer in U.notes.allyear.m1 … m12. #allyear.7 opens July. It gives away the ending, so it waits for Stave 5 while First reading is on. */
const AYL=typeof ALLYEAR!=="undefined"?ALLYEAR:[];
const ayNow=()=>new Date().getMonth()+1;
const aySeen=()=>{const a=nb("allyear.seen");return new Set(Array.isArray(a)?a:[])};
const ayOpen=n=>n<=ayNow()||!!V.ayAll||aySeen().has(n);
const ayArt=n=>ART.year&&ART.year[n]||"";
/* where to look in each scene when it is small enough to fit a window */
const AY_X=[75,48,55,45,0,0,55,0,55,42,60,30];
const ayTold=()=>!S.first||frAllRead();
function ayHouse(n){const f=aySeen(),now=ayNow();
  return `<div class="ay-h"><div class="ay-r" aria-hidden="true">${ART.yearRoof?ART.yearRoof(n):""}</div><div class="ay-g" role="group" aria-label="The twelve windows">${AYL.map((x,i)=>{const k=i+1,op=ayOpen(k),lit=f.has(k);
    return `<button type="button" class="ay-w${lit?" lit":op?" due":""}${k===n?" on":""}" data-go="allyear.${k}"${k===n?' aria-current="true"':""} aria-label="${x.m}: ${lit?esc(x.t):op?"not opened yet":"still dark"}"><span class="ay-p" style="--x:${AY_X[i]}%" aria-hidden="true">${lit?ayArt(k):""}</span><span class="ay-m" aria-hidden="true">${x.m}</span></button>`}).join("")}</div></div>`}
VIEWS.allyear=a=>{const T="All the year",lede="Scrooge promises to keep Christmas “all the year”. The novella tells us that he kept his word, but it does not show us how. These twelve scenes are made up: one for each month of 1844.";
  if(!AYL.length||!ayTold())return `${head("A Christmas Carol",T,"")}${empty("Wait until you have read Stave 5","First reading is on, and these windows give away the ending.")}`;
  const n=+a>=1&&+a<=12?+a:ayNow(),x=AYL[n-1],q=QUOTE(x.q),open=ayOpen(n);
  if(open&&!aySeen().has(n)){nbSet("allyear.seen",[...aySeen(),n].sort((p,r)=>p-r));save()}
  const c=aySeen().size;
  const say=c>=12?"Every window is lit. He kept it all the year.":`${c} of 12 windows lit.${n===ayNow()&&!V.ayAll?` The next one can be opened in ${AYL[n%12].m}.`:""}`;
  const left=open?`<figure class="ay-pic">${ayArt(n)}</figure><p class="ay-s">${esc(x.s)}</p>`:"";
  const body=open?`${left}<div class="ay-two"><section><h3 class="h3">What the novella says</h3>${q?`<p class="ay-q">${qchip(x.q)}</p>`:""}<p>${rich(x.from)}</p>${x.fact?`<p class="ay-f"><b>True, and from the time:</b> ${esc(x.fact)}</p>`:""}</section>
    <section><h3 class="h3">A question for ${x.m}</h3><p class="ay-a">${rich(x.ask)}</p>${ta("notes.allyear.m"+n,"I think …",3,"Your answer for "+x.m)}${fold("One way to think about it",`<p>${rich(x.think)}</p>`)}</section></div>
    ${nextStep([[x.job[1],x.job[2],`data-go="${x.job[0]}"`]])}`
   :`<div class="ay-dark"><p class="ay-a">${x.m} is still dark.</p><p>Come back in ${x.m}, or look ahead now.</p><p class="row"><button type="button" class="btn pri" data-act="ayAll">Look ahead</button>${goBtn("allyear."+ayNow(),"Back to "+AYL[ayNow()-1].m)}</p></div>`;
  return `${head("A Christmas Carol",T,lede)}<div class="ay"><section class="ay-now" aria-live="polite"><h3 class="ay-t"><span>${x.m} 1844</span>${open?esc(x.t):"A dark window"}</h3><button type="button" class="link ay-to" data-act="ayTo">See all twelve windows</button>${body}</section>
   <aside class="ay-side">${ayHouse(n)}<p class="note">${say}</p></aside></div>`};
ACT.ayTo=()=>{const e=$(".ay-w.on");if(e){e.scrollIntoView({block:"center"});e.focus({preventScroll:true})}};
ACT.ayAll=()=>{V.ayAll=true;const y=scrollY;rerender();scrollTo(0,y)};
/* the line under Three for today: from the middle of February to late October nothing else happens there */
{const _s=seasonHTML;seasonHTML=function(){const h=_s(),n=ayNow(),x=AYL[n-1];if(!x||!ayTold()||/It is tomorrow|Today is the day/.test(h)||(h.match(/<p /g)||[]).length>1||(h&&aySeen().has(n)))return h;
  return h+`<p class="td-s"><b>${x.m} in <button type="button" class="link" data-go="allyear">All the year</button>:</b> ${aySeen().has(n)?`${esc(x.t)}. The next window is for ${AYL[n%12].m}.`:"a window has lit up. What is Scrooge doing now?"}</p>`}}
/* This month, for the class: the scene, the question and one way to answer it */
if(AYL.length){BOARDS.push(["month","This month"]);{const g=CLS_GROUPS[0][1];g.push("month")}
 {const _n=ACT.clsNew;ACT.clsNew=b=>{if(b.dataset.k==="month")V.clsAy=(V.clsAy||ayNow())%12+1;_n(b)}}
 {const _b=boardBody;boardBody=function(k){return k==="month"?ayBoard():_b.apply(this,arguments)}}}
function ayBoard(){if(!upOk({act:5}))return empty("Wait until Stave 5","These scenes give away the ending.");const n=V.clsAy||ayNow(),x=AYL[n-1],q=QUOTE(x.q);
  return `<div class="ay-b"><div>${ayArt(n)}<p>${esc(x.s)}</p></div><div><p class="board-sm">${x.m} 1844, a scene that Dickens did not write</p><h3 class="board-big">${rich(x.ask,{plain:true})}</h3>${q&&!x.ask.includes(q.text)?`<p class="frz-q">“${esc(q.text)}”</p>`:""}
   <dl class="bd-qa"><div><dt>What the novella says</dt><dd>${hold(rich(x.from,{plain:true}))}</dd></div><div><dt>One way to think about it</dt><dd>${hold(rich(x.think,{plain:true}))}</dd></div></dl><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="month">Another month</button></p></div></div>`}
