/* ================= LEARN IT BY HEART (#games.heart.<line>) =================
   One line, five times. Each time you say it aloud, more snow settles on the words and on the picture; tap a snowed word to brush it
   clear. When the snow has covered it all, you say it and check. What you know is kept under U.notes.heart {line: {n, d}}: n how many
   times you have had it word for word, d the day. A line you know comes back on a later day, already half covered. */
const HT_LV=[0,.3,.55,.8,1],HT_GAP=[1,1,3,7,14];
const htAll=()=>QB.filter(q=>!q.sd&&frAllowed(q.act)&&q.text.split(" ").length>=3&&q.text.split(" ").length<=18);
const htOf=id=>{const h=(nb("heart")||{})[id];return isObj(h)?h:null};
const htDue=id=>{const h=htOf(id);return !!h&&dayIndex()-h.d>=HT_GAP[Math.min(h.n,4)]};
/* what to learn next: a line that is due, then a core line you have not begun, then any other */
const htNext=not=>{const l=htAll().filter(q=>q.id!==not);return (l.find(q=>htDue(q.id))||l.find(q=>q.core&&!htOf(q.id))||l.find(q=>!htOf(q.id))||l[0]||{}).id};
/* the order in which the snow takes the words: the same each time, and the first word goes last */
const htOrder=(n,seed)=>shuffleStable(Array.from({length:n-1},(_,i)=>i+1),seed).concat(0);
const htSeed=id=>[...String(id)].reduce((s,c)=>s*7+c.charCodeAt(0),1)%97;
const HT_DRIFT=lv=>lv?`<svg class="ht-drift" viewBox="0 0 360 190" preserveAspectRatio="none" aria-hidden="true" focusable="false" style="--h:${[0,24,50,78,100][lv]}%"><path d="M0 26Q40 6 92 18T190 12T282 20T360 10V190H0Z"/></svg>`:"";
VIEW_GAMES.heart=(a,b)=>{
  const L=htAll();if(!L.length)return `${gameHead("Learn it by heart","")}${empty("No lines yet")}`;
  const id=(b&&L.some(q=>q.id===b)?b:GS.heart&&L.some(q=>q.id===GS.heart.id)?GS.heart.id:htNext()),q=QUOTE(id);
  if(!GS.heart||GS.heart.id!==id)GS.heart={id,lv:htOf(id)?2:0,peek:{},looks:0,done:""};
  const st=GS.heart,W=q.text.split(" "),ord=htOrder(W.length,htSeed(id)),hid=new Set(ord.slice(0,Math.round(W.length*HT_LV[st.lv]))),known=Object.keys(nb("heart")||{}).filter(x=>QUOTE(x)),full=st.lv===4;
  const words=W.map((w,i)=>hid.has(i)&&!st.done?`<button type="button" class="ht-w${st.peek[i]?" up":""}" data-act="htPeek" data-i="${i}" aria-label="${st.peek[i]?esc(w):"A covered word. Tap to brush the snow off."}"><span>${esc(w)}</span></button>`:`<span class="ht-o">${esc(w)}</span>`).join(" ");
  const p=partRef(id).split("."),pic=slideArt(p[0],p[1]);
  const say=["Read it aloud twice. Look at the picture as you say it.","Say the whole line. The snow has taken a few words.","Again, without stopping. Tap a word only if you are stuck.","Nearly all gone. Say it with the picture, then without.","Say the whole line to the snow. Then see if you had it."][st.lv];
  return `${gameHead("Learn it by heart","Say the line aloud. Each time, more snow falls on it, until you are saying it from memory.")}
  <section class="panel flat ht"><div class="ht-m">${pic?`<div class="ht-pic">${pic}${st.done?"":HT_DRIFT(st.lv)}</div>`:""}
   <div class="ht-b"><p class="ht-by"><b>${esc(whoName(q.who,q))}</b> ${esc(actLabel(q.act))}${q.moment?", "+esc(q.moment):""}</p>
    <p class="ht-l lv${st.lv}" aria-live="off">${words}</p>
    ${st.done?`<div class="gfb" role="status"><p><b>${st.done==="yes"?(htOf(id)&&htOf(id).n>1?"Still there.":"You have it by heart."):"Nearly. Have another go with less snow."}</b> ${st.done==="yes"?`It will come back in ${HT_GAP[Math.min(htOf(id).n,4)]===1?"a day":HT_GAP[Math.min(htOf(id).n,4)]+" days"}, half covered. ${rich((q.ex&&q.ex.says)||"")}`:""}</p><div class="row">${lensBtn(id)}${keepBtn(id)}</div></div>
     <div class="row">${st.done==="yes"?`<button type="button" class="btn pri" data-act="htGo" data-k="${htNext(id)}">Learn another</button>`:`<button type="button" class="btn pri" data-act="htLv" data-k="2">Try again</button>`}${goBtn("games","All games")}</div>`
    :`<p class="ht-say">${say}</p><div class="row">${full?`<button type="button" class="btn pri" data-act="htEnd" data-k="yes">I had every word</button><button type="button" class="btn" data-act="htEnd" data-k="no">Not yet</button>`:`<button type="button" class="btn pri" data-act="htLv" data-k="${st.lv+1}">I have said it. Let it snow</button>`}${st.lv?`<button type="button" class="btn" data-act="htLv" data-k="${st.lv-1}">Clear some snow</button>`:""}</div>
     <p class="ht-st" role="img" aria-label="Time ${st.lv+1} of 5">${HT_LV.map((_,i)=>`<i class="${i<=st.lv?"on":""}"></i>`).join("")}</p>`}</div></div></section>
  ${fold(`Choose a line${known.length?` (${known.length} known)`:""}`,`<div class="ht-pk">${ACTL.filter(x=>actNo(x.n)>0&&frAllowed(x.n)).map(x=>{const l=L.filter(q=>+q.act===actNo(x.n));return l.length?`<div><h3 class="lh">${esc(actLabel(x.n))}</h3><ul>${l.map(q=>`<li><button type="button" class="ht-c" data-act="htGo" data-k="${q.id}" aria-pressed="${q.id===id}">${htOf(q.id)?`<b title="${htDue(q.id)?"Ready to say again":"Known by heart"}">${htDue(q.id)?"Again":"Known"}</b> `:""}${esc(q.text)}</button></li>`).join("")}</ul></div>`:""}).join("")}</div>`)}`};
