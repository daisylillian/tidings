/* ================= THE CARELESS PAINTER =================
   games.painter: five lantern slides a go, each with one thing painted wrong (ART.wrong, laid over the slide). Tap what is wrong, or choose from a list of four; then choose the line
   that proves it; then the mistake is wiped off and the page says why that detail matters. Content: PAINTER (src/content/painter.js). Kept in U.notes: painter.seen {moment: 1 found
   at the first try, 0 not} and painter_say, one sentence. The class board (Classroom, What is wrong here?) uses the same slides. */
const PT=typeof PAINTER!=="undefined"?PAINTER:{},PT_N=5;
const ptAll=()=>Object.keys(PT).filter(m=>frAllowed(m[0])&&artOf("slide",m)&&artOf("wrong",m));
const ptMom=m=>{const [n,k]=m.split(".");return `${actLabel(n)}: ${PRT[n].parts[k-1].t}`};
const ptPic=(m,o)=>{const x=PT[m],h=o.hit;return `<div class="pnt-pic${o.fixed?" fixed":""}${o.fresh?" fresh":""}"${o.act&&!o.fixed?` data-act="${o.act}"`:""} role="img" aria-label="${esc(ptMom(m)+(o.fixed?", put right":", with one thing painted wrong"))}">${slideArt(...m.split("."))}<span class="pnt-w" aria-hidden="true">${artOf("wrong",m)}</span>${h&&!o.fixed?`<i class="pnt-x" style="left:${(h[0]/3.6).toFixed(1)}%;top:${(h[1]/1.9).toFixed(1)}%" aria-hidden="true"></i>`:""}${o.fixed&&o.fresh?x.at.slice(0,1).map(([a,b,r])=>`<i class="pnt-o" style="left:${(a/3.6).toFixed(1)}%;top:${(b/1.9).toFixed(1)}%;width:${(r/1.8).toFixed(1)}%" aria-hidden="true"></i>`).join(""):""}</div>`};
/* the slides still to be seen come first, then those missed before; the order is the order of the story */
const ptDeal=()=>{const s=(nb("painter")||{}).seen||{},L=ptAll(),r=m=>s[m]==null?0:s[m]?2:1;return shuffle(L).sort((a,b)=>r(a)-r(b)).slice(0,PT_N).sort((a,b)=>a-b)};
const ptS=()=>gstate("painter",()=>({L:ptDeal(),i:0,step:0,miss:[],bad:[],list:false,log:[],o:[0,1,2,3],p:[0,1,2]}));
const ptMix=st=>{st.o=shuffle([0,1,2,3]);st.p=shuffle([0,1,2])};
const ptMan=(mood,say)=>`<div class="pnt-m">${(ART.painter||{})[mood]||""}<p>${say}</p></div>`;
function ptEnd(st){const good=st.log.filter(Boolean).length,n=ptAll().length,s=(nb("painter")||{}).seen||{},got=ptAll().filter(m=>s[m]!=null).length;
  return `<section class="panel flat">${ptMan("sorry","‘I shall read it again before I paint it again.’")}<p class="gfb" role="status"><b>You found ${good} of ${st.L.length} at the first try.</b> ${got<n?`${n-got} of the ${n} slides ${n-got===1?"is":"are"} still to come.`:`You have now seen all ${n}.`}</p>
   <ol class="pnt-end">${st.L.map(m=>`<li>${ptPic(m,{fixed:true})}<b>${esc(ptMom(m))}</b><p>${rich(PT[m].q[0],{plain:true})}</p></li>`).join("")}</ol>
   <div class="fd-n"><h3 class="lh">One sentence for an essay</h3><p>Choose one of these details and say what Dickens shows with it.</p>${ta("notes.painter_say","The detail that … shows that …, because …",3,"Your sentence about one small detail")}</div>
   <div class="row"><button type="button" class="btn pri" data-act="ptAgain">${got<n?"Five more slides":"Play again"}</button></div></section>`}
