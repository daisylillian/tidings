/* ================= AGAINST THE WIND =================
   For each thread on Trace, the one line that does not fit. The pupil reads what most of the lines suggest, thinks of a line that says otherwise, then turns the wind: the weathercock
   swings round (ART.rooftops) and the line appears, with one way of getting both into a sentence. It stands on Trace, and on the pages of characters and themes, at Stretch;
   games.wind has all of them; the class board is Against the wind. Content: WIND (src/content/wind.js). What is typed is kept in U.notes.wind.<key>, dots written as _. */
const WN=typeof WIND!=="undefined"?WIND:{},WNF=typeof WIND_FACT!=="undefined"?WIND_FACT:{};
const wdKey=k=>k.replace(/\W/g,"_"),wdOn=()=>V.wd||(V.wd={});
const wdName=k=>{const [a,b]=k.split(".");return a==="person"?whoName(b):a==="idea"?themeName(b):(MOTIF(b)||{}).name||""};
/* on a first reading, only when nothing in it looks ahead */
const wdOk=k=>{const w=WN[k];return !!w&&frAllowed(+w.m[0])&&w.fit.every(f=>QUOTE(f)&&frAllowed(QUOTE(f).act))};
const wdList=()=>Object.keys(WN).filter(wdOk);
/* did they think of the same line? three words of it in a row are enough */
const wdSame=(w,t)=>{const x=sdNorm(t),q=sdNorm(w.q).trim().split(" ");for(let i=0;i+3<=q.length;i++)if(x.includes(" "+q.slice(i,i+3).join(" ")+" "))return true;return false};
const wdMine=(k,p)=>((nb("wind")||{})[wdKey(k)]||{})[p]||"";
const wdRef=w=>{const [n,p]=w.m.split(".");return `${actLabel(n)}: ${PRT[n].parts[p-1].t}`};
function wdBody(k,big){const w=WN[k],on=wdOn()[k],id="notes.wind."+wdKey(k),[n,p]=w.m.split(".");
  const top=`<p class="wd-most">${on?"Most of the lines say":"Which way does the wind blow? Most of the lines say"}</p><p class="wd-say">${esc(w.say)}</p>${big&&on?"":`<p class="wd-fit">${w.fit.map(f=>big?`<span>“${esc(QUOTE(f).text)}”</span>`:qchip(f)).join(" ")}</p>`}`;
  if(!on)return `${top}<h4 class="lh">Now find a line that blows the other way</h4>${big?"":`<p>A few words of it will do, or say what happens.</p>${ta(id+".a","One line that does not fit …",2,"A line that does not fit")}`}
   ${fold("A hint",`<p>${rich(w.hint)}</p>`)}<p class="row"><button type="button" class="btn pri" data-act="wdTurn" data-k="${k}"${big?' data-big="1"':""}>Turn the wind</button></p>`;
  const mine=wdMine(k,"a");
  return `${top}<div class="wd-new" role="status" tabindex="-1"><p class="wd-most">And one blows the other way</p><blockquote class="wd-q">“${esc(w.q)}”</blockquote><p class="note">${esc(wdRef(w))}</p>
    ${!big&&mine?`<p>${wdSame(w,mine)?"<b>That is the line you chose.</b>":"You may have found a different one. If yours pulls against the claim too, you have two."}</p>`:""}<p>${rich(w.why)}</p></div>
   <h4 class="lh">Write one sentence with room for both</h4>${big?`<p>${hold(rich(w.use,{plain:true}))}</p>`:ta(id+".b","Although …, …",3,"One sentence with room for both")+fold("One way to write it",`<p class="wd-use">${rich(w.use)}</p>`)}
   ${big?"":`<p class="row">${goBtn("read."+n+".p"+p,"Read this moment","sm")}</p>`}`}
const wdPic=on=>`<div class="wd-pic"${on?" data-turn":""}>${ART.rooftops||""}</div>`;
function windHTML(k,o){o=o||{};if(!wdOk(k))return "";
  return `<section class="wd${o.big?" big":""}" data-wd="${k}"${o.d?` data-d="${o.d}"`:""}>${o.h?`<h3 class="h3 wd-h">${o.h}</h3>`:""}<div class="wd-g"><div>${wdPic(wdOn()[k])}</div><div class="wd-b">${wdBody(k,o.big)}</div></div></section>`}
/* the picture stays where it is, so that the wind can turn; only the words are drawn again */
ACT.wdTurn=b=>{const k=b.dataset.k,s=b.closest(".wd");wdOn()[k]=1;const seen=nb("windon")||{};if(!seen[wdKey(k)]){nbSet("windon."+wdKey(k),1);bump("wind");save()}
  $(".wd-pic",s).setAttribute("data-turn","new");$(".wd-b",s).innerHTML=wdBody(k,!!b.dataset.big);const e=$(".wd-new",s);if(e)try{e.focus({preventScroll:true})}catch(x){}};
