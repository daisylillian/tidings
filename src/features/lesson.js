/* ================= A WHOLE LESSON =================
   #lesson            six lessons of fifty minutes, one for each stave and one on answering a question (LESSONS, src/content/lessons.js)
   #lesson.<n>        the plan: what an adult who has never read the novella needs, the six steps, and a page to print
   #lesson.<n>.<s>    one step on the board: one instruction, its clock, and everything the step needs, so nothing has to be found or copied
   The candle along the top is the lesson: it burns down as the steps and the clock go on. Nothing is saved. Timings are advice. */
const LSN=typeof LESSONS!=="undefined"?LESSONS:[];
const LS_STEPS=[["settle","Settle",5],["read","Read",12],["look","Look closely",8],["talk","Talk",7],["write","Write",13],["leave","Before you go",5]];
const lsMin=L=>LS_STEPS.map((s,i)=>L.min?L.min[i]:s[2]);
const lsPass=L=>L.read.flatMap(([n,a,b])=>{const t=TXT.find(x=>+x.n===n);return t?[t.p.slice(a,b+1)]:[]});
const lsWords=L=>lsPass(L).flat().join(" ").split(/\s+/).length;
const lsRef=L=>{const [n,a]=L.read[0];return n+"."+(partRanges(n).findLastIndex(([x])=>x<=a)+1)};
const lsSay={settle:"On your own, in silence. Write your answer down.",read:"Read it aloud, a part each. Everybody else listens for one of these.",look:"One line. Three questions. Talk to the person beside you before you answer.",
 talk:"Stand on one side or the other. You need a line from the novella to speak.",write:"Choose the way in that suits you. You can move on to the next when you are ready.",leave:"Answer from memory. Then check."};
function lsBody(L,k){const q=QUOTE(L.line);
  if(k==="settle"){const r=lsRef(L).split(".");return `<div class="ls-se"><p class="ls-big">${rich(L.settle,{plain:true})}</p>${slideArt(r[0],r[1],"ls-sp")}</div>`}
  if(k==="read")return `<div class="ls-two"><div><h4 class="lh">Voices</h4><ul class="ls-v">${L.voices.map(v=>`<li>${esc(v)}</li>`).join("")}</ul></div><div><h4 class="lh">Listen for</h4><ol class="board-q">${L.hear.map(x=>`<li>${rich(x,{plain:true})}</li>`).join("")}</ol></div></div>
   <details class="ls-t"${V.lsText?" open":""}><summary>The words to read, about ${Math.max(2,Math.round(lsWords(L)/145))} minutes aloud</summary>${lsPass(L).map(p=>`<div class="ls-tx">${p.map(x=>`<p>${esc(x)}</p>`).join("")}</div>`).join('<p class="ls-cut">Then, a little later:</p>')}</details>`;
  if(k==="look")return `<figure class="quote board-quote"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote><figcaption class="q-meta"><span class="q-who">${esc(whoName(q.who,q))}</span></figcaption></figure><ol class="board-q">${L.look.map(([a,b])=>`<li><p>${rich(a,{plain:true})}</p><p>${hold(rich(b,{plain:true}))}</p></li>`).join("")}</ol>`;
  if(k==="talk")return `<p class="ls-big">${rich(L.talk.c,{plain:true})}</p><div class="ls-two">${[["I agree",L.talk.yes],["I disagree",L.talk.no]].map(([h,l])=>`<div><h4 class="lh">${h}</h4>${l.map(x=>`<p class="ls-ln">“${esc(x)}”</p>`).join("")}</div>`).join("")}</div><p class="ls-nudge"><b>If it goes quiet:</b> ${rich(L.talk.nudge,{plain:true})}</p>`;
  if(k==="write")return `<p class="ls-big">${rich(L.write.task,{plain:true})}</p><ol class="ls-ways">${L.write.ways.map(([h,t])=>`<li><b>${esc(h)}</b><p>${rich(t,{plain:true})}</p></li>`).join("")}</ol><p class="ls-nudge"><b>Finished?</b> ${rich(L.early,{plain:true})}</p>`;
  return `<ol class="board-q">${L.leave.map(([a,b])=>`<li><p>${rich(a,{plain:true})}</p><p>${hold(rich(b,{plain:true}))}</p></li>`).join("")}</ol>`}
