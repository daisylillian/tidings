/* ================= GAMES =================
   #games (hub) · games.who · games.order · games.tf · games.review.
   Content: WHOSAID, ORDER, TRUEFALSE (docs/CONTENT-SCHEMA.md). Scores live under U.notes.play,
   so saved work covers them. Right and wrong answers feed the review queue (U.rc). */
const GS=V.game;
const gamePool=()=>{const l=WHO_L.filter(id=>QUOTE(id)&&frAllowed(QUOTE(id).act));return l.length?l:QB.filter(q=>!q.sd&&frAllowed(q.act)).map(q=>q.id)};
const tfOf=t=>({s:pick(t,"s","statement","t","q")||"",a:(()=>{const v=pick(t,"a","answer","ok","truth");return v===true||v==="true"||v==="True"})(),why:pick(t,"why","note","e")||""});
function buildItems(){
  gamePool().forEach(id=>{ITEMS["who."+id]={id:"who."+id,type:"who",q:id}});
  TF_L.forEach((t,i)=>{ITEMS["tf."+i]={id:"tf."+i,type:"tf",i}});
  GAPS.forEach(g=>{if(QUOTE(g.qid)&&QUOTE(g.qid).text.toLowerCase().includes(String(g.word).toLowerCase()))ITEMS["gap."+g.qid]={id:"gap."+g.qid,type:"gap",q:g.qid}});
}
const best=(k,f)=>{const o=nb("play."+k);return o&&o[f]?o[f]:0};
const gameCards=[
 ["review","Review today","Questions that are due, then a few new ones. Ten at most.",()=>true,()=>{const n=dueToday();return n?n+" due":"Nothing due"}],
 ["gap","Fill the gap","A line with one word missing. Pick the word.",()=>GAPS.length>3,()=>{const b=best("gap","best");return b?`Best: ${b}`:""}],
 ["grade","Guess the grade","Read a paragraph and say which grade it is.",()=>true,()=>{const s=nb("play.grade");return s&&s.total?s.right+" of "+s.total+" right":""}],
 ["quiz","Which character are you?","Eight small questions, just for fun.",()=>!!WAI,()=>""],
 ["cards","Postcards","A line on the front, a note to your future self on the back.",()=>true,()=>{const n=Object.values(nb("cards")||{}).filter(x=>String(x).trim()).length;return n?n+" written":""}],
 ["who","Who said it?","Read the line, name the speaker.",()=>gamePool().length>1,()=>{const b=best("who","best");return b?`Best: ${b}`:""}],
 ["order","Order the story","Put Scrooge’s life in order: as it happened, then as Dickens tells it.",()=>CHN.length>1||(ORD&&arr(ORD.items).length>1),()=>{const b=best("order","best");return b?`Best: ${b}`:""}],
 ["tf","True or false","Short claims about the novella: spot the false ones.",()=>TF_L.length>0,()=>{const b=best("tf","best");return b?`Best: ${b}`:""}],
 ];
VIEWS.games=(a,b)=>{
  const g=a&&VIEW_GAMES[a];
  if(g)return g(a,b);
  return `${head(SITE.text,"Games","Each game is short, and each trains something the exam asks for: knowing who says what, and the order of events.")}
  ${panel("games","Choose a game",`<div class="cards games">${gameCards.map(([k,t,d,ok,stat])=>`<button type="button" class="card game-card" data-go="games.${k}"${ok()?"":" disabled"}><b>${esc(t)}</b><span>${esc(d)}</span>${(()=>{const t=ok()?stat():"Needs more content";return t?`<span class="chip">${esc(t)}</span>`:""})()}</button>`).join("")}</div>`)}`};
const gameHead=(t,d)=>head("Games",t,d);
/* ---------- help inside a question, and a harder way to play ----------
   Every question with several answers takes a key (its review id). While it waits, "Rule out two" greys two wrong answers. It costs no mark,
   but mark() keeps a helped question in tomorrow's review instead of moving it on. V.out holds the help given to one question at a time.
   Harder is a switch for each game (U.notes.play.hard): it adds a second step or takes a support away. */
