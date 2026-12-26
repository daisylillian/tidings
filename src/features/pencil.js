/* ================= MARK THE EXTRACT =================
   #pencil[.<x>[.you]]: what a reader does with a pencil before writing. Watch: the question is circled, then six marks are made one at a time, each with its margin note and the thought behind it; then the pupil chooses three to write about.
   You: the pupil underlines the same extract (tap the first word, then the last) and writes notes; Compare lays our marks over theirs.
   Content: PENCIL and PENCIL_ASK (content/pencil.js), EXTRACTS, PASTQ. Also the class board `pencil` and the sheet `sheets.pencil`.
   U.notes.pen.<x> is a pupil's marks, [[first word, last word, note], …] by the word's place in the extract. */
const PNL=typeof PENCIL!=="undefined"?PENCIL:[];
const pnX=a=>PNL.find(p=>p.x===a)||PNL[0],pnE=p=>XT(p.x),pnQ=p=>PQ(pnE(p).pq);
const pnSt=p=>V.pn&&V.pn.x===p.x?V.pn:(V.pn={x:p.x,i:-1,pick:[],from:null,cmp:false});
const pnMine=p=>arr(nb("pen."+p.x));
const pnMac=p=>TXT.find(t=>+t.n===+pnE(p).n).p.slice(pnE(p).from,pnE(p).to+1);
/* every word of the extract, with its place in its paragraph, so that a mark made of words and one made of letters can be compared */
const pnWords=p=>{let k=0;return pnMac(p).map(s=>{const L=[];s.replace(/\S+/g,(w,at)=>{L.push({k:k++,w,a:at,b:at+w.length});return w});return L})};
const pnRange=(p,m,W)=>{const P=pnMac(p),i=P.findIndex(s=>s.includes(m.t)),a=P[i].indexOf(m.t),b=a+m.t.length,L=(W||pnWords(p))[i].filter(w=>w.b>a&&w.a<b);return [L[0].k,L[L.length-1].k]};
/* the question, with the words that matter circled */
const pnAsk=(p,on)=>{let h=esc(pnQ(p).q);if(on)p.circ.forEach(c=>{h=h.replace(esc(c),`<span class="pnc-c">${esc(c)}</span>`)});return h};
const pnTop=(p,on)=>{const x=pnE(p),Q=pnQ(p);return `<div class="xp-top"><span>Section B · The 19th-century novel</span><span>AQA, ${esc(Q.series)}</span></div><p class="xp-ctx"><span class="lab">At this point in the novella</span> ${esc(x.ctx)}</p><p class="pnc-q"><b>${pnAsk(p,on)}</b></p>`};
/* watching: the marks made so far, the newest in red */
function pnText(p,n){return pnMac(p).map(s=>{let h="",at=0;p.marks.forEach((m,i)=>{if(i>n)return;const a=s.indexOf(m.t);if(a<0)return;h+=esc(s.slice(at,a))+`<mark class="pnc-m${i===n?" now":""}" id="pnc-${i}">${esc(m.t)}</mark><sup class="pnc-s">${i+1}</sup>`;at=a+m.t.length});return `<p>${h+esc(s.slice(at))}</p>`}).join("")}
/* marking: every word can be tapped */
function pnTap(p,st){const M=pnMine(p),W=pnWords(p),O=st.cmp?p.marks.map(m=>pnRange(p,m,W)):[],inn=(L,k)=>L.findIndex(r=>k>=r[0]&&k<=r[1]);
  return W.map(L=>`<p>${L.map(w=>{const a=inn(M,w.k),b=inn(O,w.k),c=[a>=0?"you":"",b>=0?"our":"",st.from===w.k?"from":""].filter(Boolean).join(" ");return `<span class="pnc-w${c?" "+c:""}" data-w="${w.k}">${esc(w.w)}</span>${a>=0&&M[a][1]===w.k?`<sup class="pnc-s you">${a+1}</sup>`:""}${b>=0&&O[b][1]===w.k?`<sup class="pnc-s our">${"abcdef"[b]}</sup>`:""}`}).join(" ")}</p>`).join("")}
