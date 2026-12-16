/* ================= VIEWS: title page and How to use ================= */
const dayIndex=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/DAY);
/* the three doors: Learn the novella, Practise, The exam */
const DOORS3=()=>{const due={due:typeof dueToday==="function"?dueToday():0};
 return [
 ["learn","Learn the novella","The story, the characters, the themes and the context, stave by stave.",[["play","The novella"],["people","Characters"],["ideas","Themes"],["context","Context"],["quotes","Quotations"],["trace","Trace"]]],
 ["practise","Practise","Games, review questions and writing practice, a little each day.",[["games.review","Review today"+(due.due?" ("+due.due+" due)":"")],["games","Games"],["steps","Step by step"],["write","Write"],["soon","Test soon"],["planner","Planner"]]],
 ["exam","The exam","What the marks are for, past questions and model answers.",[["exam","Exam room"],["pastq","Past questions"],["decode","Question decoder"],["models","Model answers"],["organiser","Organiser"]]]]};
const resumeTarget=()=>{const b=bookmark();if(b)return {key:b.key,title:b.title||b.key,ribbon:true};const l=trailRows()[0];return l?{key:l[0],title:l[1],ribbon:false}:null};
/* the catalogue of ways in, as in the sister books: an emblem, a name and a line for each */
const CATALOGUE=()=>{const due={due:typeof dueToday==="function"?dueToday():0},ng=typeof gameCards!=="undefined"?gameCards.length:0;
 return [["play","play","Begin the novella","Stave by stave: what happens, how Dickens tells it, and the whole text to read"],["people","people","Meet the characters","Scrooge, the spirits, and everyone they show him"],
 ["ideas","ideas","The themes","Responsibility, poverty, greed, kindness, change and Christmas"],["context","context","Context","1843, the Poor Law, Dickens and Christmas"],
 ["quotes","quotes","Quotation bank",QB.length+" short lines, each one to explode"],["trace","trace","Follow a thread","One character or theme, all the way through"],
 ["glossary","glossary","Glossary","The words for the method"],["steps","steps","Step by step","Five short steps, from the story to a paragraph"],
 ["games.review","review","Review today",due.due?due.due+" due today, then something new":"A few questions on what you learnt earlier"],["games","games","Games",ng?ng+" ways to practise, from Who said it? to Postcards":"Ways to practise"],
 ["write","write","Write","A thesis, a plan, a paragraph, then make it better"],["soon","soon","I have a test soon","Ten minutes, thirty, or the night before"],
 ["exam","exam","Exam room",SITE.paper+": what each mark is for"],["pastq","pastq","Past questions","Every question since 2017, and practice ones"],
 ["decode","decode","Question decoder","Take a question apart before you answer it"],["models","models","Model answers","Paragraphs at different grades, explained"],
 ["organiser","organiser","Organiser","The whole novella on one page"],["planner","planner","Planner","Your weeks between now and the exam"],
 ["book","book","My notebook","Kept lines, notes, seals and your trail"],["classroom","classroom","Classroom","Boards for the front of the room"],
 ["edna","edna","Topper’s list",(EGGS.length||0)+" small secrets hidden in the guide"],["help","help","How to use","Every tool, in a few lines"]]};
