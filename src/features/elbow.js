/* ================= AT YOUR ELBOW =================
   games.elbow: ten lines from the narrator. Where is he standing: across the room, inside a character's head, or beside the reader? He walks there
   (ART.elbow). Then what the line does to a reader: one fair claim and one that goes wrong. At the end, where he stood, stave by stave, and one
   sentence to write. Content: ELBOW and ELBOW_AT (src/content/elbow.js). The sentence is kept in U.notes.elbow_say, the count of rounds in U.notes.n. */
const ELB=typeof ELBOW!=="undefined"?ELBOW:[],ELB_AT=typeof ELBOW_AT!=="undefined"?ELBOW_AT:[];
const elbList=()=>ELB.filter(x=>frAllowed(x.m[0]));
const elbName=k=>(ELB_AT.find(a=>a[0]===k)||[])[1]||"";
const elbS=()=>GS.elbow||(GS.elbow={i:0,at:"",miss:[],fx:null,log:[]});
function elbEnd(L,st){const S5=[1,2,3,4,5].filter(n=>L.some(x=>+x.m[0]===n)),good=st.log.filter(Boolean).length;
  const row=([k,n])=>`<tr><th scope="row">${esc(n)}</th>${S5.map(s=>{const c=L.filter(x=>+x.m[0]===s&&x.at===k).length;return `<td>${c?`<span class="elb-dot">${"<i></i>".repeat(c)}</span><span class="sr">${c}</span>`:'<span class="sr">none</span>'}</td>`}).join("")}</tr>`;
  return `<section class="panel flat elb-end">${gtable(`<div class="elb" data-spot="near">${ART.elbow||""}</div>`,`<p class="gfb" role="status"><b>You placed ${good} of ${L.length} at the first try.</b></p>
   <h3 class="lh">Where he stood in these ${L.length} lines</h3><table class="elb-t"><thead><tr><td></td>${S5.map(s=>`<th scope="col">${esc(actLabel(s))}</th>`).join("")}</tr></thead><tbody>${ELB_AT.map(row).join("")}</tbody></table>
   ${S5.length===5?`<p>He jokes with us at the start. He goes quiet when the last Spirit comes, and then breaks the silence to call out to Death. When a friendly voice stops joking, we notice.</p>`:""}
   <p class="note">Only ${L.length} lines, chosen for this game. Open any page of the novella and see where he is.</p>`)}
   <div class="fd-n"><h3 class="lh">One sentence for an essay</h3><p>Say what the narrator does in one of these lines, and what that does to the reader. Write “the narrator”, since this voice is something Dickens has made.</p>${ta("notes.elbow_say","When the narrator says “…”, he …, so the reader …",3,"Your sentence about the narrator")}</div>
   <div class="row"><button type="button" class="btn" data-act="elbAgain">Play again</button></div></section>`.replace("“the narrator”","‘the narrator’")}
VIEW_GAMES.elbow=()=>{const L=elbList(),T="At your elbow",lede="Somebody is telling you this story, and he keeps moving. Read the line and say where he is standing.";
  if(!L.length)return gameHead(T,"")+empty("Read a stave first");
  const st=elbS();if(st.i>=L.length)return gameHead(T,lede)+elbEnd(L,st)+nextStep([["Another pair of eyes","The same story, told by somebody else in the room.",`data-go="games.eyes"`],["Read the novella","Find him for yourself.",`data-go="read.1.p1"`]]);
  const x=L[st.i],done=!!st.at,fair=st.at&&st.at!==x.at,order=shuffleStable([0,1],st.i*3+1),[n,k]=x.m.split(".");
  const spot=a=>{const bad=st.miss.includes(a[0]);return `<button type="button" class="opt elb-o${done&&a[0]===x.at?" right":bad?" wrong":""}" data-act="elbAt" data-k="${a[0]}"${done||bad?" disabled":""}><b>${esc(a[1])}</b><span>${esc(a[2])}</span></button>`};
  const eff=i=>`<button type="button" class="opt${st.fx!=null?(i===0?" right":st.fx===i?" wrong":" dim"):""}" data-act="elbFx" data-i="${i}"${st.fx!=null?" disabled":""}>${esc(x.fx[i])}</button>`;
  return `${gameHead(T,lede)}
  <section class="panel flat">${gtable(`<div class="elb" data-spot="${done?x.at:"none"}" role="img" aria-label="${done?`The narrator is ${esc(elbName(x.at).toLowerCase())}`:"A reader in a chair, a toy stage with Scrooge on it, and nobody in between"}">${ART.elbow||""}</div>`,
   `<p class="count">Line ${st.i+1} of ${L.length} · ${esc(actLabel(n))}: ${esc(PRT[n].parts[k-1].t)}</p>
   <blockquote class="elb-q">“${esc(x.q)}”</blockquote>
   <div class="choices elb-os" role="group" aria-label="Where is the narrator?">${ELB_AT.map(spot).join("")}</div>
   ${!done&&st.miss.length?`<p class="gfb" role="status">Not there. ${st.miss.includes("near")?"Is he talking to you, or telling you?":st.miss.includes("head")?"Could somebody watching have written this line, without knowing what anybody thinks?":"Look for a feeling, an opinion or a joke."}</p>`:""}
   ${done?`<p class="gfb" role="status"><b>${esc(elbName(x.at))}.</b> ${fair?`${esc(elbName(st.at))} is a fair answer too. `:""}${rich(x.why)}</p>
    <h3 class="lh">What might it do to a reader?</h3><div class="choices" role="group" aria-label="What might it do to a reader?">${order.map(eff).join("")}</div>`:""}
   ${st.fx!=null?`<p class="gfb" role="status">${st.fx===0?"<b>Yes: a fair reading.</b> The other one goes too far.":"<b>That goes too far.</b>"} ${rich(x.no)}</p>
    <div class="elb-more" data-d="3"><h3 class="lh">To argue about</h3><p>${rich(x.more)}</p></div>
    <div class="row"><button type="button" class="btn pri" data-act="elbNext" data-next>${st.i+1<L.length?"Next line":"See where he stood"}</button>${goBtn("read."+n+".p"+k,"Read this moment")}</div>`:""}`)}</section>`};
ACT.elbAt=b=>{const st=elbS(),x=elbList()[st.i],k=b.dataset.k;if(!x||st.at)return;if(k===x.at||k===x.or){st.at=k;st.log[st.i]=!st.miss.length}else st.miss.push(k);rerender();
  /* the page is drawn afresh, so put him back where he was a moment ago and let him walk */
  if(st.at){const e=$("#main .elb"),p=elbList()[st.i-1];if(e){const to=e.dataset.spot;e.dataset.spot=p?p.at:"far";void e.getBoundingClientRect();if(p&&p.at===to)e.dataset.spot="none";void e.getBoundingClientRect();requestAnimationFrame(()=>{e.dataset.spot=to})}}};
ACT.elbFx=b=>{const st=elbS();if(st.fx!=null)return;st.fx=+b.dataset.i;rerender()};
ACT.elbNext=()=>{const st=elbS(),n=elbList().length;Object.assign(st,{i:st.i+1,at:"",miss:[],fx:null});if(st.i>=n){bump("elbow");save()}rerender();scrollTo(0,0)};
ACT.elbAgain=()=>{GS.elbow=null;rerender();scrollTo(0,0)};
gameCards.push(["elbow","At your elbow","Where is the narrator standing, and what does that do to you?",()=>elbList().length>0,()=>""]);
