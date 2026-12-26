/* ================= A METHOD AT WORK =================
   At the top of the Glossary: twelve short scenes (ART.method) in which a line does what its method is named for. Pick a method and the scene
   plays once; "What does it do here?" is asked before it is answered. "Name it" hides the names and asks which method it was.
   Nothing is kept. V.mw {i, play, seen, mode, done, right, n}. */
const mwAll=()=>typeof METHODS!=="undefined"?METHODS.filter(m=>QUOTE(m.q)&&frAllowed(QUOTE(m.q).act)&&TRM[m.id]&&artOf("method",m.id)):[];
const mwNow=()=>V.mw||(V.mw={i:0,play:0,seen:false,mode:"watch",done:"",right:0,n:0});
const mwName=m=>String(TERM(m.id).term).replace(/\s*\(.*\)$/,"");
/* three names to choose from: the right one and two others, in an order that stays put for the visit */
const mwOpts=i=>{const o=shuffleStable(mwAll().map((_,k)=>k).filter(k=>k!==i),i*7+3).slice(0,2);return shuffleStable([i,...o],i*5+1)};
const mwStage=(m,T)=>`<figure class="mw-fig"><div class="mw-pic${T.play?" go":""}" role="img" aria-label="${esc(QUOTE(m.q).text)}">${artOf("method",m.id)}</div><figcaption class="mw-line">“${esc(m.short||QUOTE(m.q).text)}”</figcaption></figure>`;
function methodsBox(){const MTW=mwAll();if(!MTW.length)return "";const T=mwNow(),m=MTW[T.i]||MTW[0],name=T.mode==="name",t=TERM(m.id);
 const side=name
  ?`<h3 class="mw-h">Which method is at work?</h3><div class="choices mw-ch">${mwOpts(T.i).map(k=>{const on=T.done!=="",ok=k===T.i;return `<button type="button" class="opt${on?ok?" right":String(k)===T.done?" wrong":"":""}" data-act="mwPick" data-k="${k}"${on?" disabled":""}>${esc(mwName(MTW[k]))}</button>`}).join("")}</div>
    <div role="status">${T.done!==""?`<p class="gfb"><b>${+T.done===T.i?"Yes":"It is "+esc(mwName(m).toLowerCase())}.</b> ${rich(m.ask,{plain:true})} ${rich(m.does,{plain:true})}</p>`:""}</div>
    <p class="row">${T.done!==""?`<button type="button" class="btn pri" data-act="mwStep" data-k="1">Next scene</button>`:""}<button type="button" class="btn" data-act="mwPlay">Play it again</button>${T.n?`<span class="note">${T.right} of ${T.n} named</span>`:""}</p>`
  :`<h3 class="mw-h">${esc(mwName(m))}</h3><p class="mw-def">${rich(t.def||"",{plain:true})}</p>
    <p class="mw-ask">${rich(m.ask,{plain:true})}</p>
    ${T.seen?`<div class="mw-does" tabindex="-1"><p>${rich(m.does,{plain:true})}</p><p data-d="3">${rich(m.more,{plain:true})}</p></div>`:""}
    <p class="row">${T.seen?"":`<button type="button" class="btn pri" data-act="mwSee">See an answer</button>`}<button type="button" class="btn${T.seen?" pri":""}" data-act="mwPlay">${T.play?"Play it again":"Play the scene"}</button>${lensBtn(m.q)}</p>`;
 return `<div class="mw" id="mw"><div class="mw-top"><p class="mw-lead">${name?"Watch the line, then name the method.":"Pick a method and watch the line act it out."}</p><span class="seg" role="group" aria-label="How to use the scenes">${segBtns("mwMode",T.mode,[["watch","Watch"],["name","Name it"]])}</span></div>
  <div class="mw-two">${mwStage(m,T)}<div class="mw-side">${side}</div></div>
  ${name?"":`<div class="mw-pick" role="group" aria-label="Methods">${MTW.map((x,k)=>`<button type="button" class="qchipf" data-act="mwGo" data-k="${k}" aria-pressed="${k===T.i}">${esc(mwName(x))}</button>`).join("")}</div>`}</div>`}
/* redraw the box alone, and put the focus back where it was */
const mwDraw=sel=>{const b=$("#mw");if(!b)return;b.outerHTML=methodsBox();const f=sel&&$("#mw "+sel);if(f)try{f.focus({preventScroll:true})}catch(e){}};
const mwSet=(i,o)=>Object.assign(mwNow(),{i:Math.max(0,i)%mwAll().length,play:1,seen:false,done:""},o||{});
ACT.mwGo=b=>{const k=+b.dataset.k;mwSet(k);mwDraw(`[data-act="mwGo"][data-k="${k}"]`)};
ACT.mwPlay=()=>{mwNow().play=1;mwDraw('[data-act="mwPlay"]')};
ACT.mwSee=()=>{const T=mwNow();T.seen=true;T.play=0;mwDraw(".mw-does")};
ACT.mwMode=b=>{const v=b.dataset.v,T=mwNow();if(T.mode===v)return;mwSet(v==="name"?T.i+5:T.i,{mode:v,right:0,n:0});mwDraw(`[data-act="mwMode"][data-v="${v}"]`)};
ACT.mwPick=b=>{const T=mwNow();if(T.done!=="")return;T.done=b.dataset.k;T.n++;if(+T.done===T.i)T.right++;T.play=0;mwDraw('[data-act="mwStep"]')};
ACT.mwStep=()=>{const T=mwNow();mwSet(T.i+5);mwDraw(".mw-ch button")};
/* from a word in the glossary to its scene */
ACT.mwOpen=b=>{mwSet(mwAll().findIndex(m=>m.id===b.dataset.k),{mode:"watch"});const p=$("#mw").closest("details");if(p)p.open=true;mwDraw('[data-act="mwPlay"]');$("#mw").scrollIntoView({block:"center",behavior:S.calm||matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};
