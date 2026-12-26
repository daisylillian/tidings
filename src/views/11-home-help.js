/* ================= VIEWS: title page and How to use ================= */
const dayIndex=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/DAY);
const resumeTarget=()=>{const b=bookmark();if(b)return {key:b.key,title:b.title||b.key,ribbon:true};const l=trailRows()[0];return l?{key:l[0],title:l[1],ribbon:false}:null};
/* Three for today: one thing that is slipping, one that is new, one quick game. Worked out from the saved work, so nothing is asked of the pupil */
const momentSeen=()=>{const o=nb("read.seen");return isObj(o)?o:{}};
function nextMoment(){const seen=momentSeen();for(const g of TL_GROUPS())if(frAllowed(g.n)&&!U.studied["act."+g.n])for(const m of g.ms)if(!seen[m.n+"."+m.i])return m;return null}
function threeToday(){const due=dueToday(),lot=lineOfDay(),nx=nextMoment(),out=[];
  out.push(due?["Go over what is slipping",dueSay(due),`data-go="games.review"`,"review"]
    :lot?["Look hard at one line","“"+lot.text+"”",`data-act="explode" data-q="${lot.id}"`,"pick"]:null);
  out.push(nx?["Read something new",nx.n+"."+nx.i+", "+nx.t+". About "+Math.max(1,Math.round(partWords(TXT.find(t=>+t.n===+nx.n),nx.i-1)/180))+" minutes aloud.",`data-go="read.${nx.n}.p${nx.i}"`,"prompt"]
    :["Follow a thread","You have been through every moment. Trace one character through them all.",`data-go="trace"`,"link"]);
  const yn=nb("yesno_day"),found=isObj(yn)&&yn.d===dayIndex()&&yn.done,G=[["buff","Blind man’s buff"],["chain","Break the chain"],["how","How, When and Where"],["thennow","Then and now"],["gap","Fill the gap"],["prompt","First letters"]],g=G[dayIndex()%G.length];
  out.push(!S.first&&!found&&ynIds.length?["Play today’s Yes and No","Fred is thinking of something. Ask, and name it.",`data-go="games.yesno"`,"yesno"]:["Play a quick game",g[1]+", about three minutes.",`data-go="games.${g[0]}"`,g[0]]);
  return out.filter(Boolean)}
const lineOfDay=()=>{const pool=QB.filter(q=>q.ex&&!q.sd&&frAllowed(q.act));return pool.length?pool[(dayIndex()+(V.lotN||0))%pool.length]:null};
/* Bob's fire: a coal for each seal earned, and the scraps on the tree beside it (ART.hearth) */
function hearthHTML(){const n=sealsEarned().length,tot=SEALS.length,g=scrGot(),k=SCR.filter(s=>g[s.id]).length,next=SEALS.find(s=>!sealsEarned().includes(s[0]));
  if(typeof ART.hearth!=="function")return "";
  const say=!n?"Bob’s fire is out. Every seal you earn puts a coal on it.":n===1?"One coal, as in Stave 1.":n<tot/2?n+" coals. It is starting to warm the room.":n<tot?n+" coals, and Bob has taken his hands out of his coat.":"Every coal. “Make up the fires”, says Scrooge at last.";
  return `<figure class="hth">${ART.hearth({n,tot,tree:scrapTreeArt()})}<figcaption><b>${say}</b> ${next&&n<tot?`Next: ${esc(next[2].replace(/^./,c=>c.toLowerCase()))}. `:""}<span>${n} of ${tot} coals, ${k} of ${SCR.length} scraps on the tree.${k?"":" The scraps are small pictures tucked into the pages: tap one and it hangs here."}</span></figcaption></figure>`}
const tocArt=v=>artOf("emblem",v)||artOf("emblem",{lesson:"steps",sheets:"organiser",recap:"play",letter:"quotes"}[v])||artOf("symbol",{homework:"envelope",start:"lantern",listen:"hat",places:"house",parts:"bust",allyear:"calendar",extract:"lens",letter:"envelope"}[v]||"lantern");
/* the contents: every page under its group, with the teacher's pages in a group of their own, below Practise */
const TOC_MORE=[[["start","Find your place","Ten questions to show you where to begin"],["lantern","Magic lantern","The story in 31 slides"],["places","The places","A map of every setting, in order"],["recap","Two minutes","Each stave again, then six questions"],["allyear","All the year","What Scrooge did next, month by month"]],[],
  [["pastq","Past questions","Every question since 2017"],["models","Model answers","Paragraphs at different grades"],["essays","Whole essays","Complete answers with notes"]],
  [["letter","A letter from Scrooge","It grows as you read"],["fireside","By the fireside","Questions for somebody at home to ask you"],["listen","Listen and answer","A quiz to hear, with nothing to press"]]];
