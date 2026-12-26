/* ================= VIEW: Knowledge organiser · Flashcards · Word hunt =================
   #organiser (two A4 sheets, built from the content, printable, and copyable as text) · organiser.cards (flashcards) · organiser.hunt (Word hunt)
   Nothing here holds text of its own: it reads SOON, PEOPLE, IDEAS, ORDER, CONTEXT, EXAM, TERMS and QUOTES. */
/* the story in the order it happened (ORDER in games.js) */
const orderLife=()=>typeof ORDER!=="undefined"&&ORDER&&arr(ORDER.items).length?arr(ORDER.happened).map(id=>ORDER.items.find(x=>x.id===id)).filter(Boolean).filter(x=>frAllowed(x.act)):[];
const orgCv=h=>V.orgCover?hold(h):h;
const orgFive=()=>arr(SOONC&&SOONC.five).filter(id=>QUOTE(id)&&frAllowed(QUOTE(id).act));
/* the six sentences, each beside its slide (the slides stay off the printed sheet) */
const SIX_AT=["1.1","1.5","2.2","3.3","4.7","5.2"];
const sixList=six=>`<ol class="six six-g">${six.map((t,i)=>`<li><span class="six-p">${six.length===6?slideArt(...SIX_AT[i].split(".")):""}</span><span>${rich(t)}</span></li>`).join("")}</ol>`;
/* on screen each thing has its picture, and themes and people open their pages; the printed sheets stay plain */
const LIFE_AT={school:"2.2",fan:"2.3",fezziwig:"2.4",belle:"2.5",alone:"2.6",refuses:"1.3",marley:"1.5",grave:"4.7",morning:"5.2"};
const okPic=(on,h)=>on&&h?`<span class="okg-p" aria-hidden="true">${h}</span>`:"";
const okName=(on,go,n)=>on?`<button type="button" class="link" data-go="${go}">${esc(n)}</button>`:esc(n)+".";
function organiserSheets(on){
  const six=arr(SOONC&&SOONC.sixSentences),terms=termList().slice(0,10);
  const cx=CTX.slice(0,6);
  const s1=`<article class="org-sheet" data-sheet="1"><h3 class="lh">${esc(SITE.text)}: the story</h3>
   <section class="org-box"><h4 class="lh">The novella in six sentences</h4>${six.length?sixList(six):`<p class="note">Not written yet.</p>`}</section>
   <section class="org-box"><h4 class="lh">The themes</h4><ul class="list okg-4">${IDL.map(i=>`<li>${okPic(on,artOf("idea",i.id))}<b>${okName(on,"idea."+i.id,i.name)}</b> ${orgCv(rich(i.line||""))}</li>`).join("")}</ul></section>
   <section class="org-box"><h4 class="lh">The characters</h4><ul class="list org-people okg-3">${PPL.slice(0,12).map(p=>`<li>${okPic(on,faceArt(p.id))}<b>${okName(on,"person."+p.id,p.name)}</b> ${orgCv(rich(p.tag||p.role||"",{plain:true}))}${arr(p.path).filter(Boolean).length?` <span class="note">${esc(arr(p.path).filter(Boolean).join(", "))}</span>`:""}</li>`).join("")}</ul></section>
   ${orderLife().length?`<section class="org-box"><h4 class="lh">Scrooge’s life, in the order it happened</h4><ol class="list okg-life">${orderLife().map(c=>`<li>${okPic(on,LIFE_AT[c.id]?slideArt(...LIFE_AT[c.id].split(".")):"")}<b>${esc(c.when||"")}.</b> ${rich(c.label||"",{plain:true})}</li>`).join("")}</ol></section>`:""}</article>`;
  const s2=`<article class="org-sheet" data-sheet="2"><h3 class="lh">${esc(SITE.text)}: lines, context and the exam</h3>
   <section class="org-box"><h4 class="lh">Five lines to know</h4><ul class="list org-lines okg-5">${orgFive().map(id=>{const q=QUOTE(id);return `<li>${okPic(on,exPic(id))}<span class="okg-q">${qtext(q)}</span> <span class="note">${orgCv(esc(whoName(q.who,q)+", "+actLabel(q.act)))}</span></li>`}).join("")||`<li class="note">Mark a stave as read to see these.</li>`}</ul></section>
   <section class="org-box"><h4 class="lh">Context that changes a line</h4><ul class="list okg-2">${cx.map(c=>`<li><b>${esc(c.title)}.</b> ${rich(c.fact,{plain:true})}</li>`).join("")}</ul></section>
   <section class="org-box"><h4 class="lh">The exam</h4><ul class="list okg-2">${arr(EXM.paper&&EXM.paper.facts).slice(1,4).map(f=>`<li>${rich(f)}</li>`).join("")}${arr(EXM.aos).map(a=>`<li><b>${esc(a.ao)} (${a.marks}).</b> ${rich(a.means)}</li>`).join("")}</ul></section>
   <section class="org-box"><h4 class="lh">Ten terms</h4><ul class="list org-terms okg-2">${terms.map(t=>`<li><b>${esc(t.term)}.</b> ${orgCv(rich(t.def||"",{plain:true}))}</li>`).join("")}</ul></section></article>`;
  return s1+s2}
