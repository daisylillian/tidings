/* ================= EIGHT FOR THE TREE =================
   games.eight: choose eight lines to know by heart. Each past question is a candle: one line lights it low, and two lines from different
   staves make it burn. Then a question is picked, and the pupil taps every line of theirs that would earn its place in the answer.
   Content: EIGHT (src/content/eight.js). Kept in U.notes.eight = {ids, say:{question id: a sentence}}, which saved work covers. */
const E8=typeof EIGHT!=="undefined"?EIGHT.filter(e=>QUOTE(e.qid)):[];
const E8_MAX=8,E8_READY=["q09","q15","q22","q29","q44","q59","q74","q75"];
const e8Ids=()=>arr((nb("eight")||{}).ids).filter(id=>E8.some(e=>e.qid===id));
const e8Pool=()=>E8.filter(e=>frAllowed(QUOTE(e.qid).act));
const e8Qs=()=>PQL.filter(p=>E8.some(e=>e.on[p.id]));
const e8For=(ids,pid)=>ids.filter(id=>E8.find(e=>e.qid===id).on[pid]);
/* 0 no line, 1 a line or two from the same stave, 2 at least two lines from different staves */
const e8Lit=(ids,pid)=>{const h=e8For(ids,pid);return !h.length?0:new Set(h.map(id=>QUOTE(id).act)).size>1?2:1};
const e8Name=p=>String(p.focus||"").replace(/^./,c=>c.toUpperCase());
const e8Save=ids=>{const o=nb("eight")||{};nbSet("eight",Object.assign({},o,{ids}));save()};
VIEW_GAMES.eight=()=>{
  if(!E8.length||!ART.xtree)return `${gameHead("Eight for the tree","")}${empty("Nothing here yet")}`;
  const st=GS.eight;return st&&st.pid?e8Test(st):e8Pick()};
function e8Pick(){
  const ids=e8Ids(),qs=e8Qs(),lit=qs.map(p=>e8Lit(ids,p.id)),burn=lit.filter(x=>x>1).length,all=burn===qs.length,full=ids.length>=E8_MAX;
  const near=ids.length&&!all?qs.filter((p,i)=>lit[i]<2):[];
  const line=e=>{const q=QUOTE(e.qid),n=ids.indexOf(e.qid),k=qs.filter(p=>e.on[p.id]).length;
    return `<li><button type="button" class="e8-l${n>=0?" on":""}" id="e8-${e.qid}" data-act="e8Tog" data-k="${e.qid}" aria-pressed="${n>=0}"${full&&n<0?" disabled":""}><span class="e8-n" aria-hidden="true">${n>=0?n+1:""}</span><span class="e8-t"><span class="e8-q">“${esc(q.text)}”</span><small>${esc(whoName(q.who,q))}. Helps with ${k} question${k===1?"":"s"}</small></span></button></li>`};
  const staves=[...new Set(e8Pool().map(e=>String(QUOTE(e.qid).act)))];
  return `${gameHead("Eight for the tree","The exam is closed book, so choose what to carry in. Hang eight lines. Each candle is a past question, and it burns when you have two lines for it from different staves.")}
  <section class="e8"><div class="e8-tree">${ART.xtree(Array.from({length:E8_MAX},(_,i)=>i<ids.length),lit,all)}
    <p class="e8-say" role="status">${!ids.length?"Start with a line you already know.":all?(ids.length<E8_MAX?`<b>Every candle is burning, with only ${ids.length} lines.</b> The rest of the tree is yours.`:"<b>Every candle is burning.</b> These eight reach every past question."):full?`<b>${burn} of ${qs.length} are burning.</b> Swap a line to reach the others.`:`<b>${ids.length} of 8 hung.</b> ${burn} of ${qs.length} candles are burning.`}</p>
    <div class="row">${ids.length>=4?`<button type="button" class="btn pri" data-act="e8Go">Test my lines on a question</button>`:""}${ids.length?`<button type="button" class="btn sm" data-act="e8Clear">Take them all down</button>`:`<button type="button" class="btn" data-act="e8Ready">Show me a good eight</button>`}</div>
    <p class="note" data-d="3">Harder: it can be done with six. It cannot be done with five.</p></div>
   <div class="e8-lines"><p class="e8-bar" aria-hidden="true"><b>${ids.length}</b> of 8 hung <span>${qs.map((p,i)=>`<i class="${["","half","lit"][lit[i]]}"></i>`).join("")}</span></p>${staves.map(n=>`<h3 class="lh">${esc(actLabel(n))}</h3><ul>${e8Pool().filter(e=>String(QUOTE(e.qid).act)===n).map(line).join("")}</ul>`).join("")}</div>
   <div class="e8-qs"><h3 class="lh">The questions</h3><ul>${qs.map((p,i)=>`<li class="${["","half","lit"][lit[i]]}"><b>${esc(e8Name(p))}</b><span>${lit[i]>1?`${e8For(ids,p.id).length} lines`:lit[i]?(e8For(ids,p.id).length>1?"all from one stave":"one line"):"none yet"}</span></li>`).join("")}</ul>${near.length?`<p class="note">A line that would help most: ${(()=>{const c=e8Pool().filter(e=>!ids.includes(e.qid)).map(e=>[e,near.filter(p=>e8Lit(ids.concat(e.qid),p.id)>e8Lit(ids,p.id)).length]).sort((a,b)=>b[1]-a[1])[0];return c&&c[1]?`“${esc(QUOTE(c[0].qid).text)}”`:"none of these: swap one"})()}.</p>`:""}</div></section>`}
