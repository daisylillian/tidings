/* ================= HOW WARM IS SCROOGE? =================
   At the top of Arcs and the map (#arcs): five hearths, one for the end of each stave. The pupil puts coal on until each fire is as warm as
   Scrooge is towards other people, from 0 to 10. Only then does this guide's own number show (ARCS), with the stave where the two differ
   most, a line to choose from it and a sentence to write. Kept under U.notes: warm.v {1..5: n}, warm.line, warm_why. */
const WM_A=()=>ARCS_L.find(a=>a.who==="scrooge");
const wmVals=()=>{const o=nb("warm.v")||{};return [1,2,3,4,5].map(n=>o[n]==null?null:+o[n])};
const WM_SAY=["No fire at all.","A single coal.","A few coals, and no flame.","Smoking, but not out.","A small flame.","Half warm.","Warm if you stand close.","A good fire.","The room is warm.","Warm in every corner.","A mighty blaze."];
/* one hearth: v coals on the bar, and a flame that grows with them */
const wmHearth=v=>{const n=v||0,k=n<4?0:.16+n*.087,coal=Array.from({length:n},(_,i)=>{const r=i<4?0:i<7?1:i<9?2:3,c=[0,4,7,9][r],w=[4,3,2,1][r];return `<ellipse cx="${60+(i-c-(w-1)/2)*13}" cy="${107-r*8}" rx="6.600" ry="4.800" class="wm-c"/>`}).join("");
 return `<svg viewBox="0 0 120 124" aria-hidden="true" focusable="false"><path class="wm-st" d="M8 14H112V122H8Z"/><path class="wm-sh" d="M2 4H118V15H2Z"/><path class="wm-in" d="M22 28H98V122H22Z"/>${n?`<circle class="wm-gl" cx="60" cy="96" r="${10+n*4.6}"/>`:""}
  <g class="wm-fl" style="transform:scale(${k})"><path class="wm-f1" d="M60 26C68 46 90 56 90 82C90 100 76 108 60 108S30 100 30 82C30 64 42 58 46 44C51 54 52 62 55 66C60 54 56 40 60 26Z"/><path class="wm-f2" d="M60 62C66 72 74 78 74 90C74 100 68 106 60 106S46 100 46 90C46 80 56 74 60 62Z"/></g>${coal}<path class="wm-bar" d="M24 114H96M24 119H96"/></svg>`};
/* the last scene of the stave hangs over its fire: that is the moment to judge */
const wmEnd=n=>PRT[n]?PRT[n].parts.length:1;
const wmOne=(n,v)=>`<div class="wm-h" data-n="${n}" role="group" aria-label="The end of Stave ${n}">
  <p class="wm-l">Stave ${n}</p>${slideArt(n,wmEnd(n),"wm-sc")}<div class="wm-p${v==null?" un":""}">${wmHearth(v)}</div>
  <div class="wm-b"><button type="button" class="btn" data-act="wmCoal" data-n="${n}" data-d="-1" aria-label="Stave ${n}: take a coal off"${!v?" disabled":""}>−</button><b aria-live="polite">${v==null?"?":v}</b><button type="button" class="btn" data-act="wmCoal" data-n="${n}" data-d="1" aria-label="Stave ${n}: put a coal on"${v===10?" disabled":""}>+</button></div></div>`;
/* the stave to talk about: where the two readings are furthest apart, or, if they nearly agree, where the pupil's own fire grows most */
const wmTalk=(V_,A)=>{const d=V_.map((v,i)=>Math.abs(v-A.pts[i].v)),m=Math.max(...d);if(m>1)return {n:d.indexOf(m)+1,far:true};
 const g=V_.map((v,i)=>i?v-V_[i-1]:-1),b=Math.max(...g);return {n:g.indexOf(b)+1,far:false}};
function wmAfter(v){const A=WM_A(),T=wmTalk(v,A),i=T.n-1,g=A.pts[i],ls=(typeof WARM!=="undefined"&&WARM[T.n])||[],cur=nb("warm.line");
 const line=ls.includes(cur)?cur:"";
 return `<div class="wm-t"><table class="matrix"><thead><tr><td></td>${v.map((_,k)=>`<th scope="col">Stave ${k+1}</th>`).join("")}</tr></thead><tbody><tr><th scope="row">You</th>${v.map(x=>`<td>${x}</td>`).join("")}</tr><tr><th scope="row">This guide</th>${A.pts.map((p,k)=>`<td${k===i&&T.far?` class="far"`:""}>${p.v}</td>`).join("")}</tr></tbody></table>
  <h4 class="lh">${T.far?`You and this guide differ most at the end of Stave ${T.n}`:`You nearly agree. Your fire grows most in Stave ${T.n}`}</h4>
  <p>${T.far?`You said ${v[i]}, and this guide says ${g.v}. Its reason:`:"This guide’s reason for its number there:"} ${rich(g.why)}</p>
  <p><b>${T.far?"Which line would you use to argue for your own number?":"Which line proves it best?"}</b></p>
  <div class="wm-q">${ls.map(q=>`<button type="button" class="opt" data-act="wmLine" data-q="${esc(q)}" aria-pressed="${q===line}">“${esc(q)}”</button>`).join("")}</div>
  ${line?`<label class="lab" for="wm-w">Now say it as a sentence</label>${ta("notes.warm_why","By the end of Stave "+T.n+", Dickens shows that Scrooge …, because …",3,"Your sentence about how far Scrooge has changed")}<p class="note">Neither number is right or wrong. The reason is what earns marks.</p>`:""}</div>`}
function warmBox(){const A=WM_A();if(!A||A.pts.length!==5||![1,2,3,4,5].every(frAllowed))return "";const v=wmVals(),left=v.filter(x=>x==null).length,all=!left;
 return `<div id="wm" class="warm"><p class="note">How warmly does he treat other people at the end of each stave? Put coal on each fire: none for a man who cares only for himself, ten for one who cares for everybody.</p>
  <div class="wm-r">${v.map((x,i)=>wmOne(i+1,x)).join("")}</div>
  <div role="status"><p class="wm-s">${esc(wmSay(v))}</p></div>${all&&V.wmShow?wmAfter(v):all?`<p><button type="button" class="btn pri" data-act="wmShow">Compare with this guide</button></p>`:""}</div>`}
const wmSay=v=>{const n=V.wmN,left=v.filter(x=>x==null).length;return n&&v[n-1]!=null?"Stave "+n+": "+WM_SAY[v[n-1]]+(left?" "+left+" still to light.":""):left===5?"All five fires are out. Start with Stave 1.":left?left+" still to light.":"All five are lit."};
const wmDraw=sel=>{const b=$("#wm");if(!b)return;b.outerHTML=warmBox();let f=sel&&$("#wm "+sel);if(f&&f.disabled)f=$("#wm "+sel.replace(/data-d="(-?1)"/,(_,d)=>`data-d="${-d}"`));if(f)try{f.focus({preventScroll:true})}catch(e){}};
ACT.wmCoal=b=>{const n=+b.dataset.n,v=wmVals()[n-1],to=Math.max(0,Math.min(10,(v==null?0:v)+(+b.dataset.d)));nbSet("warm.v."+n,to);saveSoon();V.wmN=n;wmDraw(`[data-act="wmCoal"][data-n="${n}"][data-d="${b.dataset.d}"]`)};
ACT.wmShow=()=>{V.wmShow=true;wmDraw(".wm-q button")};
ACT.wmLine=b=>{nbSet("warm.line",b.dataset.q);saveSoon();wmDraw('.wm-q [aria-pressed="true"]')};
