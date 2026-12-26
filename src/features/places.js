/* ================= THE PLACES =================
   #places[.<n>]: a drawn map of every setting, walked in the order Scrooge sees them (PLACES, content/places.js; ART.placemap). Each stop has its picture, one line, how Dickens makes the place feel
   as it does, and another place to set it beside. The map is drawn once and moved; only #plc-b changes. Kept: U.notes.places_say. */
const PLZ=typeof PLACES!=="undefined"?PLACES:[],PLC_W=["","Cold","Cold outside, warm within","Warm"];
const plcAll=()=>PLZ.filter(p=>frAllowed(+p.m[0]));
const plcAt=()=>Math.max(0,Math.min(plcAll().length-1,V.plc||0));
const plcCard=(p,small)=>`<div class="plc-k${small?" two":""}">${slideArt(p.m[0],p.m.slice(2),"plc-pic")}<div><p class="plc-y">${esc(actLabel(p.m[0]))} · ${PLC_W[p.w]}</p><h3 class="plc-t"${small?"":' id="plc-h" tabindex="-1"'}>${esc(p.t)}</h3><blockquote class="plc-q">“${esc(p.line)}”</blockquote></div></div>`;
function plcBody(){const L=plcAll(),i=plcAt(),p=L[i],o=PLZ.find(x=>x.id===p.set),seen=o&&L.includes(o),two=V.plcTwo&&seen;
  return `<div class="plc-g"><div>${plcCard(p)}<p class="plc-how"><b>How Dickens does it.</b> ${rich(p.how)}</p>${S.show>2?`<p class="plc-ask"><b>To argue.</b> ${rich(p.ask)}</p>`:""}</div>
   <div>${sndStrip(p.id)}<div class="plc-o">${seen?`<p class="lh">Set it beside ${esc(o.t.replace(/^The /,"the "))}</p>${two?`${plcCard(o,true)}<p>${rich(p.why)}</p>`:`<p>What is different, and what does the difference show?</p><button type="button" class="btn sm" data-act="plcTwo">Show them together</button>`}`:""}</div></div></div>
  <div class="row plc-nav"><button type="button" class="btn" data-act="plcGo" data-i="${i-1}"${i?"":" disabled"}>Back</button><button type="button" class="btn pri" data-act="plcGo" data-i="${i+1}"${i<L.length-1?"":" disabled"}>Next place</button>${goBtn("read."+p.m[0]+".p"+p.m.slice(2),"Read this moment","sm")}</div>`}
VIEWS.places=a=>{const L=plcAll();if(!L.length)return `${head("The places","The places","")}${empty("Read a stave first")}`;if(a&&+a>=1&&+a<=L.length)V.plc=+a-1;
  return `${head("The places","The places","Walk through every setting in the order Scrooge sees them. How does Dickens make each one feel cold, or warm?")}
  <div class="plc-m">${ART.placemap?ART.placemap(L):""}</div>
  <div class="plc-n" role="group" aria-label="Choose a place">${L.map((p,i)=>`<button type="button" data-act="plcGo" data-i="${i}"${i===plcAt()?' aria-current="step"':""}><b>${i+1}</b> ${esc(p.t.replace(/, (Camden Town|Christmas morning)$/,"").replace(/ on (Christmas morning|the moor)$/,""))}</button>`).join("")}</div>
  <div id="plc-b">${plcBody()}</div>
  <section class="fd-n"><h3 class="lh">What do the warm places have in common?</h3><p>Every place you visit stays gold or grey on the map. Walk to the end, then look back at the gold ones before you open this.</p><details class="fold"><summary>One answer</summary><p class="fold-body">${rich(PLACES_SUM)}</p></details>${ta("notes.places_say","Dickens sets … beside … to show that …",3,"Your sentence about two places")}<p class="note">The map is made up. Dickens names Camden Town and Cornhill, but not where most of these places stand.</p></section>
  ${nextStep([["How warm is Scrooge?","Follow his change on five hearths.",`data-go="arcs"`],["The world of 1843","What London was like for the people who lived there.",`data-go="context"`]])}`};
/* the walker, the road so far and, on a narrow screen, the part of the map that shows */
function plcMove(){const m=$(".plc-m"),s=m&&$("svg.pm",m);if(!s)return;const L=plcAll(),i=plcAt(),p=L[i],w=$(".pm-w",s);w.style.transform=`translate(${p.x+24}px,${p.y+18}px)`;
  $$(".pm-r",s).forEach(r=>r.classList.toggle("on",+r.dataset.i<=i));$$(".pm-p",s).forEach((g,k)=>{g.classList.toggle("on",k===i);g.classList.toggle("been",k<i)});
  later(()=>{const over=s.clientWidth-m.clientWidth;s.style.transform=over>4?`translateX(${-Math.max(0,Math.min(over,p.x/1200*s.clientWidth-m.clientWidth/2))}px)`:"";const b=$(".plc-n [aria-current]"),n=b&&b.parentNode;if(n&&n.scrollWidth>n.clientWidth)n.scrollLeft=b.offsetLeft-n.offsetLeft-(n.clientWidth-b.offsetWidth)/2})}
AFTER.places=()=>plcMove();
ACT.plcGo=b=>{const i=+b.dataset.i,L=plcAll();if(!(i>=0&&i<L.length))return;V.plc=i;V.plcTwo=false;sndStop();const nav=b.closest(".plc-nav");$("#plc-b").innerHTML=plcBody();$$(".plc-n button").forEach((x,k)=>k===i?x.setAttribute("aria-current","step"):x.removeAttribute("aria-current"));plcMove();
  if(nav){const n=$$(".plc-nav button")[b.classList.contains("pri")?1:0];(n.disabled?$("#plc-h"):n).focus({preventScroll:true})}};
ACT.plcTwo=()=>{V.plcTwo=true;$("#plc-b").innerHTML=plcBody();const h=$(".plc-o");h.tabIndex=-1;h.focus({preventScroll:true})};
NB_FROM.push(["places_say","The places","places",()=>""]);
