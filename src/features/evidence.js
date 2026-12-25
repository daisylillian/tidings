/* ================= EVIDENCE, LINKS, THE LADDER AND CHECK YOURSELF (seventh pass, 9 Dec 2026) =================
   games.pick[.<past question id>] (Pick the evidence) and games.link (Link it), ported by idea from Reckoning;
   games.ladder[.<ladder id>] (Climb the ladder); a Check yourself panel on every stave page, from HINGES.
   Content: PICKS, LINKS, LADDERS, LADDER_STEPS (src/content/evidence.js); HINGES (src/content/classroom.js).
   Kept under U.notes, so saved work covers it: pick.<past question id> {c:[quote ids], done, good, line}, play.pick {best},
   play.link {best, plays}, play.ladder {done:[ladder ids]}. Check yourself answers last only for the visit (V.hng). */
const PK_L=typeof PICKS!=="undefined"?PICKS:[],LK_L=typeof LINKS!=="undefined"?LINKS:[];
const LD_L=typeof LADDERS!=="undefined"?LADDERS:[],LD_S=typeof LADDER_STEPS!=="undefined"?LADDER_STEPS:[];
pkOf=id=>PK_L.find(p=>p.pq===id&&PQ(p.pq));
const pkSeed=s=>[...String(s)].reduce((n,c)=>(n*31+c.charCodeAt(0))%9973,7);
const pkIds=p=>[...arr(p.best).map(x=>x.id),...arr(p.alt).map(x=>x.id),p.trap&&p.trap.id,...arr(p.other)].filter(id=>id&&QUOTE(id));
const pkLines=p=>shuffleStable(pkIds(p),pkSeed(p.pq));
function pkKind(p,id){const b=arr(p.best).find(x=>x.id===id);if(b)return {k:"best",tag:b.role||"One of ours",why:b.why};
  const a=arr(p.alt).find(x=>x.id===id);if(a)return {k:"alt",tag:"Also strong",why:a.why};
  if(p.trap&&p.trap.id===id)return {k:"trap",tag:"Tempting",why:p.trap.why};return {k:"other",tag:"",why:""}}
const pkState=id=>nb("pick."+id)||{};
const pkDone=()=>PK_L.filter(p=>pkState(p.pq).done).length;
const evWho=q=>`${esc(whoName(q.who,q))}, ${esc(actLabel(q.act))}`;