const pnFar=m=>m.far&&frAllowed(m.far[0])?`<p class="pnc-far"><b>${esc(actLabel(m.far[0]))}:</b> “${esc(m.far[1])}”</p>`:"";
const pnStrip=(p,you)=>`<ul class="pnc-xs">${PNL.map(q=>{const x=pnE(q);if(!frAllowed(+x.n))return "";const n=pnMine(q).length;return `<li><button type="button" data-go="pencil.${q.x}${you?".you":""}"${q===p?` aria-current="true"`:""}>${xtrPic(q.x,"pnc-xp")}<span><b>${esc(x.title)}</b><span class="note">${esc(actLabel(x.n))}${n?`, ${n} of your marks`:""}</span></span></button></li>`}).join("")}</ul>`;
const pnLine=(p,i)=>`<li><b>${i+1}</b> <span>“${esc(p.marks[i].t)}” <i>${esc(p.marks[i].note)}</i></span></li>`;
function pnWatch(p,st){const n=st.i,N=p.marks.length,m=p.marks[n];
  if(n<0)return `<h3 class="h3" id="pnc-h" tabindex="-1">First, the question</h3><p class="pnc-q pnc-qs"><b>${pnAsk(p,true)}</b></p><p class="pnc-t">${esc(p.say)}</p><p class="row"><button type="button" class="btn pri" data-act="pnNext" data-next>Start reading</button></p>`;
  if(n<N)return `<p class="count">Mark ${n+1} of ${N}. ${esc(PENCIL_ASK[m.k][0])}</p><h3 class="pnc-n" id="pnc-h" tabindex="-1">${esc(m.note)}</h3><p class="pnc-t">${esc(m.think)}</p>${pnFar(m)}<p class="row"><button type="button" class="btn" data-act="pnBack">Back</button><button type="button" class="btn pri" data-act="pnNext" data-next>${n<N-1?"Next mark":"Choose three"}</button></p>`;
  const done=st.pick.length===3,same=st.pick.filter(i=>p.best.includes(i)).length;
  return `<h3 class="h3" id="pnc-h" tabindex="-1">${st.show?"The three we would write about":"Which three would you write about?"}</h3><p>${st.show?rich(p.why,{plain:true}):"Nobody has time for all six. Choose three that say different things about the question."}</p>
   <ul class="pnc-pk">${p.marks.map((m,i)=>`<li><button type="button" class="opt${st.show&&p.best.includes(i)?" right":""}" data-act="pnPick" data-k="${i}" aria-pressed="${st.pick.includes(i)}"${st.show?" disabled":""}><b>${esc(m.note)}</b><span>“${esc(m.t)}”</span></button></li>`).join("")}</ul>
   ${st.show?`<p>${same===3?"You chose the same three.":same?`You chose ${same===1?"one":"two"} of the same.`:"You chose three different ones."} If yours make an argument, they are as good.</p><p class="row">${goBtn("pencil."+p.x+".you","Now mark it yourself","pri")}<button type="button" class="btn" data-act="pnAgain">Watch again</button></p>`:`<p class="row"><button type="button" class="btn" data-act="pnBack">Back</button><button type="button" class="btn pri" data-act="pnShow"${done?"":" disabled"}>See ours</button></p>`}`}
