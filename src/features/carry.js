/* ================= CARRY IT ON =================
   #write.carry: an essay in five sentences. The opening and the first paragraph are given; the pupil chooses how the next two paragraphs begin, and how the
   essay ends, then reads the five together. CARRY and CARRY_WORDS in src/content/carry.js; the opening comes from OPENERS. A lamp is lit for each sentence
   (ART.carry). Kept: notes.carry_text.<question>, the pupil’s own five sentences, and notes.carry_try.<question>.<step> at Stretch. */
const CYL=typeof CARRY!=="undefined"?CARRY.filter(x=>PQ(x.pq)&&OPN.some(o=>o.pq===x.pq)):[];
const CY_K=[["on","Carries the argument on"],["list","Starts a new list"],["off","Leaves the question"]],CY_E=[["on","Finishes the argument"],["list","Says the question again"],["off","Brings in something new"]];
const CY_ASK=["How should the second paragraph begin?","How should the third paragraph begin?","How should the essay end?"],CY_L=["Opening","Paragraph 1","Paragraph 2","Paragraph 3","Ending"];
const cyJ=t=>rich(t,{plain:true}).replace(/\{/g,'<span class="lp-j">').replace(/\}/g,"</span>");
const cySt=()=>V.cy||(V.cy={i:Math.max(0,CYL.findIndex(x=>x.pq===wqid())),got:[],pick:null,show:{}});
const cyOpen=x=>OPN.find(o=>o.pq===x.pq).ways.find(w=>w.k==="argue").t;
WRITE_VIEWS.carry=()=>{if(!CYL.length)return `${head("Write","Carry it on","")}${empty("Not written yet")}`;
  const T=cySt(),x=CYL[T.i],p=PQ(x.pq),n=T.got.length,end=n>=3,step=x.next[Math.min(n,2)],ord=shuffleStable([0,1,2],pkSeed(x.pq)+n*7),K=n===2?CY_E:CY_K,picked=T.pick!=null;
  const lit=[1,1].concat(T.got.map(g=>g===0?1:.5));if(picked)lit.push(T.pick===0?1:.5);while(lit.length<5)lit.push(0);
  const said=[cyOpen(x),x.p1].concat(x.next.slice(0,n).map(s=>s.o[0][0])),wait=S.show===3&&!picked&&!T.show[n]&&!end;
  return `${head("Write","Carry it on","A list says ‘another example is …’. An argument uses the last paragraph to begin the next one. Build an essay in five sentences, and light the street as you go.")}
  <div class="row"><label class="qf-f" for="cy-q"><span class="lab">Question</span><select id="cy-q" data-ch="cyQ">${CYL.map((y,k)=>`<option value="${k}"${k===T.i?" selected":""}>${esc(pqName(PQ(y.pq))+": "+pqText(PQ(y.pq),84))}</option>`).join("")}</select></label></div>
  <section class="panel flat cy"><div class="cy-top"><div class="cy-pic">${ART.carry?ART.carry(lit,Math.min(4,end?4:n+(picked?2:1))):""}</div><p class="lp-pq">${rich(p.q)}</p></div>
   <ol class="cy-s">${said.map((t,k)=>`<li><b>${CY_L[k]}</b><span>${cyJ(t)}</span></li>`).join("")}</ol>
   ${end?`<div role="status"><h3 class="h3" id="cy-h" tabindex="-1">Read the five sentences aloud, one after another</h3><p>They make sense on their own, before a single quotation has been added. ${T.got.every(g=>g===0)?"You chose every join.":`You chose ${T.got.filter(g=>g===0).length} of the 3 joins.`} The underlined words are the ones that carry the argument.</p></div>
    <div class="fd-n"><h3 class="lh">Now you</h3><p>Write five sentences of your own for this question, or for another. You may keep the opening and change the rest.</p>${ta("notes.carry_text."+x.pq,"Dickens suggests that …",7,"Your five sentences")}
     ${fold("Words that carry an argument",`<dl class="cy-w">${CARRY_WORDS.map(([h,t])=>`<dt>${esc(h)}</dt><dd>${esc(t)}</dd>`).join("")}</dl>`)}<p class="note">Advice: AQA sets no form for an essay, and three paragraphs are only one way to do it.</p>
     <div class="row">${T.i<CYL.length-1?`<button type="button" class="btn pri" data-act="cyGo" data-k="${T.i+1}">Next question</button>`:""}<button type="button" class="btn" data-act="cyGo" data-k="${T.i}">Start this one again</button>${goBtn("steps.essay."+x.pq,"Plan this question","sm")}</div></div>`
   :`<div class="cy-ask">${slideArt(...step.m.split("."))}<div><h3 class="lh" id="cy-h" tabindex="-1">${CY_ASK[n]}</h3><p>You are going to <b>${esc(lpAt(step.m))}</b>.</p></div></div>
    ${S.show===3?`<label class="lab" for="${fid("notes.carry_try."+x.pq+"."+n)}">Write yours first</label>${ta("notes.carry_try."+x.pq+"."+n,"Use the last sentence to begin this one.",2,"Your sentence")}`:""}
    ${wait?`<div class="row"><button type="button" class="btn pri" data-act="cyShow">Show me three</button></div>`:`<div class="fd-w" role="group" aria-label="${CY_ASK[n]}">${ord.map(k=>{const [t,why]=step.o[k];return `<button type="button" class="opt fd-o${picked?(k===0?" right":T.pick===k?" wrong":""):""}" data-act="cyPick" data-k="${k}"${picked?" disabled":""}>${picked?`<b>${K[k][1]}</b>`:""}<span>${picked?cyJ(t):rich(t.replace(/[{}]/g,""),{plain:true})}</span>${picked?`<small>${rich(why,{plain:true})}</small>`:""}</button>`}).join("")}</div>`}
    ${picked?`<div class="row" role="status"><button type="button" class="btn pri" data-act="cyOn" data-next>${n===2?"Read all five":"Carry on"}</button></div>`:""}`}</section>
  ${nextStep([["Out of the extract","Find the next moment, and join it to this one.",`data-go="write.leap"`],["Whole essays","See the joins in a complete answer.",`data-go="essays"`]])}`};
const cyRe=(sel,jump)=>{const y=scrollY;rerender();scrollTo(0,y);const e=$(sel);if(e){e.focus({preventScroll:true});const r=e.getBoundingClientRect();if(jump&&(r.top<70||r.bottom>innerHeight-40))e.scrollIntoView({block:"center"})}};
ACT.cyPick=b=>{const T=cySt();if(T.pick!=null)return;T.pick=+b.dataset.k;toastQ(T.pick===0?"right":"wrong");cyRe('[data-act="cyOn"]')};
ACT.cyOn=()=>{const T=cySt();T.got.push(T.pick);T.pick=null;cyRe("#cy-h",true)};
ACT.cyShow=()=>{const T=cySt();T.show[T.got.length]=true;cyRe(".cy .fd-w .opt")};
ACT.cyGo=b=>{V.cy={i:+b.dataset.k,got:[],pick:null,show:{}};rerender();scrollTo(0,0)};CH.cyQ=t=>{V.cy={i:+t.value,got:[],pick:null,show:{}};keepFocus("cy-q")};
if(CYL.length){WRITE_CARDS.splice(WRITE_CARDS.findIndex(c=>c[0]==="leap")+1,0,["carry","Carry it on","How one paragraph leads to the next, so that an essay is not a list.",()=>true]);const g=WRITE_GROUPS[1][2];g.splice(g.indexOf("leap")+1,0,"carry")}
