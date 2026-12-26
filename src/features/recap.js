/* ================= THE STORY IN TWO MINUTES =================
   #recap.<stave>: a stave again before a lesson, a test or the next stave. Its slides with one sentence each; then three of its lines with a word
   missing (GAPLINES), one Who said it?, one Which came first? and one True or false. Made from what is already here, a new set every day.
   Kept in U.notes.recap {stave: right out of six}. Mistakes go to Review today like any other game's. */
const rcSeed=n=>{const d=new Date();return d.getFullYear()*400+d.getMonth()*31+d.getDate()+n*7};
function rcAsk(n){const s=rcSeed(n),of=x=>actNo((QUOTE(x)||{}).act)===n,P=arr((PRT[n]||{}).parts),out=[];
  shuffleStable(GAPLINES.filter(g=>of(g.qid)),s).slice(0,3).forEach((g,i)=>{const q=QUOTE(g.qid);out.push({h:"Which word is missing?",line:esc(q.text).replace(new RegExp("(^|[^A-Za-z])"+g.word+"(?![A-Za-z])"),"$1<b class=\"rc-gap\">______</b>"),o:shuffleStable([g.word].concat(g.near),s+i).map(w=>[w,w]),r:g.word,why:g.why})});
  const said=shuffleStable(QB.filter(q=>actNo(q.act)===n&&!q.sd&&q.who!=="narrator"),s+11)[0];
  if(said){const who=[said.who].concat(shuffleStable([...new Set(QB.filter(q=>q.who!=="narrator"&&q.who!==said.who&&actNo(q.act)<=n&&PERSON(q.who)).map(q=>q.who))],s+13).slice(0,2));out.push({h:"Who said it?",line:esc(said.text),o:shuffleStable(who,s+15).map(w=>[w,whoName(w,w===said.who?said:undefined),faceArt(w)]),r:said.who,why:(said.moment?said.moment+". ":"")+((said.ex&&said.ex.says)||"")})}
  if(P.length>3){const i=s%(P.length-2),k=Math.min(P.length-1,i+1+s%2),L=[i,k].map(x=>[String(x),P[x].t]);out.push({h:"Which comes first?",line:"",o:s%2?L:L.slice().reverse(),r:String(i),why:`${P[i].t}, then ${P[k].t}.`})}
  const tf=shuffleStable(TRUEFALSE.filter(x=>+String(x.m).split(".")[0]===n),s+17)[0];if(tf)out.push({h:"True or false?",line:rich(tf.s,{plain:true}),q:1,o:[["y","True"],["n","False"]],r:tf.a?"y":"n",why:tf.why});
  return out}