function pnYou(p,st){const M=pnMine(p),W=pnWords(p).flat(),say=r=>W.slice(r[0],r[1]+1).map(w=>w.w).join(" ").replace(/^[“‘]+|[”’,.;:]+$/g,"");
  const hit=st.cmp?p.marks.map(m=>pnRange(p,m)).filter(r=>M.some(y=>y[0]<=r[1]&&y[1]>=r[0])).length:0;
  return `<h3 class="h3" id="pnc-h" tabindex="-1">${st.cmp?`You and we both marked ${hit} place${hit===1?"":"s"}`:"Your pencil"}</h3>
   <p>${st.cmp?"Yours are red and ours are green. A place that only you marked may be a good one: can you say what it does for the question?":st.from!=null?"Now tap the last word.":M.length?"Tap another phrase, or say what each one does.":"Tap the first word of a phrase, then the last. Four to six short ones are enough."}</p>
   ${M.length?`<ol class="pnc-my">${M.map((r,i)=>`<li><p>“${esc(say(r))}” <button type="button" class="btn sm" data-act="pnDel" data-k="${i}" aria-label="Rub out mark ${i+1}">Rub out</button></p><input type="text" class="in" data-in="pnNote" data-k="${i}" value="${esc(r[2]||"")}" maxlength="80" placeholder="In the margin: a few words" aria-label="Your margin note for mark ${i+1}"></li>`).join("")}</ol>`:""}
   ${st.cmp?`<h4 class="lh">Ours</h4><ol class="pnc-our">${p.marks.map(m=>`<li><b>${esc(m.note)}</b> <span>“${esc(m.t)}” ${esc(m.think)}</span></li>`).join("")}</ol>`:""}
   <details class="fold"${M.length||st.cmp?"":" open"}><summary>What to look for</summary><dl class="fold-body pnc-ask">${Object.values(PENCIL_ASK).map(([t,q])=>`<div><dt>${esc(t)}</dt><dd>${esc(q)}</dd></div>`).join("")}</dl></details>
   ${st.cmp?"":`<details class="fold"><summary>Type a phrase instead</summary><div class="fold-body"><p class="row"><input type="text" class="in" id="pnc-type" placeholder="Words from the extract" aria-label="Words from the extract"><button type="button" class="btn" data-act="pnType">Underline</button></p></div></details>`}
   <p class="row">${st.cmp?`<button type="button" class="btn pri" data-act="pnCmp">Hide ours</button>${goBtn("extract."+p.x,"Go on to the essay","")}`:`<button type="button" class="btn pri" data-act="pnCmp"${M.length>1?"":" disabled"}>Compare with ours</button>`}</p>`}
VIEWS.pencil=(a,b)=>{const L=PNL.filter(q=>frAllowed(+pnE(q).n));if(!L.length)return head("","Mark the extract.","")+empty("Read a stave first");
  const p=pnX(a),x=pnE(p),st=pnSt(p),you=b==="you";
  return `${head("","Mark the extract.","What to do with a pencil in the first minutes, before you write a word. Watch somebody else do one, then do it yourself.")}
  <div class="pnc-bar">${pnStrip(p,you)}<div class="seg" role="group" aria-label="Watch or mark"><button type="button" data-go="pencil.${p.x}" aria-pressed="${!you}">Watch</button><button type="button" data-go="pencil.${p.x}.you" aria-pressed="${you}">Your turn</button></div></div>
  ${frAllowed(+x.n)?`<div class="pnc-g${you?" you":""}"><div class="xp-paper pnc-paper">${pnTop(p,you||st.i>=-1)}<div class="xp-text"${you?` id="pnc-tap"`:""}>${you?pnTap(p,st):pnText(p,st.i)}</div>${you?"":`<span class="pnc-pen" aria-hidden="true">${ART.pencil||""}</span>`}</div>
   ${you&&!st.cmp?`<p class="pnc-tip" aria-hidden="true">${st.from!=null?"Now tap the last word.":pnMine(p).length?`${pnMine(p).length} marked. Your notes are below.`:"Tap the first word of a phrase, then the last."}</p>`:""}
   <section class="pnc-p${!you&&st.i>=p.marks.length?" end":""}" aria-live="polite">${you?pnYou(p,st):pnWatch(p,st)+(st.i>0&&st.i<p.marks.length?`<ol class="pnc-l">${p.marks.slice(0,st.i).map((m,i)=>pnLine(p,i)).join("")}</ol>`:"")}</section></div>`:frLocked(x.n)}
  <p class="note"><b>Advice, not an AQA rule:</b> five to ten minutes for this is plenty. These are one reader’s marks. Yours can be different and just as good.</p>
  ${nextStep([["Extract to essay","Take your marks through to an answer.",`data-go="extract.${p.x}"`],["Out of the extract","From these lines to the rest of the novella.",`data-go="write.leap"`]])}`};
