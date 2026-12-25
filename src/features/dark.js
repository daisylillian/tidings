/* ================= SLIDES IN THE DARK =================
   games.dark: free recall. Choose a stave, write anything you remember, and each moment you mention lights its slide as you type. Then a nudge for the ones still dark,
   and at the end every slide with its sentence. A line from the bank that is nearly right is noticed too. Words are matched against DARK (src/content/dark.js); the page
   says that it looks for words and cannot read. Only the count is kept, in U.notes.dark {stave: [lit, of, day]}. The class board is What can you remember? */
const SD=typeof DARK!=="undefined"?DARK:{};
const sdNorm=t=>" "+String(t||"").toLowerCase().replace(/[’‘']/g,"").replace(/[^a-z0-9]+/g," ").trim()+" ";
/* one slip of the pen is forgiven in a word of six letters or more: marly, cratchets, buisness */
const sdNear=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const p=a.slice(i),q=b.slice(i);return p.slice(1)===q.slice(1)||p.slice(1)===q||p===q.slice(1)||(p[0]===q[1]&&p[1]===q[0]&&p.slice(2)===q.slice(2))};
const sdOne=(txt,x)=>txt.includes(" "+x)||(x.length>5&&!x.includes(" ")&&txt.split(" ").some(t=>t[0]===x[0]&&[x.length-1,x.length,x.length+1].some(n=>n<=t.length&&sdNear(t.slice(0,n),x))));
const sdHas=(txt,w)=>w.split("+").every(x=>sdOne(txt,x));
const sdParts=n=>arr((PRT[n]||{}).parts).map((p,i)=>({ref:n+"."+(i+1),t:p.t,d:SD[n+"."+(i+1)]})).filter(x=>x.d);
const sdLit=(n,t)=>{const x=sdNorm(t);return sdParts(n).filter(p=>p.d.w.some(w=>sdHas(x,w))).map(p=>p.ref)};
/* lines of the stave that turn up in what was written: four words or more, in order, and most of the line */
const sdLines=(n,t)=>{const x=sdNorm(t);return QB.filter(q=>{if(actNo(q.act)!==n)return false;const w=sdNorm(q.text).trim().split(" ");if(w.length<3)return x.includes(" "+w.join(" ")+" ");const need=Math.max(3,Math.ceil(w.length*.6));for(let i=0;i+need<=w.length;i++)if(x.includes(" "+w.slice(i,i+need).join(" ")+" "))return true;return false})};
const sdStaves=()=>[1,2,3,4,5].filter(n=>frAllowed(n)&&sdParts(n).length);
const sdS=()=>GS.dark||(GS.dark={n:0,t:"",stage:0,at:null,seen:[]});
const sdWall=(n,on,done,cls)=>`<ol class="sd-wall ${cls||""}" data-n="${sdParts(n).length}">${sdParts(n).map(p=>{const l=on.includes(p.ref),[a,b]=p.ref.split(".");return `<li data-ref="${p.ref}" class="${l?"lit":""}${done&&!l?" shown":""}"><span class="sd-s" aria-hidden="true">${slideArt(a,b)}</span><b>${l||done?esc(p.t):"?"}</b></li>`}).join("")}</ol>`;
const sdSay=(n,on)=>{const N=sdParts(n).length;return on.length===N?`<b>All ${N} slides are lit.</b>`:`<b>${on.length} of ${N}</b> slides lit.`};
function sdEnd(st){const P=sdParts(st.n),on=sdLit(st.n,st.t),L=sdLines(st.n,st.t),miss=P.filter(p=>!on.includes(p.ref)),old=st.was;
  return `<section class="panel flat"><p class="gfb" role="status"><b>You lit ${on.length} of ${P.length}.</b> ${st.own!=null&&st.own<on.length?`${st.own||"None"} of them came before you asked for a nudge. `:""}${old?(on.length>old[0]?`Last time it was ${old[0]}.`:on.length<old[0]?`Last time it was ${old[0]}. Try again in a few days.`:"The same as last time."):"Try the same stave again in a few days, without looking, and see if more of them light."}</p>
   ${sdWall(st.n,on,true,"end")}
   ${L.length?`<h3 class="lh">Lines you remembered</h3><p class="sd-l">${L.map(q=>qchip(q.id)).join(" ")}</p>`:""}
   ${miss.length?`<h3 class="lh">Still dark</h3><ul class="sd-m">${miss.map(p=>{const [a,b]=p.ref.split(".");return `<li><p><b>${esc(p.t)}.</b> ${rich(((typeof READING!=="undefined"&&READING[p.ref])||{}).sum||"")}</p>${goBtn("read."+a+".p"+b,"Read it","sm")}</li>`}).join("")}</ul>`:""}
   <div class="fd-n" data-d="2"><h3 class="lh">Now join two of them</h3><p>Choose two slides, from this stave or another. Say how one leads to the other, or how they are opposites. That is the beginning of a paragraph.</p></div>
   <div class="row"><button type="button" class="btn pri" data-act="sdPick" data-n="0">Another stave</button><button type="button" class="btn" data-act="sdPick" data-n="${st.n}">This stave again</button></div></section>`}
VIEW_GAMES.dark=()=>{const st=sdS(),T="Slides in the dark",S5=sdStaves();if(!S5.length)return gameHead(T,"")+empty("Read a stave first");
  const past=n=>{const r=(nb("dark")||{})[n];return r?`Last time: ${r[0]} of ${r[1]}`:`${sdParts(n).length} slides`};
  if(!st.n)return `${gameHead(T,"The room is dark and the slides are waiting. Write what you remember, and each moment lights up.")}<div class="sd-p" role="group" aria-label="Choose a stave">${S5.map(n=>`<button type="button" class="sd-c" data-act="sdPick" data-n="${n}"><span class="sd-f" aria-hidden="true">${sdParts(n).slice(0,3).map(p=>slideArt(...p.ref.split("."))).join("")}</span><b>${esc(actLabel(n))}</b><span>${past(n)}</span></button>`).join("")}</div>`;
  if(st.stage===2)return gameHead(T+": "+actLabel(st.n),"")+sdEnd(st)+nextStep([["The story in two minutes","The whole stave again, a sentence to each slide.",`data-go="recap.${st.n}"`],["Review today","Questions due, then something new.",`data-go="games.review"`]]);
  const on=sdLit(st.n,st.t),dark=sdParts(st.n).filter(p=>!on.includes(p.ref)),nud=st.stage===1&&dark.length?dark.find(p=>p.ref===st.at)||dark[0]:null;
  return `${gameHead(T+": "+actLabel(st.n),"Names, events, objects, lines: anything you can remember. Spelling does not matter much, and nobody marks it.")}
  <section class="panel flat sd">${sdWall(st.n,on)}<p class="sd-n" id="sd-n" role="status">${sdSay(st.n,on)}</p>
   <label class="sr" for="sd-t">What you remember about ${esc(actLabel(st.n))}</label><textarea id="sd-t" class="inp sd-t" rows="5" data-in="sdT" autocomplete="off" placeholder="Start anywhere. One word is enough to begin.">${esc(st.t)}</textarea>
   <div id="sd-h">${sdHint(st,nud)}</div>
   <p class="note">The slides look for words and cannot read a sentence, so a slide can light by accident, or miss something good.</p></section>`};
function sdHint(st,p){if(st.stage===1&&p){const more=sdParts(st.n).filter(q=>!sdLit(st.n,st.t).includes(q.ref)).length>1;return `<div class="sd-hint"><p><b>A nudge.</b> ${esc(p.d.ask)}</p><div class="row">${more?`<button type="button" class="btn" data-act="sdNudge" data-r="${p.ref}">A different one</button>`:""}<button type="button" class="btn pri" data-act="sdDone">Turn the lamps up</button></div></div>`}
  return `<div class="row">${sdLit(st.n,st.t).length<sdParts(st.n).length?`<button type="button" class="btn" data-act="sdNudge">I am stuck: nudge me</button>`:""}<button type="button" class="btn pri" data-act="sdDone">Turn the lamps up</button></div>`}
/* light the slides in place, so that the box keeps its cursor */
function sdPaint(root,n,t){const on=sdLit(n,t),$w=$(root);if(!$w)return on;$$("li",$w).forEach(li=>{const l=on.includes(li.dataset.ref);if(l===li.classList.contains("lit"))return;li.classList.toggle("lit",l);if(l)li.classList.add("new");$("b",li).textContent=l?(sdParts(n).find(p=>p.ref===li.dataset.ref)||{}).t:"?"});return on}
IN.sdT=t=>{const st=sdS(),a=sdLit(st.n,st.t).length;st.t=t.value;const on=sdPaint("#main .sd-wall",st.n,st.t);if(on.length===a)return;$("#sd-n").innerHTML=sdSay(st.n,on);
  const dark=sdParts(st.n).filter(p=>!on.includes(p.ref));if(st.stage===1&&(!dark.length||on.includes(st.at)))st.stage=0;$("#sd-h").innerHTML=sdHint(st,st.stage===1?dark.find(p=>p.ref===st.at):null)};
ACT.sdPick=b=>{GS.dark=null;const st=sdS();st.n=+b.dataset.n;st.was=(nb("dark")||{})[st.n];rerender();scrollTo(0,0);const e=$("#sd-t");if(e)e.focus({preventScroll:true})};
ACT.sdNudge=b=>{const st=sdS(),dark=sdParts(st.n).filter(p=>!sdLit(st.n,st.t).includes(p.ref));if(!dark.length)return;if(st.own==null)st.own=sdLit(st.n,st.t).length;const i=dark.findIndex(p=>p.ref===b.dataset.r);st.stage=1;const p=dark[(i+1)%dark.length];st.at=p.ref;$("#sd-h").innerHTML=sdHint(st,p);const e=$("#sd-t");if(e)e.focus({preventScroll:true})};
ACT.sdDone=()=>{const st=sdS();st.stage=2;const on=sdLit(st.n,st.t);nbSet("dark",Object.assign({},nb("dark")||{},{[st.n]:[on.length,sdParts(st.n).length,new Date().toISOString().slice(0,10)]}));bump("dark");save();rerender();scrollTo(0,0)};
gameCards.push(["dark","Slides in the dark","Write what you remember about a stave. Each moment lights its slide.",()=>sdStaves().length>0,()=>{const d=nb("dark")||{},k=Object.keys(d);return k.length?k.length+" tried":""}]);
{const g=GAME_GROUPS.find(g=>g[0]==="remember");if(g)g[3].splice(1,0,"dark")}
/* the class board: they call out, the teacher types a word, and the slides light on the wall */
function sdBoard(){const S5=sdStaves();if(!S5.length)return empty("No staves yet");const D=V.clsSd&&S5.includes(V.clsSd.n)?V.clsSd:(V.clsSd={n:S5[0],t:""}),on=sdLit(D.n,D.t);
  return `<div class="row"><span class="seg" role="group" aria-label="Stave">${segBtns("sdBdN",String(D.n),S5.map(n=>[String(n),actLabel(n)]))}</span></div>${sdWall(D.n,on,D.up,"big")}<p class="sd-n" id="sd-bn" role="status">${sdSay(D.n,on)}</p>
   <label class="sr" for="sd-bt">What the class remembers</label><input id="sd-bt" class="inp sd-bt" data-in="sdBt" autocomplete="off" placeholder="Books shut. Call something out, and type it here." value="${esc(D.t)}"><p class="row"><button type="button" class="btn" data-act="sdUp">${D.up?"Turn the lamps down":"Turn the lamps up"}</button><button type="button" class="btn" data-act="sdClr">Start again</button></p>`}
IN.sdBt=t=>{const D=V.clsSd;D.t=t.value;$("#sd-bn").innerHTML=sdSay(D.n,sdPaint("#board .sd-wall",D.n,D.t))};
ACT.sdBdN=b=>{V.clsSd={n:+b.dataset.v,t:""};bdRedraw()};ACT.sdUp=()=>{V.clsSd.up=!V.clsSd.up;bdRedraw()};ACT.sdClr=()=>{V.clsSd={n:V.clsSd.n,t:""};bdRedraw("sd-bt")};
BOARDS.splice(1,0,["dark","What can you remember?"]);CLS_GROUPS[0][1].splice(1,0,"dark");
{const _b=boardBody;boardBody=k=>k==="dark"?sdBoard():_b(k)}