const HQ={},outOf=key=>V.out&&V.out.key===key?V.out.l:[];
const isHard=k=>!!(nb("play.hard")||{})[k];
const hardSeg=(k,a,b)=>`<div class="row"><span class="seg" role="group" aria-label="How to play"><button type="button" data-act="gtHard" data-k="${k}" data-v="" aria-pressed="${!isHard(k)}">${a}</button><button type="button" data-act="gtHard" data-k="${k}" data-v="1" aria-pressed="${isHard(k)}">${b}</button></span></div>`;
ACT.gtHard=b=>{const o=Object.assign({},nb("play.hard")||{});o[b.dataset.k]=b.dataset.v?1:0;nbSet("play.hard",o);save();const st=GS[b.dataset.k];if(st&&st.log&&!st.log.length&&st.ans==null)delete GS[b.dataset.k];rerender()};
const helpRow=(btns,note)=>`<p class="gt-help"><span>Stuck?</span> ${btns}${note?` <small>${note}</small>`:""}</p>`;
const ruleBtn=key=>{const h=HQ[key];if(!h)return "";const n=h.opts.length>3?2:1,used=outOf(key).length;return used?helpRow("",ITEMS[key]?"A right answer still counts. This one will come back sooner in Review today.":"A right answer still counts."):helpRow(`<button type="button" class="link" data-act="gtRule" data-k="${esc(key)}">Rule out ${n===2?"two":"one"}</button>`)};
ACT.gtRule=b=>{const key=b.dataset.k,h=HQ[key];if(!h)return;V.out={key,l:shuffle(h.opts.filter(v=>v!==h.right)).slice(0,h.opts.length>3?2:1)};rerender();const f=$("#main .choices button:not([disabled]), #main .guess-row button:not([disabled])");if(f)f.focus({preventScroll:true})};
const choices=(opts,chosen,right,act,extra,key)=>{if(key&&chosen==null)HQ[key]={opts:opts.map(o=>o[0]),right};const out=key&&chosen==null?outOf(key):[];
  return choicesOf(opts,chosen,right,act,extra,out)+(key&&chosen==null&&opts.length>2?ruleBtn(key):"")};
const choicesOf=(opts,chosen,right,act,extra,out)=>`<div class="choices${opts.some(o=>o[2])?" faces":""}" role="group">${opts.map(([v,l,pic])=>`<button type="button" class="opt${chosen!=null?(v===right?" right":v===chosen?" wrong":""):out.includes(v)?" out":""}" data-act="${act}" data-k="${esc(v)}"${extra||""}${chosen!=null||out.includes(v)?" disabled":""}>${pic?`<span class="opt-f" aria-hidden="true">${pic}</span>`:""}<span class="opt-n">${esc(l)}</span></button>`).join("")}</div>`;
/* the portrait on an answer: the same drawing as on the character's own page, without its hidden secret */
const faceArt=id=>personArt(id).replace(/ data-egg="[^"]*"/,"");
/* ---------- the game table: a picture beside the question ----------
   gtable(pic, body) sets the two side by side on a wide page and one over the other on a phone. gtSlide(ref) is the lantern slide of a
   moment ("3.4"), out of focus until lit is true, as a lanternist would bring it in. gtCandles(log, n) is the score: one candle for each
   question, lit for a right answer and smoking for a wrong one. gtEnd is the same ending for every game: the score, what was missed, one
   thing to do next. */
