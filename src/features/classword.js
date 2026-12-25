/* ================= CLASS WORDS (#games.class.<word>.<…>) =================
   Three words on the board give every device the same ten questions. Nothing is sent: the words are the quiz. Fifteen bits, five to a
   word: how far the class has read and the kind of question (five bits, of which twelve of the thirty-two mean nothing, so a wrong word
   is often caught), and a seed for the shuffle (ten bits). The bits are stirred first, so that quizzes alike do not have words alike.
   A word is known by its first three letters. The questions come from the content lists in their own order, never from saved work. */
const CW_W=["bell","candle","chain","goose","holly","knocker","lantern","turkey","pudding","snow","stave","spirit","ledger","clerk","door","fog","feast","fiddle","frost","gravy","ivy","key","mistletoe","nightcap","orange","punch","robin","sledge","torch","window","wreath","apple"];
const CW_KIND=[["mix","A mixture"],["who","Who said it?"],["gap","Fill the gap"],["tf","True or false"]];
const CW_MUL=20077,CW_INV=(()=>{let x=1;for(let i=0;i<6;i++)x=(x*(2-CW_MUL*x%32768+65536))%32768;return (x+32768)%32768})();
function cwMake(read,kind,seed){const v=(((read-1)*4+kind)<<10)|(seed&1023),s=((v^0x2b5d)*CW_MUL)%32768;return [s>>10&31,s>>5&31,s&31].map(i=>CW_W[i])}
const cwWords=t=>String(t||"").toLowerCase().split(/[^a-z]+/).filter(Boolean);
function cwRead(t){const w=cwWords(t),i=w.map(x=>x.length<3?-1:CW_W.findIndex(y=>y.slice(0,3)===x.slice(0,3)));if(w.length!==3)return {err:"Type all three words, with a space between them."};
  const bad=i.indexOf(-1);if(bad>=0)return {err:`“${w[bad]}” is not one of the class words. Check the board.`};
  const s=(i[0]<<10)|(i[1]<<5)|i[2],v=((s*CW_INV)%32768)^0x2b5d,h=v>>10;if(h>=20)return {err:"Those three words do not go together. Check them against the board."};
  return {read:(h>>2)+1,kind:h&3,seed:v&1023,words:i.map(k=>CW_W[k])}}
/* the ten questions: a plain shuffle from the seed, the same on every device */
function cwList(c){let r=(c.seed*7919+c.kind*31+c.read*101+17)%233280;const R=()=>{r=(r*9301+49297)%233280;return r/233280},sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const ok=id=>{const q=QUOTE(id);return q&&+q.act<=c.read},who=WHO_L.filter(ok).map(q=>({type:"who",q,id:"who."+q})),gap=GAPS.filter(g=>ok(g.qid)&&QUOTE(g.qid).text.toLowerCase().includes(String(g.word).toLowerCase())).map(g=>({type:"gap",q:g.qid,id:"gap."+g.qid})),tf=TF_L.map((t,i)=>({type:"tf",i,id:"tf."+i,m:t.m})).filter(t=>t.m&&+t.m[0]<=c.read);
  const k=CW_KIND[c.kind][0];if(k==="who")return sh(who).slice(0,10);if(k==="gap")return sh(gap).slice(0,10);if(k==="tf")return sh(tf).slice(0,10);
  const w=sh(who).slice(0,4),used=new Set(w.map(x=>x.q));return sh(w.concat(sh(gap.filter(x=>!used.has(x.q))).slice(0,3),sh(tf).slice(0,3)))}
const cwAns=it=>it.type==="tf"?[tfOf(TF_L[it.i]).s,(tfOf(TF_L[it.i]).a?"True. ":"False. ")+tfOf(TF_L[it.i]).why]:it.type==="who"?["“"+QUOTE(it.q).text+"”",whoName(QUOTE(it.q).who,QUOTE(it.q))+", "+actLabel(QUOTE(it.q).act)]:["“"+QUOTE(it.q).text+"”","The missing word: "+gapWord(gapOf(it.q))];
const cwCard=w=>`<ol class="cw-w">${w.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`;

