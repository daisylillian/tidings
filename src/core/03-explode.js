/* ================= LOOK CLOSER: the five-lens explosion dialog =================
   The department’s quote explosion: five lenses around the quotation, each with an icon: ? Meaning, eye Imagery, heart Feeling, dartboard Writer’s aims,
   chain Link. Pupils choose how much scaffold they want and it fades: 1 Guided (a prompt, a note box and a model note per lens), 2 Icons and labels,
   3 Icons only, 4 On your own (the quotation and one box). The level is remembered in Settings (S.exl). A zoom control moves between a word,
   the passage and the whole text. Notes save under U.notes.lens.<quote id>.<m|i|f|a|l|solo>.
   Per quotation the content may give lens:{m,i,f,a,l} (model notes) and ask:{m,i,f,a,l} (guided prompts), on the entry or inside ex;
   when they are missing the engine falls back to the older ex fields and to the default prompts below.
   Below the five lenses sits “Beyond the five”: name the method, context, it helps prove, earlier and later, into writing, and at Stretch
   two readings, a word and a question. Reads QUOTES[].ex: says · method · how · context · arg · earlier · later · into · rv · w · st. */
const LENSES=[
 ["m","Meaning","?","What does it mean?","First the plain sense, then what it suggests. Is there a method at work? Could it be read another way?"],
 ["i","Imagery","👁","What does it make us picture?","Is the picture really there, or is it a comparison? Is it an idea turned into something we can see?"],
 ["f","Feeling","♥","What feelings are created?","The character’s, the narrator’s and yours may all be different. What is the mood?"],
 ["a","Writer’s aims","🎯","Why present it like this?","Is Dickens criticising something, exposing it, or asking his readers to notice it?"],
 ["l","Link","🔗","How does it connect beyond this line?","Does the idea come back? Think of a theme, the order of the staves, or a fact about 1843 that changes the line."]];
const EX_LVLS=[[1,"Guided"],[2,"Prompted"],[3,"Icons"],[4,"Alone"]];
const exLvl=()=>{const n=+S.exl;return n>=1&&n<=4?n:1};
const exZoom=()=>V.exZoom||"passage";
/* an icon from the look (ART.lens5, or ART.lens used as an object), else a plain character */
const lensIcon=k=>{const A=typeof ART!=="undefined"&&(ART.lens5||ART.lens);const v=A&&typeof A==="object"||A instanceof String?A[k]:"";const L=LENSES.find(x=>x[0]===k);return v?String(v):`<span class="ic-txt" aria-hidden="true">${L[2]}</span>`};
/* Meaning uses ex.how, which says how the words work: the plain sense (ex.says) is already beside the line */
const lensModel=(q,k)=>{const e=q.ex||{};if(k==="m"&&e.how)return e.how;const m=(q.lens&&q.lens[k])||(e.lens&&e.lens[k]);if(m)return m;
  return {m:e.says,i:e.w&&e.w.note,f:"",a:e.arg,l:e.context}[k]||""};
const lensAsk=(q,k)=>{const e=q.ex||{};return (q.ask&&q.ask[k])||(e.ask&&e.ask[k])||LENSES.find(x=>x[0]===k)[4]};
/* the five lenses as a list (the Exam room, Step by step and Classroom use it) */
const lensStrip=()=>`<ol class="lenses lens-strip">${LENSES.map(L=>`<li class="lens-item" data-lens="${L[0]}"><span class="xp-ic" aria-hidden="true">${lensIcon(L[0])}</span> <b class="lens-n">${esc(L[1])}</b> <p class="lens-q">${esc(L[3])}</p> <p class="lens-m">${esc(L[4])}</p></li>`).join("")}</ol><p class="note">You do not need all five every time. Move between three sizes as you go: a word, the passage, the whole text.</p>`;
const exList=()=>QB.filter(q=>q.ex);
function exBox(cls,label,ao,body,d){return body?`<section class="ex-box ${cls}"${d?` data-d="${d}"`:""}><h4 class="ex-h">${esc(label)}${ao?` <span class="ao-tag">${ao}</span>`:""}${d>1?" "+lvlChip(d):""}</h4>${body}</section>`:""}
const exShort=q=>(q.text.length>80?q.text.slice(0,78)+"…":q.text);
function exQuoteHTML(q,e,mark){
  const z=exZoom();let t=esc(q.text);
  if((z==="word"||mark)&&e.w&&e.w.word){const w=esc(e.w.word),i=t.toLowerCase().indexOf(w.toLowerCase());if(i>=0)t=t.slice(0,i)+`<mark class="zw">${t.slice(i,i+w.length)}</mark>`+t.slice(i+w.length)}
  return q.sd?`<i>${t}</i>`:`“${t}”`}
