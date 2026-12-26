/* ================= A RUN OF BOARDS =================
   Classroom: line up the boards for a lesson, then run them in Board mode from the arrow keys or a clicker. Forward uncovers the next answer, or shows the answer to a hinge
   question, and then goes to the next board. Back covers an answer up again, or goes back a board. The order is kept in U.notes.cls_run, on this computer. */
const BR_PIC={donow:"candle",dark:"lantern",moment:"window",cold:"hat",timer:"watch",quote:"quill",explode:"lens",voice:"book",hinge:"key",argue:"scales",debate:"knot",pastq:"paper",model:"ledger",exit:"envelope",teams:"holly",class:"journal",grade:"wreath",bingo:"card",month:"calendar",sound:"nightcap",job:"candle",fit:"scarf",pencil:"lens",painter:"palette",freeze:"bust",wind:"vane",next:"stairs"};
const BR_SETS=[["A first look",["donow","moment","quote","voice","exit"]],["Talk about it",["cold","argue","debate","exit"]],["Exam practice",["donow","pastq","model","grade","timer"]],["Has it gone in?",["donow","hinge","teams","exit"]]];
const brName=k=>(BOARDS.find(b=>b[0]===k)||[])[1]||"";
const brRun=()=>arr(nb("cls_run")).filter(brName);
const brSeq=()=>{const r=brRun();return r.length?r:CLS_GROUPS.flatMap(([,ks])=>BOARDS.filter(([k])=>ks?ks.includes(k):!CLS_GROUPS.some(g=>g[1]&&g[1].includes(k))).map(b=>b[0]))};
function brPanel(){const r=brRun();return `<details class="br"${V.br||r.length?" open":""}><summary>Line up a lesson</summary><p>Choose a set, or choose any board and add it. In Board mode the arrow keys, or a clicker, uncover each answer and then move on.</p>
  <div class="row" role="group" aria-label="Ready-made orders"><span class="lab">Ready made</span>${BR_SETS.map(([t],i)=>`<button type="button" class="btn sm" data-act="brSet" data-i="${i}">${t}</button>`).join("")}<button type="button" class="btn sm" id="br-add" data-act="brAdd" data-k="${V.cls}">Add ${esc(brName(V.cls))} to the lesson</button></div>
  ${r.length?`<ol class="br-rail">${r.map((k,i)=>`<li${V.brNew===i?' class="new"':""}><button type="button" data-act="brDrop" data-i="${i}" aria-label="Take ${esc(brName(k))} out of the lesson, number ${i+1}"><span class="br-p" aria-hidden="true">${artOf("symbol",BR_PIC[k]||"board")}</span><b>${i+1}. ${esc(brName(k))}</b></button></li>`).join("")}</ol>
  <p class="row"><button type="button" class="btn pri" data-act="brGo">Start the lesson</button><button type="button" class="btn" data-act="brClear">Clear</button><span class="note">Tap a slate to take it off the string.</span></p>`:""}</details>`}
{const _c=VIEWS.classroom;VIEWS.classroom=(a,b)=>{const q=brSeq(),i=q.indexOf(V.cls);
  return _c(a,b)
  .replace(/<p class="cls-for">|<section class="board" id="board"/,m=>brPanel()+m)
  .replace('<button type="button" class="btn sm board-exit"',()=>`<nav class="br-nav" aria-label="Boards in order"><button type="button" class="btn sm" data-act="brMove" data-v="-1"${i<=0?" disabled":""}>Back</button><span class="br-dots" aria-hidden="true">${q.map((k,j)=>`<i${j===i?' class="on"':j<i&&i>=0?' class="was"':""}></i>`).join("")}</span><span class="sr">Board ${i+1} of ${q.length}</span><button type="button" class="btn sm" data-act="brMove" data-v="1"${i>=q.length-1?" disabled":""}>Next board</button></nav><button type="button" class="btn sm board-exit"`)}}
const brTo=k=>{V.cls=k;rerender();scrollTo(0,0)};
const brDraw=id=>{const y=scrollY;rerender();V.brNew=null;scrollTo(0,y);const e=id&&$("#"+id);if(e)e.focus({preventScroll:true})};
ACT.brAdd=b=>{const r=brRun();r.push(b.dataset.k);nbSet("cls_run",r);V.br=1;V.brNew=r.length-1;brDraw(b.id)};
ACT.brDrop=b=>{const r=brRun();r.splice(+b.dataset.i,1);nbSet("cls_run",r);V.br=1;brDraw()};
ACT.brSet=b=>{nbSet("cls_run",BR_SETS[+b.dataset.i][1].slice());V.br=1;brDraw()};
ACT.brClear=()=>{nbSet("cls_run",[]);V.br=1;brDraw()};
ACT.brGo=()=>{const k=brRun()[0];if(!k)return;V.cls=k;if(R.dataset.boardmode===undefined)ACT.clsBoardMode();brTo(k)};
ACT.brMove=b=>{const q=brSeq(),i=q.indexOf(V.cls)+(+b.dataset.v);if(q[i])brTo(q[i])};
function brStep(d){const q=brSeq(),i=q.indexOf(V.cls),C=$$("#board .cover");
  if(d>0){const w=$('#board [data-act="wdTurn"]');if(w)return ACT.wdTurn(w);const c=C.find(x=>!x.classList.contains("shown"));if(V.cls==="hinge"&&V.clsHo&&!V.clsHo.s)return ACT.bdHinge();if(c){c.classList.add("shown");c.scrollIntoView({block:"nearest"});return}const nx=$('#board [data-act="jbAt"].pri');if(nx)return ACT.jbAt(nx);if(q[i+1])return brTo(q[i+1]);toast("That is the last board")}
  else{const c=C.filter(x=>x.classList.contains("shown")).pop();if(c){c.classList.remove("shown");return}if(i>0)brTo(q[i-1])}}
document.addEventListener("keydown",e=>{if(ROUTE.v!=="classroom"||R.dataset.boardmode===undefined||e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest("input,textarea,select,dialog")))return;
  const d=e.key==="ArrowRight"||e.key==="PageDown"?1:e.key==="ArrowLeft"||e.key==="PageUp"?-1:0;if(d){e.preventDefault();brStep(d)}});
