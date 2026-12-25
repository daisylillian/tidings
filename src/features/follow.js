/* ================= FOLLOW A WORD (#word.<word>.<second word>) =================
   Any word, followed through the whole text: a garland for each stave with a berry wherever the word is used (red holly for the first
   word, white mistletoe for a second), and under it every sentence that uses it, by moment. The counts come from TEXT, never from the
   content file. FOLLOW (src/content/follow.js) has fifteen words with something to notice. Notes are kept under U.notes.follow. */
const FW_L=typeof FOLLOW!=="undefined"?FOLLOW:[],FW=id=>FW_L.find(x=>x.id===id);
const fwClean=s=>String(s||"").toLowerCase().replace(/'/g,"’").replace(/[^\p{L}’-]/gu,"").slice(0,24);
const fwEsc=s=>s.replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&");
/* the word and its plain endings: walk finds walks, walked and walking */
const fwRx=w=>new RegExp("(?<![\\p{L}’])(?:"+(FW(w)?FW(w).forms:fwEsc(w)+"(?:s|es|d|ed|ing|ly|er|est)?")+")(?![\\p{L}])","giu");
let FW_LEN=null;
const fwLens=()=>FW_LEN||(FW_LEN=TXT.map(t=>{let c=0;const at=t.p.map(p=>{const s=c;c+=p.length;return s});return {n:+t.n,at,all:c}}));
const FW_HIT={};
function fwFind(w){if(!w)return [];if(FW_HIT[w])return FW_HIT[w];const L=fwLens();
  return FW_HIT[w]=TXT.map((t,i)=>{const R=partRanges(t.n),h=[];t.p.forEach((p,k)=>{for(const m of p.matchAll(fwRx(w)))h.push({n:+t.n,p:k,b:m.index,e:m.index+m[0].length,x:(L[i].at[k]+m.index)/L[i].all,m:R.findIndex(([a,b])=>k>=a&&k<=b)})});return h})}
const fwTimes=n=>n===0?"none":n===1?"one":String(n);
const fwNote=(f,H)=>f.see.replace(/has the word \{(\d)\} times/g,(_,d)=>`has the word ${H[d-1].length} times`).replace(/\{(\d|all)\}/g,(_,d)=>d==="all"?String(H.flat().length):fwTimes(H[d-1].length));
/* the words round a hit, cut at a space; the word itself is marked */
function fwLine(h){const p=TXT.find(t=>+t.n===h.n).p[h.p],R=76;let a=h.b-R,b=h.e+R;
  if(a<=0)a=0;else{a=p.indexOf(" ",a);if(a<0||a>h.b)a=h.b;else a++}
  if(b>=p.length)b=p.length;else{b=p.lastIndexOf(" ",b);if(b<h.e)b=h.e}
  return `${a?"… ":""}${esc(p.slice(a,h.b))}<mark>${esc(p.slice(h.b,h.e))}</mark>${esc(p.slice(h.e,b))}${b<p.length?" …":""}`.replace(/ \/ /g," ")}
const fwGo=(a,b)=>go("word."+a+(b?"."+b:""));
function fwGarland(t,i,A,B,open){const R=partRanges(t.n),L=fwLens()[i];
  const berry=(h,j,c)=>`<i class="fw-b ${c}" style="left:${(h.x*100).toFixed(2)}%;--d:${(j*3+(c==="wh"?1:0))%4};--i:${j}"></i>`;
  return `<li class="fw-row${open?" on":""}"><button type="button" data-act="fwStave" data-n="${t.n}" aria-pressed="${open}" aria-label="${esc(actLabel(t.n))}: ${A.length}${B?" and "+B.length:""}. Show the sentences."><span class="fw-n">${esc(actLabel(t.n))}</span>
    <span class="fw-g" aria-hidden="true"><span class="fw-rope"></span>${R.map(([a],k)=>k?`<i class="fw-l" style="left:${(L.at[a]/L.all*100).toFixed(2)}%"></i>`:"").join("")}${A.map((h,j)=>berry(h,j,"rd")).join("")}${(B||[]).map((h,j)=>berry(h,j,"wh")).join("")}</span>
    <span class="fw-c"><b>${A.length}</b>${B?`<b class="wh">${B.length}</b>`:""}</span></button></li>`}
VIEWS.word=(a,b)=>{
  const w=fwClean(a)||(FW_L[0]||{}).id||"cold",w2=fwClean(b),f=FW(w),H=fwFind(w),H2=w2&&w2!==w?fwFind(w2):null,T=TXT.filter(t=>frAllowed(t.n));
  const cnt=i=>H[i].length,all=T.reduce((s,t)=>s+cnt(TXT.indexOf(t)),0);
  if(V.fwW!==w){V.fwW=w;V.fwN=0}
  const best=T.slice().sort((x,y)=>cnt(TXT.indexOf(y))-cnt(TXT.indexOf(x)))[0],cur=T.find(t=>+t.n===+V.fwN)||best,ci=TXT.indexOf(cur);
  const hits=cur?H[ci].concat(H2?H2[ci].map(h=>Object.assign({two:1},h)):[]).sort((x,y)=>x.p-y.p||x.b-y.b):[],ms=[...new Set(hits.map(h=>h.m))];
  const P=cur&&PRT[cur.n];
  return `${head("","Follow a word","Choose a word and see where Dickens uses it. Each berry is one use. Look for the stave where the berries gather, and the stave where they stop.")}
  <form class="fw-f" data-fw><label class="fw-in"><span>Word</span><input class="inp" id="fw-a" value="${esc(w)}" maxlength="24" autocomplete="off" autocapitalize="none" spellcheck="false"></label>
   <label class="fw-in wh"><span>Set another beside it</span><input class="inp" id="fw-b" value="${esc(w2)}" maxlength="24" placeholder="${esc((f&&f.with)||"")}" autocomplete="off" autocapitalize="none" spellcheck="false"></label>
   <button type="submit" class="btn pri">Follow</button></form>
  <div class="fw-p" role="group" aria-label="Words worth following">${FW_L.map(x=>`<button type="button" class="qchipf" data-go="word.${x.id}" aria-pressed="${x.id===w}">${esc(x.id)}</button>`).join("")}</div>
  ${all||(H2&&H2.flat().length)?`<ol class="fw">${T.map(t=>{const i=TXT.indexOf(t);return fwGarland(t,i,H[i],H2&&H2[i],t===cur)}).join("")}</ol>
  <p class="fw-key note"><i class="fw-b rd" aria-hidden="true"></i> ${esc(w)}, ${all} in ${T.length<5?"the staves you have read":"the book"}${H2?` <i class="fw-b wh" aria-hidden="true"></i> ${esc(w2)}, ${T.reduce((s,t)=>s+H2[TXT.indexOf(t)].length,0)}`:""}. A leaf marks the start of a new moment.</p>
  <div class="fw-two"><section class="fw-s" aria-labelledby="fw-h"><h3 class="h3" id="fw-h">${esc(actLabel(cur.n))}</h3>
   ${ms.length?ms.map(m=>`<div class="fw-mo">${slideArt(cur.n,m+1,"fw-pic")}<div><h4>${esc(P&&P.parts[m]?P.parts[m].t:actLabel(cur.n))}</h4><ul>${hits.filter(h=>h.m===m).map(h=>`<li${h.two?' class="wh"':""}><button type="button" data-go="read.${h.n}.${h.p+1}" title="Read it in the novella">${fwLine(h)}</button></li>`).join("")}</ul></div></div>`).join(""):`<p class="note">The word is not used in this stave. Ask why not.</p>`}</section>
   <aside class="fw-a">${f&&T.length===5?`<h3 class="h3">What the pattern shows</h3><p>${cover(rich(fwNote(f,H)))}</p><p class="xb-q">${rich(f.ask)}</p>`:`<h3 class="h3">What to look for</h3><ul class="list"><li>Where is the word used most? What is happening there?</li><li>Who says it, or what is it said about?</li><li>Does it mean the same thing the first time and the last time?</li></ul>`}
    ${ta("notes.follow."+w.replace(/[^\p{L}]/gu,""),"The word … gathers in Stave … because …",3,"What I notice about this word")}
    ${f&&f.with&&w2!==f.with?`<p class="row"><button type="button" class="btn sm" data-go="word.${w}.${f.with}">Set ‘${esc(f.with)}’ beside it</button></p>`:""}
    <p class="note">A count is a place to begin. The marks come from saying what one use of the word does.</p></aside></div>`
  :`<p class="note fw-0">Dickens never uses ‘${esc(w)}’ in ${T.length<5?"the staves you have read":"this book"}. Try another form of the word, or one of the words above.</p>`}
  ${nextStep([["Trace a motif","Cold, light, chains and more, line by line.",`data-go="trace.motif.cold"`],["Use it in an essay","Plan a paragraph around one repeated word.",`data-go="write.plan"`]])}`};
ACT.fwStave=b=>{V.fwN=+b.dataset.n;const y=scrollY;rerender();scrollTo(0,y);const x=$(`[data-act="fwStave"][data-n="${V.fwN}"]`);if(x)x.focus({preventScroll:true})};
document.addEventListener("submit",e=>{const f=e.target.closest&&e.target.closest("[data-fw]");if(!f)return;e.preventDefault();const a=fwClean($("#fw-a").value),b=fwClean($("#fw-b").value);if(a)fwGo(a,b)});
/* the way in from Trace: three garlands in little */
function fwDoor(){const L=["cold","laugh","dark"].filter(FW);return L.length&&(!S.first||frAllRead())?`<section class="fw-door"><div><h3 class="h3">Follow a word</h3><p>Type any word to see every place Dickens uses it. Which stave has no laughter? Which has no darkness?</p>${goBtn("word","Follow a word","pri")}</div><ol class="fw" aria-hidden="true">${TXT.map((t,i)=>`<li class="fw-row"><span class="fw-n">${esc(actLabel(t.n))}</span><span class="fw-g"><span class="fw-rope"></span>${fwFind("laugh")[i].map((h,j)=>`<i class="fw-b rd" style="left:${(h.x*100).toFixed(1)}%;--d:${j*3%4};--i:${j}"></i>`).join("")}${fwFind("dark")[i].map((h,j)=>`<i class="fw-b wh" style="left:${(h.x*100).toFixed(1)}%;--d:${(j*3+1)%4};--i:${j}"></i>`).join("")}</span></li>`).join("")}</ol></section>`:""}
