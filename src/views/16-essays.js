/* ================= VIEW: Whole essays (#essays.<id>.<mode>) =================
   Complete answers from ESSAYS, each paragraph with what it is for and its notes beside it. mode "side" sets two answers to the same
   question next to each other, paragraph by paragraph. Labels hides what each paragraph is for, so a pupil can say it first. */
const ESL=typeof ESSAYS!=="undefined"?ESSAYS:[];
const esLevel=e=>(LEVELS||[]).find(l=>l.lvl===e.lvl)||{};
const esWords=e=>e.paras.reduce((n,p)=>n+p.text.split(/\s+/).length,0);
const esJob=(x,i)=>`<h4 class="es-job"><span>${i+1}</span> ${V.esHide?`<button type="button" class="cv" data-act="esShow">What is this paragraph for?</button><b hidden>${esc(x.job)}</b>`:`<b>${esc(x.job)}</b>`}</h4>`;
VIEWS.essays=(id,mode)=>{if(!ESL.length)return `${head(SITE.paper,"Whole essays.","")}${empty("No essays yet")}`;
  const e=ESL.find(x=>x.id===id)||ESL[0],pair=e.pair&&ESL.find(x=>x.id===e.pair),side=mode==="side"&&pair,p=PQ(e.qid),L=esLevel(e);
  const a=side&&pair.lvl<e.lvl?pair:e,b=side?(a===e?pair:e):null;
  const body=side?`<div class="es-side"><p class="es-lv"><b>Level ${a.lvl}</b> ${esc((esLevel(a).key||"").toLowerCase())}</p><p class="es-lv"><b>Level ${b.lvl}</b> ${esc((esLevel(b).key||"").toLowerCase())}</p>${a.paras.map((x,i)=>{const y=b.paras[i];return `<div class="es-both">${esJob(x,i)}</div><p class="es-t">${esc(x.text)}</p><p class="es-t">${esc(y?y.text:"")}</p>`}).join("")}</div>
    <p class="xb-q">Choose one pair of paragraphs. What does the second one do that the first does not? Name one thing you could borrow.</p>${ta("notes.essay_borrow","From the second essay I could borrow …",2,"What you could borrow")}`
   :`<div class="es-body">${e.paras.map((x,i)=>{const A=annotate(x.text,x.ao);return `<section class="es-p">${esJob(x,i)}<p class="es-t">${A.html}</p><div class="es-n">${A.notes}</div></section>`}).join("")}</div>
    <div class="es-end"><div><h4 class="lh">Why it works</h4><p>${cover(rich(e.why))}</p></div><div><h4 class="lh">What would make it better</h4><p>${cover(rich(e.lift))}</p></div></div>`;
  return `${head(SITE.paper,"Whole essays.","Complete answers to past questions, with notes on what each part is doing. Read one before you write your own.")}
  <div class="es-pick" role="group" aria-label="Which essay">${ESL.map(x=>`<button type="button" class="es-b" data-go="essays.${x.id}" aria-pressed="${x===e&&!side}"><b>${esc(x.label.split(":")[0])}</b><span>Level ${x.lvl}, ${esc((esLevel(x).key||"").toLowerCase())}. ${esWords(x)} words</span></button>`).join("")}${ESL.filter(x=>x.pair&&x.lvl<(ESL.find(y=>y.id===x.pair)||{}).lvl).map(x=>`<button type="button" class="es-b" data-go="essays.${x.id}.side" aria-pressed="${!!side}"><b>Two answers side by side</b><span>The same question at Level ${x.lvl} and Level ${ESL.find(y=>y.id===x.pair).lvl}</span></button>`).join("")}</div>
  ${p?pqBlock(p):""}
  ${side?"":fold("The plan behind it",`<ol class="list plan-list">${e.plan.map(x=>`<li>${rich(x)}</li>`).join("")}</ol>`)}
  <div class="row es-tools"><button type="button" class="tog" data-act="esHide" aria-pressed="${!!V.esHide}">Hide what each paragraph is for</button><button type="button" class="btn sm" data-act="printPage" data-what="essay">Print it</button></div>
  <div class="es" data-print="essay">${p?`<p class="es-ph"><b>${esc(p.q)}</b> ${side?"Two answers side by side.":`Level ${e.lvl} answer.`}</p>`:""}${body}</div>
  <p class="note">${side?"":`Level ${e.lvl} (${esc(L.marks||"")} marks): ${esc((L.desc||"").replace(/^./,c=>c.toLowerCase()))} `}${esc(ESSAYS_NOTE)}</p>
  ${nextStep([["Plan this question yourself","Take it through Step by step.",`data-go="steps.essay.${e.qid}"`],["Paragraphs at different grades","One paragraph at a time.",`data-go="models"`]])}`};
ACT.esHide=()=>{V.esHide=!V.esHide;const y=scrollY;rerender();scrollTo(0,y)};
ACT.esShow=b=>{const x=b.nextElementSibling;x.hidden=false;b.remove()};
