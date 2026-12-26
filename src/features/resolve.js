/* ================= NEW YEAR RESOLUTIONS =================
   games.resolve   Six invented resolutions (RESOLVE, src/content/resolve.js). Whose is it? Will they keep it? Above Must know, which line proves it?
   At the end the pupil may choose one of their own; it is offered under Three for today until the end of January.
   Kept under U.notes: play.resolve {best, plays}, resolve_mine {k}. */
const RSV=typeof RESOLVE!=="undefined"?RESOLVE:null,RS_N=6;
const rsCards=()=>RSV?RSV.cards.filter(c=>frAllowed(c.st)):[];
const rsName=c=>c.name||(PERSON(c.who)||{}).name||"";
const rsMine=()=>{const m=nb("resolve_mine");return RSV&&isObj(m)&&RSV.mine.find(x=>x.id===m.k)||null};
const rsState=()=>gstate("resolve",()=>({l:shuffle(rsCards()).slice(0,RS_N).map(c=>c.id),i:0,score:0,log:[],who:null,keep:null,line:null,o:{}}));
VIEW_GAMES.resolve=()=>{const T="New Year resolutions",pool=rsCards();
  if(pool.length<4)return `${gameHead(T,"")}${empty("Not enough staves yet","Mark a stave as read to open more.")}`;
  const st=rsState(),lines=S.show>1,tot=lines?3:2;
  if(st.i>=st.l.length){const m=rsMine();return `${gameHead(T,"")}<section class="panel flat gend">${gtCandles(st.log,st.l.length,true)}<p class="big">${st.score} of ${st.l.length*tot}</p><p>Your best is ${best("resolve","best")}.</p>
    <h3 class="h3">Now make one of your own</h3><p>Small ones are easier to keep. It will wait for you on the title page until the end of January.</p>
    <ul class="rs-mine">${RSV.mine.map(x=>`<li${m&&m.id===x.id?' class="on"':""}><button type="button" class="opt" data-act="rsMine" data-k="${x.id}" aria-pressed="${!!m&&m.id===x.id}">${esc(x.t)}</button>${m&&m.id===x.id?goBtn(x.go,x.b,"pri sm"):""}</li>`).join("")}</ul>
    <div class="row"><button type="button" class="btn" data-act="gameAgain" data-k="resolve">Play again</button>${goBtn("games","All games")}</div></section>${nowUse("resolve")}`}
  const c=RSV.cards.find(x=>x.id===st.l[st.i]),o=st.o[c.id]||(st.o[c.id]={who:shuffle([c.who].concat(c.also)),line:shuffle([c.line].concat(c.not))});
  const step=st.who==null?1:st.keep==null?2:lines&&st.line==null?3:4,done=step===4,right=st.who===c.who;
  const opts=o.who.map(id=>[id,id===c.who?rsName(c):(PERSON(id)||{}).name||id,faceArt(id)]);
  const saidK=st.keep==null?"":`<p>${st.keep===c.keep?"Yes.":"No."} <b>${c.keep==="yes"?"They keep it.":"They break it."}</b></p>`;
  return `${gameHead(T,RSV.intro)}
  <section class="panel flat rs">${gtCandles(st.log,st.l.length,false,st.i+1)}${gtable(ART.resolve?ART.resolve({who:step>1?c.who:"",keep:step>2?c.keep:""}):"",`<blockquote class="rs-t"><p>${esc(c.t)}</p></blockquote>
   ${step===1?`<h3 class="lh">Whose resolution is it?</h3>${choices(opts,null,c.who,"rsWho")}`:`<p class="rs-s">${right?"Yes:":"No, it is"} <b>${esc(rsName(c))}</b>.</p>`}
   ${step===2?`<h3 class="lh">Will they keep it?</h3>${choices([["yes","They keep it"],["no","They break it"]],null,c.keep,"rsKeep")}`:saidK}
   ${step===3?`<h3 class="lh">Which line proves it?</h3>${choices(o.line.map(l=>[l,"“"+l+"”"]),null,c.line,"rsLine")}`:""}
   ${done?`<div class="gfb" role="status">${lines?`<p>${st.line===c.line?"Yes, that is the proof.":"The proof is this line."}</p>`:""}<p class="rs-q">${rich("“"+c.line+"”")} <span class="note">${esc(actLabel(c.st))}</span></p><p>${rich(c.why)}</p></div><div class="row"><button type="button" class="btn pri" data-act="rsNext" data-next>${st.i+1>=st.l.length?"See my score":"Next resolution"}</button></div>`:""}`)}</section>`};
const rsRe=()=>{const y=scrollY;rerender();scrollTo(0,y);const e=$('[data-act="rsNext"]')||$(".rs .choices .opt");if(e)e.focus({preventScroll:true})};
const rsMark=(k,v,ok)=>{const st=GS.resolve;if(!st||st[k]!=null)return;st[k]=v;if(ok)st.score++;st.miss=st.miss||!ok;toastQ(ok?"right":"wrong");
  if(k==="line"||(k==="keep"&&S.show===1))st.log.push(!st.miss);rsRe()};
const rsNow=()=>RSV.cards.find(x=>x.id===GS.resolve.l[GS.resolve.i]);
ACT.rsWho=b=>rsMark("who",b.dataset.k,b.dataset.k===rsNow().who);
ACT.rsKeep=b=>rsMark("keep",b.dataset.k,b.dataset.k===rsNow().keep);
ACT.rsLine=b=>rsMark("line",b.dataset.k,b.dataset.k===rsNow().line);
ACT.rsNext=()=>{const st=GS.resolve;if(st.log.length<=st.i)st.log.push(!st.miss);st.i++;st.who=st.keep=st.line=null;st.miss=false;if(st.i>=st.l.length)gameDone("resolve",st.score);rerender();window.scrollTo(0,0)};
ACT.rsMine=b=>{const m=rsMine();nbSet("resolve_mine",m&&m.id===b.dataset.k?{}:{k:b.dataset.k});save();const y=scrollY;rerender();scrollTo(0,y);const e=$(`[data-act="rsMine"][data-k="${b.dataset.k}"]`);if(e)e.focus({preventScroll:true})};
gameCards.push(["resolve","New Year resolutions","Whose is it, and will they keep it? Find the line that proves it.",()=>!!RSV,()=>{const b=best("resolve","best");return b?"Best "+b:""}]);
{const g=GAME_GROUPS.find(g=>g[0]==="think")||GAME_GROUPS[0];g[3].unshift("resolve")}
/* under Three for today, from 28 December to the end of January */
{const _s=seasonHTML;seasonHTML=function(){const h=_s(),d=new Date(),n=(d.getMonth()+1)*100+d.getDate();if(!RSV||!(n>=1228||n<=131)||/It is tomorrow|Today is the day/.test(h))return h;const m=rsMine();
  return h+`<p class="td-s">${m?`<b>Your resolution:</b> ${esc(m.t)} <button type="button" class="link" data-go="${m.go}">${esc(m.b)}</button>`:`<button type="button" class="link" data-go="games.resolve">New Year resolutions</button>: would Bob keep his? Would Scrooge?`}</p>`}}
