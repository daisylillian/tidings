/* ================= A QUESTION TO ARGUE =================
   The Stretch question at the end of a stave, character or theme page (ARGUE, src/content/argue.js). A candle stands on a mantelpiece between two answers: the pupil moves it
   to where they stand, looks at the lines for each side if they want them, writes, and then compares with one good answer. Kept under U.notes.argue (as before) and argue_at. */
const AGL=typeof ARGUE!=="undefined"?ARGUE:{};
const agId=k=>k.replace(/\W/g,"_");
const AG_AT=["All the way over to","Nearer to","Halfway between the two","Nearer to","All the way over to"];
const agSay=(x,n)=>n===2?AG_AT[2]:`${AG_AT[n]}: ${n<2?x.a[0]:x.b[0]}`;
const agLine=([q,why])=>`<li>${QUOTE(q)?qchip(q):`<span class="ag-q">${esc(q)}</span>`}<span>${rich(why,{plain:true})}</span></li>`;
const agWords=k=>String(nb("argue."+agId(k))||"").trim().split(/\s+/).filter(Boolean).length;
const agGood=(k,x)=>`<div class="ag-good" role="status"><h4>One good answer</h4><p>${rich(x.good)}</p><p class="note">Does it change your mind, or can you answer it? Look for a line it has left out.</p></div>`;
argueBody=(k,q)=>{const x=AGL[k];if(!x)return null;const n=nb("argue_at."+agId(k)),v=n==null||n===""?2:+n,open=(V.ag||{})[k];
  const side=s=>`<div class="ag-s"><b>${esc(x[s][0])}</b><details><summary>Two lines for this side</summary><ul>${x[s].slice(1).map(agLine).join("")}</ul></details></div>`;
  return `<div class="aq ag"><div><p class="xb-q">${rich(q)}</p>
   <div class="ag-m" style="--at:${v}"><div class="ag-c" aria-hidden="true">${ART.mantel?ART.mantel():""}</div><input type="range" min="0" max="4" step="1" value="${v}" data-in="agMove" data-k="${k}" aria-label="Where do you stand?" aria-valuetext="${esc(agSay(x,v))}"></div>
   <div class="ag-two">${side("a")}${side("b")}</div></div>
   <div><p class="aq-way">Move the candle to where you stand. Take that side in your first sentence. Then give the best line against yourself, and answer it.</p>
   ${ta("notes.argue."+agId(k),"I would say …",4,"Your answer to the question")}
   ${open===2?agGood(k,x):`<p class="row"><button type="button" class="btn" data-act="agGood" data-k="${k}">${open===1?"Show it anyway":"Compare with one good answer"}</button>${open===1?`<span class="note" role="status">Write a sentence of your own first. You will get more from it.</span>`:""}</p>`}</div></div>`};
IN.agMove=t=>{const k=t.dataset.k,x=AGL[k];nbSet("argue_at."+agId(k),+t.value);t.closest(".ag-m").style.setProperty("--at",t.value);t.setAttribute("aria-valuetext",agSay(x,+t.value));saveSoon()};
ACT.agGood=b=>{const k=b.dataset.k;V.ag=V.ag||{};V.ag[k]=agWords(k)>=8||V.ag[k]===1?2:1;const y=scrollY;rerender();scrollTo(0,y);const e=$(".ag-good")||$(`[data-act="agGood"][data-k="${k}"]`);if(e){if(e.matches(".ag-good"))e.tabIndex=-1;e.focus({preventScroll:true})}};
/* the whole set in one place: Write, Questions to argue (#write.argue) */
const agAll=()=>[["The staves",ACTL.filter(a=>AGL["act."+a.n]&&a.stretch&&frAllowed(a.n)).map(a=>["act."+a.n,actLabel(a.n),a.stretch])],
  ["Characters",S.first&&!frAllRead()?[]:PPL.filter(p=>AGL["person."+p.id]&&p.stretch).map(p=>["person."+p.id,p.name,p.stretch])],
  ["Themes",S.first&&!frAllRead()?[]:IDL.filter(i=>AGL["idea."+i.id]&&i.stretch).map(i=>["idea."+i.id,i.name,i.stretch])]].filter(g=>g[1].length);
WRITE_VIEWS.argue=()=>{const G=agAll(),L=G.flatMap(g=>g[1]);if(!L.length)return `${head("Write","Questions to argue","")}${empty("Read a stave first")}`;
  const cur=L.find(x=>x[0]===V.agK)||L.find(x=>x[0]==="person.scrooge")||L[0],i=L.indexOf(cur),n=L.filter(x=>agWords(x[0])).length;V.agK=cur[0];
  return `${head("Write","Questions to argue","Hard questions with more than one good answer. Decide where you stand, find the lines that prove it, and answer the other side.")}
  <div class="row"><label class="qf-f" for="ag-pick"><span class="lab">Question</span><select id="ag-pick" data-ch="agPick">${G.map(([h,l])=>`<optgroup label="${h}">${l.map(([k,nm,q])=>`<option value="${k}"${k===cur[0]?" selected":""}>${agWords(k)?"✓ ":""}${esc(nm)}: ${esc(q)}</option>`).join("")}</optgroup>`).join("")}</select></label></div>
  <section class="panel flat ag-one"><p class="lab">${esc(cur[1])}</p>${argueBody(cur[0],cur[2])}
  <p class="row"><button type="button" class="btn pri" data-act="agNext" data-k="${L[(i+1)%L.length][0]}">Another question</button>${goBtn(cur[0],cur[0].startsWith("act.")?"Go to "+cur[1]:"Read about "+cur[1].replace(/^The /,"the "),"sm")}</p>${n?`<p class="note">You have answered ${n} of ${L.length}. They are in your notebook.</p>`:""}</section>
  ${nextStep([["Strike a balance","Six lines, for or against one claim.",`data-go="write.ledger"`],["Essay planner","Turn your answer into three paragraphs.",`data-go="write.plan"`]])}`};
ACT.agNext=b=>{V.agK=b.dataset.k;rerender();scrollTo(0,0)};CH.agPick=t=>{V.agK=t.value;keepFocus("ag-pick")};
if(Object.keys(AGL).length){WRITE_CARDS.splice(WRITE_CARDS.findIndex(c=>c[0]==="ledger")+1,0,["argue","Questions to argue","Twenty-eight hard questions, with two sides to each.",()=>true]);WRITE_GROUPS.forEach(g=>{const j=g[2].indexOf("ledger");if(j>=0)g[2].splice(j+1,0,"argue")})}