function e8Test(st){const p=PQ(st.pid),ids=e8Ids(),ok=id=>!!E8.find(e=>e.qid===id).on[p.id],done=st.done,right=ids.filter(ok),hit=right.filter(id=>st.pick.includes(id)).length;
  const opt=id=>{const q=QUOTE(id),on=st.pick.includes(id),w=E8.find(e=>e.qid===id).on[p.id];
    return `<li class="${done?(w?"right":"out"):""}"><button type="button" class="e8-l${on?" on":""}" id="e8t-${id}" data-act="e8Pick" data-k="${id}" aria-pressed="${on}"${done?" disabled":""}><span class="e8-n" aria-hidden="true">${on?"✓":""}</span><span class="e8-t"><span class="e8-q">“${esc(q.text)}”</span><small>${esc(actLabel(q.act))}</small></span></button>${done&&(w||on)?`<p class="e8-w">${w?rich(w):"Further from the question than the green ones. If you can say why it fits, it still might."}</p>`:""}</li>`};
  return `${gameHead("Eight for the tree","A question has been picked. Tap every line of yours that would earn its place in the answer.")}
  <section class="panel flat e8-test">${pqBlock(p)}
   <ul class="e8-opts">${ids.map(opt).join("")}</ul>
   ${done?`<div class="gfb" role="status"><p><b>${right.length?`You found ${hit} of the ${right.length} that work.`:"None of your lines was chosen for this one."}</b> ${right.length<2?"Your tree has a gap here. Go back and swap a line.":new Set(right.map(id=>QUOTE(id).act)).size>1?"Two of these from different staves would carry you through the whole novella.":"They all come from one stave, so add one from somewhere else."}</p></div>
    ${right.length?`<h3 class="lh">Now you</h3>${ta("notes.eight.say."+p.id,"Dickens …",2,"One sentence for this question, with one of these lines in it")}`:""}
    <div class="row"><button type="button" class="btn pri" data-act="e8Go" data-next>Another question</button><button type="button" class="btn" data-act="e8Back">Back to the tree</button>${goBtn("steps.essay."+p.id,"Plan this question")}</div>`
   :`<div class="row"><button type="button" class="btn pri" data-act="e8Check"${st.pick.length?"":" disabled"}>Check</button><button type="button" class="btn" data-act="e8Back">Back to the tree</button></div>`}</section>`}
const e8Re=b=>{rerender();const x=b&&b.dataset.k&&(document.getElementById("e8-"+b.dataset.k)||document.getElementById("e8t-"+b.dataset.k));if(x)x.focus({preventScroll:true})};
ACT.e8Tog=b=>{const k=b.dataset.k,ids=e8Ids();if(ids.includes(k))e8Save(ids.filter(x=>x!==k));else if(ids.length<E8_MAX)e8Save(ids.concat(k));e8Re(b)};
ACT.e8Ready=()=>{e8Save(E8_READY.filter(k=>e8Pool().some(e=>e.qid===k)));rerender()};
ACT.e8Clear=()=>{V.e8was=e8Ids();e8Save([]);rerender();toastUndo("The tree is bare.","e8Undo")};
ACT.e8Undo=()=>{e8Save(arr(V.e8was));rerender()};
ACT.e8Go=()=>{const seen=arr(GS.eight&&GS.eight.seen),qs=e8Qs(),left=qs.filter(p=>!seen.includes(p.id)),p=shuffle(left.length?left:qs)[0];GS.eight={pid:p.id,pick:[],done:false,seen:(left.length?seen:[]).concat(p.id)};rerender();scrollTo(0,0)};
ACT.e8Pick=b=>{const st=GS.eight,k=b.dataset.k;if(!st||st.done)return;st.pick=st.pick.includes(k)?st.pick.filter(x=>x!==k):st.pick.concat(k);e8Re(b)};
ACT.e8Check=()=>{GS.eight.done=true;bump("eight");rerender()};
ACT.e8Back=()=>{GS.eight={seen:arr(GS.eight&&GS.eight.seen)};rerender();scrollTo(0,0)};
gameCards.push(["eight","Eight for the tree","Which eight lines reach the most past questions? Choose, then test them.",()=>E8.length>0,()=>{const n=e8Ids().length;return n?`${n} of 8 hung`:""}]);
{const g=GAME_GROUPS.find(x=>x[0]==="think");if(g)g[3].unshift("eight")}