/* the lesson as a candle: a length of wax for each step, burnt as far as the clock */
function lsCandle(L,s){const m=lsMin(L),T0=m.reduce((a,b)=>a+b,0);let at=0;for(let i=0;i<s;i++)at+=m[i];
  return `<nav class="ls-c" id="ls-c" aria-label="Steps of the lesson" data-at="${at}" data-m="${m[s]||0}" data-t="${T0}" style="--p:${(at/T0*100).toFixed(2)}%">${LS_STEPS.map(([k,l],i)=>`<button type="button" style="flex:${m[i]}" data-go="lesson.${L.n}.${i+1}"${i===s?' aria-current="step"':""}><b>${l}</b><span>${m[i]}<i> min</i></span></button>`).join("")}<i class="ls-fl" aria-hidden="true"><svg viewBox="0 0 20 34"><path d="M10 34V22" stroke="#2b2419" stroke-width="2"/><path d="M10 1C14 9 18 14 18 19A8 8 0 0 1 2 19C2 14 6 9 10 1Z" fill="#e8a13a"/><path d="M10 11C12 15 14 17.500 14 20A4 4 0 0 1 6 20C6 17.500 8 15 10 11Z" fill="#fbe6a8"/></svg></i></nav>`}
const lsBurn=()=>{const c=document.getElementById("ls-c");if(!c)return;const id="ls-"+ROUTE.a+"-"+ROUTE.b,run=T&&T.id===id?+c.dataset.m-T.left/60:0;c.style.setProperty("--p",((+c.dataset.at+Math.max(0,run))/+c.dataset.t*100).toFixed(2)+"%")};
setInterval(()=>{if(ROUTE.v==="lesson"&&T&&T.running)lsBurn()},1000);
/* the plan gives the answers too: the adult may not have read the novella */
const lsQA=l=>l.map(x=>`<span class="ls-qa">${rich(x[0],{plain:true})} <i>${rich(x[1],{plain:true})}</i></span>`).join("");
/* the lesson on a clock face: a slice for each step, in minutes from the hour, so an adult can see where the time goes */
const lsDial=L=>{const m=lsMin(L),pt=(t,r)=>{const a=t/60*Math.PI*2;return (60+Math.sin(a)*r).toFixed(1)+" "+(60-Math.cos(a)*r).toFixed(1)};let t=0;
  return `<svg class="ls-dl" viewBox="0 0 120 120" role="img" aria-label="${m.reduce((a,b)=>a+b,0)} minutes: ${LS_STEPS.map(([k,l],i)=>l.toLowerCase()+", "+m[i]).join("; ")}"><circle class="ls-df" cx="60" cy="60" r="57"/>${m.map((x,i)=>{const a=t;t+=x;return `<path class="ls-i${i%3}" d="M60 60L${pt(a,50)}A50 50 0 ${x>30?1:0} 1 ${pt(t,50)}Z"/><text class="ls-t${i%3}" x="${pt(a+x/2,35).split(" ")[0]}" y="${(+pt(a+x/2,35).split(" ")[1]+4).toFixed(1)}">${i+1}</text>`}).join("")}${Array.from({length:12},(_,i)=>`<path class="ls-tk" d="M${pt(i*5,51.5)}L${pt(i*5,i%3?54:56)}"/>`).join("")}<circle class="ls-hub" cx="60" cy="60" r="4"/></svg>`};
const lsPlan=L=>{const m=lsMin(L);return `<div class="ls-p"><h2 class="ls-ph">${esc(L.t)}</h2><p class="ls-aim">${rich(L.aim,{plain:true})}</p>
  <section class="ls-know"><h3 class="lh">If you have never read it</h3><ul class="list">${L.know.map(x=>`<li>${rich(x,{plain:true})}</li>`).join("")}</ul><p><b>To say aloud.</b> ${L.say.map(esc).join(". ")}.</p></section>
  <ol class="ls-st">${LS_STEPS.map(([k,l],i)=>`<li><span class="ls-mn"><i class="ls-k ls-i${i%3} no-print" aria-hidden="true">${i+1}</i>${m[i]} min</span><div><h3 class="lh">${l}</h3><p>${{settle:rich(L.settle,{plain:true}),read:`${L.read.map(([n])=>actLabel(n)).filter((x,j,a)=>a.indexOf(x)===j).join(", ")}, from “${esc(lsPass(L)[0][0].replace(/^“/,"").split(/\s+/).slice(0,7).join(" ").replace(/[,.;:]$/,""))} …” Parts: ${L.voices.map(esc).join(", ")}.`,look:"“"+esc(QUOTE(L.line).text)+"” "+lsQA(L.look),talk:rich(L.talk.c,{plain:true})+" Agree or disagree, with a line to prove it.",write:rich(L.write.task,{plain:true})+" Three ways in.",leave:lsQA(L.leave)}[k]}</p></div></li>`).join("")}</ol></div>`};
const lsNext=L=>{const x=LSN.find(y=>y.n===L.n+1),h=["Homework to set","What to do before next time, in ten, twenty or thirty minutes.",`data-go="homework${L.n<6?"."+L.n:""}"`];
  return nextStep([x?["The next lesson: "+x.t,x.aim,`data-go="lesson.${x.n}"`]:["Boards to teach from","One activity at a time, for any stave.",`data-go="classroom"`],h])};