const TOC_CLASS=[["lesson","A whole lesson","Fifty minutes, ready for the board"],["sheets","Sheets to print","Worksheets, extracts and quizzes on A4"],["homework","Homework to set","Eighteen notes to copy or print"],["parts","Read it in parts","Nine scenes for a class to read aloud"]];
const contentsHTML=()=>{const li=([v,l,t])=>`<li><button type="button" class="cat-e" data-go="${v}" title="${esc(t)}">${tocArt(v)?`<span class="cat-em" aria-hidden="true">${tocArt(v)}</span>`:""}<b>${esc(l)}</b></button></li>`,sec=(n,L)=>`<section><h3>${n}</h3><ul>${L.map(li).join("")}</ul></section>`;
  const G=TABS.map((g,i)=>[GROUP_NAMES[i],(i===1?[["steps","Step by step","Five short steps, from the story to a paragraph"]]:[]).concat(g.filter(x=>x[0]!=="classroom"),TOC_MORE[i],i===3?ABOUT_LINKS:[])]);
  G.push(["For a class",TABS[3].filter(x=>x[0]==="classroom").concat(TOC_CLASS)]);return `<nav class="toc" aria-label="Contents">${G.map(x=>sec(...x)).join("")}</nav>`};
VIEWS.home=()=>{
  const lot=lineOfDay(),res=resumeTarget();
  const due={due:typeof dueToday==="function"?dueToday():0};
  const CAST=["scrooge","marley","bob","fred","collectors","past","fan","fezziwig","belle","present","mrsc","tim","children","future","joe"].map(PERSON).filter(Boolean);
  const cast=(CAST.length?CAST:PPL).map(p=>`<li><button type="button" class="pg-c" data-go="person.${p.id}">${personArt(p.id,"pg-mount")}<span class="pg-cn">${esc(p.name)}</span>${p.nick?`<span class="pg-cr">${esc(p.nick)}</span>`:""}</button></li>`).join("");
  const run=[res?["Continue",res.key,"Back to "+esc(res.title),true]:null,wayIn(!res),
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
   <p class="bk-more"><button type="button" class="link" data-go="help">How to use this guide</button> <button type="button" class="link" data-sw-open>Save or move my work</button></p>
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
<section class="today" aria-labelledby="td-h">${hearthHTML()}<div class="td-l">${returnHTML()}<h2 id="td-h">Three for today</h2><ol>${threeToday().map(([t,d,at,g])=>`<li><button type="button" class="td-b" ${at}><span class="td-e" aria-hidden="true">${artOf("game",g)}</span><b>${esc(t)}</b><span>${esc(d)}</span></button></li>`).join("")}</ol>${typeof seasonHTML==="function"?seasonHTML():""}</div></section>
<section class="cat-sec" aria-labelledby="cat-h">
 <div class="cat-head">${art("headpiece")}<h2 class="cat-h" id="cat-h">Contents</h2></div>
 ${contentsHTML()}
</section>
  ${lot?panel("lot","Line of the day",`<div class="tp-lot" data-who="${esc(lot.who)}"><div class="tk-body"><p class="lot-strips">${lot.text.split(/\s+/).map(w=>`<span class="lot-w">${esc(w)}</span>`).join(" ")}</p><div class="lot-who" id="lot-who">${lotWhoHTML(lot)}</div><p class="row">${lensBtn(lot.id).replace('class="btn lens"','class="btn sm lens"')}${keepBtn(lot.id).replace('class="btn keep"','class="btn sm keep"')}<button type="button" class="btn sm" data-act="lotNext">Another line</button></p></div></div>`):""}
  ${panel("cast","The characters, in order of appearance",`<ul class="pg-cast">${cast}</ul>`)}`};
ACT.jump=b=>{const h=document.getElementById("pn-"+b.dataset.k)||document.getElementById(b.dataset.k);if(!h)return;const d=h.closest("details");if(d)d.open=true;(d||h).scrollIntoView({behavior:R.dataset.calm!=null||matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};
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
/* Each item is a picture, a title that opens its page (go; "@settings" opens Settings) and a line or two; anything longer waits under More.
   HP_PIC: a symbol for the items whose page has no picture of its own. HP_AT: the page an item without a go is about, for "On this page". */
const HP_PIC={what:"book",search:"lens",trail:"lantern",start:"robin",keep:"quill",closer:"lens",quotes:"scales",readings:"specs",text:"books",word:"chain",with:"fiddle",critics:"bust",recap:"watch",cards:"card",return:"lamp",crier:"bells",moment:"board",fireside:"coal",listen:"hat",yourplace:"lantern",classwords:"envelope",soon:"calendar",write:"quill",light:"candle",calm:"bells",secrets:"holly",cracker:"holly",letter:"envelope",year:"calendar",wordhelp:"specs",settings:"sliders",present:"blackout",teachers:"scales",keys:"board"};
const HP_AT={trace:"trace",games:"games",soon:"soon",write:"write",text:"read",secrets:"edna",closer:"quotes",keep:"book",year:"edna",teachers:"steps"};
const HP_G={"Start here":"robin","Quotations":"quill","The novella and its people":"books","Revision and the exam":"calendar","Teaching with it":"board","Finding your way, and comfort":"lamp","Shortcuts":"key"};
const hpPic=x=>{const [v,k]=String(x.go||"").split(".");return (v==="games"&&k&&artOf("game",k))||(v==="write"&&k&&artOf("write",k))||artOf("symbol",HP_PIC[x.id])||tocArt(v||HP_AT[x.id]||"help")||""};
const helpHTML=(x,i,here)=>{const title=pick(x,"title","h","name")||"Help "+(i+1),b=arr(x.body);
  const act=here||!x.go?"":x.go==="@settings"?`data-act="helpSettings"`:`data-go="${esc(x.go)}"`;
  return `<li${here?"":` id="hp-${esc(x.id||i)}"`}><span class="hp-ip" aria-hidden="true">${hpPic(x)}</span><h4>${act?`<button type="button" ${act}>${esc(title)}</button>`:esc(title)}</h4>${b.length?`<p>${rich(b[0])}</p>`:loose(x)}${b.length>1?(here?b.slice(1).map(t=>`<p>${rich(t)}</p>`).join(""):`<details class="hp-more"><summary>More</summary>${b.slice(1).map(t=>`<p>${rich(t)}</p>`).join("")}</details>`):""}</li>`};
/* the items about the page underneath: its own first, then its section's */
const helpHere=all=>{const own=ROUTE.v+(ROUTE.a?"."+ROUTE.a:""),at=x=>x.go||HP_AT[x.id];let L=all.filter(x=>at(x)===own);if(!L.length)L=all.filter(x=>at(x)===ROUTE.v);
  return L.length&&ROUTE.v!=="home"?`<section class="hp-here" aria-labelledby="hp-h"><h3 class="ph3" id="hp-h">The page you are on</h3><ul class="hp-items">${L.slice(0,2).map((x,i)=>helpHTML(x,i,1)).join("")}</ul></section>`:""};
/* How to use opens over the page you are on (as Hereafter's does): from the bar, the Menu, Search or the ? key; old #help links open it too.
   Items with the same g fold under one heading with a count, in Hereafter's order; any other group follows in the order it first appears. */
const HELP_ORDER=["Start here","Quotations","The play and its people","The novella and its people","Revision and the exam","Teaching with it","Finding your way, and comfort","Shortcuts"];
const helpGroups=all=>{const out=[];all.forEach(x=>{const g=x.g||"More";let e=out.find(o=>o[0]===g);if(!e)out.push(e=[g,[]]);e[1].push(x)});
  const at=g=>{const k=HELP_ORDER.indexOf(g);return k<0?HELP_ORDER.length:k};return out.map((e,i)=>[e,i]).sort((x,y)=>at(x[0][0])-at(y[0][0])||x[1]-y[1]).map(x=>x[0])};
const helpBody=()=>{
  const list=Array.isArray(HLP)?HLP:HLP?[HLP]:[];
  const all=list.concat(KEYS_HELP);let n=0;
  return `<div class="dlg-top"><div><h2 class="h2s" id="hp-title">How to use</h2><p class="note">Three things to do first. Everything else is folded underneath.</p></div><button type="button" class="x" data-act="closeHelp">Close</button></div>
  ${helpStart()}${helpHere(all)}
  <p class="hp-search"><label class="sr" for="hp-q">Find a feature</label><input class="inp" id="hp-q" type="search" data-in="hpFilter" placeholder="Find a feature, for example Recall, overlay, timer" autocomplete="off"></p><p class="note hp-none" hidden>Nothing matches. Try a shorter word.</p>
  <div id="hp-list">${helpGroups(all).map(([g,xs],gi)=>{const one=xs.length===1&&xs[0].title===g;
    return `<details class="hp-g"${gi===0?" open":""}><summary><span class="hp-gp" aria-hidden="true">${artOf("symbol",HP_G[g]||"book")}</span><span class="hp-gn">${esc(g)}</span>${one?"":` <span class="hp-c">${xs.length}</span>`}</summary>${one?`<div class="hp-one">${arr(xs[0].body).map(t=>para(t)).join("")}</div>`:`<ol class="hp-items">${xs.map(x=>helpHTML(x,n++)).join("")}</ol>`}</details>`}).join("")||empty("Help is not written yet")}</div>
  ${ABT&&(ABT.title||arr(ABT.body).length)?`<section class="panel flat about"><h3 class="ph3">${esc(ABT.title||"About")}</h3>${arr(ABT.body).map(t=>para(t)).join("")}</section>`:""}`};
function openHelp(){const d=$("#hdlg");if(!d||d.open)return;d.innerHTML=helpBody();try{d.showModal()}catch(e){d.setAttribute("open","")}}
ACT.closeHelp=()=>{const d=$("#hdlg");if(d&&d.open)d.close()};
ACT.helpSettings=b=>{ACT.closeHelp();ACT.toggleDisp(b)};
const helpStart=()=>`<ol class="hp-start">${[
  ["Choose your year and how much to show","Year 10 or 11, then <i>Must know</i>, <i>+ Useful</i> or <i>+ Stretch</i>, in the bar at the top (on a phone, your year is in <i>Settings</i>). <i>Must know</i> is the core; the others add more.",""],
  ["Pick a way in","Each line of the contents on the title page opens one part of the guide. The tabs along the top (on a phone, <i>Menu</i>) do the same.",`<button type="button" class="btn sm" data-go="home">Title page</button>`],
  ["Make it comfortable","<i>Settings</i> has quick set-ups, text size, a colour overlay, spacing, high contrast and calmer motion.",`<button type="button" class="btn sm" data-act="helpSettings">Open Settings</button>`]
 ].map(([h,t,b],i)=>`<li><span class="hp-sp" aria-hidden="true">${artOf("symbol",["calendar","books","sliders"][i])}</span><b>${h}</b><span>${t}</span>${b}</li>`).join("")}</ol>`;
IN.hpFilter=t=>{const q=t.value.trim().toLowerCase();let any=false;
  $$("#hp-list .hp-g").forEach((d,i)=>{const gm=!!q&&d.querySelector("summary").textContent.toLowerCase().includes(q);let n=0;
    $$(".hp-items > li, .hp-one",d).forEach(li=>{const m=!q||gm||li.textContent.toLowerCase().includes(q);li.hidden=!m;if(m)n++});
    d.hidden=!n;d.open=q?n>0:i===0;if(n)any=true});
  const hh=$("#hdlg .hp-here");if(hh)hh.hidden=!!q;const no=$("#hdlg .hp-none");if(no)no.hidden=any};

AFTER.home=()=>{setTimeout(()=>{V.progSeen=true},1600)};
/* the knocker on the title page: Marley’s face for a moment (secret s23, tap:knocker) */
ACT.knockTap=b=>{const d=b.closest(".bk-door");if(!d)return;d.classList.add("marley");clearTimeout(ACT.knockTap.t);ACT.knockTap.t=setTimeout(()=>d.classList.remove("marley"),2600)};