/* the pencil goes to the end of the newest mark */
AFTER.pencil=()=>later(()=>{const pen=$("#main .pnc-pen");if(!pen)return;const m=$("#main .pnc-m.now")||(V.pn&&V.pn.i<0?$("#main .pnc-c:last-of-type"):null);if(!m){pen.hidden=true;return}
  const r=[...m.getClientRects()].pop(),b=pen.parentNode.getBoundingClientRect(),to=`translate(${Math.round(r.right-b.left)}px,${Math.round(r.bottom-b.top)}px)`,was=V.pnAt&&V.pnAt.x===V.pn.x?V.pnAt.to:to;V.pnAt={x:V.pn.x,to};
  pen.style.transform=was;requestAnimationFrame(()=>requestAnimationFrame(()=>{pen.style.transform=to}));
  /* when it has drawn the line it waits at the edge of the paper, off the words; on a phone there is no edge, so it goes */
  const rest=()=>{if(!pen.isConnected)return;if(innerWidth<1000)pen.style.opacity=0;else pen.style.transform=V.pnAt.to=`translate(${Math.round(b.width-12)}px,${Math.round(r.bottom-b.top)}px)`};if(pnCalm())rest();else setTimeout(rest,1700)});
const pnCalm=()=>document.documentElement.hasAttribute("data-calm")||matchMedia("(prefers-reduced-motion:reduce)").matches;
function pnGo(f){const st=V.pn;f(st);const y=scrollY;rerender();scrollTo({top:y,behavior:"instant"});const m=$("#main .pnc-m.now");if(m)m.scrollIntoView({block:innerWidth<1000?"start":"center",behavior:pnCalm()?"auto":"smooth"});const h=$("#pnc-h");if(h)h.focus({preventScroll:true})}
ACT.pnNext=()=>pnGo(st=>{st.i=Math.min(st.i+1,pnX(st.x).marks.length)});
ACT.pnBack=()=>pnGo(st=>{st.i=Math.max(-1,st.i-1)});
ACT.pnAgain=()=>{pnGo(st=>{st.i=-1;st.pick=[];st.show=false});scrollTo(0,0)};
ACT.pnPick=b=>{const st=V.pn,k=+b.dataset.k;if(st.pick.includes(k))st.pick=st.pick.filter(i=>i!==k);else if(st.pick.length<3)st.pick.push(k);else{toast("Three is enough. Tap one of yours to let it go.");return}const y=scrollY;rerender();scrollTo(0,y);const e=$(`#main [data-act="pnPick"][data-k="${k}"]`);if(e)e.focus({preventScroll:true})};
ACT.pnShow=()=>pnGo(st=>{st.show=true});
/* the pupil's own marks: two taps, or typed words */
const pnRedo=()=>{const y=scrollY;rerender();scrollTo({top:y,behavior:"instant"})};
function pnAdd(p,a,b){if(a>b)[a,b]=[b,a];const M=pnMine(p).slice();if(b-a>24){toast("That is a long one. Choose the few words that matter most.");return false}
  if(M.some(r=>a<=r[1]&&b>=r[0])){toast("You have marked some of those words already.");return false}if(M.length>=8){toast("Eight is plenty. Rub one out to make room.");return false}
  M.push([a,b,""]);M.sort((x,y)=>x[0]-y[0]);nbSet("pen."+p.x,M);saveSoon();return true}
document.addEventListener("click",e=>{const w=e.target.closest&&e.target.closest("#pnc-tap .pnc-w");if(!w||!V.pn||V.pn.cmp)return;const st=V.pn,k=+w.dataset.w,p=pnX(st.x);
  if(st.from==null){if(pnMine(p).some(r=>k>=r[0]&&k<=r[1])){toast("That phrase is marked. Rub it out in the list to change it.");return}st.from=k}else{const f=st.from;st.from=null;pnAdd(p,f,k)}pnRedo()});
ACT.pnType=()=>{const p=pnX(V.pn.x),t=NORMQ(($("#pnc-type")||{}).value||"").trim();if(!t)return;const W=pnWords(p),flat=s=>NORMQ(s).toLowerCase().replace(/['‘]/g,"’").replace(/[^\p{L}\p{N}’' -]/gu,"").replace(/[-\s]+/g," ").trim(),T=flat(t);
  for(const L of W)for(let i=0;i<L.length;i++){let s="";for(let j=i;j<L.length&&s.length<=T.length;j++){s=(s+" "+flat(L[j].w)).trim();if(s===T){if(pnAdd(p,L[i].k,L[j].k))pnRedo();return}}}
  toast("Those words are not in this extract. Check the spelling.")};
