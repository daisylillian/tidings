/* ================= THE NEWER GAMES =================
   games.review (Review today) · games.gap (Fill the gap)
   games.grade (Guess the grade) · games.quiz (Which character are you?) · games.cards (Postcards).
   Content: GAPS, PINKHARD, SEATING, DIRECT, WHOAMI (src/content/playgames.js). Scores and choices live under U.notes.play / U.notes.direct / U.notes.cards,
   so saved work covers them. Right and wrong answers feed the review queue (U.rc). Each game ends with “Now use it”: one sentence of the pupil’s own. */
const qOK=id=>{const q=QUOTE(id);return !!q&&frAllowed(q.act)};
const gapPool=()=>GAPS.filter(g=>qOK(g.qid)&&QUOTE(g.qid).text.toLowerCase().includes(String(g.word).toLowerCase()));
const gapWord=g=>{const t=QUOTE(g.qid).text,i=t.toLowerCase().indexOf(String(g.word).toLowerCase());return t.slice(i,i+g.word.length)};
const gapOf=qid=>gapPool().find(g=>g.qid===qid)||GAPS.find(g=>g.qid===qid);
/* the word and three others that would make sense in its place, in the same order for everybody on the same day */
const gapSeed=id=>[...id].reduce((n,c)=>n*31+c.charCodeAt(0),dayIndex())%9973;
function gapOptions(g){const w=gapWord(g),cap=/^[A-Z]/.test(w);
  return shuffleStable([w].concat(arr(g.near).map(x=>cap?x[0].toUpperCase()+x.slice(1):x)),gapSeed(g.qid)).map(x=>[x,x])}
function gapQ(qid,ans,act,nextHTML,store,bare,typed){
  const g=gapOf(qid),q=QUOTE(qid),w=gapWord(g),t=q.text,i=t.toLowerCase().indexOf(w.toLowerCase());
  const line=esc(t.slice(0,i))+(ans!=null?`<span class="gap-fill ${ans===w?"right":"wrong"}">${esc(w)}</span>`:`<span class="gap-blank" aria-label="a missing word">_____</span>`)+esc(t.slice(i+w.length));
  return gtable(bare?"":gtSlide(partRef(qid),true,gtWhere(qid),true),`<figure class="quote game-q gap-q"><blockquote class="q-text"><p>${q.sd?"<i>":"“"}${line}${q.sd?"</i>":"”"}</p></blockquote><figcaption class="q-meta"><span class="q-who">${esc(whoName(q.who,q))}</span><span class="q-where">${esc(actLabel(q.act))}</span></figcaption></figure>
  ${typed&&ans==null?`<form class="gap-t" data-gapt><label for="gap-in">The missing word</label><input class="inp" id="gap-in" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="24"><button type="submit" class="btn pri">Check</button><button type="button" class="btn" data-act="gapHint">First letter</button></form>`:typed?(ans===w?"":`<p class="note">You wrote: ${esc(ans)}</p>`):choices(gapOptions(g),ans,w,act,"","gap."+qid)}
  ${ans!=null?`<div class="gfb" role="status"><p>${saySo(ans===w,qid)} The missing word is <b>${esc(w)}</b>. ${gapWhy(q,w,g)}</p><div class="row">${lensBtn(qid)}${keepBtn(qid)}</div></div>${nextHTML||""}`:""}`)}
/* the bank's own note on the word, where the missing word is the one it explains */
const gapWhy=(q,w,g)=>{if(g&&g.why)return rich(g.why);const x=q.ex&&q.ex.w;return x&&String(x.word).toLowerCase()===w.toLowerCase()?rich(x.note):"What does that one word do?"};
/* ---------- Review today: what is due first, then a few new things, ten at most ---------- */
const REVIEW_MAX=10,REVIEW_NEW=5;
function newItemPool(){return Object.keys(ITEMS).filter(id=>!U.rc[id]&&ITEMS[id]&&itemOK(ITEMS[id]))}
function itemOK(it){if(it.type==="who"||it.type==="gap"||false)return qOK(it.q);return true}
function revBuild(){
  const due=shuffle(dueItems().filter(itemOK)).slice(0,REVIEW_MAX).map(x=>x.id);
  const fresh=shuffle(newItemPool()).slice(0,Math.max(0,Math.min(REVIEW_NEW,REVIEW_MAX-due.length))).map(x=>x);
  return {list:due.concat(fresh),dueN:due.length,i:0,score:0,ans:null,opts:{},wrong:[],log:[]}}
