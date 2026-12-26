/* ================= BY THE FIRESIDE =================
   #fireside: somebody who has never read the novella asks the questions (FIRESIDE, src/content/fireside.js), taps the ideas they hear and is told what
   to listen for in the answer to a harder one; then they swap chairs, and the pupil asks. A coal goes on the fire for each idea. Nothing is saved.
   GS.fire: l, the question ids; i, where we are; got {id: [ideas heard]}; more {id: true}; swap {i, l, log, pick}. Also a sheet to print. */
const FSD=typeof FIRESIDE!=="undefined"?FIRESIDE:null;
const fsOpen=()=>FSD?FSD.q.filter(q=>frAllowed(q.s||q.from||5)):[];
const fsSets=()=>{const l=fsOpen(),o=[];if(l.length>=5)o.push(["mix","A bit of everything","Five questions from all over the story"]);
  ACTL.forEach(a=>{const n=actNo(a.n),k=l.filter(q=>q.s===n).length;if(k)o.push([String(n),actLabel(n),a.title||""])});
  const w=l.filter(q=>!q.s).length;if(w>=3)o.push(["whole","The whole story","Ghosts, change, and why Dickens wrote it"]);return o};
const fsPick=k=>{const l=fsOpen();if(k!=="mix")return l.filter(q=>k==="whole"?!q.s:String(q.s)===k).map(q=>q.id);
  /* one from each stave, in order, with a question on the whole story if there is room for it */
  const out=[];for(let n=1;n<=5;n++){const x=shuffle(l.filter(q=>q.s===n))[0];if(x)out.push(x.id)}const w=shuffle(l.filter(q=>!q.s))[0];if(w)out.splice(Math.min(4,out.length),out.length>4?1:0,w.id);
  shuffle(l).forEach(q=>{if(out.length<5&&!out.includes(q.id))out.push(q.id)});return out.slice(0,5)};
const fsQ=id=>FSD.q.find(q=>q.id===id);
const fsPlace=q=>{const m=q.at&&partRef0(q.at);return m?`${actLabel(m.n)}: ${m.t}`:""};
const partRef0=at=>{const [n,k]=String(at).split("."),p=PRT[n]&&PRT[n].parts[k-1];return p?{n:+n,k:+k,t:p.t,go:"read."+n+".p"+k}:null};
const fsArt=o=>ART.fireside?ART.fireside(o):"";
/* a scene for each thing to talk about */
const FS_TILE={1:5,2:4,3:3,4:6,5:3};
const fsTile=k=>`<span class="fs-tp" aria-hidden="true">${k==="mix"?fsArt({n:20,tot:20,quiet:true}):k==="whole"?slideArt(5,6):slideArt(+k,FS_TILE[k])}</span>`;
/* what happens there, for the one who has not read it */
const fsHelp=q=>{const m=q.at&&partRef0(q.at);if(!m||!q.s)return "";const t=(RDG[q.at]||{}).sum||"";
  return fold("What happens here",`<div class="fs-wh">${slideArt(m.n,m.k)}<div><p><b>${esc(actLabel(m.n))}: ${esc(m.t)}.</b> ${rich(t,{plain:true})}</p></div></div>`)};
