/* ================= THE TWELVE STROKES =================
   games.strokes: twelve questions for the twelve strokes of midnight, each harder than the last (STROKES, content/strokes.js). Right, and the bell strikes and a lamp is lit; wrong, and the page
   says why, the clock goes back an hour and a different question comes. Three helps, once each. For one pupil or a class. Kept in U.notes.strokes: {best, all}, the highest hour and how many times all twelve. */
const SK=typeof STROKES!=="undefined"?STROKES:[],SK_N=["one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
/* every stave comes into it, so it waits until a first reading is finished */
const skOpen=()=>SK.length>0&&(!S.first||frAllRead());
const skDeal=(st,h)=>{const L=SK[h-1],u=st.used[h]||(st.used[h]=[]);if(u.length>=L.length)u.length=0;const i=shuffle(L.map((x,j)=>j).filter(j=>!u.includes(j)))[0];u.push(i);Object.assign(st,{h,q:i,o:shuffle([1,2,3,4]),pick:0,cut:[],clue:false})};
const skS=()=>gstate("strokes",()=>{const st={used:{},lit:0,from:0,n:0,miss:[],help:{}};skDeal(st,1);return st});
const skLine=t=>/^“/.test(t)&&/”$/.test(t)&&(t.match(/“/g)||[]).length>1||/^“[^”]*”/.test(t)?esc(t):`“${esc(t)}”`;
const skPic=(st,m)=>`<div class="sk-pic">${ART.belltower?ART.belltower(st.lit,{mood:m,a:st.from,b:st.lit}):""}</div>`;
const skBest=()=>Object.assign({best:0,all:0},isObj(nb("strokes"))?nb("strokes"):{});
function skEnd(st){const all=st.lit===12,M=st.miss;return `<h3 class="h3" id="sk-h" tabindex="-1">${all?"Midnight. All twelve.":`You heard it strike ${SK_N[st.lit-1]||"nothing yet"}.`}</h3>
  <p>${all?(M.length?`It took you ${st.n} questions. The first Spirit is due at one.`:"Twelve questions, and not one of them wrong. The first Spirit is due at one."):"The lamps you lit show how far you climbed. The questions change every time."}</p>
  ${M.length?`<details class="fold" open><summary>The ones to look at again (${M.length})</summary><ul class="fold-body sk-m">${M.map(([h,i])=>{const x=SK[h-1][i];return `<li>${esc(x[0])}${x[8]?` <i>${skLine(x[5])}</i>`:""} <b>${esc(x[1])}.</b> ${esc(x[7])}</li>`}).join("")}</ul></details>`:""}
  <div class="row"><button type="button" class="btn pri" data-act="skNew">Start again at one</button></div>`}
VIEW_GAMES.strokes=()=>{const T="The twelve strokes",lede="A question for every stroke of midnight, each harder than the last. Can you light all twelve lamps?";
  if(!skOpen())return gameHead(T,"")+empty("Finish the novella first","The questions come from all five staves.");
  const st=skS();if(st.end)return `${gameHead(T,lede)}<section class="sk">${skPic(st,st.lit===12?"end":"ask")}<div class="sk-b">${skEnd(st)}</div></section>`;
  const x=SK[st.h-1][st.q],p=st.pick,ok=p===1,H=st.help;
  return `${gameHead(T,lede)}<section class="sk">${skPic(st,!p?"ask":ok?"right":"wrong")}<div class="sk-b">
   <p class="count">For the stroke of ${SK_N[st.h-1]}</p><h3 class="sk-q" id="sk-h" tabindex="-1">${esc(x[0])}</h3>${x[8]?`<p class="sk-l">${skLine(x[5])}</p>`:""}
   <div class="choices sk-o" role="group" aria-label="Choose an answer">${st.o.map(i=>{const out=st.cut.includes(i);return `<button type="button" class="opt${p&&i===1?" right":p===i?" wrong":""}${out?" out":""}" data-act="skPick" data-i="${i}"${p||out?" disabled":""}>${esc(x[i])}</button>`}).join("")}</div>
   ${p?`<div class="gfb" role="status"><b>${ok?`${st.h===12?"Twelve!":"Yes."}`:`It is: ${esc(x[1])}.`}</b> ${x[8]?"":skLine(x[5])+" "}${esc(x[7])}</div><div class="row"><button type="button" class="btn pri" data-act="skNext" data-next>${ok?(st.h===12?"Hear the last stroke":"Climb to "+SK_N[st.h]):st.h>1?"Go back to "+SK_N[st.h-2]:"Try another"}</button></div>`
   :`${st.clue?`<p class="sk-c">${typeof faceArt==="function"?`<span aria-hidden="true">${faceArt("fred")}</span>`:""}‘${esc(x[6])}’</p>`:""}<div class="sk-hp" role="group" aria-label="Help, once each"><button type="button" class="btn sm" data-act="skHelp" data-k="cut"${H.cut?" disabled":""}>Snuff out two</button><button type="button" class="btn sm" data-act="skHelp" data-k="clue"${H.clue?" disabled":""}>Ask Fred</button><button type="button" class="btn sm" data-act="skHelp" data-k="swap"${H.swap?" disabled":""}>Another question</button>${st.lit?`<button type="button" class="link" data-act="skStop">Stop here</button>`:""}</div>`}</div></section>`};
const skGo=top=>{const y=scrollY;rerender();scrollTo(0,y);const h=$("#sk-h");if(top&&h){h.focus({preventScroll:true});const r=h.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight-80)h.scrollIntoView({block:"start",behavior:"auto"})}};
const skKeep=(n,all)=>{const b=skBest();nbSet("strokes",{best:Math.max(b.best,n),all:b.all+(all?1:0)});save()};
ACT.skPick=b=>{const st=skS(),i=+b.dataset.i;if(st.pick)return;st.pick=i;st.n++;st.from=st.lit;
  if(i===1){st.lit=st.h;skKeep(st.h,st.h===12);for(let k=0;k<Math.min(st.h,3);k++)tone(196,k*.9,1.5,.13,"triangle")}else{st.miss.push([st.h,st.q]);st.lit=Math.max(0,st.h-2)}
  skGo();const n=$('#main [data-act="skNext"]');if(n)n.focus({preventScroll:true})};
ACT.skNext=()=>{const st=skS(),ok=st.pick===1;st.from=st.lit;if(ok&&st.h===12){st.end=true;bump("strokes")}else skDeal(st,ok?st.h+1:Math.max(1,st.h-1));skGo(true)};
ACT.skHelp=b=>{const st=skS(),k=b.dataset.k;if(st.help[k]||st.pick)return;st.help[k]=true;st.from=st.lit;if(k==="cut")st.cut=shuffle([2,3,4]).slice(0,2);else if(k==="clue")st.clue=true;else skDeal(st,st.h);skGo(k==="swap");if(k!=="swap"){const o=$("#main .sk-o .opt:not([disabled])");if(o)o.focus({preventScroll:true})}};
ACT.skStop=()=>{const st=skS();st.end=true;st.from=st.lit;bump("strokes");skGo(true)};
ACT.skNew=()=>{GS.strokes=null;rerender();scrollTo(0,0)};
gameCards.push(["strokes","The twelve strokes","Twelve questions, each harder than the last. Every right answer strikes the hour.",skOpen,()=>{const b=skBest();return b.all?`All twelve${b.all>1?`, ${b.all} times`:""}`:b.best?"Reached "+SK_N[b.best-1]:""}]);
{const g=GAME_GROUPS.find(g=>g[0]==="party");if(g)g[3].unshift("strokes")}