VIEWS.home=()=>{
  const pool=QB.filter(q=>q.ex&&!q.sd&&frAllowed(q.act));const lot=pool.length?pool[(dayIndex()+(V.lotN||0))%pool.length]:null;
  const res=resumeTarget();
  const n=U.eggs.filter(id=>EGGS.some(e=>e.id===id)).length;
  const P=typeof progressStats==="function"?progressStats():null;
  const due={due:typeof dueToday==="function"?dueToday():0};
  const CAST=["scrooge","marley","bob","fred","collectors","past","fan","fezziwig","belle","present","mrsc","tim","children","future","joe"].map(PERSON).filter(Boolean);
  const cast=(CAST.length?CAST:PPL).map(p=>`<li><button type="button" class="pg-c" data-go="person.${p.id}">${personArt(p.id,"pg-mount")}<span class="pg-cn">${esc(p.name)}</span>${p.nick?`<span class="pg-cr">${esc(p.nick)}</span>`:""}</button></li>`).join("");
  const run=[res?["Continue",res.key,"Back to "+esc(res.title),true]:null,["Begin the novella","play","Five staves, and the whole text to read",!res],
   due.due?["Review today","games.review",due.due+" due today, then something new"]:null,
   ["I have a test soon","soon","Ten minutes, thirty, or the night before"],["Step by step","steps","Five short steps, from the story to a paragraph"]].filter(Boolean);
  const nActs=ACTL.filter(x=>/^\d$/.test(String(x.n))).length||5;
  const stats=[[nActs,"staves"],[(CAST.length||PPL.length),"characters"],[QB.length,"quotations"],[EGGS.length,"secrets to find"]];
  return `<section class="book${V.progSeen?" seen":""}" aria-label="Title page">
 <div class="bk-cover">
  <p class="bk-spine" aria-hidden="true"><span>Tidings</span><i>◆</i><span>A Christmas Carol</span></p>
  <div class="bk-card">
   <span class="bk-emb" aria-hidden="true">${artOf("emblem","home")}</span>
   <p class="bk-ex"><span>In this number</span></p>
   <p class="bk-sh">Start here</p>
   <div class="bk-run">${run.map(([t,go,d,pri])=>`<button type="button" class="bk-btn exl-btn${pri?" pri":""}" data-go="${go}"><b>${t}</b><span>${d}</span></button>`).join("")}</div>
   <p class="bk-sh2" id="exl-who">Who’s reading?</p><span class="seg" role="group" aria-labelledby="exl-who">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span>
   <p class="bk-sh2">How much to show</p><span class="seg" role="group" aria-label="How much to show">${showBtns()}</span>
   <p class="note exl-note">${SHOWTIP[S.show]}.</p>
   ${P?`<p class="bk-prog">You have opened ${P.acts} of ${P.tot} staves and looked closer at ${P.looked} of ${QB.filter(q=>q.ex).length} lines</p>`:""}
   ${typeof scrapTree==="function"?scrapTree():""}
   <button type="button" class="btn sm" data-sw-open>Save or move my work</button>
  </div>
 </div>
 <div class="bk-title prog-leaf">
  ${res?`<button type="button" class="ribbon" data-go="${esc(res.key)}" aria-label="Ribbon: continue reading at ${esc(res.title)}"></button>`:`<i class="ribbon" aria-hidden="true"></i>`}
  <h1 class="home-title" data-egg="title">A Christmas Carol.</h1>
  <p class="tp-prose">In prose.</p>
  <p class="tp-being">Being a Ghost Story of Christmas.</p>
  <p class="tp-by">By Charles Dickens</p>
  <p class="pg-play">In five staves, first published in December 1843. Newly bound with a guide, for the use of scholars who would know it well.</p>
  <figure class="bk-hero"><div class="bk-door">${coverArt("home")}${art("marley")}<button type="button" class="knock-btn" data-egg="knocker" data-act="knockTap" aria-label="The knocker on Scrooge’s door" title="The knocker"></button></div><figcaption>Christmas Eve, 1843. <span>Fog in the City, a clerk’s fire of one coal, and a door-knocker about to change its face.</span></figcaption></figure>
  <ul class="bk-stats">${stats.map(([v,l])=>`<li><b>${v}</b><span>${l}</span></li>`).join("")}</ul>
  <p class="tp-meta">AQA GCSE English Literature · ${esc(SITE.paper)}</p>
  <button type="button" class="lamp" data-egg="lamp" aria-label="A candle on the desk" tabindex="-1">${art("lamp")}</button>
 </div>
</section>
<section class="cat-sec" aria-labelledby="cat-h">
 <div class="cat-head">${art("headpiece")}<h2 class="cat-h" id="cat-h">The ways in</h2><p class="cat-sub">Everything in this guide, in one list.</p></div>
 <ul class="cat">${CATALOGUE().map(([go,e,t,d])=>`<li><button type="button" class="cat-e" data-go="${go}">${artOf("emblem",e)?`<span class="cat-em" aria-hidden="true">${artOf("emblem",e)}</span>`:""}<span class="cat-t"><b>${t}</b><span>${d}</span></span></button></li>`).join("")}</ul>
</section>
  ${lot?panel("lot","Line of the day",`<div class="tp-lot" data-who="${esc(lot.who)}"><div class="tk-body"><p class="lot-strips">${lot.text.split(/\s+/).map(w=>`<span class="lot-w">${esc(w)}</span>`).join(" ")}</p><div class="lot-who" id="lot-who">${lotWhoHTML(lot)}</div><p class="row">${lensBtn(lot.id).replace('class="btn lens"','class="btn sm lens"')}${keepBtn(lot.id).replace('class="btn keep"','class="btn sm keep"')}<button type="button" class="btn sm" data-act="lotNext">Another line</button></p></div></div>`):""}
  ${panel("cast","The characters, in order of appearance",`<ul class="pg-cast">${cast}</ul>`)}`};