const fsTot=st=>st.l.reduce((n,id)=>n+fsQ(id).hear.length,0),fsN=st=>st.l.reduce((n,id)=>n+arr(st.got[id]).length,0);
VIEWS.fireside=()=>{const T="By the fireside";if(!FSD||!fsOpen().length)return `${head("Test soon",T,"")}${empty("Not enough staves yet","Mark a stave as read to open some questions.")}`;
  const st=GS.fire;
  if(!st)return `${head("Test soon",T,FSD.intro)}
   <section class="panel flat fs">${gtable(fsArt({n:7,tot:20}),`<h3 class="h3">How it works</h3><ol class="fs-how">${FSD.how.map(t=>`<li>${esc(t)}</li>`).join("")}</ol><p class="note">Nothing here is marked or saved. Saying it aloud from memory is good practice, because the book is not allowed in the exam.</p>${fold("Is it upsetting?",`<p>${esc(FSD.upset)}</p>`)}`)}</section>
   <h3 class="h3 fs-c">What shall we talk about?</h3><div class="fs-sets">${fsSets().map(([k,t,d])=>`<button type="button" class="opt" data-act="fsGo" data-k="${k}">${fsTile(k)}<span class="fs-tx"><b>${esc(t)}</b><span>${esc(d)}</span></span></button>`).join("")}</div>
   ${nextStep([["Print the questions","One side of A4, to use without a screen.",`data-go="sheets.fireside"`],["The story in two minutes","For anybody who would like to know it first.",`data-go="recap"`]])}`;
  if(st.swap)return fsSwap(st);
  if(st.i>=st.l.length)return fsEnd(st);
  const q=fsQ(st.l[st.i]),got=arr(st.got[q.id]),more=!!st.more[q.id],line=q.line&&QUOTE(q.line);
  return `${head("Test soon",T,"")}
  <section class="panel flat fs">${gtCandles(st.l.slice(0,st.i).map(()=>true),st.l.length,false,st.i+1)}${gtable(`<div id="fs-pic">${fsArt({n:fsN(st),tot:Math.round(fsTot(st)*.75),said:got.length>0})}</div>`,`<p class="lab" id="fs-l">Read this out</p><p class="fs-ask" id="fs-q" tabindex="-1">${esc(q.ask)}</p>
   <h3 class="lh">Tap what you hear, in any words</h3><div class="fs-hear" role="group" aria-label="Ideas to listen for">${q.hear.map((t,i)=>`<button type="button" class="fs-i" data-act="fsHear" data-i="${i}" aria-pressed="${got.includes(i)}"><span class="fs-co" aria-hidden="true"></span><span>${esc(t)}</span></button>`).join("")}</div>
   ${fold("If they are stuck, read this out",`<p class="fs-nudge">${esc(q.stuck)}</p>`)}${fsHelp(q)}
   ${more?`<div class="gfb fs-more"><p class="lab">Now something harder</p><p class="fs-ask sm" id="fs-m" tabindex="-1">${esc(q.more)}</p><p><b>Listen for:</b> ${esc(q.listen)}</p>${line?`<p><b>A line that helps.</b> Read it out, and ask what it shows: ${rich("“"+line.text+"”",{plain:true})}</p>`:""}</div>
    <div class="row"><button type="button" class="btn pri" data-act="fsNext" data-next>${st.i+1>=st.l.length?"Finish":"Next question"}</button></div>`:`<div class="row"><button type="button" class="btn pri" data-act="fsMore">Ask something harder</button><button type="button" class="btn" data-act="fsNext">Skip to the next</button></div>`}`)}</section>`};
/* the end: what came up, and where to find what did not */
function fsEnd(st){const row=q=>{const got=arr(st.got[q.id]),miss=q.hear.filter((_,i)=>!got.includes(i)),m=q.at&&partRef0(q.at);
   return `<li><p><b>${esc(q.ask)}</b></p>${miss.length?`<p>${got.length?"Not mentioned yet:":"To look up:"} ${miss.map(esc).join(" ")}</p>${m&&q.s?goBtn(m.go,"Read "+actLabel(m.n)+": "+m.t,"sm"):q.id==="exam"?goBtn("exam","Open the Exam room","sm"):goBtn("recap","The story in two minutes","sm")}`:`<p class="fs-all">Every idea came up.</p>`}</li>`};
  const n=fsN(st);return `${head("Test soon","By the fireside","")}
  <section class="panel flat fs">${gtable(fsArt({n,tot:Math.round(fsTot(st)*.75),said:true,quiet:true}),`<h3 class="h3" id="fs-q" tabindex="-1">${n===1?"One idea":n+" ideas"} on the fire</h3><p class="lab">For the person who asked</p><ul class="fs-tips">${FSD.end.map(t=>`<li>${esc(t)}</li>`).join("")}</ul><div class="row"><button type="button" class="btn pri" data-act="fsSwap">Now swap chairs</button><button type="button" class="btn" data-act="fsAgain">Ask some more</button></div><p class="note">Eight questions for you to ask them. Several are about things the films change.</p>`)}</section>
  ${panel("fslook","What to look up",`<ul class="fs-look">${st.l.map(id=>row(fsQ(id))).join("")}</ul>`,{n:0})}`}
/* swapped: the pupil asks, the other person guesses, and the pupil explains */
function fsSwap(st){const w=st.swap;if(w.i>=w.l.length)return `${head("Test soon","By the fireside","")}<section class="panel flat fs">${gtCandles(w.log,w.l.length,true)}${gtable(fsArt({n:20,tot:20,swap:true,quiet:true}),`<h3 class="h3" id="fs-q" tabindex="-1">They knew ${w.log.filter(Boolean).length} of ${w.l.length}</h3><p>Could you put them right each time, and say how you know? That is what an examiner asks of you.</p><div class="row"><button type="button" class="btn pri" data-act="fsAgain">Ask some more</button>${goBtn("read","Read it together")}</div>`)}</section>`;
  const [k,ord]=w.l[w.i],x=FSD.swap[k],done=w.pick!=null;
  return `${head("Test soon","By the fireside","")}<section class="panel flat fs">${gtCandles(w.log,w.l.length,false,w.i+1)}${gtable(fsArt({n:10+w.log.filter(Boolean).length,tot:20,swap:true,said:done}),`<p class="lab">You ask, they guess</p><p class="fs-ask" id="fs-q" tabindex="-1">${esc(x[0])}</p>${choices(ord.map(i=>[String(i),x[1][i]]),done?String(w.pick):null,String(x[2]),"fsGuess")}
   ${done?`<div class="gfb" role="status"><p><b>${w.pick===x[2]?"They were right.":"Not this time."}</b> ${esc(x[3])}</p></div><div class="row"><button type="button" class="btn pri" data-act="fsOn" data-next>${w.i+1>=w.l.length?"See how they did":"Next question"}</button></div>`:""}`)}</section>`}