ACT.pnDel=b=>{const p=pnX(V.pn.x),M=pnMine(p).slice(),i=+b.dataset.k,was=M[i];M.splice(i,1);nbSet("pen."+p.x,M);save();pnRedo();V.pnWas=[p.x,was];toastUndo("Rubbed out.","pnUndo")};
ACT.pnUndo=()=>{const w=V.pnWas;if(!w)return;V.pnWas=null;nbSet("pen."+w[0],arr(nb("pen."+w[0])).concat([w[1]]).sort((x,y)=>x[0]-y[0]));save();$("#toast").hidden=true;pnRedo()};
IN.pnNote=t=>{const p=pnX(V.pn.x),M=pnMine(p).map(r=>r.slice()),i=+t.dataset.k;if(!M[i])return;M[i][2]=t.value;nbSet("pen."+p.x,M);saveSoon()};
ACT.pnCmp=()=>{const st=V.pn;st.cmp=!st.cmp;st.from=null;pnRedo();const h=$("#pnc-h");if(h){h.focus({preventScroll:true});if(innerWidth<1000)h.scrollIntoView({block:"start"})}};
/* the class board: one paragraph at a time. The sheet: the whole extract, marked */
const pnParas=()=>PNL.filter(p=>frAllowed(+pnE(p).n)).flatMap(p=>pnMac(p).map((s,i)=>({id:p.x+i,p,s,m:p.marks.filter(m=>s.includes(m.t))}))).filter(o=>o.m.length&&o.s.length>60&&o.s.length<900);
function pnBoard(){const L=pnParas();if(!L.length)return empty("Read a stave first");const o=L.find(o=>o.id===V.clsPn)||L[0];V.clsPn=o.id;const x=pnE(o.p);
  return `<div class="bd-pn"><p class="note">${esc(actLabel(x.n))}. ${esc(x.ctx)}</p><p class="board-q">The question asks about <b>${esc(pnQ(o.p).focus)}</b>. What would you underline?</p><p class="bd-pn-t">${esc(o.s)}</p>${o.m.map(m=>`<div class="bd-pn-m">${hold(`<b>“${esc(m.t)}”</b> <em>${esc(m.note)}.</em> ${esc(m.think)}`)}</div>`).join("")}<p class="row"><button type="button" class="btn" data-act="clsNew" data-k="pencil">Another paragraph</button></p></div>`}
if(PNL.length){const _n=ACT.clsNew;ACT.clsNew=b=>{if(b.dataset.k==="pencil"){const L=pnParas(),i=L.findIndex(o=>o.id===V.clsPn);if(L.length)V.clsPn=L[(i+1)%L.length].id}_n(b)};
  BOARDS.push(["pencil","What would you underline?"]);CLS_GROUPS[1][1].splice(3,0,"pencil");const _b=boardBody;boardBody=function(k){return k==="pencil"?pnBoard():_b.apply(this,arguments)};
  SHEETS.push(["pencil","An extract, already marked","Six marks, with the thought behind each. To compare with your own.",()=>PNL.map(p=>[p.x,PQ(pnE(p).pq).year+": "+pnE(p).title]),id=>{const p=pnX(id),x=pnE(p);
    return shTop(esc(x.title),`${esc(actLabel(x.n))}. ${esc(x.ctx)}`)+`<p class="pnc-q"><b>${pnAsk(p,true)}</b></p><div class="sh-pn"><div class="sh-pn-t">${pnText(p,9)}</div><ol class="sh-pn-n">${p.marks.map(m=>`<li><b>${esc(m.note)}</b> ${esc(m.think)}</li>`).join("")}</ol></div><section><h3>Three to write about</h3><p>We would choose ${p.best.map(i=>i+1).join(", ").replace(/, (\d)$/," and $1")}. ${esc(p.why)}</p><p>My three, and what they say together:</p>${shLines(3)}</section>`}])}
