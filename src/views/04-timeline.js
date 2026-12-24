/* ================= TIMELINE: the text as a line of moments =================
   As Hereafter's Timeline shows Macbeth (Daisy, 12 Dec 2026): the whole text on one line at the top, then the act or stave
   with its big question, a row of moment cards, and the open moment (what happens, the lines from it, what changes).
   #play.<n>.<i> opens moment i of act or stave n; #play opens the last moment opened this visit, or the first.
   TL_GROUPS() is the one place that knows where the moments come from (see the adapter at the foot of this file). */
const tlRoman=n=>["","I","II","III","IV","V","VI"][n]||String(n);
function tlPick(a,b){const G=TL_GROUPS();if(!G.length)return null;
  let g=G.find(x=>String(x.n)===String(a));if(!g&&V.tl)g=G.find(x=>String(x.n)===String(V.tl.n));if(!g)g=G[0];
  let i=parseInt(b,10);if(!(i>=1&&i<=g.ms.length))i=(!a&&V.tl&&String(V.tl.n)===String(g.n))?V.tl.i:1;
  V.tl={n:g.n,i};return {G,g,m:g.ms[i-1],i}}
function timelineHTML(a,b){
  const P=tlPick(a,b);if(!P)return "";const {G,g,m,i}=P;
  const all=G.flatMap(x=>x.ms),at=all.indexOf(m),prev=all[at-1],next=all[at+1],x=ACTN(g.n)||{};
  /* where the content gives a tune, the line of moments is drawn as a musical stave: one note for each moment (see TUNE) */
  const nt=mm=>arr(TUN[mm.n])[mm.i-1],tune=all.every(nt),now=tune&&nt(m);
  const line=`<section class="tl${tune?" tl-tune":""}" aria-label="${esc(TL_WHOLE)}"><div class="tl-top"><p class="tl-l">${esc(TL_WHOLE)}</p>${tune?`<button type="button" class="btn sm tl-hear" data-act="tuneHear">${TUNE_ON?"Stop":"Hear the tune"}</button>`:""}</div><div class="tl-line">${G.map(gr=>`<div class="tl-g${gr===g?" on":""}" style="flex:${gr.ms.length}">
     <button type="button" class="tl-gh" data-go="play.${gr.n}.1"><span class="tl-r">${tlRoman(gr.n)}</span> ${esc(gr.tag||"")}</button>
     <div class="tl-dots">${gr.ms.map(mm=>`<button type="button" class="tl-d${mm===m?" on":""}${tune&&nt(mm)[0]>4?" dn":""}"${tune?` style="--p:${nt(mm)[0]}"`:""} data-go="play.${mm.n}.${mm.i}" title="${esc(mm.n+"."+mm.i+" "+mm.t)}" aria-label="${esc(mm.n+"."+mm.i+", "+mm.t)}"${mm===m?' aria-current="step"':""}><i></i><span>${mm.n}.${mm.i}</span></button>`).join("")}</div></div>`).join("")}</div>${tune?`<div class="tl-say"><p><b>${m.n}.${m.i}</b> ${rich(now[1])}</p><p class="note">Dickens calls his chapters staves, as if the story were a carol. Here the higher the note, the more warmly Scrooge treats other people. It is one reading: which note would you move?</p></div>`:""}</section>`;
  const card=mm=>`<button type="button" class="tl-card${mm===m?" on":""}" data-go="play.${mm.n}.${mm.i}"${mm===m?' aria-current="true"':""}>${mm.sym&&artOf("symbol",mm.sym)?`<span class="tl-sym" aria-hidden="true">${artOf("symbol",mm.sym)}</span>`:""}<span class="tl-no">${mm.n}.${mm.i}</span><b>${esc(mm.t)}</b>${mm.sum?`<span class="tl-s">${esc(tlShort(mm.sum))}</span>`:""}${mm===m?`<span class="tl-open">Open</span>`:""}</button>`;
  const qs=arr(m.q).filter(id=>QUOTE(id));
  const mo=`<article class="tl-mo" aria-labelledby="tl-t">
   <div class="tl-main"><p class="tl-meta">${esc(actLabel(g.n))} · Moment ${i} of ${g.ms.length}</p>
    <div class="tl-th"><h3 id="tl-t">${esc(m.t)}</h3>${m.sym&&artOf("symbol",m.sym)?`<span class="tl-big" aria-hidden="true">${artOf("symbol",m.sym)}</span>`:""}</div>
    ${m.sum?`<p class="tl-lab">What happens</p><p class="tl-sum">${rich(m.sum)}</p>`:""}
    ${qs.length?`<p class="tl-lab">${qs.length>1?"Lines from this moment":"The line from this moment"}</p>${qcards(qs,{limit:3})}`:""}
    ${m.look?`<p class="tl-lab">Look closer</p><p class="tl-look">${rich(m.look)}</p>`:""}
    <p class="tl-go">${m.read?goBtn(m.read,TL_READ,"sm pri"):""}${goBtn("act."+g.n,"Open the "+actLabel(g.n)+" page","sm")}</p></div>
   <aside class="tl-side">${x.turning?`<p class="tl-lab">Where ${esc(actLabel(g.n))} turns</p><p>${rich(x.turning)}</p>`:""}${x.reveals?`<p class="tl-lab" data-d="2">What we learn</p><p data-d="2">${rich(x.reveals)}</p>`:""}</aside>
   <nav class="tl-pn" aria-label="Moments">${prev?`<button type="button" class="tl-pv" data-go="play.${prev.n}.${prev.i}"><span>Previous · ${prev.n}.${prev.i}</span><b>${esc(prev.t)}</b></button>`:"<span></span>"}${next?`<button type="button" class="tl-nx" data-go="play.${next.n}.${next.i}"><span>Next · ${next.n}.${next.i}</span><b>${esc(next.t)}</b></button>`:"<span></span>"}</nav>
  </article>`;
  return `${line}${artOf("pcard",g.n)?`<figure class="tl-scene" aria-hidden="true">${artOf("pcard",g.n)}</figure>`:""}${head(actLabel(g.n),(x.title||actLabel(g.n))+".",x.summary||"")}${g.bigQ?`<p class="tl-bq"><span>Big question</span> ${rich(g.bigQ)}</p>`:""}
   <div class="tl-cards" style="--n:${g.ms.length}">${g.ms.map(card).join("")}</div>${mo}`}
