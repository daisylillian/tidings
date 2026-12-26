/* ================= FREEZE FRAME, and WHAT COMES NEXT? =================
   Two class boards. Freeze frame (FREEZE, src/content/freeze.js): one second of the story for a group to build, a part for everybody, a thought from whoever
   is tapped on the shoulder, and one thing to change. What comes next? puts one step of Carry it on (CARRY) on the board for a show of hands. */
const FZL=typeof FREEZE!=="undefined"?FREEZE:[];
const frList=()=>{const f=clsFocus(),up=FZL.filter(x=>upOk({act:x.m.split(".")[0]})),l=up.filter(x=>f.k==="all"||(f.k==="person"?x.who.some(w=>w[0]===f.id):x.m[0]===String(f.id)));return l.length?l:up};
function frBoard(){const L=frList();if(!L.length)return empty("Nothing to act yet");const x=L.find(y=>y.m===V.clsFr)||L[0];V.clsFr=x.m;const q=QUOTE(x.line),[n,k]=x.m.split(".");
  return `<div class="frz"><div class="frz-l">${slideArt(n,k,"bd-pic")}<p class="board-sm">${esc(actLabel(n))}: ${esc(PRT[n].parts[k-1].t)}</p>${q?`<p class="frz-q">“${esc(q.text)}”</p>`:""}<p class="frz-t">A minute to build it</p>${clockHTML("frz",1)}<p class="row"><button type="button" class="btn" data-act="clsNew" data-k="freeze">Another moment</button></p></div>
   <div><h3 class="board-big frz-at">${esc(x.at)}</h3><p>Build this second with your bodies. No talking once it is still.</p>
   <ul class="frz-w">${x.who.map(([id,name,how])=>`<li>${id&&faceArt(id)?`<span class="frz-f" aria-hidden="true">${faceArt(id)}</span>`:`<span class="frz-f none" aria-hidden="true"></span>`}<div><b>${esc(name)}</b> ${esc(how)}</div></li>`).join("")}<li class="frz-x"><span class="frz-f none" aria-hidden="true"></span><div><b>${esc(x.extra[0])}</b> One more in your group? ${hold(esc(x.extra[1]))}</div></li></ul>
   <dl class="bd-qa"><div><dt>Tap a shoulder, and ask</dt><dd>${hold(esc(x.tap))}</dd></div><div><dt>Now change one thing</dt><dd>${hold(esc(x.change[0]))}</dd></div><div><dt>What it shows</dt><dd>${hold(rich(x.change[1],{plain:true}))}</dd></div></dl></div></div>`}
/* one join from an essay in five sentences: three ways on, a show of hands, then the reasons */
const nxAll=()=>CYL.flatMap((x,i)=>x.next.map((s,j)=>[i,j]).filter(([,j])=>upOk({act:x.next[j].m.split(".")[0]})&&upOk({act:OPN.find(o=>o.pq===x.pq).m.split(".")[0]})));
function nxBoard(){const A=nxAll();if(!A.length)return empty("Read on a little first");const at=A.find(a=>V.clsNx&&a[0]===V.clsNx[0]&&a[1]===V.clsNx[1])||A[0];V.clsNx=at;
  const [i,j]=at,x=CYL[i],s=x.next[j],ord=shuffleStable([0,1,2],pkSeed(x.pq)+j*7+3),K=j===2?CY_E:CY_K,last=j===0?x.p1:x.next[j-1].o[0][0],key="nx."+i+"."+j,v=bdVotes(key,3);
  return `<div class="nx"><p class="board-sm">${rich(PQ(x.pq).q)}</p><p class="nx-l">${j===0?"Paragraph 1 begins:":j===1?"Paragraph 2 begins:":"Paragraph 3 begins:"} <span>${rich(last.replace(/[{}]/g,""),{plain:true})}</span></p>
   <h3 class="board-big">${j===2?"Which ending finishes the argument?":"Which sentence should come next?"}</h3>
   <ol class="nx-o">${ord.map((o,p)=>`<li><button type="button" class="nx-v" data-act="nxVote" data-k="${key}" data-p="${p}" aria-label="One more hand for ${"ABC"[p]}"><b>${"ABC"[p]}</b><span>${v.n[p]||""}</span></button><div><p>${rich(s.o[o][0].replace(/[{}]/g,""),{plain:true})}</p><p class="nx-r">${hold(`<b>${K[o][1]}.</b> ${rich(s.o[o][1],{plain:true})}`)}</p></div></li>`).join("")}</ol>
   <p class="row"><button type="button" class="btn pri" data-act="clsNew" data-k="next">Another one</button>${bdUndo(key,v)}${goBtn("write.carry","Carry it on")}</p><p class="note">Tap a letter once for each hand. Then uncover the reasons.</p></div>`}
ACT.nxVote=b=>{const v=bdVotes(b.dataset.k,3),p=+b.dataset.p;v.n[p]++;v.log.push(p);const y=scrollY;rerender();scrollTo(0,y);const e=$(`.nx-v[data-p="${p}"]`);if(e)e.focus({preventScroll:true})};
{const _n=ACT.clsNew;ACT.clsNew=b=>{const k=b.dataset.k;if(k==="freeze"){const L=frList(),i=L.findIndex(x=>x.m===V.clsFr);V.clsFr=(L[(i+1)%L.length]||{}).m}
  if(k==="next"){const A=nxAll(),i=A.findIndex(a=>V.clsNx&&a[0]===V.clsNx[0]&&a[1]===V.clsNx[1]);V.clsNx=A[(i+4)%A.length]}_n(b)}}
if(FZL.length){BOARDS.push(["freeze","Freeze frame"]);{const g=CLS_GROUPS[1][1];g.splice(g.indexOf("voice")+1,0,"freeze")}}
if(CYL.length){BOARDS.push(["next","What comes next?"]);{const g=CLS_GROUPS[1][1];g.splice(g.indexOf("pastq")+1,0,"next")}}
{const _b=boardBody;boardBody=function(k){return k==="freeze"?frBoard():k==="next"?nxBoard():_b.apply(this,arguments)}}
