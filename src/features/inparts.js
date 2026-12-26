/* ================= READ IT IN PARTS =================
   #parts.<scene>   a scene of the novella as a script for a class: who speaks now, their words, and who is next. PLAYSCRIPT (parts-script.js) says who speaks in
   each paragraph; every word on the page is cut from TEXT here. A short “said Scrooge” stays in the speaker's line, slanted, and is not read out; anything longer is the narrator's.
   My part hides one person's lines until they are tapped. V.ip holds the place for the visit; nothing is saved. */
const IPL=typeof PLAYSCRIPT!=="undefined"?PLAYSCRIPT:[];
const ipFor=ref=>IPL.find(x=>x.m===ref&&frAllowed(+ref[0]));
const ipName=(x,c)=>c==="N"?"Narrator":x.cast[c][0],ipFace=(x,c)=>c==="N"?personArt("narrator"):x.cast[c][1]?faceArt(x.cast[c][1]):`<b class="ip-in">${esc(x.cast[c][0].replace(/^Mrs? /,"")[0])}</b>`;
/* a scene as lines: {c: who, h: [[spoken?, text] …], n: paragraph} */
const ipLines=x=>{if(x._l)return x._l;const T=TXT.find(t=>+t.n===+x.m[0]).p,L=[];let w=0;
  for(let n=x.from;n<=x.to;n++){const p=T[n-1],own=(x.own||{})[n]||[];let q=0;const bits=p.split(/(“[^”]*”?)/).filter(s=>s.trim()).map(s=>[s[0]==="“"&&!own.includes(q++),s.trim()]);
    const c=bits.some(b=>/^“/.test(b[1]))?x.who[w++]:"-";if(!c||c==="-"){L.push({c:"N",n,h:[[true,p]]});continue}
    let run=[];const flush=()=>{if(run.length){L.push({c,n,h:run});run=[]}};
    bits.forEach((b,i)=>{const len=b[1].split(/\s+/).length;if(b[0]||len<=12)run.push(b);else{flush();L.push({c:"N",n,h:[[true,b[1]]]})}});
    if(run.length&&!run.some(b=>b[0])&&L.length)L.push({c:"N",n,h:run.map(b=>[true,b[1]])});else flush()}
  x._w=w;return x._l=L};
const ipSay=l=>l.h.map(([s,t])=>s?`<span>${esc(t)}</span>`:`<i>${esc(t)}</i>`).join(" ");
const ipSt=x=>V.ip&&V.ip.k===x.id?V.ip:(V.ip={k:x.id,i:0,me:"",seen:false});
function ipStage(x){const L=ipLines(x),st=ipSt(x),l=L[st.i],nx=L[st.i+1],mine=st.me===l.c&&!st.seen;
  return `<ul class="ip-who">${Object.keys(x.cast).concat("N").map(c=>`<li class="${c===l.c?"on":nx&&c===nx.c?"nxt":""}"${c===l.c?` aria-current="true"`:""}><span class="ip-f" aria-hidden="true">${ipFace(x,c)}</span><span>${esc(ipName(x,c))}</span></li>`).join("")}</ul>
   <div class="ip-line${st.me===l.c?" mine":""}${l.h.map(b=>b[1]).join(" ").length>420?" long":""}" id="ip-line" tabindex="-1" aria-live="polite">${mine?`<button type="button" class="ip-hid" data-act="ipShow">Say it from memory, then tap to check</button>`:`<p>${ipSay(l)}</p>`}</div>
   <p class="ip-nx">${nx?`Next: <b>${esc(ipName(x,nx.c))}</b>`:"That is the end of the scene."}</p>
   <div class="row ip-b no-print"><button type="button" class="btn" data-act="ipStep" data-n="-1"${st.i?"":" disabled"}>Back</button><button type="button" class="btn pri" data-act="ipStep" data-n="1">${nx?"Next line":"From the top"}</button><span class="ip-c">${st.i+1} of ${L.length}</span></div>`}
