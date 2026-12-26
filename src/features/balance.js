/* Two writing tools (content/balance.js).
   #write.ledger   Strike a balance: six quotations entered in a ledger, for or against a claim, then the balance struck in one sentence.
                   U.notes.ledger.<claim>.<quotation>="f"|"a", U.notes.ledger_text.<claim>.
   #write.fade     Lose the frame: one move, three goes. A whole frame, then the first words only, then just the jobs. U.notes.fade_text.<move><go>. */
const BLC=typeof BALANCE!=="undefined"?BALANCE:[],FDE=typeof FADE!=="undefined"?FADE:[];
WRITE_CARDS.push(["ledger","Strike a balance","Six quotations, for or against a claim. Then say which side is stronger.",()=>BLC.length>0],["fade","Lose the frame","The same move three times, with less help each time.",()=>FDE.length>0]);
WRITE_GROUPS[0][2].push("ledger");WRITE_GROUPS[1][2].splice(1,0,"fade");
const bcBook=id=>{const o=nb("ledger."+id);return isObj(o)?o:{}},BC_S={f:"for",a:"against"};
const bcLate=x=>x.e.some(e=>{const q=QUOTE(e.q);return q&&!frAllowed(q.act)});
WRITE_VIEWS.ledger=()=>{const L=BLC.filter(x=>!bcLate(x));if(!L.length)return `${head("Write","Strike a balance","")}${BLC.length?frLocked(5):empty("Not written yet")}`;
  const T=V.bc||(V.bc={id:L[0].id,last:""}),x=L.find(y=>y.id===T.id)||L[0],B=bcBook(x.id),left=x.e.filter(e=>!B[e.q]),cur=left[0],last=x.e.find(e=>e.q===T.last&&B[e.q]),n=L.indexOf(x);
  const page=s=>{const R=x.e.filter(e=>B[e.q]===s);return `<div class="bc-p"><h3 class="bc-h">${s==="f"?"For":"Against"}</h3><table><thead><tr><th scope="col">Entry</th><th scope="col">Stave</th></tr></thead><tbody>${R.map(e=>`<tr class="${e.q===T.last?"new":""}"><td>${esc(QUOTE(e.q).text)}</td><td>${esc(String(QUOTE(e.q).act))}</td></tr>`).join("")}${`<tr class="bc-e"><td></td><td></td></tr>`.repeat(Math.max(0,3-R.length))}</tbody><tfoot><tr><td>Entries</td><td>${R.length}</td></tr></tfoot></table></div>`};
  return `${head("Write","Strike a balance","Enter each quotation for or against the claim. Then look at both pages and strike the balance.")}
  <div class="row"><label class="qf-f" for="bc-q"><span class="lab">Claim</span><select id="bc-q" data-ch="bcClaim">${L.map(y=>`<option value="${y.id}"${y===x?" selected":""}>${esc(y.say)}</option>`).join("")}</select></label></div>
  <div class="bc"><div class="bc-now">
   <p class="bc-say">${esc(x.say)}</p>
   ${last?`<div class="bc-why" role="status"><p><b>${last.side==="e"?"This one could go on either page.":last.side===B[last.q]?"Yes, "+BC_S[last.side]+".":"You entered it "+BC_S[B[last.q]]+". It is easier to use "+BC_S[last.side]+"."}</b> ${rich(last.t)}</p>${last.side!=="e"&&last.side!==B[last.q]?`<div class="row"><button type="button" class="btn sm" data-act="bcMove" data-q="${last.q}">Move it across</button></div>`:""}</div>`:""}
   ${cur?`<div class="bc-e1">${gtSlide(partRef(cur.q),true,"",true)}<div><p class="note">Entry ${x.e.length-left.length+1} of ${x.e.length}</p><p class="bc-line">“${esc(QUOTE(cur.q).text)}”</p><p class="note">${esc(whoName(QUOTE(cur.q).who,QUOTE(cur.q)))}, ${actLabel(QUOTE(cur.q).act)}</p></div></div><div class="row"><button type="button" class="btn pri" data-act="bcPut" data-q="${cur.q}" data-s="f">For</button><button type="button" class="btn pri" data-act="bcPut" data-q="${cur.q}" data-s="a">Against</button></div>`
    :`<h3 class="lh">Strike the balance</h3><p>Which page is stronger? A page with more entries does not always win.</p>${ta("notes.ledger_text."+x.id,"Although …, …",3,"Your judgement on the claim, in one sentence")}
     <details class="fold"><summary>One way to strike it</summary><div class="fold-body"><p>${rich(x.bal)}</p><p class="note">“Although” lets you admit the other page and still come down on one side.</p></div></details>
     <div class="row">${n<L.length-1?`<button type="button" class="btn pri" data-act="bcGo" data-id="${L[n+1].id}">Next claim</button>`:""}<button type="button" class="btn" data-act="bcClear">Empty the ledger</button></div>`}</div>
   <div class="bc-b" aria-label="The ledger">${page("f")}${page("a")}</div></div>
  ${nextStep([["Essay planner","Turn the balance into three paragraphs.",`data-go="write.plan"`],["Whole essays","See a judgement carried through to the end.",`data-go="essays"`]])}`};
