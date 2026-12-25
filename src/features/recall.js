/* ================= FROM THE PROMPT CORNER =================
   games.prompt: First letters shows who speaks, when, and the first letter of each word. Say or type the line, then see it.
   Lines come from the bank only (spoken lines of sixteen words or fewer). A line you miss is marked wrong in the review queue
   (its Who said it? item), so it comes back in Review today. The best score lives under U.notes.play.prompt, which saved work covers. */
const PC_N=6;
const pcPool=()=>QB.filter(q=>!q.sd&&frAllowed(q.act)&&q.text.split(/\s+/).length>=4&&q.text.split(/\s+/).length<=16).map(q=>q.id);
/* each word to its first letter, keeping its punctuation: “Ask for the earth” becomes A f t e */
const pcHint=(t,gave)=>t.split(/\s+/).map((w,i)=>{if(i<gave)return `<span class="pc-w given">${esc(w)}</span>`;if(gave<0&&i)return `<span class="pc-w pc-no" aria-hidden="true">·</span>`;const m=w.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}])[\p{L}\p{N}’'-]*(.*)$/u);return m?`<span class="pc-w">${esc(m[1])}<b>${esc(m[2])}</b>${esc(m[3])}</span>`:`<span class="pc-w">${esc(w)}</span>`}).join(" ");
const pcWords=t=>String(t||"").toLowerCase().replace(/[‘’]/g,"'").replace(/[^\p{L}\p{N}' ]+/gu," ").split(/\s+/).filter(Boolean);
/* how many of the line's words the pupil's try has, in order (a longest common run, so a small slip does not lose the rest) */
function pcMatch(line,tryT){const a=pcWords(line),b=pcWords(tryT);if(!b.length)return null;
  const L=Array.from({length:a.length+1},()=>new Array(b.length+1).fill(0));
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)L[i][j]=a[i-1]===b[j-1]?L[i-1][j-1]+1:Math.max(L[i-1][j],L[i][j-1]);
  return {got:L[a.length][b.length],of:a.length}}
VIEW_GAMES.prompt=()=>{
  const pool=pcPool();if(pool.length<4)return `${gameHead("First letters","")}${empty("Not enough lines yet")}`;
  const st=gstate("prompt",()=>({list:shuffle(pool).slice(0,Math.min(PC_N,pool.length)),i:0,score:0,shown:false,tryT:"",res:null,log:[]}));
  if(st.i>=st.list.length)return `${gameHead("First letters","")}${gtEnd({k:"prompt",act:"pcAgain",again:"Six more lines",log:st.log,miss:st.list.filter((x,i)=>!st.log[i]).map(missQ),say:st.score===st.list.length?"Word perfect.":"The lines you missed come back in Review today."})}`;
  const id=st.list[st.i],q=QUOTE(id),m=st.shown?st.res:null,hard=isHard("prompt"),nw=q.text.split(/\s+/).length;
  return `${gameHead("First letters","The slide shows the moment. The letters start each word. Can you say the line?")}${hardSeg("prompt","First letters","First letter only")}
  <section class="panel flat pc-game">${gtCandles(st.log,st.list.length,false,st.i+1)}${gtable(gtSlide(partRef(id),true,gtWhere(id),true),`<div class="pc-book">
   <p class="pc-cue"><span class="pc-who">${esc(whoName(q.who,q))}</span> <span class="pc-where">${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</span></p>
   <p class="pc-hint" aria-label="${hard?"The first letter of the line":"The first letter of each word"}">${pcHint(q.text,hard?-1:st.gave||0)}</p>
   ${st.shown?`<figure class="quote game-q pc-line"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure>`:""}</div>
   ${st.shown?`<div class="gfb" role="status">${m?`<p>Your try had <b>${m.got} of ${m.of}</b> words in the right order.</p>`:""}<p>Did you have it, word for word?</p>
     <div class="row"><button type="button" class="btn pri" data-act="pcMark" data-k="1">I had it</button><button type="button" class="btn" data-act="pcMark" data-k="0">Not yet</button>${lensBtn(id)}</div></div>`
   :`<p class="note">Say the line aloud, or type it. Then check.</p><label class="sr" for="pc-try">Your try</label><textarea class="inp pc-try" id="pc-try" rows="2" data-in="pcTry" placeholder="Type the line, if you like">${esc(st.tryT)}</textarea>
     <div class="row"><button type="button" class="btn pri" data-act="pcShow">Check the line</button></div>${!hard&&(st.gave||0)<nw-1?helpRow(`<button type="button" class="link" data-act="pcGive">Give me ${st.gave?"another":"the first"} word</button>`):""}`}`)}
  </section>`};
IN.pcTry=t=>{const st=GS.prompt;if(st)st.tryT=t.value};
ACT.pcGive=()=>{const st=GS.prompt;if(!st)return;st.gave=(st.gave||0)+1;rerender()};
ACT.pcShow=()=>{const st=GS.prompt;if(!st)return;const q=QUOTE(st.list[st.i]);st.res=pcMatch(q.text,st.tryT);st.shown=true;rerender()};
ACT.pcMark=b=>{const st=GS.prompt;if(!st||!st.shown)return;const id=st.list[st.i],ok=b.dataset.k==="1";st.log.push(ok);if(ok)st.score++;
  if(ITEMS["who."+id])mark("who."+id,ok);toastQ(ok?"right":"wrong");st.i++;st.gave=0;st.shown=false;st.tryT="";st.res=null;
  if(st.i>=st.list.length){const P=nb("play.prompt")||{};if(st.score>(+P.best||0))nbSet("play.prompt",{best:st.score});bump("prompt");save()}rerender()};
ACT.pcAgain=()=>{delete GS.prompt;rerender()};
gameCards.push(["prompt","First letters","You get the first letter of each word. Can you say the line?",()=>pcPool().length>3,()=>{const b=best("prompt","best");return b?`Best: ${b}`:""}]);
