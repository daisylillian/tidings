/* ================= THE MAGIC LANTERN =================
   #lantern[.<stave>.<moment>]: the story as a slide show, one drawn slide for each of the 31 moments (ART.slide), as a Victorian
   lanternist would have shown it. Two ways to use it: Watch gives the caption with the slide; Tell it hides the caption, gives the
   first words of a sentence and three words to use, and shows the caption when the pupil has had a go.
   It can turn the slides itself (never under calm motion). The place is the address; the way of using it and the slides told
   are kept under U.notes.lantern {way, told}. slideArt(n,i) is what the Timeline, the reader and the stave pages draw. */
const slideArt=(n,i,cls)=>{const s=artOf("slide",n+"."+i);return s?`<span class="slide${cls?" "+cls:""}" aria-hidden="true">${s}</span>`:""};
const LN_CUE=typeof LANTERN!=="undefined"?LANTERN:{};
const lnAll=()=>TL_GROUPS().filter(g=>frAllowed(g.n)).flatMap(g=>g.ms.filter(m=>artOf("slide",m.n+"."+m.i)));
let LN_T=null;
const lnStop=()=>{clearTimeout(LN_T);LN_T=null;V.lnPlay=false};
VIEWS.lantern=(a,b)=>{
  const L=lnAll();if(!L.length)return `${head("","Magic lantern")}${empty("The slides are not here yet")}`;
  let k=L.findIndex(m=>String(m.n)===String(a)&&String(m.i)===String(b||1));if(k<0)k=0;
  const m=L[k],way=nb("lantern.way")==="tell"?"tell":"watch",told=nb("lantern.told")||{},ref=m.n+"."+m.i,c=LN_CUE[ref]||{};
  const shown=way==="watch"||V.lnShow===ref,n=Object.keys(told).filter(x=>L.some(y=>y.n+"."+y.i===x)).length,last=k===L.length-1;
  return `${head("","Magic lantern","The whole story in "+L.length+" slides. Watch it through, or tell it yourself before the caption appears.")}
  <div class="ln-bar"><span class="seg" role="group" aria-label="How to use the lantern">${segBtns("lnWay",way,[["watch","Watch"],["tell","Tell it yourself"]])}</span>
   ${way==="watch"&&!S.calm?`<button type="button" class="btn sm" data-act="lnPlay" aria-pressed="${!!V.lnPlay}">${V.lnPlay?"Stop":"Turn the slides for me"}</button>`:""}
   ${way==="tell"?`<span class="note">${n?n+" of "+L.length+" told":"Say it aloud, or write it down."}</span>`:""}</div>
  <section class="ln" aria-label="Slide ${k+1} of ${L.length}">
   <div class="ln-sheet"><div class="ln-pic" role="img" aria-label="${esc(m.t)}">${slideArt(m.n,m.i)}</div></div>
   <div class="ln-cap"><p class="ln-no">${esc(actLabel(m.n))} · slide ${k+1} of ${L.length}</p>
    <h3 class="ln-t">${way==="tell"&&!shown?"What is happening here?":esc(m.t)}</h3>
    ${shown?`<p class="ln-s">${rich(m.sum)}</p>`:`${c.start?`<p class="ln-start"><b>Start with:</b> ${esc(c.start)} …</p>`:""}${c.use?`<p class="ln-use"><b>Try to use:</b> ${c.use.map(w=>`<i>${esc(w)}</i>`).join(", ")}</p>`:""}`}
    ${way==="tell"?(shown?`<p class="row"><button type="button" class="btn sm" data-act="lnTold" data-k="${ref}" aria-pressed="${!!told[ref]}">${told[ref]?"I can tell this one":"I told it: tick it off"}</button></p>`:`<p class="row"><button type="button" class="btn pri" data-act="lnShow" data-k="${ref}">Show the caption</button></p>`):""}
   </div>
   <nav class="ln-nav" aria-label="Slides"><button type="button" class="btn" data-act="lnGo" data-k="${k-1}"${k?"":" disabled"}>Back</button>
    <div class="ln-dots">${L.map((x,j)=>`${j&&L[j-1].n!==x.n?'<i class="ln-gap" aria-hidden="true"></i>':""}<button type="button" class="ln-d${told[x.n+"."+x.i]&&way==="tell"?" told":""}" data-act="lnGo" data-k="${j}" aria-label="Slide ${j+1}: ${esc(x.t)}"${j===k?' aria-current="step"':""}></button>`).join("")}</div>
    <button type="button" class="btn pri" data-act="lnGo" data-k="${last?0:k+1}">${last?"From the start":"Next slide"}</button></nav>
  </section>
  <p class="row ln-go">${goBtn("read."+m.n+".p"+m.i,"Read this moment","sm")}${goBtn("play."+m.n+"."+m.i,"On the Timeline","sm")}${last?goBtn("games.order","Now put it in order","sm pri"):""}</p>`};
/* a secret: every slide seen in one visit. Counted in memory only */
const LN_SEEN=new Set();
AFTER.lantern=()=>{const L=lnAll(),m=L.find(x=>String(x.n)===String(ROUTE.a||1)&&String(x.i)===String(ROUTE.b||1))||L[0];if(!m)return;LN_SEEN.add(m.n+"."+m.i);if(LN_SEEN.size>=31)eggTap("slides",$(".ln-pic"))};
/* moving on keeps the page still and puts the reader's place back on the button they pressed */
const lnShowSlide=(m,sel)=>{const y=window.scrollY;V.lnShow="";go("lantern."+m.n+"."+m.i);setTimeout(()=>{window.scrollTo(0,y);const e=sel&&$(sel);if(e&&!e.disabled)e.focus({preventScroll:true})},30)};
ACT.lnGo=b=>{const m=lnAll()[+b.dataset.k];if(!m)return;lnStop();lnShowSlide(m,b.classList.contains("pri")?".ln-nav .pri":b.classList.contains("ln-d")?'.ln-d[aria-current="step"]':".ln-nav .btn")};
ACT.lnWay=b=>{lnStop();nbSet("lantern.way",b.dataset.v);save();V.lnShow="";rerender()};
ACT.lnShow=b=>{V.lnShow=b.dataset.k;rerender();const n=$('[data-act="lnTold"]');if(n)n.focus({preventScroll:true})};
ACT.lnTold=b=>{const t=nb("lantern.told")||{},k=b.dataset.k;t[k]=t[k]?0:1;nbSet("lantern.told",Object.fromEntries(Object.entries(t).filter(e=>e[1])));save();rerender();const n=$(".ln-nav .pri");if(n)n.focus({preventScroll:true})};
const lnTurn=()=>{clearTimeout(LN_T);LN_T=setTimeout(()=>{if(!V.lnPlay||ROUTE.v!=="lantern"){lnStop();return}
  const L=lnAll(),k=Math.max(0,L.findIndex(m=>String(m.n)===ROUTE.a&&String(m.i)===(ROUTE.b||"1"))),m=L[k+1];
  if(!m){lnStop();rerender();return}lnShowSlide(m);lnTurn()},7500)};
ACT.lnPlay=()=>{if(V.lnPlay)lnStop();else{V.lnPlay=true;lnTurn()}rerender()};
document.addEventListener("keydown",e=>{if(ROUTE.v!=="lantern"||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||"")||$("dialog[open]"))return;
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const bs=$$(".ln-nav>.btn"),b=e.key==="ArrowRight"?bs[1]:bs[0];if(b&&!b.disabled){e.preventDefault();b.click()}}});