const gtable=(pic,body)=>pic?`<div class="gt"><div class="gt-pic">${pic}</div><div class="gt-b">${body}</div></div>`:body;
const gtSlide=(ref,lit,cap,still)=>{const [n,k]=String(ref||"").split("."),s=ref?slideArt(n,k):"";return s?`<figure class="gt-sl${lit?" lit":""}${still?"":" in"}">${s}<figcaption>${lit&&cap?cap:lit?"":"The slide comes into focus when you answer."}</figcaption></figure>`:""};
const gtWhere=id=>{const p=partOf(id),q=QUOTE(id);return p?`${esc(actLabel(q.act))}: ${esc(p.t)}`:esc(actLabel(q.act))};
const CANDLE=k=>`<svg viewBox="0 0 14 34" class="gc gc-${k}" aria-hidden="true" focusable="false">${k==="on"?'<path class="gc-f" d="M7 1C10 6 11 8 10 11C9 14 5 14 4 11C3 8 4 6 7 1Z"/>':k==="off"?'<path class="gc-s" d="M7 12C4 9 10 7 7 3"/>':""}<path class="gc-w" d="M7 12V16"/><path class="gc-b" d="M4 16H10V31H4Z"/><path class="gc-d" d="M1.500 31H12.500V33H1.500Z"/></svg>`;
const gtCandles=(log,n,big,at)=>`<div class="gcs-p${big?" big":""}"><span class="gcs" role="img" aria-label="${log.filter(Boolean).length} right so far, out of ${log.length}">${Array.from({length:n},(_,i)=>CANDLE(i<log.length?(log[i]?"on":"off"):i===log.length&&at>i?"now":"no")).join("")}</span>${big?"":`<span class="gcs-n">Question ${at} of ${n}</span>`}</div>`;
/* what to play next: the first game nobody has scored in yet, from a short list that suits this one */
const GT_NEXT={who:["gap","link","order"],gap:["prompt","who","link"],prompt:["gap","who","cards"],tf:["order","who","yesno"],order:["thennow","tf","link"],link:["pick","ladder","who"],grade:["ladder","pick","gap"],chain:["who","prompt","gap"],class:["review","heart","who"],review:["yesno","link","order"]};
const gtNext=k=>{const l=(GT_NEXT[k]||["who"]).map(x=>gameCards.find(c=>c[0]===x)).filter(c=>c&&c[3]());return l.find(c=>!c[4]())||l[0]};
/* What was missed comes round once more at the end of a round. gtStep moves a game on; on the last question it adds the missed ones to the
   list and keeps the length of the first round in st.n. Only first tries count, for the score and for Review today (gtFirst). */
const gtFirst=st=>!st.n||st.i<st.n;
function gtStep(st){st.i++;st.ans=null;if(st.i<st.list.length||st.n)return;const m=st.list.filter((x,i)=>!st.log[i]);if(m.length){st.n=st.list.length;st.list=st.list.concat(m)}}
const gtTop=st=>gtFirst(st)?gtCandles(st.log,st.n||st.list.length,false,st.i+1):`<div class="gcs-p gcs-again"><p><b>Once more.</b> ${st.list.length-st.n===1?"This is the one you missed.":`You missed ${st.list.length-st.n}. This is number ${st.i-st.n+1}.`} Your score stays as it was.</p><button type="button" class="btn sm" data-act="gtSkip">Go to my score</button></div>`;
const gtNextBtn=(st,act,end)=>{const last=st.i+1>=st.list.length,m=last&&!st.n?st.log.filter(x=>!x).length:0;return `<div class="row"><button type="button" class="btn pri" data-act="${act}" data-next>${!last?"Next":m?(m===1?"Try the one you missed":`Try the ${m} you missed`):end||"See my score"}</button></div>`};
const gtMissed=st=>st.list.slice(0,st.n||st.list.length).filter((x,i)=>!st.log[i]);
const gtSecond=st=>{const l=st.n?st.log.slice(st.n):[],s=l.filter(Boolean).length;return !l.length?"":s===l.length?(s===1?" You got the missed one right the second time.":` You got all ${s} missed ones right the second time.`):` Second time round, you got ${s} of ${l.length}.`};
const GT_STEP={who:"whoNext",tf:"tfNext",gap:"gapNext",link:"lkNext",class:"cwNext",review:"revNext"};
ACT.gtSkip=()=>{const st=GS[ROUTE.a==="review"?"rev":ROUTE.a],a=GT_STEP[ROUTE.a];if(st&&st.n&&a){st.i=st.list.length-1;ACT[a]()}};
/* number keys choose an answer when one question is waiting; Enter goes on to the next */
document.addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]"))return;const t=e.target;if(t.closest&&t.closest("input,textarea,select"))return;
  if(/^[1-9]$/.test(e.key)){const g=$$("#main .choices, #main .guess-row").filter(x=>x.offsetParent&&x.querySelector("button:not([disabled])"));if(g.length!==1)return;const b=g[0].querySelectorAll("button")[+e.key-1];if(b&&!b.disabled){e.preventDefault();b.click()}return}
  if(e.key==="Enter"&&!(t.closest&&t.closest("button,a,summary,[role=button]"))){const n=$("#main [data-next]");if(n){e.preventDefault();n.click()}}});
