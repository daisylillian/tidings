/* ================= TWO GAMES OF THE CAROL'S OWN =================
   games.thennow (Then and now): Stave 5 answers Stave 1. A folded sheet: four lines from Stave 1 on the left, their answers waiting
   below in the wrong order. Tap a line, then its answer; the pair closes together and says what has changed. Content: THENNOW.
   games.chain (Break the chain): Scrooge's chain, ten links long. A right answer breaks a link, a wrong one forges another.
   The questions are the review ones (ITEMS), so what you miss comes back in Review today.
   Kept under U.notes: play.thennow {best}, play.chain {best, plays}, thennow_line. */
const TN_L=typeof THENNOW!=="undefined"?THENNOW:[],TN_N=4;
const tnStart=()=>({list:shuffle(TN_L.map(x=>x.id)),r:0,sel:"",done:{},miss:0,bad:""});
const tnOf=id=>TN_L.find(x=>x.id===id);
VIEW_GAMES.thennow=()=>{
  if(S.first&&!frAllRead())return `${gameHead("Then and now","")}${empty("Wait until you have read Stave 5","First reading is on, and this game gives away the ending.")}`;
  if(TN_L.length<TN_N)return `${gameHead("Then and now","")}${empty("Nothing here yet")}`;
  const st=gstate("thennow",tnStart),rounds=Math.floor(TN_L.length/TN_N);
  if(st.r>=rounds){const b=(nb("play.thennow")||{}).best;return `${gameHead("Then and now","")}<section class="panel flat gend"><p class="big">${st.miss?st.miss+(st.miss===1?" slip":" slips"):"No slips"}</p><p>${TN_L.length} lines from Stave 1, and Stave 5 has an answer to each of them.${b!=null?` Your best is ${b===0?"no slips":b+(b===1?" slip":" slips")}.`:""}</p>
    <label class="lab" for="${fid("notes.thennow_line")}">Which pair would you use in an essay, and why?</label>${ta("notes.thennow_line","I would use … because Dickens …",3,"The pair you would use")}
    <div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="thennow">Play again</button>${goBtn("arcs..arcs","See the arcs")}${goBtn("games","All games")}</div></section>`}
  const ids=st.list.slice(st.r*TN_N,st.r*TN_N+TN_N),left=ids.filter(id=>!st.done[id]);if(!st.sel||st.done[st.sel])st.sel=left[0]||"";
  const wait=shuffleStable(left,7+st.r);
  return `${gameHead("Then and now",`Stave 5 answers Stave 1. Choose a line from Stave 1, then find the line that answers it. Sheet ${st.r+1} of ${rounds}.`)}
  <section class="panel flat tn"><div class="tn-sheet"><p class="tn-h"><span>Then: Stave 1</span><span>Now: Stave 5</span></p>
   ${ids.map(id=>{const t=tnOf(id),d=st.done[id],on=st.sel===id;return `<div class="tn-row${d?" done":on?" on":""}${st.just===id?" just":""}">
     ${d?`<p class="tn-a">“${esc(t.a)}”</p><p class="tn-b">“${esc(t.b)}”</p><p class="tn-why"><b>${esc(t.h)}.</b> ${rich(t.why)}<span class="tn-w" data-d="2"> <i>${rich(t.w)}</i></span></p>`
     :`<button type="button" class="tn-a" data-act="tnSel" data-k="${id}" aria-pressed="${on}">“${esc(t.a)}”</button><span class="tn-b tn-gap">${on?"Which line answers it?":""}</span>`}</div>`}).join("")}</div>
   ${left.length?`<h3 class="lh">From Stave 5</h3>${st.bad?`<p class="gfb" role="status"><b>Not that one.</b> It answers a different line. Look for the same person, place or thing.</p>`:""}<div class="choices tn-wait" role="group" aria-label="Lines from Stave 5">${wait.map(id=>`<button type="button" class="opt${st.bad===id?" wrong":st.out&&st.out.includes(id)?" out":""}"${st.out&&st.out.includes(id)?" disabled":""} data-act="tnTry" data-k="${id}">“${esc(tnOf(id).b)}”</button>`).join("")}</div>${st.sel&&wait.length>2&&!(st.out||[]).length?helpRow(`<button type="button" class="link" data-act="tnRule">Rule out ${wait.length>3?"two":"one"}</button>`):""}`
   :`<div class="row"><button type="button" class="btn pri" data-act="tnNext">${st.r+1>=rounds?"Finish":"Next sheet"}</button></div>`}
  </section>`};
ACT.tnRule=()=>{const st=GS.thennow,w=$$(".tn-wait button").map(b=>b.dataset.k).filter(k=>k!==st.sel);st.out=shuffle(w).slice(0,w.length>2?2:1);rerender()};
ACT.tnSel=b=>{const st=GS.thennow;st.out=null;st.sel=b.dataset.k;st.bad=st.just="";rerender();const n=$(".tn-wait button");if(n)n.focus({preventScroll:true})};
ACT.tnTry=b=>{const st=GS.thennow;if(!st)return;if(b.dataset.k===st.sel){st.done[st.sel]=true;st.just=st.sel;st.out=null;st.bad="";st.sel=""}else{st.miss++;st.bad=b.dataset.k;st.just=""}
  rerender();const n=$(".tn .tn-wait button, .tn [data-act=\"tnNext\"]");if(n)n.focus({preventScroll:true})};
ACT.tnNext=()=>{const st=GS.thennow;st.r++;st.sel=st.just="";if(st.r>=Math.floor(TN_L.length/TN_N)){const p=nb("play.thennow")||{};nbSet("play.thennow",{best:p.best==null?st.miss:Math.min(p.best,st.miss)});save()}rerender();window.scrollTo(0,0)};