/* the scene a line comes from (its lantern slide), and the past questions whose theme it carries */
const exPic=(id,cls)=>{const r=typeof partRef==="function"&&typeof slideArt==="function"?partRef(id):"";return /^[1-5]\.\d$/.test(r)&&frAllowed(+r[0])?slideArt(+r[0],+r.slice(2),cls):""};
const exPQs=q=>{const n={};arr(q.themes).forEach(t=>arr((IDL.find(i=>i.id===t)||{}).pastq).forEach(id=>{n[id]=(n[id]||0)+1}));return Object.keys(n).map(id=>PQ(id)).filter(Boolean).sort((a,b)=>n[b.id]-n[a.id]||b.year-a.year).slice(0,3)};
function exChainHTML(q,e){
  const link=ids=>arr(ids).filter(x=>QUOTE(x)).map(x=>`<button type="button" class="xb-lk" data-act="exGo" data-q="${x}">${exPic(x,"xb-pic")}${QUOTE(x).sd?"<i>":"“"}${esc(exShort(QUOTE(x)))}${QUOTE(x).sd?"</i>":"”"}<small>${esc(actLabel(QUOTE(x).act))}</small></button>`).join("");
  const earlier=link(e.earlier),later=link(e.later);
  return earlier||later?`<div class="xb-chain">${earlier?`<div><p class="mono">Earlier: what sets it up</p>${earlier}</div>`:""}<div class="xb-here"><p class="mono">This line</p>${exPic(q.id,"xb-pic")}<p>${esc(actLabel(q.act))}</p></div>${later?`<div><p class="mono">Later: where it pays off</p>${later}</div>`:""}</div>`:""}
const LENS_AO={m:["AO1","AO2"],i:["AO2"],f:["AO1","AO2"],a:["AO2","AO1"],l:["AO1","AO3"]};
/* one lens, after Hereafter's: the icon in a ring, the name, its AOs, one question; then the note and a model behind a link.
   Guided adds the longer prompt; Icons keeps only the ring and the name; On your own hides the five for one box. */
function lensBox(q,k){
  const L=LENSES.find(x=>x[0]===k),model=lensModel(q,k),id=q.id,ask=lensAsk(q,k);
  return `<section class="xp-l" data-lens="${k}" aria-label="${esc(L[1])}"><div class="xp-top"><span class="xp-ic" title="${esc(L[1])}">${lensIcon(k)}</span><h4 class="xp-h">${esc(L[1])}</h4><span class="xp-ao">${(LENS_AO[k]||[]).map(a=>`<span class="ao-tag">${a}</span>`).join("")}</span></div>
   <p class="xp-core">${esc(L[3])}</p>${ask&&ask!==L[3]?`<p class="xp-p">${esc(ask)}</p>`:""}
   <div class="xp-note">${ta("notes.lens."+id+"."+k,"Your note…",2,L[1]+": your note")}
   ${model?`<button type="button" class="showm" data-act="showModel" data-lab="Show a model note" aria-expanded="false">Show a model note</button><p class="lmodel" hidden>${rich(model,{plain:true})}</p>`:""}</div></section>`}
/* on a phone the five lenses are a row of icons with one card under them; a lens you have written a note for is ticked */
const lensNote=(id,k)=>{const n=U.notes&&U.notes.lens&&U.notes.lens[id];return !!(n&&String(n[k]||"").trim())};
const lensPick=id=>`<div class="xpk" role="group" aria-label="Choose a lens">${LENSES.map(L=>`<button type="button" class="xpk-b" data-act="exLens" data-lens="${L[0]}" aria-pressed="${(V.exOne||"m")===L[0]}"><span class="xp-ic" aria-hidden="true">${lensIcon(L[0])}</span><span>${esc(L[1])}</span>${lensNote(id,L[0])?`<span class="xpk-t">noted</span>`:""}</button>`).join("")}</div>`;
ACT.exLens=b=>{V.exOne=b.dataset.lens;const x=$("#dlg .xp");x.dataset.one=V.exOne;$$(".xpk-b",x).forEach(y=>y.setAttribute("aria-pressed",String(y===b)));
  $$(".xpk-b",x).forEach(y=>{const on=lensNote(V.exId,y.dataset.lens),t=$(".xpk-t",y);if(on&&!t)y.insertAdjacentHTML("beforeend",`<span class="xpk-t">noted</span>`);else if(!on&&t)t.remove()})};