function gtEnd(o){const log=o.st?o.st.log.slice(0,o.st.n||o.st.list.length):o.log,n=log.length,s=log.filter(Boolean).length,nx=gtNext(o.k),miss=arr(o.miss);
  return `<section class="panel flat gend">${gtCandles(log,n,true)}<p class="big">${s} of ${n}</p><p>${o.say||(s===n?"Every one right.":s>=n*.7?"Nearly all of them.":s>=n/2?"More than half. The ones you missed are below.":"A hard round. Read the ones below, then try again.")}${o.st?gtSecond(o.st):""}</p>
   ${miss.length?`<div class="gt-miss"><h3 class="lh">Look at ${miss.length===1?"this one":"these"} again</h3><ul>${miss.join("")}</ul></div>`:""}
   <div class="row"><button type="button" class="btn pri" data-act="${o.act||"gameAgain"}" data-k="${o.k}">${o.again||"Play again"}</button>${nx?goBtn("games."+nx[0],"Try "+nx[1]):""}${o.more||""}${goBtn("games","All games")}</div></section>${nowUse(o.k)}`}
const missQ=id=>`<li>${qchip(id)}<span>${esc(whoName(QUOTE(id).who,QUOTE(id)))}, ${gtWhere(id)}</span></li>`;
/* --- Who said it? --- */
/* four choices: the speaker and three others, the same three each time for a line, in the cast order */
function whoOptions(id){const q=QUOTE(id);const order=(typeof SITE!=="undefined"&&SITE.speakers)||[];const all=[...new Set(QB.filter(x=>!x.sd).map(x=>x.who))];
  let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;
  const others=all.filter(w=>w!==q.who).map(w=>[w,cfHash(h,w)]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0]);
  return [q.who].concat(others).sort((a,b)=>(order.indexOf(a)+1||99)-(order.indexOf(b)+1||99)).map(w=>[w,whoName(w),w==="sd"?"":faceArt(w)])}
const cfHash=(h,w)=>{let x=h;for(const c of w)x=(x*33+c.charCodeAt(0))>>>0;return (x*2654435761)>>>0};
function whoQ(id,ans,act,nextHTML,bare,step){const q=QUOTE(id);
  return gtable(!bare&&ART.window?ART.window({who:ans==null?"":q.who}):"",`<figure class="quote game-q"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure>${ans==null&&WHH[id]?`<details class="hint"><summary>A hint</summary><p>${rich(WHH[id])}</p></details>`:""}${choices(whoOptions(id),ans,q.who,act,"","who."+id)}
  ${ans!=null&&step?step:ans!=null?`<div class="gfb" role="status"><p>${saySo(ans===q.who,id)} ${esc(whoName(q.who,q))}, ${esc(actLabel(q.act))}${q.moment?", "+esc(q.moment):""}.</p><div class="row">${lensBtn(id)}${keepBtn(id)}</div></div>${nextHTML||""}`:""}`)}