VIEWS.lesson=(a,b)=>{const L=LSN.find(x=>String(x.n)===String(a));
  if(!L)return `${head("Classroom","A whole lesson","Fifty minutes, ready for the board. Nothing to print, find or mark, and you do not need to know the novella.")}
   <div class="ls-g">${LSN.map(x=>`<button type="button" class="ls-card" data-go="lesson.${x.n}">${slideArt(...(x.n===6?["3","6"]:lsRef(x).split(".")))}<span class="ls-ct"><small>${x.n===6?"Answering a question":actLabel(x.n)}</small><b>${esc(x.t)}</b><span>${esc(x.aim)}</span></span></button>`).join("")}</div>
   ${nextStep([["Boards to teach from","One activity at a time, for any stave.",`data-go="classroom"`],["Sheets to print","Worksheets, extracts, quizzes and plans on A4.",`data-go="sheets"`]])}`;
  const s=+b;if(!(s>=1&&s<=6)){const ref=lsRef(L).split(".");
   return `${head("A whole lesson",L.t,L.aim)}
   <div class="row no-print ls-act"><button type="button" class="btn pri" data-go="lesson.${L.n}.1">Start the lesson</button><button type="button" class="btn" data-act="printPage" data-what="lesson">Print this plan</button>${VIEWS.sheets?goBtn("sheets.lesson."+L.n,"The pupils’ sheet"):""}${goBtn("lesson","All six lessons")}</div>
   <div class="ls-pl" data-print="lesson"><div class="ls-pic">${slideArt(ref[0],ref[1])}<div class="ls-dw no-print">${lsDial(L)}<p class="note">The timings are a suggestion. Each step waits until you move it on.</p></div></div>${lsPlan(L)}</div>${lsNext(L)}`}
  const [k,l]=LS_STEPS[s-1],m=lsMin(L)[s-1];
  return `<div class="ls-top no-print"><button type="button" class="link" data-go="lesson.${L.n}">${esc(L.t)}</button><button type="button" class="btn sm" data-act="clsBoardMode">Fill the screen</button></div>
  <section class="board ls-b" id="board" data-board="lesson">${lsCandle(L,s-1)}
   <div class="ls-h"><h2 class="h2s" id="ls-h" tabindex="-1">${l}</h2>${clockHTML("ls-"+L.n+"-"+s,m)}</div>
   <p class="ls-say">${lsSay[k]}</p><div class="ls-in">${lsBody(L,k)}</div>
   <div class="row ls-n"><button type="button" class="btn" id="ls-back" data-go="lesson.${L.n}${s>1?"."+(s-1):""}">${s>1?"Back":"The plan"}</button>${s<6?`<button type="button" class="btn pri" id="ls-next" data-go="lesson.${L.n}.${s+1}">Next: ${LS_STEPS[s][1].toLowerCase()}</button>`:`<button type="button" class="btn pri" id="ls-next" data-go="lesson.${L.n}">Finish</button>`}</div></section>
  <button type="button" class="btn sm board-exit" data-act="clsBoardMode">Leave board mode</button>`};
AFTER.lesson=()=>{lsBurn()};
document.addEventListener("toggle",e=>{const d=e.target;if(d instanceof HTMLDetailsElement&&d.classList.contains("ls-t"))V.lsText=d.open},true);
/* arrow keys, or a clicker, uncover the next answer and then move the lesson on */
document.addEventListener("keydown",e=>{if(ROUTE.v!=="lesson"||!ROUTE.b||e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest("input,textarea,select,dialog")))return;
  const f=e.key==="ArrowRight"||e.key==="PageDown",w=f&&$('#board [data-act="wdTurn"]'),c=f&&$("#board .cover:not(.shown)");if(w){e.preventDefault();ACT.wdTurn(w);return}if(c){e.preventDefault();c.classList.add("shown");c.scrollIntoView({block:"nearest"});return}
  const b=f?$("#ls-next"):e.key==="ArrowLeft"||e.key==="PageUp"?$("#ls-back"):null;if(b){e.preventDefault();b.click()}});
/* the way in, at the top of Classroom */
{const _c=VIEWS.classroom;VIEWS.classroom=(a,b)=>_c(a,b).replace('<div class="row cls-tools">',()=>`<div class="ls-way"><p><b>No time to plan?</b> A whole lesson, ready for the board:</p><div class="ls-ws">${LSN.map(x=>`<button type="button" class="btn sm" data-go="lesson.${x.n}">${x.n===6?"One answer":actLabel(x.n)}</button>`).join("")}</div></div><div class="row cls-tools">`)}