function itemRight(it){
  if(it.type==="who")return QUOTE(it.q).who;
  if(it.type==="tf")return String(tfOf(TF_L[it.i]).a);
  if(it.type==="gap")return gapWord(gapOf(it.q));
  return ""}
function itemHTML(it,st,act,nextHTML,bare){
  if(it.type==="who")return whoQ(it.q,st.ans,act,nextHTML,bare);
  if(it.type==="gap")return gapQ(it.q,st.ans,act,nextHTML,st.opts,bare);
  return tfQ(TF_L[it.i],st.ans,act,nextHTML,bare)}
VIEW_GAMES.review=()=>{
  const st=gstate("rev",()=>revBuild());
  if(!st.list.length)return `${gameHead("Review today","Questions you miss come back after a day, then three, then a week.")}<section class="panel flat">${empty("Nothing is due, and nothing new is open","Play Who said it? or Fill the gap, and anything you miss will wait here.")}</section>`;
  if(st.i>=st.list.length){
    return `${gameHead("Review today","")}${gtEnd({k:"review",act:"revAgain",again:"Another round",st,miss:st.wrong.map(id=>{const x=ITEMS[id];return x.type==="tf"?`<li><b>${rich(tfOf(TF_L[x.i]).s)}</b><span>${rich(tfOf(TF_L[x.i]).why)}</span></li>`:missQ(x.q)}),say:st.wrong.length?`${st.wrong.length===1?"One question comes":st.wrong.length+" questions come"} back tomorrow.`:"Every one right. The harder ones will be back in a few days."})}`}
  const it=ITEMS[st.list[st.i]];
  return `${gameHead("Review today",!gtFirst(st)?"":st.dueN>st.i?"This one is due today.":"This one is new.")}<section class="panel flat">${gtTop(st)}${itemHTML(it,st,"revAns",gtNextBtn(st,"revNext","See how it went"))}</section>`};
ACT.revAns=b=>{const st=GS.rev;if(!st||st.ans!=null)return;const it=ITEMS[st.list[st.i]];const ok=b.dataset.k===itemRight(it);st.ans=b.dataset.k;st.log.push(ok);if(gtFirst(st)){if(ok)st.score++;else st.wrong.push(it.id);mark(it.id,ok)}rerender()};
ACT.revNext=()=>{const st=GS.rev;gtStep(st);if(st.i>=st.list.length){bump("review");save();toastQ("review")}rerender()};
ACT.revAgain=()=>{delete GS.rev;rerender()};

/* ---------- Fill the gap ---------- */
VIEW_GAMES.gap=()=>{
  const pool=gapPool();if(pool.length<4)return `${gameHead("Fill the gap","")}${empty("Not enough lines yet")}`;
  const st=gstate("gap",()=>({list:shuffle(pool).slice(0,8).map(g=>g.qid),i:0,score:0,ans:null,opts:{},log:[]}));
  if(st.i>=st.list.length)return `${gameHead("Fill the gap","")}${gtEnd({k:"gap",st,miss:gtMissed(st).map(missQ)})}`;
  const id=st.list[st.i];
  const ty=!!nb("play.gapType");
  return `${gameHead("Fill the gap",ty?"One word has been taken out of each line. Type it from memory.":"One word has been taken out of each line. All four would make sense. Which did Dickens choose?")}<div class="row"><span class="seg" role="group" aria-label="How to answer"><button type="button" data-act="gapType" data-v="" aria-pressed="${!ty}">Choose the word</button><button type="button" data-act="gapType" data-v="1" aria-pressed="${ty}">Type it</button></span></div><section class="panel flat">${gtTop(st)}${gapQ(id,st.ans,"gapAns",gtNextBtn(st,"gapNext"),st.opts,false,ty)}</section>`};
