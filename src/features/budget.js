/* ================= FIFTEEN SHILLINGS A WEEK (games.fifteen) =================
   The Cratchits' budget, three weeks of it: an ordinary week, a week when something goes wrong, and one after Scrooge's raise. Each week
   is a ledger of steppers, then a picture of the family at their fire (ART.hearth) with what the choices meant. Content: BUDGET.
   Kept under U.notes: play.fifteen {plays}, fifteen_line. */
const BG=typeof BUDGET!=="undefined"?BUDGET:null;
const bgStart=()=>({w:0,see:false,buy:{},hist:[],ev:Math.floor(Math.random()*BG.events.length)});
const bgMoney=d=>{const s=Math.floor(d/12),p=d%12;return (s?s+"s":"")+(s&&p?" ":"")+(p||!s?p+"d":"")};
const bgRow=(r,st)=>{const e=st.w===1?BG.events[st.ev]:{};return Object.assign({},r,{p:(e.p||{})[r.id]||r.p,need:(e.need||{})[r.id]||r.need,ev:!!((e.p||{})[r.id]||(e.need||{})[r.id])})};
const bgRows=st=>BG.rows.map(r=>bgRow(r,st));
const bgPurse=st=>BG.wage+(st.w===2?BG.raise:0);
const bgSpent=st=>BG.rent+bgRows(st).reduce((n,r)=>n+r.p*(st.buy[r.id]||0),0);
/* a row of shillings: spent ones are only an outline, and the one being broken into is part full */
const bgCoins=(left,tot)=>`<span class="bg-coins" aria-hidden="true">${Array.from({length:tot/12},(_,i)=>`<i style="--f:${Math.max(0,Math.min(1,left/12-i))*100}%"></i>`).join("")}</span>`;
const bgPic=(buy,st)=>{const g=k=>buy[k]||0,c=st.w===1&&BG.events[st.ev].id==="frost"?g("coal")*.7:g("coal");
  return ART.hearth({n:Math.round(c*5),tot:16,plain:1,tim:true,table:{loaves:Math.round(g("bread")*7/9),goose:false,pudding:false}})};
