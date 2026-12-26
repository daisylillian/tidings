/* ================= OTHER VOICES =================
   games.eyes   Another pair of eyes: a moment told by somebody else in the room. Tap what has been made up; the novella backs up the rest.
   #critics     What readers have said: real views from 1844 to 1940, a line for each side, and which side the pupil takes.
   Content: EYES and CRITICS (src/content/voices.js). Kept in U.notes.eyes (what the pupil wrote), U.notes.critics (sides taken) and
   U.notes.critics_say, which saved work covers. */
const EYL=typeof EYES!=="undefined"?EYES:[],CRIT=typeof CRITICS!=="undefined"?CRITICS:[];
const eyOk=x=>frAllowed(x.m[0]);
VIEW_GAMES.eyes=()=>{const L=EYL.filter(eyOk);if(!L.length)return `${gameHead("Another pair of eyes","")}${empty("Read a stave first")}`;
  const st=GS.eyes&&L[GS.eyes.i]?GS.eyes:(GS.eyes={i:0,pick:[],done:false}),x=L[st.i],made=x.s.map((s,k)=>s.made?k:-1).filter(k=>k>=0),hit=st.pick.filter(k=>made.includes(k)).length,slip=st.pick.length-hit;
  const face=x.who?faceArt(x.who):"";
  const row=(s,k)=>{const on=st.pick.includes(k);return `<li class="${st.done?(s.made?"made":"true"):""}${on?" on":""}"><button type="button" class="ey-s" id="ey-${k}" data-act="eyTap" data-k="${k}" aria-pressed="${on}"${st.done?" disabled":""}>${esc(s.t)}</button>${st.done?`<p class="ey-w">${s.made?`<b>Made up${on?", and you caught it":""}.</b> ${rich(s.made)}`:`<b>In the novella${on?", after all":""}:</b> “${esc(s.p)}”`}</p>`:""}</li>`};
  return `${gameHead("Another pair of eyes","The narrator chooses what we see. Here is the same moment told by somebody else in the room. Some of it is made up: tap the sentences that Dickens never gives us.")}
  <div class="qfc">${qfcRow("Who",L.map((y,k)=>[String(k),y.name]),String(st.i),"eyGo")}</div>
  <section class="panel flat">${gtable(gtSlide(x.m,true,esc(lpAt(x.m)),true),`<div class="ey-h">${face?`<span class="ey-f" aria-hidden="true">${face}</span>`:""}<p><b>${esc(x.name)}</b><span>${esc(x.at)}</span></p></div>
   <ul class="ey-l">${x.s.map(row).join("")}</ul>
   ${st.done?`<div class="gfb" role="status"><p><b>You caught ${hit} of ${made.length}.</b> ${slip?`${slip===1?"One sentence":slip+" sentences"} you doubted can be proved. `:""}In an essay, a guess has to be written as a guess: “perhaps”, “we are left to imagine”.</p></div>`:`<div class="row"><button type="button" class="btn pri" data-act="eyCheck"${st.pick.length?"":" disabled"}>Check</button><span class="note">There is more than one.</span></div>`}`)}
   ${st.done?`<div class="fd-n" data-d="2"><h3 class="lh">Something to argue about</h3><p>${rich(x.ask)}</p></div><div class="fd-n"><h3 class="lh">Now you</h3><p>Tell the same moment through somebody else: ${esc(x.own.replace(/^(The|Old|An?) /,m=>m.toLowerCase()))}. Use one thing that the novella tells us and one that you have had to imagine.</p>${ta("notes.eyes.s"+x.m.replace(".","_"),"I was there when …",4,"The moment told by somebody else")}</div>
   <div class="row">${st.i<L.length-1?`<button type="button" class="btn pri" data-act="eyGo" data-k="${st.i+1}" data-next>Next pair of eyes</button>`:`<button type="button" class="btn pri" data-act="eyGo" data-k="0">Start again</button>`}${goBtn("read."+x.m.split(".")[0]+".p"+x.m.split(".")[1],"Read this moment")}</div>`:""}</section>`};
ACT.eyTap=b=>{const st=GS.eyes,k=+b.dataset.k;if(!st||st.done)return;st.pick=st.pick.includes(k)?st.pick.filter(x=>x!==k):st.pick.concat(k);rerender();const e=document.getElementById("ey-"+k);if(e)e.focus({preventScroll:true})};
ACT.eyCheck=()=>{GS.eyes.done=true;bump("eyes");save();rerender()};
ACT.eyGo=b=>{GS.eyes={i:+b.dataset.k,pick:[],done:false};rerender();scrollTo(0,0)};
gameCards.push(["eyes","Another pair of eyes","The same moment, told by somebody else in the room. What has been made up?",()=>EYL.some(eyOk),()=>""]);

/* ---------- games.untangle: every long sentence in one place (the reader shows them one moment at a time) ---------- */
const UTP=UNT.map(u=>{const s=utPlain(u.q);for(const t of TXT){const i=t.p.findIndex(p=>p.includes(s));if(i>=0){return {u,n:t.n,i,k:partRanges(t.n).findLastIndex(([a])=>a<=i)+1}}}return null}).filter(Boolean).sort((a,b)=>a.n-b.n||a.i-b.i);
const utAll=()=>UTP.filter(x=>frAllowed(x.n));
VIEW_GAMES.untangle=()=>{const A=utAll();if(!A.length)return `${gameHead("Untangle a sentence","")}${empty("Read a stave first")}`;const s=utS("all"),x=A[s.i%A.length],by=[...new Set(A.map(y=>y.n))];
  return `${gameHead("Untangle a sentence","Dickens writes long sentences. Find who does what, and even the longest one becomes clear.")}
  <div class="qfc">${qfcRow("Stave",by.map(n=>[String(n),String(n)]),String(x.n),"utStave")}</div>
  <section class="panel flat rd-ut-pg">${gtable(gtSlide(x.n+"."+x.k,true,esc(lpAt(x.n+"."+x.k)),true),`<div class="rd-ut" data-ut="all"><div class="rd-ut-in">${utInner("all",A.map(y=>y.u))}</div></div>`)}</section>`};