ACT.gapType=b=>{nbSet("play.gapType",b.dataset.v?1:0);save();rerender()};
ACT.gapHint=()=>{const g=gapOf(GS.gap.list[GS.gap.i]),i=$("#gap-in");if(!i)return;const w=gapWord(g);if(!i.value.toLowerCase().startsWith(w[0].toLowerCase()))i.value=w[0];i.focus()};
document.addEventListener("submit",e=>{const f=e.target.closest&&e.target.closest("[data-gapt]");if(!f)return;e.preventDefault();const t=$("#gap-in").value.trim().replace(/'/g,"’");if(!t||!GS.gap)return;const w=gapWord(gapOf(GS.gap.list[GS.gap.i])),same=x=>x.toLowerCase().replace(/[^\p{L}]/gu,"");
  ACT.gapAns({dataset:{k:same(t)===same(w)?w:t}})});
ACT.gapAns=b=>{const st=GS.gap;if(!st||st.ans!=null)return;const g=gapOf(st.list[st.i]),ok=b.dataset.k===gapWord(g);st.ans=b.dataset.k;st.log.push(ok);if(gtFirst(st)){if(ok)st.score++;mark("gap."+g.qid,ok);bump("gap")}rerender()};
ACT.gapNext=()=>{const st=GS.gap;gtStep(st);if(st.i>=st.list.length){const p=nb("play.gap")||{};nbSet("play.gap",{best:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};

/* ---------- Guess the grade: paragraphs from the models, grades 4, 6, 8 and 9 ---------- */
const gradePool=()=>MOD.filter(m=>!isEssay(m)&&m.text&&GRADES.includes(+m.grade));
VIEW_GAMES.grade=()=>{
  const pool=gradePool();if(pool.length<4)return `${gameHead("Guess the grade","")}${empty("No graded paragraphs yet")}`;
  const st=gstate("grade",()=>({list:shuffle(pool.map((m,i)=>i)).slice(0,6),i:0,score:0,ans:null,log:[]}));
  if(st.i>=st.list.length)return `${gameHead("Guess the grade","")}${gtEnd({k:"grade",log:st.log,say:"To move up a grade, look for a more exact word, a reason, or a second reading. (These paragraphs were written for this guide. They are not AQA-marked scripts.)",more:goBtn("models","Model answers")})}`;
  const m=pool[st.list[st.i]],A=annotate(m.text,m.ao),pq=PQ(m.qid),gKey="grade."+st.list[st.i],gOut=outOf(gKey);HQ[gKey]={opts:GRADES,right:+m.grade};
  return `${gameHead("Guess the grade","Be the examiner. Read the paragraph, then decide what it is worth.")}<section class="panel flat">${gtCandles(st.log,st.list.length,false,st.i+1)}${pq?`<blockquote class="pq-focus"><p class="pq-q">${rich(pq.q)}</p></blockquote>`:""}
  <div class="gg-g"><article class="model guess"><p class="model-text">${st.ans!=null?A.html:esc(m.text)}</p></article>
  <div class="gg-side"><p class="lh">What is it worth?</p><ul class="gg-look"><li>Is there an answer to the question, or only a fact?</li><li>Does it look closely at a word, or only name a device?</li><li>Does it explain why Dickens might have done it?</li></ul>
  <div class="guess-row" role="group" aria-label="Which grade?">${GRADES.map(g=>`<button type="button" class="btn sm${st.ans==null&&gOut.includes(g)?" out":""}${st.ans!=null?(g===+m.grade?" right":+st.ans===g?" wrong":""):""}" data-act="gradeAns" data-g="${g}"${st.ans!=null||gOut.includes(g)?" disabled":""}>${g}</button>`).join("")}</div>${st.ans==null?ruleBtn(gKey):""}
  ${st.ans!=null?`<div class="gfb" role="status"><p><b>${+st.ans===+m.grade?"Yes":"Not quite"}: this is grade ${esc(m.grade)}.</b> ${m.lift?rich(m.lift):""}</p>${A.notes}</div><div class="row"><button type="button" class="btn pri" data-act="gradeNext" data-next>${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`:""}</div></div></section>`};
ACT.gradeAns=b=>{const st=GS.grade,m=gradePool()[st.list[st.i]];if(st.ans!=null)return;st.ans=+b.dataset.g;const ok=st.ans===+m.grade;st.log.push(ok);if(ok)st.score++;
  const s=nb("play.grade")||{right:0,total:0,best:0,run:0};s.total++;if(ok){s.right++;s.run=(s.run||0)+1;s.best=Math.max(s.best||0,s.run)}else s.run=0;nbSet("play.grade",s);bump("grade");toastQ("grade");rerender()};
ACT.gradeNext=()=>{GS.grade.i++;GS.grade.ans=null;rerender()};

/* ---------- Which character are you? WAI.never (optional) names someone who is never a result, with WAI.joke ---------- */
function quizScores(ans){const s={};ans.forEach((a,qi)=>{const o=WAI.questions[qi]&&WAI.questions[qi].a[a];if(o)Object.keys(o.w).forEach(k=>{s[k]=(s[k]||0)+o.w[k]})});return s}
VIEW_GAMES.quiz=()=>{
  if(!WAI||!arr(WAI.questions).length)return `${gameHead("Which character are you?","")}${empty("No questions yet")}`;
  const st=gstate("quiz",()=>({i:0,ans:[]})),Q=WAI.questions;
  if(st.i>=Q.length){
    const sc=quizScores(st.ans),people=WAI.people,top=people.slice().sort((a,b)=>(sc[b]||0)-(sc[a]||0));
    const nev=WAI.never,insWins=!!(nev&&WAI.joke&&(sc[nev]||0)>=5),who=top[0],run=top[1],res=WAI.results[who];
    return `${gameHead("Which character are you?","")}<section class="panel flat gend quiz-result" data-who="${esc(who)}">
    ${insWins?`<div class="quiz-joke"><p class="big">Not ${esc(whoName(nev))}.</p><p>${rich(WAI.joke)}</p></div><p>The nearest you can get is <b>${esc(whoName(who))}</b>.</p>`:`<p class="big">${esc(whoName(who))}</p>`}
    ${personArt(who,"big")}<p>${rich(res.line)}</p>${res.qid?qcard(res.qid,{themes:false}):""}
    <p class="note">Runner-up: <b>${esc(whoName(run))}</b>. This is for fun: it is not a test, and nobody in the novella is only one thing.</p>
    <div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="quiz">Try again</button>${goBtn("person."+who,"Read about "+whoName(who))}${goBtn("games","All games")}</div></section>${nowUse("quiz")}`}
  const q=Q[st.i];
  return `${gameHead("Which character are you?",st.i===0?WAI.intro||"":`Question ${st.i+1} of ${Q.length}.`)}<section class="panel flat"><p class="tf-s">${esc(q.q)}</p><div class="choices" role="group" aria-label="Answers">${q.a.map((o,i)=>`<button type="button" class="opt" data-act="quizAns" data-i="${i}">${esc(o.t)}</button>`).join("")}</div>${(()=>{const sc=quizScores(st.ans),mx=Math.max(1,...WAI.people.map(p=>sc[p]||0));return `<ul class="qz-g" aria-hidden="true">${WAI.people.map(p=>`<li style="--k:${st.i?((sc[p]||0)/mx).toFixed(2):.5}">${faceArt(p)}</li>`).join("")}</ul>`})()}${st.i>0?`<p class="row"><button type="button" class="btn sm" data-act="quizBack">Back</button></p>`:""}</section>`};
ACT.quizAns=b=>{const st=GS.quiz;st.ans[st.i]=+b.dataset.i;st.i++;if(st.i>=WAI.questions.length){bump("quiz");const sc=quizScores(st.ans);if(WAI.never&&(sc[WAI.never]||0)>=5)eggDo("quiz-ins")}rerender()};
ACT.quizBack=()=>{const st=GS.quiz;if(st.i>0)st.i--;rerender()};

/* ---------- Postcards: a line on the front, a note to the you who sits the exam on the back ---------- */
function cardList(){
  const kept=U.saved.filter(s=>QUOTE(s.id)&&qOK(s.id)).map(s=>s.id);
  const th=V.pcTh||"",pool=QB.filter(q=>q.ex&&qOK(q.id)&&(!th||arr(q.themes).includes(th))).map(q=>q.id);
  return V.pcSrc==="kept"&&kept.length?kept:pool}
VIEW_GAMES.cards=()=>{
  const L=cardList(),kept=U.saved.length;if(!L.length)return `${gameHead("Postcards","")}${empty("No lines to put on a postcard")}`;
  const i=((V.pcI||0)%L.length+L.length)%L.length,id=L[i],q=QUOTE(id);
  return `${gameHead("Postcards","A line on the front, and on the back a note to the you who sits the exam: what it shows, and the one word to zoom in on. Turn it over to test yourself. Print the ones worth keeping.")}
  <div class="row pc-pickrow no-print">${kept?`<span class="seg" role="group" aria-label="Cards from">${segBtns("pcSrc",V.pcSrc==="kept"?"kept":"all",[["all","Any line"],["kept","My kept lines ("+kept+")"]])}</span>`:""}
   ${V.pcSrc==="kept"&&kept?"":`<label class="qf-f" for="pc-th"><span class="lab">Theme</span><select id="pc-th" data-ch="pcTh"><option value="">All</option>${IDL.map(x=>`<option value="${x.id}"${V.pcTh===x.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></label>`}</div>
  <div class="pc-wrap" data-print="postcard"><div class="pc${V.pcFlip?" flip":""}" data-who="${esc(q.who)}">
   <div class="pc-face pc-front">${artOf("pcard",q.act)?`<span class="pc-pic" aria-hidden="true">${artOf("pcard",q.act)}</span>`:""}<p class="pc-q">${qtext(q)}</p><p class="pc-by">${esc(whoName(q.who,q))} · ${esc(actLabel(q.act))}${q.moment&&q.moment.toLowerCase()!==actLabel(q.act).toLowerCase()?" · "+esc(q.moment):""}</p></div>
   <div class="pc-face pc-back"><div class="pc-addr"><span class="pc-stamp" aria-hidden="true"><i>Postage</i>${faceArt(q.who)}<i>One penny</i></span><p>To me,</p><p>The exam hall</p></div><p class="pc-dear">Dear future me,</p>${ta("notes.cards."+id,"What does this line show? Which one word would you zoom in on, and why?",5,"Your note on the back")}<p class="pc-sig">Love, me (revising, ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long"})})</p></div></div></div>
  <div class="row pc-tools no-print"><button type="button" class="btn sm" data-act="pcMove" data-d="-1" aria-label="Previous card">←</button><span class="mono">${i+1} of ${L.length}</span><button type="button" class="btn sm" data-act="pcMove" data-d="1" aria-label="Next card">→</button>
   <button type="button" class="btn sm pri" data-act="pcFlip">${V.pcFlip?"Turn to the front":"Turn it over"}</button>${lensBtn(id)}<button type="button" class="btn sm" data-act="printPage" data-what="postcard">Print</button></div>${nowUse("cards")}`};
ACT.pcSrc=b=>{V.pcSrc=b.dataset.v;V.pcI=0;V.pcFlip=false;rerender()};
CH.pcTh=t=>{V.pcTh=t.value;V.pcI=0;V.pcFlip=false;rerender()};
ACT.pcMove=b=>{V.pcI=(V.pcI||0)+ +b.dataset.d;V.pcFlip=false;rerender()};
ACT.pcFlip=()=>{V.pcFlip=!V.pcFlip;const c=$(".pc");if(c){c.classList.toggle("flip",V.pcFlip);const b=$('[data-act="pcFlip"]');if(b)b.textContent=V.pcFlip?"Turn to the front":"Turn it over";if(V.pcFlip)setTimeout(()=>{const t=$(".pc-back textarea");t&&t.focus({preventScroll:true})},450)}};
/* printing: html[data-printing=<what>] shows only what is marked data-print=<what> (src/styles/00-engine.css) */
/* the mark comes off when the browser says that it has finished: on an iPad print() comes back at once, before the page is drawn for paper */
let PRT_T=0;const prtOff=()=>{clearTimeout(PRT_T);delete R.dataset.printing};
ACT.printPage=b=>{R.dataset.printing=b.dataset.what||"page";for(let d=$(`#main [data-print="${R.dataset.printing}"]`);d;d=d.parentElement)if(d.tagName==="DETAILS")d.open=true;save();clearTimeout(PRT_T);PRT_T=setTimeout(prtOff,60000);setTimeout(()=>{try{window.print()}catch(e){prtOff();toast("Printing is not available here. Use your browser’s print option.")}},50)};
/* Ctrl+P on a page with one thing to print does what its Print button does */
window.addEventListener("beforeprint",()=>{if(R.dataset.printing)return;const w=[...new Set($$('#main [data-act="printPage"][data-what]').map(b=>b.dataset.what))];
  if(w.length===1&&$(`#main .view>[data-print="${w[0]}"]`))R.dataset.printing=w[0];
  /* any other page prints with its sections open, and closes them again afterwards */
  else $$("#main details.panel:not([open])").forEach(d=>{d.open=true;d.dataset.shut="1"})});
window.addEventListener("afterprint",()=>{prtOff();$$('#main details[data-shut="1"]').forEach(d=>{d.open=false;d.dataset.shut=""})});
