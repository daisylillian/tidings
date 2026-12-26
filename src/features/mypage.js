/* ================= A PAGE OF YOUR OWN =================
   #sheets.mine: one side of A4 made from what this pupil has kept, missed and written, with a picture on one side of a fold and the line on the other,
   so that it can be used to test yourself. Three empty places are filled with core lines, and say so. It reads the saved work and changes nothing.
   The way in is at the top of My notebook. */
const mpKept=()=>U.saved.slice().sort((a,b)=>b.t-a.t).map(s=>s.id).filter(id=>QUOTE(id)&&qOK(id));
const mpLines=()=>{const k=mpKept().slice(0,6),add=QB.filter(q=>q.core&&qOK(q.id)&&!k.includes(q.id)),out=k.map(id=>({q:QUOTE(id),own:true}));
  /* the core lines that join come from the staves with nothing kept yet */
  while(out.length<6&&add.length){const has=new Set(out.map(x=>String(x.q.act))),i=Math.max(0,add.findIndex(q=>!has.has(String(q.act))));out.push({q:add.splice(i,1)[0]})}
  return out.sort((a,b)=>QB.indexOf(a.q)-QB.indexOf(b.q))};
/* questions still missed: the ones got wrong most often come first */
const mpMissed=()=>notYet().sort((a,b)=>U.rc[b.id].w-U.rc[a.id].w).slice(0,4).map(it=>{
  if(it.type==="tf"){const t=tfOf(TF_L[it.i]);return `${rich(t.s,{plain:true})} <b>${t.a?"True":"False"}.</b> ${rich(t.why,{plain:true})}`}
  const q=QUOTE(it.q);return q?`“${esc(q.text)}” <b>${esc(whoName(q.who,q))}</b>, ${esc(actLabel(q.act))}`:""}).filter(Boolean);
const mpCut=(t,n)=>t.length<=n?t:t.slice(0,n).replace(/\s+\S*$/,"")+" …";
const mpAny=()=>U.saved.length||notYet().length||nbWritten().length;
const mpSheet=()=>{const L=mpLines(),own=L.filter(x=>x.own).length,miss=mpMissed(),W=nbWritten().slice(0,own&&miss.length>3?2:3),left=ACTL.filter(a=>!U.studied["act."+a.n]).map(a=>actLabel(a.n));
  return shTop("My revision page",(own?"":"Six lines worth knowing. Press Keep beside others and they take their place. ")+"Fold the page down the middle line. Look at the picture, say the line, then turn over to check.")+`
  <ol class="mp-l">${L.map(({q,own:o})=>{const r=partRef(q.id);return `<li><div class="mp-a">${r?slideArt(...r.split(".")):`<span class="slide mp-0"></span>`}<p><b>${esc(whoName(q.who,q))}</b>${esc(actLabel(q.act))}${q.moment?"<br>"+esc(q.moment):""}</p></div><div class="mp-b"><p class="mp-q">“${esc(q.text)}”</p><p>${q.ex&&q.ex.says?esc(q.ex.says):""}${o||!own?"":` <i>A line worth adding.</i>`}</p></div></li>`}).join("")}</ol>
  ${miss.length?`<section><h3>Still to get right</h3><ul class="mp-m">${miss.map(x=>`<li>${x}</li>`).join("")}</ul></section>`:""}
  ${W.length?`<section><h3>In my own words</h3>${W.map(r=>`<p class="mp-w"><b>${esc(r.name)}${r.what?", "+esc(r.what):""}.</b> ${esc(mpCut(r.t.join(" "),190))}</p>`).join("")}</section>`:`<section><h3>In my own words</h3><p class="sh-hint">What does Dickens want us to think about Scrooge? One sentence.</p>${shLines(3)}</section>`}
  <section class="mp-e"><h3>What I will do next</h3>${left.length?`<p class="sh-hint">Not marked as read yet: ${left.join(", ")}.</p>`:""}${shLines(miss.length&&W.length?1:2)}</section>`};
SHEETS.unshift(["mine","My revision page","The lines you kept, what you missed, and your own words.",()=>[["",""]],mpSheet]);
{const _b=VIEWS.book;VIEWS.book=()=>_b().replace('<p class="bu-n">',m=>`<p class="mp-go">${goBtn("sheets.mine","Print my revision page")}<span class="note">${mpAny()?"One side of A4, made from this notebook.":"One side of A4. It starts with six good lines, and yours take their place."}</span></p>`+m)}