/* ---------- Break the chain ---------- */
const CH_N=10,CH_MAX=14;
const chPool=()=>Object.values(ITEMS).filter(i=>(i.type==="gap"||i.type==="who")&&QUOTE(i.q)&&frAllowed(QUOTE(i.q).act)).map(i=>i.id);
/* one link in two is seen from the side, as a chain hangs; every other full link carries something from Marley's list */
const CH_THINGS=["purse","ledger","key","paper","coin"];
function chSVG(st){
  const K=ART.kit,n=st.links,brk=st.fx==="off",add=st.fx==="on",total=brk?n+1:n;let o="";
  for(let i=0;i<total;i++){const x=600-i*42,y=34+Math.sin((i+1)/(CH_MAX+1)*Math.PI)*46,last=i===total-1,cls=last&&brk?" lk-off":last&&add?" lk-new":"";
    const side=i%2,th=!side?CH_THINGS[(i/2)%CH_THINGS.length]:"";
    o+=`<g transform="translate(${x} ${y.toFixed(1)})"><g class="lk-l${cls}">${th?`<path class="qs" d="M0 12V30" style="stroke-width:3"/><g transform="translate(-17 28) scale(.54)">${K.S[th]()}</g>`:""}<rect x="-26" y="${side?-4:-12}" width="52" height="${side?8:24}" rx="${side?4:12}" style="fill:none;stroke:var(--st-ink,var(--lp-ink));stroke-width:${side?0:8}"/>${side?`<rect class="qk" x="-27" y="-4.4" width="54" height="8.8" rx="4.4"/>`:`<rect x="-26" y="-12" width="52" height="24" rx="12" style="fill:none;stroke:var(--lp-paper);stroke-width:1.2;opacity:.45"/>`}</g></g>`}
  return `<svg class="st lk-svg" viewBox="0 0 640 136" aria-hidden="true" focusable="false">${o}</svg>`}
VIEW_GAMES.chain=()=>{
  const pool=chPool();if(pool.length<CH_N+4)return `${gameHead("Break the chain","")}${empty("Not enough lines yet")}`;
  const st=gstate("chain",()=>({links:CH_N,q:shuffle(pool),i:0,ans:null,opts:{},asked:0,right:0,fx:""}));
  const pic=`<div class="lk-pic"><div class="lk-ch">${chSVG(st)}</div>${artOf("person","scrooge")?`<figure class="mount lk-man" aria-hidden="true">${personArt("scrooge").replace(/ data-egg="[^"]*"/,"")}</figure>`:""}</div>`;
  if(st.over){const p=nb("play.chain")||{};return `${gameHead("Break the chain","")}<section class="panel flat gend">${pic}<p class="big">Free, in ${st.asked}</p><p>${st.asked===CH_N?"Ten questions and ten links. Not one was forged again.":`Ten links broken, with ${st.asked-st.right} forged on the way.`}${p.best?` Your best is ${p.best}.`:""}</p>
    <p>Marley cannot take his chain off. Scrooge still has time, and that is why Marley comes.</p>
    <div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="chain">Play again</button>${goBtn("games.review","Review today")}${goBtn("games","All games")}</div></section>${nowUse("who")}`}
  const it=ITEMS[st.q[st.i%st.q.length]];
  return `${gameHead("Break the chain","Marley says that Scrooge has a chain of his own. Each right answer breaks a link. Each wrong one forges another.")}
  <section class="panel flat lk">${gtable(`${pic}<p class="lk-n" aria-live="polite"><b>${st.links}</b> link${st.links===1?"":"s"} left</p>`,`${itemHTML(it,st,"lkgAns",`<div class="row"><button type="button" class="btn pri" data-act="lkgNext">${st.links<=0?"Take it off":"Next question"}</button></div>`,true)}`)}</section>`};
ACT.lkgAns=b=>{const st=GS.chain;if(!st||st.ans!=null)return;const it=ITEMS[st.q[st.i%st.q.length]],ok=b.dataset.k===itemRight(it);st.ans=b.dataset.k;st.ok=ok;st.asked++;
  if(ok){st.links--;st.right++;st.fx="off"}else{st.fx=st.links<CH_MAX?"on":"";st.links=Math.min(CH_MAX,st.links+1);st.q.splice(Math.min(st.q.length,(st.i%st.q.length)+5),0,it.id)}
  mark(it.id,ok);rerender();const n=$('[data-act="lkgNext"]');if(n)n.focus({preventScroll:true})};
ACT.lkgNext=()=>{const st=GS.chain;st.fx="";if(st.links<=0){st.over=true;const p=nb("play.chain")||{};nbSet("play.chain",{best:p.best?Math.min(p.best,st.asked):st.asked,plays:(p.plays||0)+1});bump("chain");save();toastQ("done")}
  st.i++;st.ans=null;rerender()};
gameCards.push(["chain","Break the chain","Ten links to break. Right answers snap one, wrong ones forge another.",()=>chPool().length>=CH_N+4,()=>{const b=best("chain","best");return b?"Best: "+b+" questions":""}],
 ["thennow","Then and now","Find the line in Stave 5 that answers a line in Stave 1.",()=>TN_L.length>=TN_N,()=>{const p=nb("play.thennow");return p&&p.best!=null?(p.best?p.best+(p.best===1?" slip":" slips"):"No slips"):""}]);
{const a=GAME_GROUPS.find(g=>g[0]==="remember"),b=GAME_GROUPS.find(g=>g[0]==="think");if(a)a[3].splice(1,0,"chain");if(b)b[3].unshift("thennow")}