const bgJudge=st=>bgRows(st).map(r=>{const n=st.buy[r.id]||0;return {r,n,k:!n?"none":n<r.need?"short":"full"}});
VIEW_GAMES.fifteen=()=>{const T="Fifteen shillings a week";if(!BG)return gameHead(T,"");
  const st=gstate("fifteen",bgStart),wk=BG.weeks[st.w],purse=bgPurse(st);
  if(st.w===2&&S.first&&!frAllRead())return `${gameHead(T,"")}${empty("Wait until you have read Stave 5","First reading is on, and the next week gives away the ending.")}`;
  if(st.w>2){const p=st.hist;return `${gameHead(T,"Three weeks in the same house.")}
   <section class="panel flat bg-end"><div class="bg-three">${p.map((h,i)=>`<figure>${bgPic(h.buy,{w:i,ev:st.ev})}<figcaption><b>${esc(BG.weeks[i].t)}</b> ${h.gaps?`Short of ${h.gaps} ${h.gaps===1?"thing":"things"} on the list.`:"Everything on the list was paid for."}</figcaption></figure>`).join("")}</div>
   <p class="big">At these prices, an ordinary week costs ${bgMoney(BG.rent+BG.rows.reduce((n,r)=>n+r.p*r.need,0))}. Bob earns ${bgMoney(BG.wage)}.</p><p>Nobody could make the first week add up. It is not a puzzle you got wrong.</p>
   <h4 class="lh">Talk or think about it</h4><ol class="list">${BG.think.map(x=>`<li>${rich(x)}</li>`).join("")}</ol>
   <h4 class="lh">Use it in an essay (AO3, context)</h4><ul class="list bg-fr">${BG.frames.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
   ${ta("notes.fifteen_line","Dickens gives Bob an exact wage so that …",3,"Your sentence about Bob’s wage")}
   <div data-d="2"><p class="lab">One way to put it</p><p>${cover(rich(BG.model))}</p></div>
   <p class="note">Prices are rounded, from what working families in London paid in the early 1840s. The amounts are a guess at what eight people need.</p>
   <div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="fifteen">Play again</button>${goBtn("person.bob","Bob Cratchit")}${goBtn("games","All games")}</div></section>`}
  if(st.see){const js=bgJudge(st),miss=js.filter(j=>j.k!=="full"),ok=js.filter(j=>j.k==="full"),left=purse-bgSpent(st);
   return `${gameHead(T,`${wk.t}: how it went.`)}<section class="panel flat bg-see"><figure class="bg-pic">${bgPic(st.buy,st)}</figure>
    <div class="bg-out">${miss.length?`<div><h4 class="lh">What went short</h4><ul>${miss.map(j=>`<li><b>${esc(j.r.l)}.</b> ${esc(j.k==="short"?j.r.short:j.r.none)}</li>`).join("")}</ul></div>`:""}
    ${ok.length?`<div><h4 class="lh">What you managed</h4><ul>${ok.map(j=>`<li><b>${esc(j.r.l)}.</b> ${esc(j.r.full)}</li>`).join("")}</ul></div>`:""}</div>
    <p>${left?`There ${left===1?"is 1d":"are "+bgMoney(left)} left in the jar. `:"There is nothing left in the jar. "}${miss.length?"":"For once, nobody goes without."}</p>
    <div class="row"><button type="button" class="btn pri" data-act="bgNext">${st.w<2?"Next: "+esc(BG.weeks[st.w+1].t.replace(/^./,c=>c.toLowerCase())):"Look back at all three"}</button><button type="button" class="btn" data-act="bgBack">Change what I bought</button></div></section>`}
  const left=purse-bgSpent(st);
  return `${gameHead(T,st.w?"":BG.intro)}<section class="panel flat bg"><div class="bg-top"><p class="note">Week ${st.w+1} of 3</p><h3 class="bg-h">${esc(wk.t)}</h3><p>${esc(st.w===1?BG.events[st.ev].d:wk.d)}</p></div>
   <div class="bg-purse" role="status"><p><span>Left to spend</span> <b>${bgMoney(left)}</b></p>${bgCoins(left,purse)}</div>
   <table class="bg-t"><caption class="sr">What the Cratchits buy this week</caption><thead><tr><th scope="col">Item</th><th scope="col">How much</th><th scope="col">Cost</th></tr></thead><tbody>
   <tr class="bg-rent"><th scope="row"><b>Rent</b><small>four rooms, paid first</small></th><td></td><td>${bgMoney(BG.rent)}</td></tr>
   ${bgRows(st).map(r=>{const n=st.buy[r.id]||0;return `<tr class="${r.ev?"ev":""}${n>=r.need?" ok":""}"><th scope="row"><b>${esc(r.l)}</b><small>${bgMoney(r.p)} ${esc(r.u)}${r.max>1?`, needs ${r.need}`:""}</small></th>
    <td><span class="bg-st"><button type="button" data-act="bgStep" data-k="${r.id}" data-v="-1" aria-label="Less: ${esc(r.l)}" ${n?"":"disabled"}>−</button><b aria-label="${n} bought">${n}</b><button type="button" data-act="bgStep" data-k="${r.id}" data-v="1" aria-label="More: ${esc(r.l)}" ${n>=Math.max(r.max,r.need)||r.p>left?"disabled":""}>+</button></span></td><td>${n?bgMoney(n*r.p):"–"}</td></tr>`}).join("")}</tbody></table>
   <p class="note">12 pence (d) make a shilling (s). Prices are rounded, from what working families in London paid in the early 1840s.</p>
   <div class="row"><button type="button" class="btn pri" data-act="bgSee" ${Object.values(st.buy).some(Boolean)?"":"disabled"}>See how the week goes</button></div></section>`};
ACT.bgStep=b=>{const st=GS.fifteen,k=b.dataset.k,v=+b.dataset.v;if(!st)return;const r=bgRow(BG.rows.find(x=>x.id===k),st),n=(st.buy[k]||0)+v;
  if(n<0||n>Math.max(r.max,r.need)||(v>0&&r.p>bgPurse(st)-bgSpent(st)))return;st.buy[k]=n;const y=scrollY;rerender();scrollTo(0,y);
  const q=s=>$(`#main [data-act="bgStep"][data-k="${k}"][data-v="${s}"]:not([disabled])`),t=q(v)||q(-v);if(t)t.focus({preventScroll:true})};
const bgTurn=()=>{rerender();window.scrollTo(0,0);const h=$("#main h2");if(h)h.focus({preventScroll:true})};
ACT.bgSee=()=>{GS.fifteen.see=true;bgTurn()};
ACT.bgBack=()=>{GS.fifteen.see=false;bgTurn()};
/* the next week starts from the last week's shopping, less whatever it can no longer afford */
ACT.bgNext=()=>{const st=GS.fifteen;st.hist[st.w]={buy:Object.assign({},st.buy),gaps:bgJudge(st).filter(j=>j.k!=="full").length};st.w++;st.see=false;
  if(st.w<3){const o=BG.rows.map(r=>r.id).reverse();while(bgSpent(st)>bgPurse(st)){const k=o.find(x=>st.buy[x]);if(!k)break;st.buy[k]--}}
  else{const p=nb("play.fifteen")||{};nbSet("play.fifteen",{plays:(p.plays||0)+1});save()}bgTurn()};
gameCards.push(["fifteen","Fifteen shillings a week","Feed eight Cratchits on Bob’s wage, and see how the week goes.",()=>!!BG,()=>{const p=nb("play.fifteen");return p&&p.plays?"Played":""}]);
{const g=GAME_GROUPS.find(g=>g[0]==="think")||GAME_GROUPS.find(g=>g[0]==="make");if(g)g[3].unshift("fifteen")}
