/* ================= TWO TEAMS (a Classroom board) and QUOTATION CARDS (#organiser.print) =================
   teams: Holly against Ivy. Four kinds of question, each worth one to four berries; the wall is built from the bank, so it follows the
   board's focus and how far the class has read. The state lives in V only: nothing is saved. */
const TQ_CAT=[["who","Who says it?"],["next","Finish the line"],["stave","Which stave?"],["show","What does it show?"]];
const TQ_TEAM=[["holly","Holly"],["ivy","Ivy"]];
function tqWall(){const pool=focusQ(true).filter(q=>!q.sd),core=shuffle(pool.filter(q=>q.core)),rest=shuffle(pool.filter(q=>!q.core)),used=new Set();
  const take=(hard,ok)=>{const l=(hard?rest.concat(core):core.concat(rest)).filter(ok),q=l.find(x=>!used.has(x.id))||l[0]||pool[0];if(q)used.add(q.id);return q&&q.id};
  const long=q=>q.text.split(" ").length>5,said=q=>q.who&&q.who!=="narrator";
  return TQ_CAT.map(([k])=>[1,2,3,4].map(n=>({k,n,q:take(n>2,k==="next"?long:k==="who"?(n>2?()=>true:said):()=>true)})))}
/* a new focus, or a different stave read up to, makes a new wall */
const tqKey=()=>focusQ(true).map(q=>q.id).join(" ");
const tqState=()=>V.tq&&V.tq.key===tqKey()?V.tq:(V.tq={key:tqKey(),wall:tqWall(),done:{},s:{holly:0,ivy:0},turn:"holly",open:""});
function tqAsk(c){const q=QUOTE(c.q);if(!q)return ["",""];const w=q.text.split(" "),cut=Math.ceil(w.length/2);
  return c.k==="who"?[`Who says “${q.text}”?`,whoName(q.who,q)+", "+actLabel(q.act)]:c.k==="stave"?[`Which stave is this from, and what is happening? “${q.text}”`,actLabel(q.act)+(q.moment?": "+q.moment:"")]
   :c.k==="next"?[`Finish the line: “${w.slice(0,cut).join(" ")} …”`,"“"+q.text+"” "+whoName(q.who,q)+"."]:[`What does this line show? “${q.text}” Say it in one sentence, with a reason.`,(q.ex&&q.ex.says)||""]}
const tqBerry=n=>`<span class="tq-br" aria-hidden="true">${"<i></i>".repeat(n)}</span>`;
function tqBoard(){const st=tqState(),left=16-Object.keys(st.done).length,c=st.open&&st.wall[+st.open[0]][+st.open[1]];
  const score=`<div class="tq-s">${TQ_TEAM.map(([k,n])=>`<p class="tq-t tq-${k}${st.turn===k&&left?" on":""}"><b>${n}</b> <span>${st.s[k]}</span>${st.turn===k&&left?"<small>to choose</small>":""}</p>`).join("")}</div>`;
  if(c){const [q,a]=tqAsk(c);return `${score}<p class="note">${esc(TQ_CAT[+st.open[0]][1])} for ${c.n} ${c.n===1?"berry":"berries"}. ${TQ_TEAM.find(t=>t[0]===st.turn)[1]} answer first; if they miss, the other team may try.</p><p class="board-big">${esc(q)}</p><p>${hold(esc(a))}</p>
    <div class="row">${TQ_TEAM.map(([k,n])=>`<button type="button" class="btn" data-act="tqWin" data-v="${k}">${n} got it</button>`).join("")}<button type="button" class="btn" data-act="tqWin" data-v="">Nobody did</button></div>`}
  if(!left){const d=st.s.holly-st.s.ivy;return `${score}<p class="board-big">${d?`${d>0?"Holly":"Ivy"} win by ${Math.abs(d)}.`:"A draw. Both teams bear the crown."}</p><p class="note">Before you go: each team chooses the best line it heard, and says what it proves.</p><p class="row"><button type="button" class="btn" data-act="tqNew">Play again</button></p>`}
  return `${score}<table class="tq-w"><thead><tr>${TQ_CAT.map(([,l])=>`<th scope="col">${esc(l)}</th>`).join("")}</tr></thead><tbody>${[0,1,2,3].map(r=>`<tr>${TQ_CAT.map(([,l],i)=>{const d=st.done[i+""+r];return `<td><button type="button" data-act="tqOpen" data-v="${i}${r}" ${d!=null?"disabled":""} class="${d?"tq-"+d:""}" aria-label="${esc(l)} for ${r+1}${d!=null?", done":""}">${d!=null?"":tqBerry(r+1)}</button></td>`}).join("")}</tr>`).join("")}</tbody></table>
   <p class="note">Teams take turns to choose. Harder questions are worth more berries.</p><p class="row"><button type="button" class="btn" data-act="tqNew">New questions</button></p>`}