ACT.bcPut=b=>{nbSet("ledger."+V.bc.id+"."+b.dataset.q,b.dataset.s);V.bc.last=b.dataset.q;bump("ledger");const y=scrollY;rerender();scrollTo(0,y)};
ACT.bcMove=b=>{const k="ledger."+V.bc.id+"."+b.dataset.q;nbSet(k,nb(k)==="f"?"a":"f");const y=scrollY;rerender();scrollTo(0,y)};
ACT.bcClear=()=>{nbSet("ledger."+V.bc.id,{});V.bc.last="";rerender()};
ACT.bcGo=b=>{V.bc={id:b.dataset.id,last:""};rerender();scrollTo(0,0)};CH.bcClaim=t=>{V.bc={id:t.value,last:""};keepFocus("bc-q")};

const fdKey=(x,i)=>"fade_text."+x.id+(i+1),fdDone=(x,i)=>wcount(nb(fdKey(x,i)))>=12;
const fdSlots=s=>esc(s).replace(/\[([^\]]+)\]/g,'<span class="fa-s">$1</span>');
WRITE_VIEWS.fade=()=>{const F=FDE.filter(x=>x.goes.every(g=>frAllowed(QUOTE(g.q).act)));if(!F.length)return `${head("Write","Lose the frame","")}${FDE.length?frLocked(5):empty("Not written yet")}`;
  const T=V.fa||(V.fa={id:(F.find(x=>!fdDone(x,2))||F[0]).id,i:-1,see:false}),x=F.find(y=>y.id===T.id)||F[0];if(T.i<0){T.i=x.goes.findIndex((_,k)=>!fdDone(x,k));if(T.i<0)T.i=0}
  const g=x.goes[T.i],q=QUOTE(g.q),H=["The whole frame","First words only","No frame"];
  return `${head("Write","Lose the frame","A frame helps you begin. Here you use one, then half of one, then none.")}
  <p class="advice-label"><span class="badge lab-note">Advice, not an AQA rule</span> These are ways of writing one part of a paragraph. An examiner is looking for the thinking in it.</p>
  <div class="fa-m" role="group" aria-label="Choose a move">${F.map(y=>`<button type="button" class="fa-b" data-act="faSet" data-id="${y.id}" aria-pressed="${y===x}"><b>${esc(y.t)}</b><span class="fa-g" role="img" aria-label="${y.goes.filter((_,k)=>fdDone(y,k)).length} of 3 written">${y.goes.map((_,k)=>`<i class="${fdDone(y,k)?"on":""}"></i>`).join("")}</span></button>`).join("")}</div>
  <section class="fa"><div class="fa-l">${gtSlide(partRef(g.q),true,"",true)}<blockquote class="bc-line">“${esc(q.text)}”</blockquote><p class="note">${esc(whoName(q.who,q))}, ${actLabel(q.act)}</p></div>
   <div class="fa-r"><ol class="fa-steps">${H.map((h,k)=>`<li><button type="button" class="link" data-act="faGo" data-i="${k}"${k===T.i?` aria-current="step"`:""}>${h}</button></li>`).join("")}</ol>
    <h3 class="h3">${esc(x.t)}</h3><p class="note">${esc(x.d)}</p>
    ${g.frame?`<p class="fa-f">${fdSlots(g.frame)}</p><p class="note">Fill each underlined gap with something about this line.</p>`:g.start?`<ul class="fa-f">${g.start.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`:`<ul class="fa-f">${g.jobs.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`}
    ${ta("notes."+fdKey(x,T.i),"Write it in your own words …",5,x.t+": "+H[T.i])}
    <div class="row"><button type="button" class="btn" data-act="faSee" aria-expanded="${T.see}">${T.see?"Hide the example":"Compare with an example"}</button>${T.i<2?`<button type="button" class="btn pri" data-act="faGo" data-i="${T.i+1}">Next go, with less help</button>`:F.indexOf(x)<F.length-1?`<button type="button" class="btn pri" data-act="faSet" data-id="${F[F.indexOf(x)+1].id}">Next move</button>`:""}</div>
    ${T.see?`<div class="sn-a" role="status"><p><b>One way of writing it.</b> ${rich(g.ex)}</p><p class="note">Yours should say something different. Check that it quotes a word, explains it and gets back to the point.</p></div>`:""}</div></section>
  ${nextStep([["Draft, revise, compare","Write the whole paragraph, then improve it.",`data-go="write.drc"`],["Climb the ladder","Take one line up five steps, from what it says to why it matters.",`data-go="games.ladder"`]])}`};
ACT.faSet=b=>{V.fa={id:b.dataset.id,i:-1,see:false};const y=scrollY;rerender();scrollTo(0,y)};
ACT.faGo=b=>{V.fa.i=+b.dataset.i;V.fa.see=false;const y=scrollY;rerender();scrollTo(0,y)};
ACT.faSee=()=>{const T=V.fa;if(!T.see&&wcount(nb(fdKey(FDE.find(x=>x.id===T.id),T.i)))<5){toast("Write yours first, even roughly. Then compare.");return}T.see=!T.see;const y=scrollY;rerender();scrollTo(0,y)};