ACT.utStave=b=>{const i=utAll().findIndex(x=>x.n===+b.dataset.k);if(i<0)return;Object.assign(utS("all"),{i,step:0,miss:"",shown:false,txt:""});rerender()};
/* on this page the picture changes with the sentence, so Another sentence draws the whole page again */
{const _n=ACT.utNext;ACT.utNext=b=>{_n(b);if(b.closest(".rd-ut-pg"))rerender()}}
gameCards.push(["untangle","Untangle a sentence","The longest sentences in the novella, one at a time. Who does what?",()=>utAll().length>0,()=>""]);

/* ---------- What readers have said ---------- */
const CR_SIDES=[["yes","I agree"],["part","Partly"],["no","I disagree"]];
/* a cutting: the paper it came from and the year, drawn as a folded sheet */
const crCut=c=>`<svg class="st cr-cut" viewBox="0 0 120 150" aria-hidden="true" focusable="false"><path d="M8 10L108 4L114 140L14 146Z" style="fill:#fbf6e6;stroke:var(--ink-line,#1c2a26);stroke-width:1.5"/><path d="M18 40L106 35M19 45L106 40" style="stroke:#1c2a26;stroke-width:1.2"/><text x="61" y="28" text-anchor="middle" transform="rotate(-3.4 61 28)" style="font:600 ${c.year.length>4?14:22}px var(--f-poster);fill:#a3242c">${esc(c.year)}</text>${Array.from({length:14},(_,i)=>`<path d="M${20+i*.32} ${54+i*6}L${(i%5===4?48:58)+i*.32} ${51.7+i*6}M${66+i*.32} ${51.3+i*6}L${(i%6===3?92:104)+i*.32} ${49+i*6}" style="stroke:#6b6a60;stroke-width:1.5;opacity:.65"/>`).join("")}</svg>`;
VIEWS.critics=()=>{if(!CRIT.length)return `${head("Themes","What readers have said","")}${empty("Nothing here yet")}`;
  const took=nb("critics")||{},n=CRIT.filter(c=>took[c.id]).length;
  const side=(l,o)=>`<div class="cr-side"><h4 class="lh">${l}</h4><p class="cr-ln">“${esc(o.q)}”</p><p>${rich(o.t)}</p></div>`;
  return `${head("Themes","What readers have said","People have been arguing about this book since the winter it came out. Read each view, weigh a line on each side, and say what you think.")}
  <p class="advice-label"><span class="badge lab-note">Not needed for the exam</span> AQA does not ask you to quote critics. Use them to test your own opinion.</p>
  <ol class="cr-l">${CRIT.map(c=>{const t=took[c.id];return `<li class="crw" id="cr-${c.id}">${crCut(c)}<div class="cr-b"><h3 class="h3">${esc(c.name)}</h3><p class="cr-m">${esc(c.what)}. ${esc(c.where)}, ${esc(c.year)}.</p><blockquote class="cr-q">‘${esc(c.said)}’</blockquote><p><b>In other words:</b> ${rich(c.plain)}</p>
    <div class="cr-two">${side("A line on this side",c.on)}${side("A line that argues back",c.against)}</div>
    <div class="row"><span class="seg" role="group" aria-label="What you think of ${esc(c.name)}’s view">${CR_SIDES.map(([k,l])=>`<button type="button" id="cr-${c.id}-${k}" data-act="crTake" data-c="${c.id}" data-k="${k}" aria-pressed="${t===k}">${l}</button>`).join("")}</span></div>
    ${t?`<div class="crw-n"><p class="note"><b>A sentence that weighs it:</b> ${rich(c.use)}</p>${ta("notes.critics_say."+c.id,t==="yes"?"This is right, because …":t==="no"?"This misses …":"This is true of …, but …",2,"What you think, with a line to prove it")}</div>`:""}</div></li>`}).join("")}</ol>
  ${n===CRIT.length?`<p class="cr-end"><b>You have answered all ${n}.</b> The view you found hardest to answer will probably make your best paragraph.</p>`:""}
  ${nextStep([["Rival readings","Two readings of one question, with lines to sort.",`data-go="ideas..rivals"`],["Whole essays","See an argument carried all the way through.",`data-go="essays"`]])}`};
ACT.crTake=b=>{const c=b.dataset.c,k=b.dataset.k;nbSet("critics."+c,(nb("critics")||{})[c]===k?"":k);save();const y=scrollY;rerender();scrollTo(0,y);const e=document.getElementById("cr-"+c+"-"+k);if(e)e.focus({preventScroll:true})};
/* a way in from Themes, above the debates */
{const _i=VIEWS.ideas;VIEWS.ideas=(a,b)=>{const h=_i(a,b),i=h.lastIndexOf('<section class="nextstep">');if(!CRIT.length||i<0)return h;
  return h.slice(0,i)+`<section class="cr-way"><button type="button" class="cr-go" data-go="critics">${crCut(CRIT[0])}<span><b>What readers have said</b><span>Five real opinions of this book, from 1844 to 1940. Take a side.</span></span></button></section>`+h.slice(i)}}