const tqRedraw=()=>{const y=scrollY;rerender();scrollTo(0,y)};
ACT.tqOpen=b=>{V.tq.open=b.dataset.v;tqRedraw()};
ACT.tqWin=b=>{const st=V.tq,c=st.wall[+st.open[0]][+st.open[1]],v=b.dataset.v;st.done[st.open]=v;if(v)st.s[v]+=c.n;st.open="";st.turn=st.turn==="holly"?"ivy":"holly";tqRedraw()};
ACT.tqNew=()=>{V.tq=null;tqRedraw()};
BOARDS.splice(Math.max(0,BOARDS.findIndex(b=>b[0]==="bingo")),0,["teams","Two teams"]);
{const _b=boardBody;boardBody=k=>k==="teams"?tqBoard():_b(k)}

/* ---------- cards to print: the line on the left, who, when and why it matters on the right, to fold down the middle ---------- */
const PC_SET=()=>[["core","The core lines",QB.filter(q=>q.core)],["kept","The lines I have kept",QB.filter(q=>isKept(q.id))]].concat(ACTL.filter(a=>actNo(a.n)>0).map(a=>["s"+actNo(a.n),actLabel(a.n),QB.filter(q=>actNo(q.act)===actNo(a.n))]));
function printCards(){const S_=PC_SET(),k=S_.some(s=>s[0]===V.pcSet)?V.pcSet:"core",l=S_.find(s=>s[0]===k)[2].filter(q=>frAllowed(q.act)&&!q.sd);
  return `${head("Revise from cards","Cards to print","Print on one side, cut along the solid lines and fold down the middle. The line is on the front, and who, when and why is on the back.")}
  <div class="row no-print" role="group" aria-label="Which lines">${S_.map(([v,n,x])=>`<button type="button" class="tog" data-act="pcSet" data-v="${v}" aria-pressed="${v===k}">${esc(n)} (${x.length})</button>`).join("")}</div>
  <div class="row no-print"><button type="button" class="btn pri" data-act="printPage" data-what="cards"${l.length?"":" disabled"}>Print ${l.length} cards</button><label class="pc-w"><input type="checkbox" data-ch="pcBlank"${V.pcBlank?" checked":""}> Leave the backs blank, to write myself</label></div>
  ${l.length?`<div class="qc-s" data-print="cards">${l.map(q=>`<div class="qc"><p class="qc-f">“${esc(q.text)}”</p><div class="qc-b">${V.pcBlank?`<p><b>Who, and which stave?</b></p><p><b>What does it show?</b></p>`:`<p><b>${esc(whoName(q.who,q))}</b> ${esc(actLabel(q.act))}${q.moment?", "+esc(q.moment):""}</p><p>${esc((q.ex&&q.ex.says)||"")}</p>`}</div></div>`).join("")}</div>`:empty("Nothing kept yet","Press Keep beside a quotation and it will be here.")}`}
ACT.pcSet=b=>{V.pcSet=b.dataset.v;tqRedraw()};CH.pcBlank=t=>{V.pcBlank=t.checked;tqRedraw()};
{const _o=VIEWS.organiser;VIEWS.organiser=(a,b)=>a==="print"?printCards():_o(a,b)}