function organiserText(){
  const six=arr(SOONC&&SOONC.sixSentences),L=[];
  L.push(SITE.text+": knowledge organiser","","The novella in six sentences");six.forEach((t,i)=>L.push((i+1)+". "+t));
  L.push("","The themes");IDL.forEach(i=>L.push("- "+i.name+": "+(i.line||"")));
  L.push("","The characters");PPL.forEach(p=>L.push("- "+p.name+": "+(p.tag||p.role||"")));
  L.push("","Five lines to know");orgFive().forEach(id=>{const q=QUOTE(id);L.push("- “"+q.text+"” ("+whoName(q.who,q)+", "+actLabel(q.act)+")")});
  L.push("","The exam");arr(EXM.aos).forEach(a=>L.push("- "+a.ao+" ("+a.marks+"): "+a.means));
  return L.join("\n").replace(/[«»]/g,"")}
const ORG_SUB=()=>[["organiser","Organiser"],["organiser.cards","Flashcards"],["organiser.hunt","Word hunt"],["organiser.print","Cards to print"]];
/* the organiser on screen, as Hereafter's (Daisy, 12 Dec 2026): the big question, a Revise it strip of the tools that test
   it, then each box of the sheets as a numbered fold. The two A4 sheets are still what prints (Print the organiser). */
const orgSecs=()=>organiserSheets(true).split('<section class="org-box">').slice(1).map((s,i)=>{const m=s.match(/^\s*<h4 class="lh">([\s\S]*?)<\/h4>([\s\S]*?)<\/section>/);return m?{n:i+1,t:m[1],body:m[2]}:null}).filter(Boolean);
const orgTile=(go,act,t,sub)=>`<button type="button" class="og-tile"${go?` data-go="${go}"`:""}${act?` data-act="${act}"`:""}><b>${t}</b><small>${sub}</small></button>`;
VIEWS.organiser=a=>{
  if(a==="cards")return cardsView();if(a==="hunt")return huntView();
  const bq=SOONC&&SOONC.bigQ;
  const secs=orgSecs().map(x=>panel("org-"+x.n,x.t.replace(/<[^>]+>/g,""),`<div class="og-box">${x.body}</div>`)).join("");
  return `${head("Revise from one page","Knowledge organiser","Everything on one page. Open a section, cover the answers to test yourself, or print the two A4 sheets.")}
  ${bq?`<div class="og-bq"><p class="og-lab">The big question</p><p class="og-q">${rich(bq)}</p></div>`:""}
  <section class="og-rev no-print" aria-labelledby="og-rev-h"><div class="og-rev-top"><p class="og-lab" id="og-rev-h">Revise it · say it first, then check</p><span class="row"><button type="button" class="tog" data-act="orgCover" aria-pressed="${!!V.orgCover}">Cover the answers</button></span></div>
   <div class="og-tiles">${orgTile("organiser.cards","","Flashcards","Say it, turn it, sort it")}${orgTile("organiser.hunt","","Word hunt","The word a line turns on")}${orgTile("games","","Games","Review today, who said it")}${orgTile("soon","","Test soon","Ten minutes to the night before")}</div></section>
  <div class="og-secs">${spoilGate(secs,"This organiser tells the whole story. Open it when you have read the novella.")}</div>
  <div class="row no-print og-print"><button type="button" class="btn pri" data-act="printPage" data-what="organiser">Print the organiser</button><button type="button" class="btn" data-act="orgCopy">Copy as text</button></div>
  <div class="org org-print" data-print="organiser">${spoilGate(organiserSheets(),"This organiser tells the whole story. Open it when you have read the novella.")}</div>`};