function exHTML(id){
  const q=QUOTE(id);if(!q||!q.ex)return "";const e=q.ex,list=exList(),i=list.findIndex(x=>x.id===id),prev=list[i-1],next=list[i+1];
  const lvl=exLvl(),z=exZoom(),pt=typeof partOf==="function"?partOf(id):null,where=actLabel(q.act)+(pt?", "+pt.ref+" "+pt.t:q.moment?" · "+q.moment:"");
  const methods=arr(e.method).map(m=>{const t=TERM(m);return t?`<div><dt>${esc(t.term||m)}</dt><dd>${rich(t.def||"")} <button type="button" class="link" data-act="addWord" data-w="${esc(t.term||m)}" data-m="${esc(t.def||"")}">Keep term</button></dd></div>`:`<div><dt>${esc(m)}</dt></div>`}).join("");
  const chain=exChainHTML(q,e);
  const rv=arr(e.rv).length?`<div class="xb-rv">${arr(e.rv).map(r=>`<div><p class="lab">${esc(r.label||"One reading")}</p><p>${rich(r.text||"")}</p></div>`).join("")}</div><p class="note">Which has more evidence? The best answers choose one and still say what the other notices.</p>`:"";
  const st=e.st?`<p class="xb-q"><span class="lab">Argue it</span> ${rich(e.st)}</p>`:"";
  const help=`<details class="ex-set xsup"${V.exSet!=null?(V.exSet?" open":""):(S.show===1?" open":"")}><summary><span class="lab">Help me read it</span></summary>
   ${e.says?`<p class="xplain">${rich(e.says,{plain:true})}</p>`:""}
   <dl class="xwords">${e.w&&e.w.word?`<div><dt>${esc(e.w.word)}</dt><dd>${rich(e.w.note||"",{plain:true})}</dd></div>`:""}${methods}</dl></details>`,pqs=exPQs(q);
  const readAt=pt?`read.${pt.n}.${pt.pi+1}`:(q.act==="p"?"read.1":"");
  return `<div class="dlg-top"><div><p class="lab">${esc(where)}</p><h2 class="h2s" id="ex-title" tabindex="-1">Five ways to look at one line.</h2></div>
   <div class="ex-ctl"><span class="seg xp-lvls" role="group" aria-label="How much help">${EX_LVLS.map(([v,l])=>`<button type="button" data-act="exLvl" data-v="${v}" aria-pressed="${lvl===v}">${["","Guided","Prompted","Icons","Alone"][v]}</button>`).join("")}</span><button type="button" class="x" data-act="closeDlg">Close</button></div></div>
  <div class="xnav"><button type="button" class="btn sm" data-act="exStep" data-q="${prev?prev.id:""}" ${prev?"":"disabled"} aria-label="Earlier quotation">← Earlier</button><span class="lab">${i+1} of ${list.length} in the order of the novella</span><button type="button" class="btn sm" data-act="exStep" data-q="${next?next.id:""}" ${next?"":"disabled"} aria-label="Later quotation">Later →</button></div>
  <div class="xp" data-lvl="${lvl}" data-zoom="${z}" data-one="${V.exOne||"m"}">
   <div class="xp-q" data-who="${esc(q.who)}"><blockquote class="ex-q"><p>${exQuoteHTML(q,e,lvl<3)}</p></blockquote><p class="xp-cap lab">${esc(whoName(q.who,q))} · ${esc(pt?pt.ref:actLabel(q.act))}</p>${exPic(id,"xp-pic")}<div class="xp-qa">${keepBtn(id)}</div><div class="ex-meta">${themeChips(q.themes)}</div>${help}</div>
   ${lensPick(id)}${LENSES.map(L=>lensBox(q,L[0])).join("")}
   <div class="xp-solo"><p class="lab">Your analysis: meaning, image, feeling, aim, link</p>${ta("ex."+id+".note","Picture the five icons round the line. Which of them open it up?",6,"Your explosion of this quotation")}
    <div class="row"><button type="button" class="btn sm" data-act="exLvl" data-v="3">Show me the icons</button><button type="button" class="showm" data-act="showAllModels" aria-expanded="false">Show the five model notes</button><div class="lmodel xp-models" hidden>${LENSES.map(L=>lensModel(q,L[0])?`<p><b>${esc(L[1])}.</b> ${rich(lensModel(q,L[0]),{plain:true})}</p>`:"").join("")}</div></div></div>
  </div>
  <p class="xtip">You do not need all five every time. Keep moving from the word, to the sentence, to the whole novella.</p>
  ${e.into?`<button type="button" class="xb-rev" data-act="showModel" data-lab="Tap to compare with a model" aria-expanded="false"><span class="mono">Into writing</span> Turn your notes into two or three sentences first. Then tap to compare with a model.</button><div class="xb-into" hidden><p class="lab">A model, not the answer</p><p>${rich(e.into,{plain:true})}</p><p class="row"><button type="button" class="link" data-act="copyInto" data-q="${id}">Copy the model</button></p></div>`:""}
  <section class="xuse">
   <div class="xuse-arg ex-box ex-arg"><p class="lab">Use it as evidence <span class="ao-tag">AO1</span></p>${chain}${pqs.length?`<p class="xpqs"><span class="lab">Past questions it could help with</span> ${pqs.map(p=>`<button type="button" class="btn sm" data-go="decode.${esc(p.id)}">${esc(p.focus.replace(/^./,c=>c.toUpperCase()))} <small>${esc(String(p.year||"Specimen"))}</small></button>`).join("")}</p>`:""}</div>
   ${e.context?`<div class="xuse-ctx ex-box ex-context"><p class="lab">Context that sharpens it <span class="ao-tag">AO3</span></p><p>${rich(e.context,{plain:true})}</p>${goBtn("context","Open the context pages","sm")}</div>`:""}
  </section>
  ${rv||st?`<details class="xst ex-box ex-stretch" data-d="3"${S.show===3?" open":""}><summary><span class="lab">Stretch</span> Two readings, and a question to argue</summary>${rv}${st}</details>`:""}
  <div class="dlg-foot"><span class="row">${readAt?`<button type="button" class="btn" data-go="${readAt}">Read it in the novella</button>`:""}<button type="button" class="btn" data-go="${q.act!=null&&ACTN(q.act)?"act."+q.act:"play"}">Open ${esc(actLabel(q.act))}</button><button type="button" class="btn" data-go="exam">How this earns marks</button></span></div>`}