VIEW_GAMES.painter=()=>{const T="The careless painter",lede="These lantern slides were painted from memory, and there is one mistake on each. Find it, then prove it.";
  if(!ptAll().length)return gameHead(T,"")+empty("Read a stave first");
  const st=ptS();if(!st.dealt){st.dealt=1;ptMix(st)}
  if(st.i>=st.L.length)return gameHead(T,lede)+ptEnd(st)+nextStep([["Magic lantern","The same slides, painted properly, in order.",`data-go="lantern"`],["Slides in the dark","Remember a stave with no pictures to help.",`data-go="games.dark"`]]);
  const m=st.L[st.i],x=PT[m],[n,k]=m.split("."),F=V.ptNew;
  let b="";
  if(st.step===0)b=`<h3 class="h3" id="pt-h" tabindex="-1">What has he painted wrong?</h3><p>Tap it on the picture.${st.list?"":` <button type="button" class="link" data-act="ptList">Or choose from a list</button>`}</p>
    ${st.list?`<div class="choices" role="group" aria-label="What is painted wrong?">${st.o.map(i=>`<button type="button" class="opt${st.bad.includes(i)?" wrong":""}" data-act="ptPick" data-i="${i}"${st.bad.includes(i)?" disabled":""}>${esc(x.pick[i])}</button>`).join("")}</div>`:""}
    <p class="gfb" role="status">${st.tries?(st.tries===1?"That part is right. Look again.":`That part is right too. <b>A clue:</b> ${rich(x.hint)}`):""}</p>`;
  else if(st.step===1)b=`<p class="gfb" role="status"><b>Yes: ${esc(x.pick[0].replace(/^./,c=>/^(Scrooge)/.test(x.pick[0])?c:c.toLowerCase()))}.</b></p><h3 class="h3" id="pt-h" tabindex="-1">Which line proves it?</h3>
    <div class="choices pnt-q" role="group" aria-label="Which line proves it?">${st.p.map(i=>`<button type="button" class="opt${st.miss.includes(i)?" wrong":""}" data-act="ptProve" data-i="${i}"${st.miss.includes(i)?" disabled":""}>${esc(x.q[i])}</button>`).join("")}</div>${st.miss.length?`<p class="note" role="status">That line is in this stave, but it is about something else.</p>`:""}`;
  else b=`<h3 class="h3" id="pt-h" tabindex="-1">${rich(x.truth)}</h3><p class="pnt-l">${rich(x.q[0])}</p><p><b>Why it matters.</b> ${rich(x.why)}</p>
    <div class="row"><button type="button" class="btn pri" data-act="ptNext" data-next>${st.i+1<st.L.length?"Next slide":"Finish"}</button>${goBtn("read."+n+".p"+k,"Read this moment")}</div>`;
  return `${gameHead(T,lede)}<section class="panel flat pnt"><p class="count">Slide ${st.i+1} of ${st.L.length} · ${esc(ptMom(m))}</p>
   <div class="pnt-g"><div>${ptPic(m,{act:st.step===0?"ptTap":"",hit:st.hit,fixed:st.step===2,fresh:F})}</div><div class="pnt-b">${b}${ptMan(st.step?"sorry":"proud",st.step===2?"‘Ah. So it is.’":st.step?"‘Is it? Show me where it says so.’":"‘My best work. Not a thing wrong with it.’")}</div></div></section>`};
const ptGo=()=>{const y=scrollY;V.ptNew=1;rerender();V.ptNew=0;scrollTo(0,y)};
const ptFocus=()=>{const h=$("#pt-h");if(h){h.focus({preventScroll:true});const r=h.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-60)h.scrollIntoView({block:"center",behavior:S.calm?"auto":"smooth"})}};
const ptFound=st=>{st.step=1;st.hit=null;ptGo();ptFocus()};
ACT.ptTap=(b,e)=>{const st=ptS(),m=st.L[st.i];if(!m||st.step||!e||!e.clientX)return;const r=b.querySelector("svg").getBoundingClientRect(),X=(e.clientX-r.left)/r.width*360,Y=(e.clientY-r.top)/r.height*190;
  if(PT[m].at.some(([x,y,R])=>Math.hypot(X-x,Y-y)<=R+5))return ptFound(st);st.tries=(st.tries||0)+1;st.hit=[X,Y];ptGo()};
