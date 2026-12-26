/* ================= VIEWS: people and ideas ================= */
const ARC_NOTE={changes:"Changes over the novella. In an essay, say where the change starts and what starts it.",unchanged:"Does not change. That helps us to see how much Scrooge does.",between:"Changes a little, but not all the way. In an essay, ask how far."};
/* one word for each stave: PEOPLE[].path */
/* path has one entry per stave, empty where the character is not there: only the staves they are in are shown */
const pathHTML=(p,big)=>{const w=arr(p.path).map((x,i)=>[i+1,x]).filter(x=>x[1]);return w.length?`<span class="path${big?" big":""}" role="img" aria-label="${esc((w.length>1?"One word for each stave: ":"In one word: ")+w.map(x=>actLabel(x[0])+", "+x[1]).join("; "))}">${w.map(([n,x])=>`<span class="pw">${big?`<small>${esc(actLabel(n))}</small>`:""}${esc(x)}</span>`).join("")}</span>`:""};
function personCard(p){
  return `<article class="card person-card" data-p="${p.id}" data-who="${p.id}"><button type="button" class="pc-main" data-go="person.${p.id}">${personArt(p.id)}<b>${esc(p.name)}</b>${p.nick?`<span class="nick">${esc(p.nick)}</span>`:""}<span class="tag">${rich(p.tag||"",{plain:true})}</span><span class="role">${rich(p.role||"",{plain:true})}</span>${pathHTML(p)}${p.arc?`<span class="chip arc arc-${pcls(p.arc)}">${esc(arcLabel[p.arc]||p.arc)}</span>`:""}</button></article>`}
/* the question to argue, with somewhere to answer it; kept under U.notes.argue */
let argueBody=()=>null;   /* features/argue.js gives it two sides and an answer */
const argueQ=(k,q)=>q?argueBody(k,q)||`<div class="aq"><p class="xb-q">${rich(q)}</p><p class="aq-way">Take a side in your first sentence. Then give the best line against yourself, and answer it.</p>${ta("notes.argue."+k.replace(/\W/g,"_"),"I would say …",3,"Your answer to the question")}</div>`:"";
const foilPairs=()=>PPL.map(p=>({p,f:foilOf(p)})).filter(x=>x.f);
VIEWS.people=()=>{
  const groups=["changes","between","unchanged"].map(k=>({k,list:PPL.filter(p=>p.arc===k)})).filter(g=>g.list.length);
  return `${head(SITE.text,"Characters","What each of them wants, and what each of them does to Scrooge.")}
  ${REL.length&&typeof relationMap==="function"?panel("map","Who is tied to whom",peopleMapHTML()):""}
  ${panel("cast","The characters",PPL.length?`<div class="album"><div class="cards people">${PPL.map(personCard).join("")}</div></div>`:empty("No characters written yet"))}
  ${panel("small","Small parts",smallParts())}
  ${panel("arcs","Who changes?",groups.length?`<p class="row">${goBtn("arcs","See the arcs chart and the map of who is tied to whom","sm pri")}${goBtn("trace","Trace a character through the novella","sm")}</p><div class="arcs">${groups.map(g=>`<div class="arc-col arc-${g.k}"><h4 class="lh">${esc(arcLabel[g.k])}</h4><p class="note">${esc(ARC_NOTE[g.k])}</p><ul class="list">${g.list.map(p=>`<li><button type="button" class="link" data-go="person.${p.id}">${esc(p.name)}</button></li>`).join("")}</ul></div>`).join("")}</div>`:"")}
  ${panel("foils","Pairs that set each other off",foilPairs().length?`<ul class="list foils">${foilPairs().map(({p,f})=>`<li class="foil-item"><p><button type="button" class="link" data-go="person.${p.id}">${esc(p.name)}</button> and <button type="button" class="link" data-go="person.${f.id}">${esc(f.person.name)}</button></p>${f.why?`<p>${rich(f.why)}</p>`:""}</li>`).join("")}</ul><p class="note">A foil is a character who shows up another by contrast.</p>`:"",{d:2})}
  ${nextStep([["Play Who said it?","Match the line to the speaker.",`data-go="games.who"`],["Order the story","Put Scrooge’s life in order, then as Dickens tells it.",`data-go="games.order"`]])}`};