/* ---------- Pick the evidence ---------- */
VIEW_GAMES.pick=(a,b)=>{
  const list=PK_L.filter(p=>PQ(p.pq));
  if(!list.length)return gameHead("Pick the evidence","")+empty("Nothing here yet");
  const cur=pkOf(b)||pkOf(V.pkq)||list[0];V.pkq=cur.pq;
  const p=PQ(cur.pq),st=pkState(cur.pq),chosen=arr(st.c),done=!!st.done;
  const ids=pkLines(cur),shown=ids.filter(id=>frAllowed(QUOTE(id).act)),hidden=ids.length-shown.length;
  const line=id=>{const q=QUOTE(id),on=chosen.includes(id),v=done?pkKind(cur,id):null;
    const cls=v?(v.k==="best"||v.k==="alt"?(on?" right":" ours"):v.k==="trap"&&on?" wrong":on?" mine":" dim"):on?" on":"";
    return `<li class="pk-li${cls}"><button type="button" class="opt pk-line${on?" on":""}" data-act="pkTog" data-k="${esc(id)}" aria-pressed="${on}"${done?" disabled":""}>
      <span class="pk-q">${qtext(q)}</span><span class="pk-who">${evWho(q)}</span></button>
      ${v&&(v.tag||on)?`<div class="pk-v">${v.tag?`<span class="pk-tag pk-${v.k}">${esc(v.tag)}</span> `:""}${v.why?rich(v.why):"It could support a point, but it does less for this question than the lines marked above."}</div>`:""}</li>`};
  const good=done?chosen.filter(id=>{const k=pkKind(cur,id).k;return k==="best"||k==="alt"}).length:0;
  const sel=`<label class="qf-f" for="pk-q"><span class="lab">Question</span><select id="pk-q" data-ch="pk-q">${list.map(x=>pqOpt(PQ(x.pq),cur.pq)).join("")}</select></label>`;
  return `${gameHead("Pick the evidence","Eight lines from the novella. Choose the three that would carry an answer to this question, then compare with ours.")}
  <section class="panel flat pk">
   <div class="pk-g"><div class="pk-ask"><div class="row">${sel}</div>
   ${pqBlock(p)}
   ${done?`<p class="pk-sum" role="status"><b>${good===3?"All three are strong choices.":good?good+" of your three are among the strongest.":"None of your three are among the strongest this time."}</b> ${good<3?"Read why the marked lines work, then try another question.":"Now say how they fit together."}</p>`
         :`<p class="pk-count" aria-live="polite">${chosen.length} of 3 chosen</p>
   <details class="hint"><summary>A hint</summary><p>Look for one line from the extract’s stave, one from earlier in the novella and one from later. A line that names the focus is not always the line that proves it.</p></details>`}
   <div class="row pk-do">${done?`<button type="button" class="btn" data-act="pkAgain">Choose again</button>`:`<button type="button" class="btn pri" data-act="pkCheck"${chosen.length===3?"":" disabled"}>Compare with ours</button>`}</div></div>
   <div><ul class="pk-lines">${shown.map(line).join("")}</ul>
   ${hidden?`<p class="note">${hidden} more line${hidden===1?" is":"s are"} hidden while First reading is on.</p>`:""}</div></div>
   ${done?`<h4 class="lh">One sentence that links your three lines to the question</h4>${ta("notes.pick."+cur.pq+".line","Dickens presents … from … to …, so that …",2,"Your sentence")}`:""}
  </section>
  ${done?nextStep([["Plan this question","Take your three lines into Step by step.",`data-go="steps.essay.${cur.pq}"`],["Another question","Eight new lines to choose from.",`data-act="pkNext"`]]):""}`};
ACT.pkTog=b=>{const id=V.pkq,st=pkState(id);if(st.done)return;let c=arr(st.c).slice();const k=b.dataset.k;
  if(c.includes(k))c=c.filter(x=>x!==k);else{if(c.length>=3){toast("Three is enough. Tap one to swap it out.");return}c.push(k)}
  nbSet("pick."+id,Object.assign({},st,{c}));save();rerender()};
ACT.pkCheck=()=>{const id=V.pkq,st=pkState(id),p=pkOf(id);if(!p||arr(st.c).length!==3)return;
  const good=st.c.filter(x=>{const k=pkKind(p,x).k;return k==="best"||k==="alt"}).length;
  nbSet("pick."+id,Object.assign({},st,{done:true,good}));const pl=nb("play.pick")||{};nbSet("play.pick",{best:Math.max(pl.best||0,pkDone())});save();rerender()};
ACT.pkAgain=()=>{const id=V.pkq,st=pkState(id);nbSet("pick."+id,Object.assign({},st,{c:[],done:false}));save();rerender()};
ACT.pkNext=()=>{const list=PK_L.filter(p=>PQ(p.pq));const i=list.findIndex(p=>p.pq===V.pkq);
  const next=list.slice(i+1).concat(list.slice(0,i+1)).find(p=>!pkState(p.pq).done)||list[(i+1)%list.length];go("games.pick."+next.pq)};
CH["pk-q"]=t=>go("games.pick."+t.value);

/* ---------- Link it ---------- */
function lkRound(L,dir){
  const shown=dir==="later"?L.a:L.b,want=dir==="later"?L.b:L.a;
  const near=new Set([shown,want]);LK_L.forEach(x=>{if(x.a===shown)near.add(x.b);if(x.b===shown)near.add(x.a)});
  const ord=id=>QB.findIndex(q=>q.id===id);
  const pool=QB.filter(q=>!q.sd&&!near.has(q.id)&&frAllowed(q.act)&&(dir==="later"?ord(q.id)>ord(shown):ord(q.id)<ord(shown)));
  const back=QB.filter(q=>!q.sd&&!near.has(q.id)&&frAllowed(q.act));
  const fill=shuffle(pool.length>=2?pool:back).slice(0,2).map(q=>q.id);
  return {L,dir,shown,want,opts:shuffle([want,...fill])}}