ACT.orgCover=()=>{V.orgCover=!V.orgCover;rerender()};
ACT.orgCopy=()=>copyText(organiserText());

/* ---------- Flashcards: a deck, a card, turn it over, sort into “got it” and “not yet” ---------- */
/* "Who is the Ghost of Christmas Past", "Who are Ignorance and Want": the name as it stands inside a sentence */
const whoIs=n=>(/ and |collectors$/i.test(n)?"are ":"is ")+n.replace(/^The /,"the ");
const DECKS={
 people:{n:"The characters",items:()=>PPL.map(p=>({id:"p."+p.id,f:`Who ${whoIs(p.name)}, in a sentence?`,b:p.role||p.tag||"",l:p.tag||"",pic:faceArt(p.id)})) },
 lines:{n:"Who said it, and when",items:()=>QB.filter(q=>!q.sd&&qOK(q.id)).map(q=>({id:"l."+q.id,f:qtext(q),b:`${whoName(q.who,q)}, ${actLabel(q.act)}${q.moment?". "+q.moment:""}`,raw:1,back:q.who&&q.who!=="sd"?faceArt(q.who):""}))},
 terms:{n:"Terms",items:()=>termList().map(t=>({id:"t."+t.id,f:`What is ${t.term}?`,b:t.def||""}))},
 ideas:{n:"The themes",items:()=>IDL.map(i=>({id:"i."+i.id,f:`${i.name}: what is the novella asking?`,b:i.line||i.summary||"",pic:artOf("idea",i.id)}))},
 life:{n:"Scrooge’s life",items:()=>orderLife().map(c=>({id:"c."+c.id,f:`${c.when||""}: what happens?`,b:`${c.label}. ${c.clue||""} (${actLabel(c.act)})`}))}};
function deckState(){const d=V.fc||(V.fc={deck:"people",i:0,flip:false,seen:{}});const D=DECKS[d.deck],items=D.items();if(!d.order||d.order.deck!==d.deck){d.order={deck:d.deck,ids:shuffle(items.map(x=>x.id))}}return {d,items}}
function cardsView(){
  const {d,items}=deckState();const ids=d.order.ids.filter(id=>items.some(x=>x.id===id)&&d.seen[id]!=="got");const left=ids.length;
  const card=left?items.find(x=>x.id===ids[d.i%left]):null;
  const got=Object.keys(d.seen).filter(k=>d.seen[k]==="got"&&items.some(x=>x.id===k)).length;
  return `${head("Revise from cards","Flashcards","Say the answer first, then turn the card over. Sort each one into got it or not yet: the ones you miss come round again.")}
  <div class="row" role="group" aria-label="Deck">${Object.keys(DECKS).map(k=>`<button type="button" class="tog" data-act="fcDeck" data-v="${k}" aria-pressed="${d.deck===k}">${esc(DECKS[k].n)}</button>`).join("")}</div>
  <p class="note" role="status">${got} of ${items.length} got. ${left} still to go.</p>
  ${card?`<section class="panel flat fc"><div class="fc-card${d.flip?" flip":""}" data-deck="${d.deck}" data-left="${Math.min(3,left)}" data-act="fcFlip">${card.pic||(d.flip&&card.back)?`<span class="fc-pic" aria-hidden="true">${card.pic||card.back}</span>`:""}<p class="fc-front">${card.raw?card.f:esc(card.f)}</p>${d.flip?`<p class="fc-back">${rich(card.b)}${card.l?`<span class="fc-line">“${esc(card.l)}”</span>`:""}</p>`:""}</div>
   <div class="row"><button type="button" class="btn pri" data-act="fcFlip">${d.flip?"Turn it back":"Turn it over"}</button>${d.flip?`<button type="button" class="btn" data-act="fcSort" data-v="got">Got it</button><button type="button" class="btn" data-act="fcSort" data-v="not">Not yet</button>`:""}</div></section>`
   :`<section class="panel flat gend"><p class="big">All ${items.length} got</p><div class="row"><button type="button" class="btn pri" data-act="fcReset">Shuffle the deck again</button></div></section>`}${nowUse("cards")}`}