function openExplode(id,opener){
  const q=QUOTE(id);if(!q||!q.ex){toast("There is nothing to explode here yet");return}
  const d=$("#dlg");V.exId=id;if(opener)V.exOpener=opener;d.innerHTML=exHTML(id);wordHelp(d);d.className="ex-dlg";/* a new quotation bursts open; a redraw of the same one (exRedraw) stays still */d.dataset.who=q.who;d.dataset.actn=q.act;
  openDlg(d);d.scrollTop=0;const h=$("#ex-title");if(h)h.focus({preventScroll:true});
  try{const k="ex."+id;U.notes.seenEx=U.notes.seenEx||{};if(!U.notes.seenEx[id]){U.notes.seenEx[id]=1;saveSoon()}}catch(e){}
  try{eggCheckEx()}catch(e){}
}
function exRedraw(){const d=$("#dlg");if(d.open&&V.exId){const y=d.scrollTop,ae=document.activeElement,k=ae&&d.contains(ae)&&ae.dataset&&ae.dataset.act?[ae.dataset.act,ae.dataset.v]:null;
  d.innerHTML=exHTML(V.exId);wordHelp(d);d.classList.add("ex-still");d.scrollTop=y;if(k){const el=$$(`#dlg [data-act="${k[0]}"]`).find(x=>x.dataset.v===k[1]);if(el)try{el.focus({preventScroll:true})}catch(e){}}}}
ACT.explode=b=>{openExplode(b.dataset.q,b)};
/* the dialog's controls fold into one line under the title, so the quotation comes first; open or shut is kept for the visit */
document.addEventListener("toggle",e=>{const t=e.target;if(t&&t.matches&&t.matches("#dlg .ex-set"))V.exSet=t.open},true);
ACT.exGo=b=>{openExplode(b.dataset.q)};
ACT.exStep=b=>{if(b.dataset.q&&!b.disabled)openExplode(b.dataset.q)};
ACT.showModel=b=>{const m=b.nextElementSibling;m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));
  if(b.classList.contains("xb-rev")){if(m.hidden)b.innerHTML=`<span class="mono">Try it first</span> Turn your notes into two or three sentences. Then tap to compare with a model.`;else b.innerHTML=`<span class="mono">Hide the model</span>`}
  else b.textContent=m.hidden?(b.dataset.lab||"Show a model note"):"Hide the model note"};
ACT.showAllModels=b=>{const m=b.nextElementSibling;m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));b.textContent=m.hidden?"Show the five model notes":"Hide the model notes"};
ACT.exLvl=b=>{S.exl=+b.dataset.v;save();exRedraw();try{boardRefresh()}catch(e){}};
ACT.exZoom=b=>{V.exZoom=b.dataset.v;exRedraw();try{boardRefresh()}catch(e){}};
document.addEventListener("keydown",e=>{const d=$("#dlg");if(!d||!d.open||/input|textarea|select/i.test(document.activeElement.tagName))return;
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const bs=$$('#dlg [data-act="exStep"]');const t=e.key==="ArrowRight"?bs[1]:bs[0];if(t&&!t.disabled){e.preventDefault();ACT.exStep(t)}}});
/* dialogs close on a click on their backdrop; focus goes back to what opened them */
["dlg","sdlg","edlg"].forEach(id=>{const d=document.getElementById(id);if(!d)return;
  d.addEventListener("click",e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});
  d.addEventListener("close",()=>{if(id==="dlg"){V.exId=null;const o=V.exOpener;V.exOpener=null;if(o&&o.isConnected&&o.getClientRects().length)try{o.focus()}catch(e){}}})});