VIEWS.parts=a=>{const A=IPL.filter(x=>frAllowed(+x.m[0]));if(!A.length)return `${head("Classroom","Read it in parts","")}${empty("Read a stave first")}`;
  const x=A.find(y=>y.id===a)||A[0],L=ipLines(x),st=ipSt(x),who=Object.keys(x.cast).concat("N"),cnt=c=>L.filter(l=>l.c===c).length,[s,k]=x.m.split(".");
  return `${head("Classroom","Read it in parts","One reader for each person, and somebody for the narrator. The words are all from the novella. Words in slanted type are not read out.")}
  <div class="qfc no-print">${qfcRow("Scene",A.map(y=>[y.id,y.t]),x.id,"ipGo")}</div>
  <div class="ip"><div class="ip-l">${slideArt(s,k,"ip-pic")}
    <p class="ip-cast"><b>${who.length} readers:</b> ${who.map(c=>`${esc(ipName(x,c))} (${cnt(c)})`).join(", ")}. The number is how many times each one speaks.</p>
    <label class="qf-f no-print" for="ip-me"><span class="lab">My part (its lines are hidden)</span><select id="ip-me" data-ch="ipMe"><option value="">Show every line</option>${who.map(c=>`<option value="${c}"${st.me===c?" selected":""}>${esc(ipName(x,c))}</option>`).join("")}</select></label>
    <section class="ip-try"><h3 class="lh">Read it twice</h3><p>${rich(x.try[0],{plain:true})}</p><p class="note">${rich(x.try[1],{plain:true})}</p></section></div>
   <section class="ip-s" id="ip-s" aria-label="The line to read now">${ipStage(x)}</section></div>
  <details class="ip-all" data-print="parts"><summary>The whole script</summary><div class="ip-scr"><h3 class="h3">${esc(x.t)}</h3><p class="note">${esc(lpAt(x.m))}. Words in slanted type are not read out.</p>${L.map(l=>`<div class="ip-r${l.c==="N"?" nar":""}"><b>${esc(ipName(x,l.c))}</b><p>${ipSay(l)}</p></div>`).join("")}</div></details>
  <div class="row no-print"><button type="button" class="btn" data-act="printPage" data-what="parts">Print the script</button>${goBtn("read."+s+"."+x.from,"Read this scene in the novella","sm")}</div>
  ${nextStep([["A whole lesson","Fifty minutes, ready for the board.",`data-go="lesson.${s}"`],["The reading desk","One line, and three ways to say it.",`data-go="games.desk"`]])}`};
const ipDraw=()=>{const x=IPL.find(y=>y.id===(V.ip||{}).k),e=$("#ip-s");if(!x||!e)return;e.innerHTML=ipStage(x)};
ACT.ipGo=b=>go("parts."+b.dataset.k);
ACT.ipStep=b=>{const x=IPL.find(y=>y.id===V.ip.k),L=ipLines(x),d=+b.dataset.n;V.ip.i=d>0&&V.ip.i>=L.length-1?0:Math.max(0,V.ip.i+d);V.ip.seen=false;const f=document.activeElement===b;ipDraw();if(f){const n=$(`#ip-s [data-n="${d}"]`);if(n&&!n.disabled)n.focus({preventScroll:true})}
  const r=$("#ip-s").getBoundingClientRect();if(r.top<40||r.top>innerHeight*.6)$("#ip-s").scrollIntoView({block:"center",behavior:S.calm?"auto":"smooth"})};
ACT.ipShow=()=>{V.ip.seen=true;ipDraw();const e=$("#ip-line");if(e)e.focus({preventScroll:true})};
CH.ipMe=t=>{V.ip.me=t.value;V.ip.seen=false;ipDraw()};
document.addEventListener("keydown",e=>{if(ROUTE.v!=="parts"||!/^Arrow(Left|Right)$/.test(e.key)||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||(e.target.closest&&e.target.closest("input,textarea,select")))return;const b=$(`#ip-s [data-n="${e.key==="ArrowRight"?1:-1}"]`);if(b&&!b.disabled){e.preventDefault();ACT.ipStep(b)}});
{const _c=VIEWS.classroom;VIEWS.classroom=(a,b)=>_c(a,b).replace(/(<div class="ls-ws">[\s\S]*?)(<\/div><\/div><div class="row cls-tools">)/,(m,x,y)=>x+(IPL.length?goBtn("parts","Read it in parts","sm"):"")+y)}