/* pupils: three words in, ten questions */
VIEW_GAMES.class=(a,b)=>{const st=GS.class;
  if(!st)return `${gameHead("Class words","Your teacher has three words on the board. Type them here, and you will get the same ten questions as everybody else.")}
   <section class="panel flat"><form class="cw-f" data-cw><label for="cw-in">The three words</label><input class="inp" id="cw-in" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="with a space between them" value="${esc(V.cwT||"")}"><button type="submit" class="btn pri">Start</button></form>
   ${V.cwErr?`<p class="cw-e" role="alert">${esc(V.cwErr)}</p>`:""}<p class="note">The first three letters of each word are enough. Nothing you do here is sent to anybody.</p></section>`;
  if(st.i>=st.list.length)return `${gameHead("Class words","")}${gtEnd({k:"class",act:"cwAgain",again:"Different words",log:st.log,miss:st.list.filter((x,i)=>!st.log[i]).map(x=>x.type==="tf"?`<li><b>${rich(cwAns(x)[0])}</b><span>${rich(cwAns(x)[1])}</span></li>`:missQ(x.q))})}`;
  return `${gameHead("Class words",st.words.join(", ")+".")}<section class="panel flat">${gtCandles(st.log,st.list.length,false,st.i+1)}${itemHTML(st.list[st.i],st,"cwAns",`<div class="row"><button type="button" class="btn pri" data-act="cwNext">${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`)}</section>`};
document.addEventListener("submit",e=>{const f=e.target.closest&&e.target.closest("[data-cw]");if(!f)return;e.preventDefault();V.cwT=$("#cw-in").value;const c=cwRead(V.cwT);
  if(c.err){V.cwErr=c.err;rerender();const x=$("#cw-in");if(x)x.focus();return}
  if(S.first&&!frAllowed(c.read)){V.cwErr="These questions go up to "+actLabel(c.read)+", and First reading is on. Mark the staves you have read, or turn First reading off in Settings.";rerender();return}
  V.cwErr="";GS.class={list:cwList(c),words:c.words,i:0,ans:null,opts:{},log:[]};rerender();scrollTo(0,0)});
ACT.cwAns=b=>{const st=GS.class;if(!st||st.ans!=null)return;const it=st.list[st.i],ok=b.dataset.k===itemRight(it);st.ans=b.dataset.k;st.log.push(ok);if(ITEMS[it.id])mark(it.id,ok);toastQ(ok?"right":"wrong");rerender();const n=$('[data-act="cwNext"]');if(n)n.focus({preventScroll:true})};
ACT.cwNext=()=>{const st=GS.class;st.i++;st.ans=null;rerender()};
ACT.cwAgain=()=>{GS.class=null;V.cwT="";rerender()};
gameCards.push(["class","Class words","Three words from your teacher, and the same ten questions as everybody.",()=>true,()=>""]);

/* teachers: a board */
const cwBoardState=()=>{const read=+clsUp()||5,k=V.cwK||0;if(!V.cwS||V.cwKey!==read+"."+k){V.cwKey=read+"."+k;V.cwS=1+Math.floor(Math.random()*1023);V.cwShow=false}return {read,kind:k,seed:V.cwS}};
function cwBoard(){const c=cwBoardState(),w=cwMake(c.read,c.kind,c.seed),l=cwList(c);
  return `<p class="cw-h">Open Games, then Class words, and type:</p>${cwCard(w)}
   <div class="row"><span class="seg" role="group" aria-label="Kind of question">${CW_KIND.map(([,n],i)=>`<button type="button" data-act="cwKind" data-v="${i}" aria-pressed="${c.kind===i}">${n}</button>`).join("")}</span><button type="button" class="btn" data-act="cwNew">New words</button><button type="button" class="btn" data-act="cwShow" aria-pressed="${!!V.cwShow}">${V.cwShow?"Hide":"Show"} the answers</button></div>
   ${V.cwShow?`<ol class="cw-a">${l.map(x=>{const [q,a]=cwAns(x);return `<li><span>${esc(q)}</span> <b>${esc(a)}</b></li>`}).join("")}</ol>`:`<p class="note">${l.length} questions from ${c.read<5?"Stave 1"+(c.read>1?" to "+actLabel(c.read):""):"the whole novella"}. The same words always give the same questions, so an absent pupil can do them at home.</p>`}`}
ACT.cwKind=b=>{V.cwK=+b.dataset.v;tqRedraw()};ACT.cwNew=()=>{V.cwS=0;tqRedraw()};ACT.cwShow=()=>{V.cwShow=!V.cwShow;tqRedraw()};
BOARDS.splice(BOARDS.findIndex(b=>b[0]==="teams")+1,0,["class","Class words"]);
{const _b=boardBody;boardBody=k=>k==="class"?cwBoard():_b(k)}
{const g=GAME_GROUPS.find(x=>x[0]==="remember");if(g)g[3].push("class")}