ACT.ptList=()=>{ptS().list=true;ptGo();ptFocus()};
ACT.ptPick=b=>{const st=ptS(),i=+b.dataset.i;if(!i)return ptFound(st);st.tries=(st.tries||0)+1;st.bad.push(i);st.hit=null;ptGo()};
ACT.ptProve=b=>{const st=ptS(),i=+b.dataset.i,m=st.L[st.i];if(i){st.miss.push(i);ptGo();return}
  const good=!st.tries&&!st.miss.length;st.log[st.i]=good;nbSet("painter.seen",Object.assign({},(nb("painter")||{}).seen||{},{[m]:good?1:0}));save();st.step=2;ptGo();ptFocus()};
ACT.ptNext=()=>{const st=ptS();Object.assign(st,{i:st.i+1,step:0,miss:[],bad:[],tries:0,hit:null});ptMix(st);if(st.i>=st.L.length){bump("painter");save()}rerender();scrollTo(0,0)};
ACT.ptAgain=()=>{GS.painter=null;rerender();scrollTo(0,0)};
gameCards.push(["painter","The careless painter","One thing on each lantern slide is painted wrong. Find it, and prove it.",()=>ptAll().length>0,()=>{const s=(nb("painter")||{}).seen||{},n=ptAll().filter(m=>s[m]!=null).length;return n?`${n} of ${ptAll().length} slides put right`:""}]);
{const g=GAME_GROUPS.find(g=>g[0]==="party");if(g)g[3].splice(1,0,"painter")}
/* the class board: call it out, then wipe it off */
function ptBoard(){const L=ptAll();if(!L.length)return empty("No slides yet");const S_=V.clsPt&&L.includes(V.clsPt.m)?V.clsPt:(V.clsPt={m:shuffle(L)[0],on:0}),x=PT[S_.m];
  return `<div class="bd-pt"><div>${ptPic(S_.m,{fixed:!!S_.on,fresh:V.ptNew})}<p class="row"><button type="button" class="btn${S_.on?"":" pri"}" data-act="ptBd" aria-pressed="${!!S_.on}">${S_.on?"Show the mistake again":"Put it right"}</button><button type="button" class="btn" data-act="clsNew" data-k="painter">Another slide</button></p></div>
   <div><p class="board-q">One thing on this slide is wrong. What is it, and how do you know?</p><p class="board-sm">${esc(ptMom(S_.m))}</p><dl class="bd-qa"><div><dt>What is wrong?</dt><dd>${hold(esc(x.pick[0])+". "+rich(x.truth,{plain:true}))}</dd></div><div><dt>The line that proves it</dt><dd>${hold(rich(x.q[0],{plain:true}))}</dd></div><div><dt>Why does it matter?</dt><dd>${hold(rich(x.why,{plain:true}))}</dd></div></dl></div></div>`}
ACT.ptBd=()=>{if(!V.clsPt)return;V.clsPt.on=V.clsPt.on?0:1;V.ptNew=1;bdRedraw();V.ptNew=0};
{const _n=ACT.clsNew;ACT.clsNew=b=>{if(b.dataset.k==="painter"){const L=ptAll(),i=V.clsPt?L.indexOf(V.clsPt.m):-1;V.clsPt={m:L[(i+1)%L.length],on:0}}_n(b)}}
BOARDS.push(["painter","What is wrong here?"]);CLS_GROUPS[0][1].splice(3,0,"painter");
{const _b=boardBody;boardBody=function(k){return k==="painter"?ptBoard():_b.apply(this,arguments)}}