const htDraw=()=>{const y=scrollY;rerender();scrollTo(0,y)};
ACT.htPeek=b=>{const st=GS.heart;if(!st)return;const i=b.dataset.i;st.peek[i]=!st.peek[i];b.classList.toggle("up",st.peek[i]);b.setAttribute("aria-label",st.peek[i]?b.textContent:"A covered word. Tap to brush the snow off.");if(st.peek[i])st.looks++};
ACT.htLv=b=>{const st=GS.heart;if(!st)return;st.lv=Math.max(0,Math.min(4,+b.dataset.k));st.peek={};st.done="";htDraw();const n=$('.ht [data-act="htLv"],.ht [data-act="htEnd"]');if(n)n.focus({preventScroll:true})};
ACT.htEnd=b=>{const st=GS.heart;if(!st)return;const ok=b.dataset.k==="yes",h=htOf(st.id);st.done=b.dataset.k;
  if(ok)nbSet("heart."+st.id,{n:Math.min(9,(h?h.n:0)+1),d:dayIndex()});else if(h)nbSet("heart."+st.id,{n:0,d:dayIndex()});
  if(ITEMS["who."+st.id])mark("who."+st.id,ok);bump("heart");save();if(ok)toastQ("right");htDraw()};
ACT.htGo=b=>{GS.heart=null;const k="games.heart."+b.dataset.k;if(ROUTE.key===k)rerender();else go(k);window.scrollTo(0,0)};
gameCards.push(["heart","Learn it by heart","Say a line while the snow slowly covers it.",()=>htAll().length>0,()=>{const l=Object.keys(nb("heart")||{}),d=l.filter(htDue).length;return d?d+" to say again":l.length?l.length+" known":""}]);
{const g=GAME_GROUPS.find(x=>x[0]==="remember");if(g)g[3].splice(1,0,"heart")}