ACT.fcDeck=b=>{V.fc={deck:b.dataset.v,i:0,flip:false,seen:{}};rerender()};
ACT.fcFlip=()=>{V.fc.flip=!V.fc.flip;rerender()};
ACT.fcSort=b=>{const {d,items}=deckState();const ids=d.order.ids.filter(id=>d.seen[id]!=="got"),id=ids[d.i%ids.length];
  if(b.dataset.v==="got"){d.seen[id]="got";toastQ("right")}else{d.i++}
  d.flip=false;rerender()};
ACT.fcReset=()=>{V.fc={deck:V.fc.deck,i:0,flip:false,seen:{}};rerender()};

/* ---------- Word hunt: tap the one word a line turns on. The tally is kept in U.notes.play.hunt ---------- */
const huntPool=()=>QB.filter(q=>q.ex&&q.ex.w&&q.ex.w.word&&q.text.toLowerCase().includes(String(q.ex.w.word).toLowerCase())&&frAllowed(q.act));
function huntView(){
  const pool=huntPool();if(pool.length<3)return `${head("Revise from cards","Word hunt","")}${empty("Not enough lines yet")}`;
  const st=gstate("hunt",()=>({list:shuffle(pool).slice(0,8).map(q=>q.id),i:0,score:0,ans:null}));
  if(st.i>=st.list.length){const t=nb("play.hunt")||{};return `${head("Revise from cards","Word hunt","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p>All-time: ${t.right||0} of ${t.n||0}. Often more than one word is worth zooming in on. The game picks the one the guide chose.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="hunt">Hunt again</button>${goBtn("games","Games")}</div></section>${nowUse("gap")}`}
  const q=QUOTE(st.list[st.i]),w=q.ex.w.word;
  const parts=q.text.split(/(\s+)/);
  return `${head("Revise from cards","Word hunt",`Line ${st.i+1} of ${st.list.length}. Score ${st.score}. Tap the word you would zoom in on.`)}
  <section class="panel flat hunt"><p class="hunt-line" role="group" aria-label="The line, word by word">${q.sd?"<i>":"“"}${parts.map(x=>{if(/^\s+$/.test(x))return x;const clean=x.replace(/[^\p{L}’']/gu,"");const hit=st.ans!=null&&clean.toLowerCase()===w.toLowerCase();
    return `<button type="button" class="hw${hit?" right":st.ans===x?" wrong":""}" data-act="huntPick" data-w="${esc(x)}"${st.ans!=null?" disabled":""}>${esc(x)}</button>`}).join("")}${q.sd?"</i>":"”"}</p>
   ${st.ans!=null?`<div class="gfb" role="status"><p><b>${st.right?"Yes.":"Not quite."}</b> The guide zooms on <b>${esc(w)}</b>${q.ex.w.note?": "+rich(q.ex.w.note):"."}</p><div class="row">${lensBtn(q.id)}</div></div><div class="row"><button type="button" class="btn pri" data-act="huntNext">${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`:""}</section>`}
ACT.huntPick=b=>{const st=GS.hunt;if(st.ans!=null)return;const q=QUOTE(st.list[st.i]),w=q.ex.w.word,clean=b.dataset.w.replace(/[^\p{L}’']/gu,"");st.ans=b.dataset.w;st.right=clean.toLowerCase()===w.toLowerCase();if(st.right)st.score++;
  const t=nb("play.hunt")||{n:0,right:0};nbSet("play.hunt",{n:(t.n||0)+1,right:(t.right||0)+(st.right?1:0)});toastQ(st.right?"right":"wrong");rerender()};
ACT.huntNext=()=>{GS.hunt.i++;GS.hunt.ans=null;rerender()};
