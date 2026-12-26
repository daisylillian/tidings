/* ================= HOMEWORK TO SET =================
   #homework.<n>.<i>   n a stave ("1" to "5") or "exam", i the size (0, 1, 2). A note to copy, print four to a page or put on the board, and a one-minute
   check for the start of the next lesson. Content: HOMEWORK (src/content/homework.js). Nothing is saved. */
const HWK=typeof HOMEWORK!=="undefined"?HOMEWORK:[];
const hkName=h=>h.n==="exam"?"The exam question":actLabel(h.n),HK_SIZE=["A short one","A line or a scene","A paragraph"];
const hkDo=x=>x.do.map(([t,r,w])=>[t,w]);
const hkText=(h,x)=>[`A Christmas Carol homework: ${x.t}`,`About ${x.min} minutes`,"",...hkDo(x).map(([t,w],i)=>`${i+1}. ${t} (${w})`),"",`Bring: ${x.bring}`,`Want to do more? ${x.more}`].join("\n");
const hkNote=(h,x,links)=>`<div class="hk-n"><h3>${esc(x.t)}</h3><p class="hk-m">About ${x.min} minutes</p><ol>${x.do.map(([t,r,w])=>`<li>${rich(t,{plain:true})}<span>${links?`<button type="button" class="link" data-go="${r}">${esc(w)}</button>`:esc(w)}</span></li>`).join("")}</ol><p><b>Bring:</b> ${rich(x.bring,{plain:true})}</p><p><b>Want to do more?</b> ${rich(x.more,{plain:true})}</p></div>`;
VIEWS.homework=(a,b)=>{if(!HWK.length)return `${head("Classroom","Homework to set","")}${empty("Not written yet")}`;
  const h=HWK.find(x=>x.n===a)||HWK[0],i=Math.min(2,Math.max(0,+b||0)),x=h.sets[i];
  return `${head("Classroom","Homework to set","Choose a stave and a length. Copy the note into your homework system, or print it. The question for next lesson shows who has done it.")}
  <div class="qfc no-print">${qfcRow("What",HWK.map(y=>[y.n,hkName(y)]),h.n,"hkGo")}${qfcRow("How long",h.sets.map((y,k)=>[String(k),`${y.min} minutes: ${HK_SIZE[k].toLowerCase()}`]),String(i),"hkSize")}</div>
  <div class="hk"><div class="hk-l">${ART.errand?`<div class="hk-p" aria-hidden="true">${ART.errand()}</div>`:""}${hkNote(h,x,true)}
   <div class="row no-print"><button type="button" class="btn pri" data-act="hkCopy">Copy the note</button><button type="button" class="btn" data-act="printPage" data-what="homework">Print four to a page</button></div></div>
   <section class="hk-r"><h3 class="lh">At the start of next lesson</h3><p class="hk-q">${rich(x.check[0],{plain:true})}</p>${hold(rich(x.check[1],{plain:true}))}
    <p class="note">One minute, on paper, before anything else. It is quicker than collecting books, and it is hard to answer without having done the work.</p>
    <h3 class="lh">If somebody could not do it</h3><p>Offer the ${h.sets[0].min}-minute one instead. It covers what the lesson will need.</p>
    <h3 class="lh">Work done on a screen</h3><p>Everything typed is kept in My notebook on that device. A pupil can copy it out from there and send it to you, or bring it on paper.</p></section></div>
  <div class="hk-4" data-print="homework" aria-hidden="true">${[0,1,2,3].map(()=>hkNote(h,x,false)).join("")}</div>
  ${nextStep([["Sheets to print","Worksheets, extracts, quizzes and plans on A4.",`data-go="sheets"`],["A whole lesson","Fifty minutes, ready for the board.",`data-go="lesson"`]])}`};
ACT.hkGo=b=>go("homework."+b.dataset.k+"."+(ROUTE.b||0));ACT.hkSize=b=>go("homework."+(ROUTE.a||HWK[0].n)+"."+b.dataset.k);
ACT.hkCopy=()=>{const h=HWK.find(x=>x.n===ROUTE.a)||HWK[0];copyText(hkText(h,h.sets[Math.min(2,+ROUTE.b||0)]))};
/* a way in from Classroom, beside A whole lesson */
{const _c=VIEWS.classroom;VIEWS.classroom=(a,b)=>_c(a,b).replace(/(<div class="ls-ws">[\s\S]*?)(<\/div><\/div><div class="row cls-tools">)/,(m,x,y)=>x+(HWK.length?goBtn("homework","Homework to set","sm"):"")+y)}