VIEWS.recap=(a)=>{const L=ACTL.map(x=>actNo(x.n)).filter(n=>PRT[n]&&frAllowed(n)),n=L.includes(+a)?+a:0,done=nb("recap")||{};
  if(!n)return `${head("The novella","The story in two minutes","Each stave again: its pictures, one sentence for each, then six quick questions. Good for the start of a lesson or the bus to school.")}
   <div class="rc-g">${L.map(x=>`<button type="button" class="ls-card" data-go="recap.${x}">${slideArt(x,Math.min(PRT[x].parts.length,3))}<span class="ls-ct"><small>${actLabel(x)}${done[x]!=null?` · ${done[x]} of 6 last time`:""}</small><b>${esc((ACTN(x)||{}).title||actLabel(x))}</b><span>${PRT[x].parts.length} pictures, six questions</span></span></button>`).join("")}</div>`;
  const P=PRT[n].parts,A=rcAsk(n),st=V.rc&&V.rc.n===n?V.rc:(V.rc={n,i:0,pick:null,ok:0}),N=P.length+A.length,i=st.i;let body;
  if(i<P.length)body=`<div class="rc-s">${slideArt(n,i+1)}<div><p class="rc-no">${i+1} of ${P.length}</p><h3 class="h3">${esc(P[i].t)}</h3><p class="rc-say">${rich((RDG[n+"."+(i+1)]||{}).sum||"")}</p></div></div>`;
  else if(i<N){const x=A[i-P.length];body=`<div class="rc-q"><p class="rc-no">Question ${i-P.length+1} of ${A.length}</p><h3 class="h3">${x.h}</h3>${x.line?`<p class="rc-l">${x.q?x.line:"“"+x.line+"”"}</p>`:""}${choices(x.o,st.pick,x.r,"rcPick")}${st.pick!=null?`<div class="gfb" role="status"><p>${saySo(st.pick===x.r,n+"."+i)} ${rich(x.why)}</p></div>`:""}</div>`}
  else{const nx=L.includes(n+1)?n+1:0;body=`<div class="rc-q gend"><h3 class="h3">${st.ok} of ${A.length}</h3><p class="rc-say">${st.ok===A.length?`You have ${actLabel(n)} back in your head.`:st.ok>=A.length-2?"Nearly all of it is there. Read the one you missed again.":"Some of this has slipped. Read with me goes through it a few sentences at a time."}</p><div class="row">${nx?`<button type="button" class="btn pri" data-go="recap.${nx}">${actLabel(nx)} in two minutes</button>`:`<button type="button" class="btn pri" data-go="games.order">Put the whole story in order</button>`}<button type="button" class="btn" data-act="rcGo" data-k="0">Again</button>${goBtn("with."+n+".1","Read with me")}</div></div>`}
  return `${head("The story in two minutes",actLabel(n)+".",(ACTN(n)||{}).title||"")}
  <section class="rc"><div class="rc-bar" role="img" aria-label="${Math.min(i+1,N)} of ${N}">${Array.from({length:N},(_,k)=>`<i class="${k<i?"on":k===i?"now":""}${k>=P.length?" q":""}"></i>`).join("")}</div>${body}
   ${i<N?`<div class="row rc-n"><button type="button" class="btn" id="rc-back" data-act="rcGo" data-k="${i-1}"${i?"":" disabled"}>Back</button><button type="button" class="btn pri" id="rc-next" data-act="rcGo" data-k="${i+1}" data-next${i>=P.length&&st.pick==null?" disabled":""}>${i===P.length-1?"Now six questions":i===N-1?"Finish":"Next"}</button></div>`:""}</section>`};
ACT.rcGo=b=>{const st=V.rc,k=+b.dataset.k,P=PRT[st.n].parts,N=P.length+rcAsk(st.n).length;if(k===0)st.ok=0;
  /* going back never lets a question count twice */
  st.i=k;st.pick=(st.got||(st.got={}))[k]!=null&&k!==0?st.got[k]:null;if(k===0)st.got={};
  if(k===N){nbSet("recap."+st.n,st.ok);save()}const y=scrollY;rerender();scrollTo(0,y);const e=$("#rc-next");if(e&&!e.disabled)e.focus({preventScroll:true})};
ACT.rcPick=b=>{const st=V.rc,P=PRT[st.n].parts,x=rcAsk(st.n)[st.i-P.length];if(st.pick!=null||!x)return;st.pick=b.dataset.k;(st.got||(st.got={}))[st.i]=st.pick;if(st.pick===x.r)st.ok++;const y=scrollY;rerender();scrollTo(0,y);const e=$("#rc-next");if(e)e.focus({preventScroll:true})};
document.addEventListener("keydown",e=>{if(ROUTE.v!=="recap"||e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest("input,textarea,select,dialog")))return;
  const b=e.key==="ArrowRight"?$("#rc-next"):e.key==="ArrowLeft"?$("#rc-back"):null;if(b&&!b.disabled){e.preventDefault();b.click()}});
/* ways in: the stave page's buttons, and Test soon */
{const _a=VIEWS.act;VIEWS.act=a=>_a(a).replace('<div class="row act-bar">',()=>'<div class="row act-bar">'+(PRT[actNo(a)]&&frAllowed(actNo(a))?goBtn("recap."+actNo(a),"Two-minute recap","sm"):""))}