/* the people map at the top of People: tap a figure to see only their ties, then open their page */
const peopleMapHTML=()=>{const sel=V.mapSel||"scrooge",rels=REL.filter(r=>r.a===sel||r.b===sel);
  return `<div class="pmap"><div class="map-wrap">${relationMap(sel)}</div><div class="pmap-side" role="status"><p class="kick">Ties</p><h4 class="pmap-name">${esc(whoName(sel))}</h4><ul class="rel-list rl2">${rels.map(r=>`<li class="rel-item" data-kind="${esc(r.kind)}"><i class="rl-swatch" aria-hidden="true"></i><span><b>${esc(whoName(r.a===sel?r.b:r.a))}</b><small>${esc(r.label)}</small></span></li>`).join("")||`<li class="note">No ties drawn for ${esc(whoFirst(sel))} yet.</li>`}</ul><p class="row">${PERSON(sel)?goBtn("person."+sel,"Open "+whoFirst(sel)+"’s page","sm pri"):""}${goBtn("arcs..map","The full map and its key","sm")}</p></div></div>`};
/* a row of faces, or of themes, to move between pages of one kind */
const navTiles=(v,L,on)=>`<nav class="nv-t" data-kd="${v}" aria-label="${v==="person"?"Characters":"Themes"}">${L.map(([k,l,pic])=>`<button type="button" class="tr-tile" data-go="${v}.${k}"${k===on?` aria-current="page"`:""}><span class="tr-tp" aria-hidden="true">${pic}</span><span>${esc(l)}</span></button>`).join("")}</nav>`;
/* on a phone the row scrolls sideways, so bring the page we are on into sight */
const navAt=()=>later(()=>{const n=$("#main .nv-t"),b=n&&$("[aria-current]",n);if(b)n.scrollLeft=b.offsetLeft-n.offsetLeft-(n.clientWidth-b.offsetWidth)/2});
VIEWS.person=a=>{
  const p=PERSON(a);if(!p)return `${head("Characters","Not found")}${empty("That character is not in this guide yet","Try the list of characters.")}${goBtn("people","Characters")}`;
  const foil=foilOf(p);
  const pl=plainOf("person",p.id),acts=pl&&pl.acts||p.byAct;
  const byAct=acts&&(Array.isArray(acts)?acts.map((t,k)=>[k+1,t]):Object.keys(acts).map(k=>[k,acts[k]])).filter(([k])=>frAllowed(k));
  const themes=[...new Set(arr(p.key).flatMap(id=>QUOTE(id)?arr(QUOTE(id).themes):[]))];
  const first=p.first&&QUOTE(p.first);
  /* the top of the page already prints the first two sentences of the summary and two readings, so the folds carry on from there */
  const more=pl?"":String(p.summary||"").slice(sentences(p.summary,2).length).trim();
  return `${head("Characters",p.name,p.tag)}
  ${navTiles("person",PPL.map(x=>[x.id,whoFirst(x.id),faceArt(x.id)]),p.id)}
  <div class="person-top">${personArt(p.id,"big")}<div>${p.nick?`<p class="nick">${esc(p.nick)}</p>`:""}<p class="role">${rich(pl?pl.who:p.role||"")}</p>${p.also&&p.also!==p.nick&&!String(p.role).toLowerCase().includes(p.also.toLowerCase())?`<p class="note" data-d="2">Also called: ${esc(p.also)}</p>`:""}${p.arc&&ARC_NOTE[p.arc]?`<p class="note">${esc(ARC_NOTE[p.arc])}</p>`:""}${p.prop?`<p class="prop" data-egg="prop.${p.id}"><span class="lab">Look out for:</span> ${rich(p.prop)}</p>`:""}</div>${dosUse(p,pl)}</div>
  ${p.id==="bob"?`<div class="row act-bar">${goBtn("games.fifteen","Try living on his wage","sm")}</div>`:""}
  ${dossierHTML(p,byAct,pl)}
  ${pl?"":finishHTML(p)}
  ${panel("about","More about them",more?spoilGate(para(more),"This may give away what happens later."):"")}
  ${panel("words","Words that fit",typeof ftWords==="function"?ftWords(p.id):"")}
  ${panel("quotes","Lines to know",(first&&arr(p.key).length>1?`<p class="note">The first of these is how Dickens first presents ${p.id==="children"||p.id==="collectors"?"them":esc(whoFirst(p.id))}.</p>`:"")+qcards([...new Set([first&&first.id,...arr(p.key)].filter(Boolean))])+(themes.length?`<p class="note">${themes.length===1?"The theme":"Themes"} in these lines: ${themes.map(k=>`<button type="button" class="link" data-go="idea.${k}">${esc(themeName(k))}</button>`).join(", ")}.</p>`:""))}
  ${panel("readings","More readings",arr(p.readings).length>2?readingsHTML(arr(p.readings).slice(2)):"",{d:2})}
  ${panel("foil","Set beside",foil?`<p>${esc(p.name)} is set against <b>${esc(foil.person.name)}</b>${foil.why?": "+rich(foil.why):""}</p>${goBtn("person."+foil.id,"See "+foil.person.name,"sm")}`:"",{d:2})}
  ${panel("stretch","A question to argue",argueQ("person."+p.id,p.stretch),{d:3})}
  ${panel("wind","Against the wind",windHTML("person."+p.id),{d:3})}
  ${nextStep([["Play Who said it?","Test yourself on "+p.name+" and the rest.",`data-go="games.who"`],p.key&&QUOTE(arr(p.key)[0])?["Explode a line","Take apart "+p.name+"’s key line.",`data-act="explode" data-q="${arr(p.key)[0]}"`]:null])}`};