const fsRe=id=>{rerender();const h=$(".fs");if(innerWidth>859)scrollTo(0,0);else if(h)h.scrollIntoView({block:"start",behavior:"instant"});const e=$(id||"#fs-q");if(e)e.focus({preventScroll:id==null||id==="#fs-q"})};
ACT.fsGo=b=>{GS.fire={l:fsPick(b.dataset.k),i:0,got:{},more:{}};fsRe()};
ACT.fsHear=b=>{const st=GS.fire,id=st.l[st.i],l=st.got[id]||(st.got[id]=[]),i=+b.dataset.i,at=l.indexOf(i);at<0?l.push(i):l.splice(at,1);b.setAttribute("aria-pressed",String(at<0));
  /* only the picture is drawn again, so the button keeps the focus and the page does not jump */
  const p=$("#fs-pic");if(p){p.innerHTML=fsArt({n:fsN(st),tot:Math.round(fsTot(st)*.75),said:l.length>0});p.classList.toggle("lit",at<0)}};
ACT.fsMore=()=>{const st=GS.fire;st.more[st.l[st.i]]=true;const y=scrollY;rerender();scrollTo(0,y);const e=$("#fs-m");if(e){e.focus({preventScroll:true});e.closest(".gfb").scrollIntoView({block:"nearest"})}};
ACT.fsNext=()=>{GS.fire.i++;fsRe()};
ACT.fsAgain=()=>{GS.fire=null;rerender();scrollTo(0,0)};
ACT.fsSwap=()=>{GS.fire.swap={i:0,l:shuffle(FSD.swap.map((x,i)=>[i,shuffle(x[1].map((_,j)=>j))])),log:[],pick:null};fsRe()};
ACT.fsGuess=b=>{const w=GS.fire.swap;if(w.pick!=null)return;w.pick=+b.dataset.k;w.log.push(w.pick===FSD.swap[w.l[w.i][0]][2]);toastQ(w.log[w.log.length-1]?"right":"wrong");const y=scrollY;rerender();scrollTo(0,y);const e=$('[data-act="fsOn"]');if(e)e.focus({preventScroll:true})};
ACT.fsOn=()=>{const w=GS.fire.swap;w.i++;w.pick=null;fsRe()};
/* the way in from Test soon */
{const _s=VIEWS.soon;VIEWS.soon=(a,b)=>{const h=_s(a,b);return a||!FSD||!fsOpen().length?h:h.replace('<div class="sn-g">',()=>`<button type="button" class="fs-way" data-go="fireside"><span aria-hidden="true">${fsArt({n:12,tot:20,quiet:true})}</span><span><b>Somebody at home who would help?</b>They do not need to have read it. By the fireside gives them the questions, and what to listen for.</span></button><div class="sn-g">`)}}
/* the same questions on one side of A4 */
if(FSD)SHEETS.push(["fireside","Questions to ask at home","For somebody who has never read it.",()=>[["all","Five from all over the story"]].concat(ACTL.map(a=>[actNo(a.n),actLabel(a.n)+(a.title?": "+a.title:"")]),[["whole","The whole story"]]),k=>{
  const l=k==="all"?["marley","fezziwig","dinner","grave","end"].map(fsQ):FSD.q.filter(q=>k==="whole"?!q.s:String(q.s)===k);
  return `<header class="sh-h"><h2>A Christmas Carol: questions to ask at home</h2><p>You do not need to have read it. Read the question out, and tick each idea you hear, in any words.</p></header><ol class="sh-fs">${l.map(q=>`<li><h3>${esc(q.ask)}</h3><ul>${q.hear.map(t=>`<li>${esc(t)}</li>`).join("")}</ul><p><b>If they are stuck:</b> ${esc(q.stuck)}</p><p><b>Then ask:</b> ${esc(q.more)} <i>Listen for:</i> ${esc(q.listen)}</p></li>`).join("")}</ol><p class="sh-hint">${esc(FSD.end[0])} ${esc(FSD.end[1])}</p>`}]);