function lkList(){const ok=LK_L.filter(L=>QUOTE(L.a)&&QUOTE(L.b)&&frAllowed(QUOTE(L.a).act)&&frAllowed(QUOTE(L.b).act));
  return shuffle(ok).slice(0,6).map((L,i)=>lkRound(L,i%2?"earlier":"later"))}
VIEW_GAMES.link=()=>{
  const st=gstate("link",()=>({list:lkList(),i:0,score:0,ans:null,log:[]}));
  if(!st.list.length)return gameHead("Link it","")+empty("Nothing here yet");
  if(st.i>=st.list.length)return `${gameHead("Link it","")}${gtEnd({k:"link",st,say:"Any of these pairs could carry a paragraph, because it takes you from one stave to another.",more:goBtn("trace","Trace a thread"),miss:gtMissed(st).map(x=>`<li>${qchip(x.L.a)}${qchip(x.L.b)}<span>${rich(x.L.how||"")}</span></li>`)})}`;
  const r=st.list[st.i],s=QUOTE(r.shown),ans=st.ans,lKey="link."+r.shown+r.want,lOut=outOf(lKey);HQ[lKey]={opts:r.opts,right:r.want};
  const opt=id=>{const q=QUOTE(id);return `<button type="button" class="opt lk-opt${ans!=null?(id===r.want?" right":id===ans?" wrong":""):lOut.includes(id)?" out":""}" data-act="lkAns" data-k="${esc(id)}"${ans!=null||lOut.includes(id)?" disabled":""}><span class="pk-q">${qtext(q)}</span><span class="pk-who">${evWho(q)}</span></button>`};
  return `${gameHead("Link it","Two lines from different staves belong together. Find the second one, and the thread joins them.")}<section class="panel flat lk lk-g">${gtTop(st)}${gtable(`<div class="lk-two${ans!=null?" on":""}${r.dir==="later"?"":" back"}">${gtSlide(partRef(r.shown),true,gtWhere(r.shown),true)}<svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M0 30C25 4 45 58 62 30S88 14 100 30"/></svg>${gtSlide(partRef(r.want),ans!=null,gtWhere(r.want))}</div>`,`<figure class="quote game-q"><blockquote class="q-text"><p>${qtext(s)}</p></blockquote><figcaption class="pk-who">${evWho(s)}</figcaption></figure>
   <p class="lh lk-ask">${r.dir==="later"?"Which later line does this one set up?":"Which earlier line does this one answer?"}</p>
   <div class="choices lk-ch" role="group">${r.opts.map(opt).join("")}</div>${ans==null?ruleBtn(lKey):""}
   ${ans!=null?`<div class="gfb" role="status"><p>${saySo(ans===r.want,r.shown)} <span class="pk-tag pk-best">${esc(r.L.kind||"A link")}</span> ${rich(r.L.how||"")}</p><div class="row">${lensBtn(r.shown)}${lensBtn(r.want)}</div></div>
   ${gtNextBtn(st,"lkNext")}`:""}`)}
  </section>`};