/* Hear the tune: plays the notes in order, lighting each one. Only ever on this button, so it does not wait for Settings, Sound */
let TUNE_ON=null;
function tuneStop(){if(!TUNE_ON)return;TUNE_ON.t.forEach(clearTimeout);try{TUNE_ON.ac.close()}catch(e){}TUNE_ON=null;$$(".tl-d.sing").forEach(d=>d.classList.remove("sing"));const b=$(".tl-hear");if(b)b.textContent="Hear the tune"}
ACT.tuneHear=b=>{if(TUNE_ON){tuneStop();return}
  let ac;try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){toast("This browser can’t play the tune.");return}
  const F=[293.66,329.63,369.99,392,440,493.88,554.37,587.33,659.25,739.99],step=.34,on=TUNE_ON={ac,t:[]};b.textContent="Stop";
  let at=.08;TL_GROUPS().forEach(g=>g.ms.forEach((mm,k)=>{const n=arr(TUN[mm.n])[mm.i-1];if(!n)return;const len=k===g.ms.length-1?step*2:step,t=ac.currentTime+at,o=ac.createOscillator(),v=ac.createGain();
    o.type="triangle";o.frequency.value=F[n[0]];v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.16,t+.02);v.gain.exponentialRampToValueAtTime(.0001,t+len*1.25);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+len*1.3);
    on.t.push(setTimeout(()=>{$$(".tl-d.sing").forEach(d=>d.classList.remove("sing"));const d=$(`.tl-d[data-go="play.${mm.n}.${mm.i}"]`);if(d)d.classList.add("sing")},at*1000));at+=len}));
  on.t.push(setTimeout(tuneStop,(at+.4)*1000))};
window.addEventListener("hashchange",()=>setTimeout(()=>{if(TUNE_ON&&!$(".tl-hear"))tuneStop()},50));
const tlShort=s=>{s=String(s).replace(/<[^>]+>/g,"");const c=s.search(/[.;:](\s|$)/);return (c>20&&c<110?s.slice(0,c):s.length>96?s.slice(0,92).replace(/\s+\S*$/,"")+" …":s)};

/* adapter: the moments come from PARTS and READING; each bank line sits in the moment where it falls in the text (partOf) */
const TL_WHOLE="The whole novella as a tune · tap a note",TL_READ="Read it in the novella";
let TL_CACHE=null;
function TL_GROUPS(){if(TL_CACHE)return TL_CACHE;const M=typeof MOMENTS!=="undefined"?MOMENTS:{};
  return TL_CACHE=ACTL.filter(a=>PRT[a.n]).map(a=>({n:a.n,tag:PRT[a.n].tag,bigQ:(M[a.n]||{}).bigQ,ms:arr(PRT[a.n].parts).map((p,k)=>{
    const R=(typeof READING!=="undefined"&&READING[a.n+"."+(k+1)])||{};
    return {n:a.n,i:k+1,t:p.t,sum:R.sum||"",sym:R.sym,look:R.look,read:`read.${a.n}.p${k+1}`,q:QB.filter(q=>{const o=partOf(q.id);return o&&o.n===+a.n&&o.k===k}).map(q=>q.id)}})}))}