const gstate=(k,init)=>GS[k]||(GS[k]=init());
const VIEW_GAMES={};
VIEW_GAMES.who=()=>{
  const st=gstate("who",()=>({list:shuffle(gamePool()).slice(0,8),i:0,score:0,ans:null,log:[]}));
  if(st.i>=st.list.length)return `${gameHead("Who said it?","")}${gtEnd({k:"who",st,miss:gtMissed(st).map(missQ)})}`;
  const id=st.list[st.i],hard=isHard("who"),step=hard&&st.ans!=null&&st.when==null&&partRef(id)?whoWhenQ(id,st.ans):"";
  return `${gameHead("Who said it?","Somebody is talking behind the blind. Work out who, and it goes up.")}${hardSeg("who","Who","Who, then when")}<section class="panel flat">${gtTop(st)}${whoQ(id,st.ans,"whoAns",(st.when?`<p class="gt-when">${st.when===partRef(id)?"And you knew the moment.":`The moment was ${gtWhere(id)}. You chose ${esc(whoWhenName(st.when))}.`}</p>`:"")+gtNextBtn(st,"whoNext"),false,step)}</section>`};
/* the harder second step: three slides, one of them the moment of the line; the others are near it in the book, so that a guess is not enough */
const whoWhenName=r=>{const [n,k]=r.split("."),P=PRT[n]&&PRT[n].parts[k-1];return actLabel(n)+": "+(P?P.t:"")};
function whoWhenQ(id,ans){const r=partRef(id),q=QUOTE(id);let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;
  const all=Object.keys(PRT).filter(n=>frAllowed(n)).flatMap(n=>PRT[n].parts.map((_,i)=>n+"."+(i+1))).filter(x=>x!==r&&slideArt(...x.split("."))),same=all.filter(x=>x.split(".")[0]===r.split(".")[0]),other=all.filter(x=>x.split(".")[0]!==r.split(".")[0]);
  const by=l=>l.map(x=>[x,cfHash(h,x)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]),pick=by(same).slice(0,1).concat(by(other)).slice(0,2),o=[r].concat(pick).sort((a,b)=>parseFloat(a)*100+ +a.split(".")[1]-parseFloat(b)*100- +b.split(".")[1]);
  return `<div class="gt-two" role="status"><p><b>${ans===q.who?"Yes":"No"}: ${esc(whoName(q.who,q))}.</b> Now, when? Choose the moment.</p><div class="gt-when3">${o.map(x=>`<button type="button" class="opt" data-act="whoWhen" data-k="${x}">${slideArt(x.split(".")[0],x.split(".")[1])}<span>${esc(whoWhenName(x))}</span></button>`).join("")}</div></div>`}