const debateHTML=d=>fold(rich(d.q,{plain:true}),`<dl class="debate"><dt>What the evidence supports</dt><dd>${rich(d.known||"")}</dd><dt>What it does not settle, or what complicates it</dt><dd>${rich(d.unknown||"")}</dd><dt>A line you can defend</dt><dd>${cover(rich(d.best||""))}</dd></dl>${d.go?`<p class="row">${goBtn(d.go[0],d.go[1],"sm")}</p>`:""}`,{cls:"debate-fold"});
VIEWS.ideas=()=>`${head(SITE.text,"Themes","Eight themes run through the novella. Whatever the question, your essay will be arguing about at least one of them.")}
  ${panel("five","The themes",`<div class="cards ideas">${IDL.map(i=>`<button type="button" class="card idea-card th-${pcls(i.id)}" data-go="idea.${i.id}"><span class="idea-k">${esc(i.id)}</span>${artOf("idea",i.id)?`<span class="idea-sym" aria-hidden="true">${artOf("idea",i.id)}</span>`:""}${artOf("plate","idea."+i.id)?`<span class="idea-pl" aria-hidden="true">${artOf("plate","idea."+i.id)}</span>`:""}<b>${esc(i.name)}</b><span>${rich(i.line||"",{plain:true})}</span></button>`).join("")||empty("No themes written yet")}</div>`)}
  ${panel("matrix","How the themes connect",IDL.length?`${themeWreath()}<details class="fold wt-more"${themeWreath()?"":" open"}><summary>Count the lines, stave by stave</summary><div class="fold-body"><p class="note">Most quotations carry more than one theme. Numbers show how many lines in the quotation bank carry each theme in each stave.</p><div class="matrix-wrap"><table class="matrix"><thead><tr><th scope="col">Theme</th>${ACTL.map(a=>a.n).map(n=>`<th scope="col">${esc(actLabel(n))}</th>`).join("")}</tr></thead><tbody>${IDL.map(i=>`<tr><th scope="row"><button type="button" class="link" data-go="idea.${i.id}">${esc(i.name)}</button></th>${ACTL.map(a=>a.n).map(n=>`<td>${QB.filter(q=>String(q.act)===String(n)&&arr(q.themes).includes(i.id)).length||""}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div></details>`:"")}
  ${panel("debates","Debates the novella leaves open",DBT.length?`<p class="note">Each one separates what the text supports from what it cannot settle, then gives a position you can argue.</p><div class="fold-2">${DBT.map(debateHTML).join("")}</div>`:"")}
  ${nextStep([["Filter the quotations by theme","Every line, sorted by theme.",`data-go="quotes"`],["Past questions on these themes","Pick one and plan it.",`data-go="pastq"`]])}`;
/* two rooms: a doll's house cut away, the theme in two staves, and the question that joins them (content/rooms.js, art/54-rooms.js) */
function roomsHTML(i){const r=typeof ROOMS!=="undefined"&&ROOMS[i.id],art=artOf("rooms",i.id);if(!r||!art||(S.first&&![r.a,r.b].every(x=>frAllowed(+x.m[0]))))return "";
  const cap=x=>`<button type="button" class="rm-c" data-go="read.${x.m.replace(".",".p")}"><span>${esc(actLabel(x.m[0]))}</span> ${esc(x.t)}</button>`;
  return `<section class="rm"><div class="rm-pic">${art}</div><div class="rm-caps">${cap(r.a)}${cap(r.b)}</div><div class="rm-q"><p class="rm-ask">${rich(r.q)}</p><p class="note">Say it in one sentence first.</p><details class="fold"><summary>One possible answer</summary><div class="fold-body"><p>${rich(r.say)}</p></div></details></div><div class="rm-t">${para(plainOf("idea",i.id)||i.summary)}${plainNote("idea",i.id)}</div></section>`}
/* where a practice question starts, taken from its own words */
const pqStart=p=>String(p.q).replace(/, explore how .*$/,"").replace(/^Starting/,"Starts")+".";
VIEWS.idea=a=>{
  const i=IDEA(a);if(!i)return `${head("Themes","Not found")}${empty("That theme is not in this guide yet","Try the list of themes.")}${goBtn("ideas","Themes")}`;
  const tagged=QB.filter(q=>arr(q.themes).includes(i.id)).map(q=>q.id);
  const through=arr(i.through).filter(t=>t&&(t.qid||t.moment));
  const more=tagged.filter(id=>!through.some(t=>t.qid===id));   /* the lines above are not shown again */
  const pqs=[...arr(i.pastq),...arr(i.pr)].map(PQ).filter(Boolean);
  return `${head("",i.name,i.line)}
  ${navTiles("idea",IDL.map(x=>[x.id,x.name,artOf("idea",x.id)]),i.id)}
  ${roomsHTML(i)||panel("about","What the theme is",plateArt("idea."+i.id,"side")+para(plainOf("idea",i.id)||i.summary)+plainNote("idea",i.id))}
  ${panel("through","Through the novella",through.length?`<ol class="through" style="--r:${Math.ceil(through.length/2)}">${through.map(t=>{const r=t.qid?partRef(t.qid):"",ok=/^\d\.\d$/.test(r)&&frAllowed(+r[0]);return `<li class="through-item">${ok?`<button type="button" class="thr-p" data-go="read.${r[0]}.p${r.slice(2)}" aria-label="Read it in the novella: ${esc(t.moment||"")}">${slideArt(+r[0],+r.slice(2))}</button>`:""}<div><p class="thr-m"><span class="act-no">${esc(actLabel(t.act))}</span> ${rich(t.moment||"")}</p>${t.qid&&QUOTE(t.qid)?`<p>${qchip(t.qid)}</p>`:""}</div></li>`}).join("")}</ol>`:"")}
  ${panel("quotes","More lines that carry it",more.length?qcards(more):"",{d:2})}
  ${panel("readings","Readings",readingsHTML(i.readings),{d:2})}
  ${panel("pastq","Past and practice questions",pqs.length?`<ul class="tpq">${pqs.map(p=>`<li>${p.m?(frAllowed(+p.m[0])?slideArt(p.m[0],p.m.slice(2),"tpq-p"):""):p.x?xtrPic(p.x,"tpq-p"):""}<p class="tpq-t"><span>${esc(p.practice?"Practice":String(p.year||"Specimen paper"))}</span> ${esc(p.practice?p.t:String(p.focus||p.q).replace(/^./,c=>c.toUpperCase()))}</p>${p.ext||p.practice?`<p class="note">${esc(p.ext||pqStart(p))}</p>`:""}<p class="row">${goBtn("steps.essay."+p.id,"Plan it","sm")}${goBtn("decode."+p.id,"Decode it","sm")}</p></li>`).join("")}</ul>`:"")}
  ${panel("stretch","A question to argue",argueQ("idea."+i.id,i.stretch),{d:3})}
  ${panel("wind","Against the wind",windHTML("idea."+i.id),{d:3})}
  ${nextStep([pqs[0]?["Plan a question on "+midTheme(i.name),"Take it through Step by step.",`data-go="steps.essay.${pqs[0].id}"`]:null,["Look at the quotations","Filter by this theme.",`data-act="qfIdea" data-k="${i.id}"`]])}`};
ACT.qfIdea=b=>{V.qf.th=b.dataset.k;go("quotes")};

const DOS_WRITER="Dickens";
/* the top of a character's page: what the writer uses them for beside two ways to read them; under it, right across the page,
   their journey stave by stave, each stave with its word and a line to explode */
const sentences=(t,n)=>{const s=String(t||"").match(/[^.!?]+[.!?]+(\s|$)/g)||[String(t||"")];return s.slice(0,n).join("").trim()};
/* a sentence to finish about the character (FINISH in content/plain.js); kept under U.notes.finish.<id>. Gated like the summary, since most look ahead */
function finishHTML(p){const f=FIN[p.id];if(!f||(S.first&&!ACTL.every(a=>frAllowed(a.n))))return "";
  return `<section class="fin"><h3 class="lh">Finish the sentence</h3><p class="fin-a">${esc(f.a)}</p>${ta("notes.finish."+p.id,"because …",2,"Finish the sentence about "+p.name)}${fold("One way to finish it",`<p>${esc(f.b)}</p>`)}</section>`}
/* what a page calls them in passing: ‘this Spirit’, not ‘Past’ */
const dosName=id=>/^(past|present|future)$/.test(id)?"this Spirit":whoFirst(id);
/* what the writer uses them for, beside the portrait */
const dosUse=(p,pl)=>{const use=pl?pl.use:sentences(p.summary,2);return use?`<div class="dos-u"><p class="dos-lab">What ${DOS_WRITER} uses ${esc(dosName(p.id))} for</p><div class="dos-use">${spoilGate(`<p>${rich(use)}</p>`,"This may give away what happens later.")}</div></div>`:""};
/* the lantern slides each character is in, stave by stave (WHOPICS in content/people-pics.js); each opens that moment in the novella */
const dosPics=(id,k)=>{const L=arr(((typeof WHOPICS!=="undefined"&&WHOPICS[id])||{})[k]).filter(m=>artOf("slide",m));return L.length?`<span class="dos-ps">${L.map(m=>{const [n,i]=m.split("."),t=PRT[n].parts[i-1].t;return `<button type="button" class="dos-p" data-go="read.${n}.p${i}" aria-label="Read it in the novella: ${esc(t)}">${slideArt(n,i)}<small>${esc(t)}</small></button>`}).join("")}</span>`:""};
function dossierHTML(p,byAct,pl){
  const firstName=dosName(p.id),reads=pl?[]:arr(p.readings).slice(0,2);
  const keyIn=k=>arr(p.key).map(QUOTE).find(q=>q&&String(q.act)===String(k));
  const own=k=>(typeof JOURNEY_LINE!=="undefined"&&JOURNEY_LINE[p.id+"."+k])||"";
  const steps=arr(byAct).map(([k,t])=>{const o=own(k),q=o?(Array.isArray(o)?null:QUOTE(o)):keyIn(k),w=arr(p.path)[+k-1];
    return `<li>${dosPics(p.id,k)}<span class="dos-a">${esc(actLabel(k))}</span>${w?`<b class="dos-w">${esc(w.replace(/^./,c=>c.toUpperCase()))}</b>`:""}${q&&!t.includes(q.text)?`<button type="button" class="dos-q" data-act="explode" data-q="${q.id}">“${esc(q.text)}”</button>`:Array.isArray(o)&&!t.includes(o[0].slice(1,-1))?`<button type="button" class="dos-q" data-go="${o[1]}">${esc(o[0])}</button>`:""}<span class="dos-t">${rich(t)}</span></li>`}).join("");
  return `<section class="dos" aria-label="${esc(p.name)} at a glance"><div class="dos-main${reads.length||pl?"":" none"}">
    ${reads.length?`<div class="dos-v"><p class="dos-lab">${reads.length>1?"Two ways":"One way"} to read ${esc(firstName)}</p><div class="dos-reads">${reads.map((r,i)=>`<div class="dos-r"><span class="dos-rl">Reading ${"AB"[i]}</span><b>${esc(String(r.label||"").replace(/^(One|Another) reading:\s*/i,"").replace(/^./,c=>c.toUpperCase()))}</b><p>${rich(r.text||"")}</p></div>`).join("")}</div></div>`:""}${pl?finishHTML(p):""}
   </div>${steps?`<div class="dos-j"><p class="dos-lab">${byAct.length>1?"Their journey, stave by stave":"Where they come in"}</p><ol class="${byAct.length>1?"":"one"}" style="--n:${byAct.length}">${steps}</ol></div>`:""}${plainNote("person",p.id)}</section>`}