ACT.jump=b=>{const h=document.getElementById(b.dataset.k);if(!h)return;const d=h.closest("details");if(d)d.open=true;(d||h).scrollIntoView({behavior:R.dataset.calm!=null||matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};
ACT.lotNext=()=>{V.lotN=(V.lotN||0)+1;rerender()};
/* Whose line is it? The line of the day keeps its speaker back until you name one; the answer is written in on the ticket */
const lotWhoHTML=lot=>{const a=(V.lotAns||{})[lot.id];
  if(a==null)return `<p class="lot-ask" id="lot-ask">Whose line is it?</p><div class="lot-opts" role="group" aria-labelledby="lot-ask">${whoOptions(lot.id).filter(([w])=>w!=="sd").map(([w,l])=>`<button type="button" class="qchipf" data-act="lotWho" data-q="${esc(lot.id)}" data-k="${esc(w)}">${esc(whoFirst(w))}</button>`).join("")}</div>`;
  return `<p class="tp-src lot-said"><b>${a===lot.who?"Yes.":"Not this time."}</b> ${esc(whoName(lot.who))} · ${esc(actLabel(lot.act))}${lot.moment?" · "+esc(lot.moment):""}</p>`};
ACT.lotWho=b=>{const id=b.dataset.q,q=QUOTE(id);if(!q)return;const ok=b.dataset.k===q.who;(V.lotAns||(V.lotAns={}))[id]=b.dataset.k;
  if(typeof ITEMS!=="undefined"&&ITEMS["who."+id])mark("who."+id,ok);const w=$("#lot-who");if(w){w.innerHTML=lotWhoHTML(q);w.classList.add("said")}};

/* ---------- How to use ----------
   HELP[] {id, title, body[]}: each is a heading that opens. ABOUT {title, body[]} closes the page. */
const KEYS_HELP=[{id:"keys",g:"Shortcuts",title:"Shortcuts",body:["/ opens Search, and Enter in Search opens the first result.","? opens this page.","Escape closes an explosion, Search and Settings.","In an explosion, the left and right arrow keys move to the previous or next quotation.","[ and ] go to the previous or next page in the same part of the site.","Hold Alt and press H for the title page, S for Step by step, G for Games, W for Write, Q for Quotations, P for the novella, T for Trace, R for Review today, O for the Organiser and B for My notebook. Alt and C turns Recall on or off, and Alt and M opens the Menu."]}];
/* Each item reads as one numbered line, as in Hereafter's guide: its title in bold, then its text. go opens a page ("@settings" opens Settings). */
const helpEnd=t=>/[.?!:]$/.test(t)?t:t+".";
const helpHTML=(x,i)=>{const title=pick(x,"title","h","name")||"Help "+(i+1);const b=arr(x.body);
  const go=x.go?(x.go==="@settings"?` <button type="button" class="hp-go" data-act="helpSettings">Open</button>`:` <button type="button" class="hp-go" data-go="${esc(x.go)}">Open</button>`):"";
  return `<li id="hp-${esc(x.id||i)}"><p><b>${esc(helpEnd(title))}</b> ${b.length?rich(b[0]):""}${b.length<2?go:""}</p>${b.slice(1).map((t,k)=>`<p>${rich(t)}${k===b.length-2?go:""}</p>`).join("")}${b.length?"":loose(x)}</li>`};
/* How to use opens over the page you are on (as Hereafter's does): from the bar, the Menu, Search or the ? key; old #help links open it too.
   Items with the same g fold under one heading with a count, in Hereafter's order; any other group follows in the order it first appears. */
const HELP_ORDER=["Start here","Quotations","The play and its people","The novella and its people","Revision and the exam","Teaching with it","Finding your way, and comfort","Shortcuts"];
const helpGroups=all=>{const out=[];all.forEach(x=>{const g=x.g||"More";let e=out.find(o=>o[0]===g);if(!e)out.push(e=[g,[]]);e[1].push(x)});
  const at=g=>{const k=HELP_ORDER.indexOf(g);return k<0?HELP_ORDER.length:k};return out.map((e,i)=>[e,i]).sort((x,y)=>at(x[0][0])-at(y[0][0])||x[1]-y[1]).map(x=>x[0])};
const helpBody=()=>{
  const list=Array.isArray(HLP)?HLP:HLP?[HLP]:[];
  const all=list.concat(KEYS_HELP);let n=0;
  return `<div class="dlg-top"><div><p class="mono">A short guide</p><h2 class="h2s" id="hp-title">How to use</h2><p class="note">Three things to do first, then everything else, folded away. Tap a heading to open it.</p></div><button type="button" class="x" data-act="closeHelp">Close</button></div>
  ${helpStart()}
  <p class="hp-search"><label class="sr" for="hp-q">Find a feature</label><input class="inp" id="hp-q" type="search" data-in="hpFilter" placeholder="Find a feature, for example Recall, overlay, timer" autocomplete="off"></p><p class="note hp-none" hidden>Nothing matches. Try a shorter word.</p>
  <div id="hp-list">${helpGroups(all).map(([g,xs],gi)=>{const one=xs.length===1&&xs[0].title===g;
    return `<details class="hp-g"${gi===0?" open":""}><summary><span class="hp-gn">${esc(g)}</span>${one?"":` <span class="hp-c">${xs.length}</span>`}</summary>${one?`<div class="hp-one">${arr(xs[0].body).map(t=>para(t)).join("")}</div>`:`<ol class="hp-items">${xs.map(x=>helpHTML(x,n++)).join("")}</ol>`}</details>`}).join("")||empty("Help is not written yet")}</div>
  ${ABT&&(ABT.title||arr(ABT.body).length)?`<section class="panel flat about"><h3 class="ph3">${esc(ABT.title||"About")}</h3>${arr(ABT.body).map(t=>para(t)).join("")}</section>`:""}`};
function openHelp(){const d=$("#hdlg");if(!d||d.open)return;d.innerHTML=helpBody();try{d.showModal()}catch(e){d.setAttribute("open","")}}
ACT.closeHelp=()=>{const d=$("#hdlg");if(d&&d.open)d.close()};
ACT.helpSettings=b=>{ACT.closeHelp();ACT.toggleDisp(b)};
const helpStart=()=>`<ol class="hp-start">${[
  ["Choose your year and how much to show.","Year 10 or 11, then <i>Must know</i>, <i>+ Useful</i> or <i>+ Stretch</i>, in the bar at the top (on a phone, your year is in <i>Settings</i>). <i>Must know</i> is the core; the others add more.",""],
  ["Pick a way in.","Each line of the contents on the title page opens one part of the guide. The tabs along the top (on a phone, <i>Menu</i>) do the same.",`<button type="button" class="btn sm" data-go="home">Title page</button>`],
  ["Make it comfortable.","<i>Settings</i> has quick set-ups, text size, a colour overlay, spacing, high contrast and calmer motion.",`<button type="button" class="btn sm" data-act="helpSettings">Open Settings</button>`]
 ].map(([h,t,b],i)=>`<li><span class="hp-n" aria-hidden="true">${i+1}</span><b>${h}</b><span>${t}</span>${b}</li>`).join("")}</ol>`;
IN.hpFilter=t=>{const q=t.value.trim().toLowerCase();let any=false;
  $$("#hp-list .hp-g").forEach((d,i)=>{const gm=!!q&&d.querySelector("summary").textContent.toLowerCase().includes(q);let n=0;
    $$(".hp-items > li, .hp-one",d).forEach(li=>{const m=!q||gm||li.textContent.toLowerCase().includes(q);li.hidden=!m;if(m)n++});
    d.hidden=!n;d.open=q?n>0:i===0;if(n)any=true});
  const no=$("#hdlg .hp-none");if(no)no.hidden=any};

AFTER.home=()=>{setTimeout(()=>{V.progSeen=true},1600)};
/* the knocker on the title page: Marley’s face for a moment (secret s23, tap:knocker) */
ACT.knockTap=b=>{const d=b.closest(".bk-door");if(!d)return;d.classList.add("marley");clearTimeout(ACT.knockTap.t);ACT.knockTap.t=setTimeout(()=>d.classList.remove("marley"),2600)};