ACT.whoWhen=b=>{const st=GS.who;if(!st||st.ans==null||st.when!=null)return;const id=st.list[st.i],who=st.ans===QUOTE(id).who,ok=who&&b.dataset.k===partRef(id);st.when=b.dataset.k;st.log.push(ok);if(gtFirst(st)){if(ok)st.score++;mark("who."+id,who)}rerender();const n=$("#main [data-next]");if(n)n.focus({preventScroll:true})};
ACT.whoAns=b=>{const st=GS.who;if(!st||st.ans!=null)return;const id=st.list[st.i],ok=b.dataset.k===QUOTE(id).who;st.ans=b.dataset.k;if(isHard("who")&&partRef(id)){rerender();const n=$(".gt-when3 button");if(n)n.focus({preventScroll:true});return}st.log.push(ok);if(gtFirst(st)){if(ok)st.score++;mark("who."+id,ok)}rerender()};
ACT.whoNext=()=>{const st=GS.who;st.when=null;gtStep(st);if(st.i>=st.list.length){if(st.score===st.list.length&&st.list.length>=8)eggDo("perfect-who");const p=nb("play.who")||{};nbSet("play.who",{best:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};
ACT.gameAgain=b=>{delete GS[b.dataset.k];rerender()};
/* --- Order the story ---
   ORDER {note, happened[ids], revealed[ids], items[{id, label, clue, when, act, qid}], why}. Without ORDER the game is made from CHAIN. */
function orderItems(){
  if(ORD&&arr(ORD.items).length>1){const hp=arr(ORD.happened).map(String),rv=arr(ORD.revealed).map(String);
    return ORD.items.map((x,i)=>{const id=String(x.id);const n=hp.indexOf(id),r=rv.indexOf(id);
      return {id,m:x.m,label:x.label||"",clue:x.clue||"",when:x.when||"",act:x.act,qid:x.qid,who:x.who||x.id,n:n>=0?n+1:i+1,r:r>=0?r+1:(n>=0?n+1:i+1)}})}
  return CHN.map(c=>({id:String(c.n),label:c.what||"",clue:"",when:c.when||"",act:c.revealed,qid:c.qid,who:c.who,n:+c.n,r:+(c.revealOrder??c.n)}))}
const orderRight=(items,mode)=>items.slice().sort((a,b)=>(mode==="revealed"?a.r-b.r:a.n-b.n));
/* both orders at once: the events along the top as they happened and along the foot as Dickens tells them, a thread from each to itself */
const ordPic=c=>{const [n,k]=(c.m||partRef(c.qid)||"").split(".");return slideArt(n,k,"ord-pic")};
function orderGrid(items){const hp=orderRight(items,"happened"),rv=orderRight(items,"revealed"),n=items.length,x=i=>(i+.5)*(1000/n);
  const row=(l,cap)=>`<ol class="og-row" aria-label="${cap}">${l.map(c=>`<li>${ordPic(c)}<b>${c.n}</b><span>${esc(c.label)}</span></li>`).join("")}</ol>`;
  return `<div class="og"><h4 class="lh">Both orders at once</h4>${ORD&&ORD.note?`<p class="note">${rich(ORD.note)}</p>`:""}<p class="og-h">As it happened in Scrooge’s life</p>${row(hp,"As it happened")}
   <svg class="og-t" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">${hp.map((c,i)=>{const j=rv.indexOf(c);return `<path class="${i===j?"same":""}" style="--i:${i}" pathLength="1" d="M${x(i)} 0C${x(i)} 60 ${x(j)} 60 ${x(j)} 120"/>`}).join("")}</svg>
   ${row(rv,"As Dickens tells it")}<p class="og-h">As Dickens tells it</p></div>`}
VIEW_GAMES.order=()=>{
  const items=orderItems();
  const st=gstate("order",()=>({mode:"happened",pool:shuffle(items.map(c=>c.id)),seq:[],checked:false}));
  const by=id=>items.find(c=>c.id===id);
  const right=st.checked?orderRight(items,st.mode):[];
  const score=st.checked?st.seq.filter((id,i)=>right[i].id===id).length:0;
  const card=c=>`${ordPic(c)}<span class="ord-label">${rich(c.label,{plain:true})}</span>`;
  const slot=(id,i)=>{const c=by(id),ok=st.checked&&right[i].id===id;return `<li class="ord-slot${st.checked?(ok?" right":" wrong"):""}"><button type="button" class="ord-card" data-act="ordRemove" data-n="${esc(id)}"${st.checked?" disabled":""}><span class="ord-no">${i+1}</span>${card(c)}${st.checked?`<span class="ord-v">${ok?"Right":"Belongs at "+(right.findIndex(r=>r.id===id)+1)}</span>`:""}</button></li>`};
  const left=st.pool.filter(id=>!st.seq.includes(id));
  return `${gameHead("Order the story",st.checked?"":"Tap the slides in order. Tap one again to take it back.")}
  <div class="row"><span class="seg" role="group" aria-label="Which order">${segBtns("ordMode",st.mode,[["happened","As it happened"],["revealed","As Dickens tells it"]])}</span><span class="note">${st.mode==="happened"?"Start with Scrooge as a boy.":"Start with the first page of the book."}</span></div>${hardSeg("order","With clues","Without")}
  <section class="panel flat"><ol class="ord-strip" aria-label="Your order">${st.seq.map(slot).join("")}${st.checked?"":left.map((_,i)=>`<li class="ord-slot ord-free${i?"":" next"}" aria-hidden="true"><span class="ord-no">${st.seq.length+i+1}</span></li>`).join("")}</ol>
  ${st.checked?`<div class="gfb" role="status"><p><b>${score} of ${items.length} in the right place.</b> ${score===items.length?"The whole story, in order.":"The numbers show where the others belong."}</p></div>
   ${orderGrid(items)}${ORD&&ORD.why?`<h4 class="lh">Why Dickens tells it in this order</h4><p>${rich(ORD.why)}</p>`:""}
   <div class="row"><button type="button" class="btn pri" data-act="ordMode" data-v="${st.mode==="happened"?"revealed":"happened"}">${st.mode==="happened"?"Now as Dickens tells it":"Now as it happened"}</button><button type="button" class="btn" data-act="gameAgain" data-k="order">Try again</button>${goBtn("games","All games")}</div>${nowUse("order")}`
  :`${left.length?`<ul class="ord-tray" aria-label="Still to place">${left.map(id=>`<li><button type="button" class="ord-card" data-act="ordAdd" data-n="${esc(id)}">${card(by(id))}${isHard("order")?"":`<small class="ord-clue">${esc(by(id).clue)}</small>`}</button></li>`).join("")}</ul>`:`<p class="note">All placed. Check it, or tap a slide to move it.</p>`}
  <div class="row"><button type="button" class="btn pri" data-act="ordCheck" ${left.length?"disabled":""}>Check my order</button><button type="button" class="btn" data-act="ordClear"${st.seq.length?"":" disabled"}>Start again</button></div>${left.length?helpRow(`<button type="button" class="link" data-act="ordHelp">Place the next one for me</button>`):""}`}</section>`};
/* the next one: the first place where the row goes wrong is put right, and everything after it goes back to the tray */
ACT.ordHelp=()=>{const st=GS.order,R=orderRight(orderItems(),st.mode).map(c=>c.id);let i=st.seq.findIndex((id,k)=>id!==R[k]);if(i<0)i=st.seq.length;const moved=i<st.seq.length;st.seq=st.seq.slice(0,i).concat(R[i]);toast(moved?"Number "+(i+1)+" was in the wrong place, so the rest went back":"That is number "+(i+1));rerender();const f=$(".ord-tray button");if(f)f.focus({preventScroll:true})};
ACT.ordMode=b=>{const items=orderItems();GS.order={mode:b.dataset.v,pool:shuffle(items.map(c=>c.id)),seq:[],checked:false};rerender()};
ACT.ordAdd=b=>{GS.order.seq.push(b.dataset.n);rerender()};
ACT.ordRemove=b=>{const st=GS.order;st.seq=st.seq.filter(n=>n!==b.dataset.n);rerender()};
ACT.ordClear=()=>{GS.order.seq=[];rerender()};
ACT.ordCheck=()=>{const st=GS.order,items=orderItems();st.checked=true;const right=orderRight(items,st.mode);const sc=st.seq.filter((id,i)=>right[i].id===id).length;
  const p=nb("play.order")||{};nbSet("play.order",{best:Math.max(p.best||0,sc),plays:(p.plays||0)+1});save();rerender()};
/* --- True or false --- */
function tfQ(x,ans,act,nextHTML,bare,hard){const t=tfOf(x),ok=ans===String(t.a),key="tf."+TF_L.indexOf(x),seen=outOf(key).length>0,wh=x.m&&PRT[x.m.split(".")[0]]?whoWhenName(x.m):"";
  return gtable(bare?"":gtSlide(x.m,ans!=null||seen,seen?esc(wh):""),`<p class="tf-s">${rich(t.s)}</p>${choices([["true","True"],["false","False: humbug!"]],ans,String(t.a),act)}${ans==null&&wh?(seen?helpRow("",bare?"It is about "+esc(wh)+".":"The slide shows the moment it is about."):helpRow(`<button type="button" class="link" data-act="tfWhere" data-k="${key}">Which moment is it about?</button>`)):""}
  ${ans!=null?`<div class="gfb" role="status"><p>${saySo(ok,t.s)} It is ${t.a?"true":"false"}. ${hard?`${t.a?"What proves it?":"What really happens?"} Say it first. ${hold(rich(t.why,{plain:true}))}`:rich(t.why)}</p></div>${nextHTML||""}`:""}`)}
ACT.tfWhere=b=>{V.out={key:b.dataset.k,l:["m"]};rerender();const f=$("#main .choices button");if(f)f.focus({preventScroll:true})};
VIEW_GAMES.tf=(_g,n)=>{if(/^[1-5]$/.test(n||"")&&V.tfRt!==n){V.tfAt=n;delete GS.tf}V.tfRt=n||"";   /* #games.tf.3 opens on Stave 3 */
  if(!TF_L.length)return `${gameHead("True or false","")}${empty("No statements yet")}`;
  /* one stave or the whole book (V.tfAt); a round takes statements nobody has answered yet before it repeats any */
  const pool=TF_L.map((_,i)=>i).filter(i=>!S.first||!TF_L[i].m||frAllowed(TF_L[i].m[0])),at=V.tfAt||"",mine=at?pool.filter(i=>String(TF_L[i].m)[0]===at):pool,tried=pool.filter(i=>U.rc["tf."+i]).length;
  const st=gstate("tf",()=>({list:shuffle(mine).sort((a,b)=>(U.rc["tf."+a]?1:0)-(U.rc["tf."+b]?1:0)).slice(0,12),i:0,score:0,ans:null,log:[]}));
  if(st.i>=st.list.length){return `${gameHead("True or false","")}${gtEnd({k:"tf",st,miss:gtMissed(st).map(x=>`<li><b>${rich(tfOf(TF_L[x]).s)}</b><span>${rich(tfOf(TF_L[x]).why)}</span></li>`)})}`}
  const i=st.list[st.i],t=tfOf(TF_L[i]);
  return `${gameHead("True or false","Did it happen in the novella? If not, say humbug.")}<div class="tf-top">${hardSeg("tf","True or false","Then say why")}${qfcRow("From",[["","The whole book"]].concat([1,2,3,4,5].filter(n=>pool.some(i=>String(TF_L[i].m)[0]===String(n))).map(n=>[String(n),"Stave "+n])),at,"tfAt")}<p class="note tf-n">${tried?`You have tried ${tried} of ${pool.length}. `:`${pool.length} statements, twelve at a time. `}New ones come first.</p></div><section class="panel flat">${gtTop(st)}${tfQ(TF_L[i],st.ans,"tfAns",gtNextBtn(st,"tfNext"),false,isHard("tf"))}</section>`};
ACT.tfAt=b=>{V.tfAt=b.dataset.k;delete GS.tf;const y=scrollY;rerender();scrollTo(0,y)};
ACT.tfAns=b=>{const st=GS.tf;if(st.ans!=null)return;const i=st.list[st.i],ok=b.dataset.k===String(tfOf(TF_L[i]).a);st.ans=b.dataset.k;st.log.push(ok);if(gtFirst(st)){if(ok)st.score++;mark("tf."+i,ok)}rerender()};
ACT.tfNext=()=>{const st=GS.tf;gtStep(st);if(st.i>=st.list.length){const p=nb("play.tf")||{};nbSet("play.tf",{best:V.tfAt?p.best||0:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};