ACT.lkAns=b=>{const st=GS.link;if(!st||st.ans!=null)return;const r=st.list[st.i];st.ans=b.dataset.k;const ok=st.ans===r.want;st.log.push(ok);if(ok&&gtFirst(st))st.score++;rerender()};
ACT.lkNext=()=>{const st=GS.link;gtStep(st);if(st.i>=st.list.length){const p=nb("play.link")||{};nbSet("play.link",{best:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};

/* ---------- Climb the ladder: four sentences on one line, put in order from a claim to an argument ---------- */
const ldDone=()=>arr((nb("play.ladder")||{}).done);
const ldOf=id=>LD_L.find(l=>l.id===id&&QUOTE(l.qid)&&frAllowed(QUOTE(l.qid).act));
VIEW_GAMES.ladder=(a,b)=>{
  const list=LD_L.filter(l=>QUOTE(l.qid)&&frAllowed(QUOTE(l.qid).act));
  if(!list.length)return gameHead("Climb the ladder","")+empty("Nothing here yet");
  const cur=ldOf(b)||ldOf(V.ldq)||list[0];V.ldq=cur.id;
  if(!V.ld||V.ld.id!==cur.id)V.ld={id:cur.id,pick:[],done:false};
  const st=V.ld,q=QUOTE(cur.qid),order=shuffleStable([0,1,2,3],pkSeed(cur.id)+3);
  const rung=i=>{const at=st.pick.indexOf(i);const ok=st.done?(at===i?" right":" wrong"):"";
    return `<li><button type="button" class="opt ld-rung${at>=0?" on":""}${ok}" data-act="ldTap" data-k="${i}" aria-pressed="${at>=0}"${st.done?" disabled":""}><span class="ld-no" aria-hidden="true">${at>=0?at+1:""}</span><span class="ld-t">${rich(cur.rungs[i],{plain:true})}</span></button></li>`};
  const right=st.done?st.pick.filter((v,i)=>v===i).length:0;
  const ladder=`<ol class="ld-steps">${[3,2,1,0].map(i=>`<li class="ld-step"><span class="ld-lab">${esc((LD_S[i]||[])[0]||"Step "+(i+1))}</span><p>${rich(cur.rungs[i])}</p><p class="note">${esc((LD_S[i]||[])[1]||"")}</p></li>`).join("")}</ol>`;
  return `${gameHead("Climb the ladder","Four sentences about the same line. Tap them in order, from the simplest to the deepest.")}
  <section class="panel flat ld">
   <div class="row ld-pick" role="group" aria-label="Choose a line">${list.map(l=>`<button type="button" class="btn sm" data-go="games.ladder.${l.id}" aria-pressed="${l.id===cur.id}">${esc(l.focus)}${ldDone().includes(l.id)?" ✓":""}</button>`).join("")}</div>
   ${gtable(ART.ladder(st.done?right:st.pick.length,st.from,st.done&&right===4),`<figure class="quote game-q"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote><figcaption class="pk-who">${evWho(q)}</figcaption></figure>${st.done?`<p class="pk-sum" role="status"><b>${right===4?"All four in order, and the lamp is lit.":right+" of 4 in the right place."}</b> Read the ladder from the top. Each step up does more with the same line.</p>${ladder}`
     :`<p class="pk-count" aria-live="polite">${st.pick.length?`${st.pick.length} of 4 placed. Tap a placed sentence to take it back.`:"Tap the simplest sentence first. The lamplighter climbs a rung for each one."}</p><ol class="ld-rungs">${order.map(rung).join("")}</ol>`}
   <div class="row">${st.done?`<button type="button" class="btn" data-act="ldAgain">Try again</button>${list.length>1?`<button type="button" class="btn pri" data-act="ldNext">Next line</button>`:""}`:`<button type="button" class="btn pri" data-act="ldCheck"${st.pick.length===4?"":" disabled"}>Check my order</button>`}</div>${!st.done&&st.pick.length<4?helpRow(`<button type="button" class="link" data-act="ldHelp">Place the next one for me</button>`):""}`)}
   ${st.done?`<h4 class="lh">Now climb it yourself</h4><p class="note">Choose another line you know and write it at the top step: connect it to the whole novella and to what Dickens wants.</p>${ta("notes.ladder."+cur.id,"Dickens…",3,"Your top step")}`:""}
   <p class="note">These four steps are teaching illustrations of thinking at different depths, not AQA levels or grades.</p>
  </section>`};
ACT.ldTap=b=>{const st=V.ld;if(!st||st.done)return;st.from=st.pick.length;const i=+b.dataset.k,at=st.pick.indexOf(i);if(at>=0)st.pick.splice(at,1);else if(st.pick.length<4)st.pick.push(i);rerender()};
ACT.ldHelp=()=>{const st=V.ld;if(!st||st.done)return;let i=st.pick.findIndex((v,k)=>v!==k);if(i<0)i=st.pick.length;st.from=Math.min(i,st.pick.length);st.pick=st.pick.slice(0,i).concat(i);rerender()};
ACT.ldCheck=()=>{const st=V.ld;if(!st||st.pick.length!==4)return;st.from=4;st.done=true;
  if(st.pick.every((v,i)=>v===i)){const o=nb("play.ladder")||{};const d=arr(o.done);if(!d.includes(st.id))d.push(st.id);nbSet("play.ladder",{done:d});save()}rerender()};
ACT.ldAgain=()=>{if(V.ld){V.ld.from=V.ld.pick.length;V.ld.pick=[];V.ld.done=false}rerender()};
ACT.ldNext=()=>{const list=LD_L.filter(l=>QUOTE(l.qid)&&frAllowed(QUOTE(l.qid).act));const i=list.findIndex(l=>l.id===V.ldq);
  const next=list.slice(i+1).concat(list.slice(0,i+1)).find(l=>!ldDone().includes(l.id))||list[(i+1)%list.length];go("games.ladder."+next.id)};

/* ---------- on the hub, a third group ---------- */
gameCards.push(
 ["pick","Pick the evidence","A past question and eight lines. Choose the three that answer it best.",()=>PK_L.length>0,()=>{const n=pkDone();return n?n+" of "+PK_L.length+" done":""}],
 ["link","Link it","Find the earlier or later line that a quotation is tied to.",()=>LK_L.length>2,()=>{const b=best("link","best");return b?`Best: ${b}`:""}],
 ["ladder","Climb the ladder","Four sentences on one line. Order them from a plain claim to an argument.",()=>LD_L.length>0,()=>{const n=ldDone().length;return n?n+" of "+LD_L.length+" climbed":""}]);
GAME_GROUPS.push(["think","Think like an examiner","Choose evidence, link it across the novella, and go deeper.",["pick","link","ladder"]]);

/* ---------- Check yourself: hinge questions on each stave page ---------- */
const hngFor=n=>HNG.filter(h=>String(h.act)===String(n)&&arr(h.opts).length>1);
function hngCard(h){const pick_=V.hng&&V.hng[h.id],done=pick_!=null,order=shuffleStable(h.opts.map((o,i)=>i),pkSeed(h.id));
  const right=+h.right,ok=done&&+pick_===right;
  const why=done?(h.whys&&h.whys[pick_]?h.whys[pick_]:h.why||""):"";
  return `<li class="hng"><p class="hng-q">${rich(h.q,{plain:true})}</p><div class="choices hng-ch" role="group">${order.map(i=>`<button type="button" class="opt${done?(i===right?" right":i===+pick_?" wrong":""):""}" data-act="hngAns" data-k="${esc(h.id)}" data-i="${i}"${done?" disabled":""}>${rich(h.opts[i],{plain:true})}</button>`).join("")}</div>
   ${done?`<div class="gfb" role="status"><p><b>${ok?"Yes.":"Not quite."}</b> ${rich(why)}</p>${!ok&&h.whys&&h.why?`<p class="note">${rich(h.why)}</p>`:""}</div>`:""}</li>`}
ACT.hngAns=b=>{V.hng=V.hng||{};const k=b.dataset.k;if(V.hng[k]!=null)return;V.hng[k]=+b.dataset.i;rerender()};
{const _a=VIEWS.act;VIEWS.act=(a,b)=>{const out=_a(a,b),n=String(a||"1"),hs=hngFor(n);
  if(!hs.length)return out;
  const box=panel("check","Check yourself",`<p class="note">Whichever answer you pick, you will see why it is right or wrong.</p><ol class="hngs">${hs.map(hngCard).join("")}</ol>`);
  const at=out.indexOf('<section class="nextstep');return at>=0?out.slice(0,at)+box+out.slice(at):out+box}}