/* the game: every thread, one at a time */
VIEW_GAMES.wind=()=>{const L=wdList(),T="Against the wind";if(!L.length)return gameHead(T,"")+empty("Read a little further first");
  const day=Math.floor(Date.now()/864e5),st=GS.wind||(GS.wind={k:L.find((k,i)=>!(nb("windon")||{})[wdKey(L[(i+day)%L.length])])?L.map((_,i)=>L[(i+day)%L.length]).find(k=>!(nb("windon")||{})[wdKey(k)]):L[day%L.length]});
  if(!L.includes(st.k))st.k=L[0];const seen=nb("windon")||{},nx=L[(L.indexOf(st.k)+1)%L.length];
  const grp=(lab,p)=>{const l=L.filter(k=>k.startsWith(p));return l.length?`<div class="tr-row"><p class="tr-lab"><span>${lab}</span></p><div class="tr-opts" role="group" aria-label="${lab}">${l.map(k=>`<button type="button" class="tog${seen[wdKey(k)]?" wd-did":""}" data-act="wdPick" data-k="${k}" aria-pressed="${k===st.k}">${esc(wdName(k))}${seen[wdKey(k)]?'<span class="sr">, turned</span>':""}</button>`).join("")}</div></div>`:""};
  return `${gameHead(T,"Most readers would agree with the claim below. Find the line that does not fit it, then write one sentence with room for both.")}
   <section class="panel flat">${windHTML(st.k,{h:esc(wdName(st.k))})}<p class="row"><button type="button" class="btn" data-act="wdPick" data-k="${nx}">Next: ${esc(wdName(nx))}</button></p></section>
   <section class="wd-all"><h3 class="lh">Choose another</h3><p class="note">${Object.keys(seen).length?`You have turned the wind ${Object.keys(seen).length} time${Object.keys(seen).length===1?"":"s"}, out of ${Object.keys(WN).length}.`:`There are ${L.length}.`}</p>${grp("Characters","person.")}${grp("Themes","idea.")}${grp("Motifs","motif.")}</section>
   ${nextStep([["Strike a balance","Weigh six lines for and against one claim.",`data-go="write.ledger"`],["Whole essays","See a doubt used inside an argument.",`data-go="essays"`]])}`};
ACT.wdPick=b=>{GS.wind={k:b.dataset.k};rerender();const e=$("#main .wd");if(e){e.scrollIntoView({block:"nearest"});e.tabIndex=-1;try{e.focus({preventScroll:true})}catch(x){}}};
gameCards.push(["wind","Against the wind","Find the line that does not fit, and make room for it.",()=>wdList().length>0,()=>{const n=Object.keys(nb("windon")||{}).length;return n?n+" of "+Object.keys(WN).length:""}]);
{const g=GAME_GROUPS.find(g=>g[0]==="think");if(g)g[3].push("wind")}
/* Trace: under the thread. Characters and themes: beside the question to argue */
{const _t=VIEWS.trace;VIEWS.trace=(a,b)=>{const k=a?a+"."+b:"person.scrooge",h=_t(a,b),i=h.indexOf('<div class="row">',h.indexOf('<div class="tr-essay">'));return i<0||!h.includes('<div class="tr-essay">')||!WN[k]?h:h.slice(0,i)+windHTML(k,{d:3,h:"Against the wind"})+h.slice(i)}}
/* a context card, at Stretch: the same fact at work on another line */
function wdFact(c){const w=WNF[c.id];if(!w||!frAllowed(+w.m[0]))return "";const [n,p]=w.m.split(".");
  return `<div class="wd-f" data-d="3"><button type="button" class="wd-fp" data-go="read.${n}.p${p}" aria-label="Read ${esc(wdRef(w))}">${slideArt(n,p)}</button><div><p class="cx-lab">The same fact, another line</p><p class="wd-fq">“${esc(w.q)}”</p><p>${rich(w.t)}</p></div></div>`}
/* the class board: hands up for a line that does not fit, then turn the wind */
function wdBoard(){const L=wdList();if(!L.length)return empty("Read a little further first");const k=L.includes(V.clsWd)?V.clsWd:(V.clsWd=L[Math.floor(Date.now()/864e5)%L.length]);
  return `<div class="row"><label class="sr" for="wd-sel">About</label><select id="wd-sel" class="inp" data-ch="wdSel">${L.map(x=>`<option value="${x}"${x===k?" selected":""}>${esc(wdName(x))}</option>`).join("")}</select></div>${windHTML(k,{big:1})}`}
CH.wdSel=t=>{V.clsWd=t.value;delete wdOn()[t.value];bdRedraw("wd-sel")};
BOARDS.push(["wind","Against the wind"]);{const g=CLS_GROUPS[1][1];g.splice(g.indexOf("debate")+1,0,"wind")}
{const _b=boardBody;boardBody=k=>k==="wind"?wdBoard():_b(k)}
