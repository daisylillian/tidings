/* ================= VIEWS: My notebook, classroom ================= */
const trailRows=()=>arr(U.notes.trail).map(s=>String(s).split("\t")).filter(x=>x[0]&&x[1]);
const ago=iso=>{const d=Date.now()-new Date(iso).getTime();if(!(d>=0))return "";const m=Math.round(d/6e4);return m<2?"just now":m<60?m+" minutes ago":m<1440?Math.round(m/60)+" hours ago":Math.round(m/1440)+" days ago"};
function keptCard(s){const q=QUOTE(s.id);
  return `<article class="quote kept-card kept" data-q="${esc(s.id)}" data-who="${q?esc(q.who):""}"><blockquote class="q-text"><p>${q?qtext(q):"“"+esc(s.q)+"”"}</p></blockquote><p class="q-meta"><span class="q-who">${q?esc(whoName(q.who,q)):""}</span><span class="q-where">${q?esc(actLabel(q.act)):""}${s.l?" · "+esc(s.l):""}</span></p>
   <label class="lab" for="${fid("bookNotes."+s.id)}">Your note</label>${ta("bookNotes."+s.id,"Why does this line matter?",2,"Your note on this line")}
   <div class="q-actions">${q?lensBtn(s.id):""}${keepBtn(s.id)}</div></article>`}
const notedEx=()=>{const l=nb("lens")||{};const has=id=>(U.ex&&U.ex[id]&&String(U.ex[id].note||"").trim())||(isObj(l[id])&&Object.keys(l[id]).some(k=>String(l[id][k]||"").trim()));return [...new Set(Object.keys(U.ex||{}).concat(Object.keys(l)))].filter(has)};
const doneSteps=()=>{let n=0;Object.keys(U.steps||{}).forEach(q=>Object.keys(U.steps[q]||{}).forEach(k=>{if(String(U.steps[q][k]||"").trim())n++}));return n};
VIEWS.book=()=>{
  const kept=U.saved.slice().sort((a,b)=>b.t-a.t);const noted=notedEx();const trail=trailRows();
  const acts=ACTL.filter(a=>U.studied["act."+a.n]).length;const looked=Object.keys(nb("seenEx")||{}).length;
  const answered=0;
  const w=U.words;
  return `${head("Yours","My notebook","What you keep: lines, notes, words and the pages you have been to. It lives in this browser. Save it to a file from Save or move my work, below.")}
  ${panel("kept",`Kept lines (${kept.length})`,kept.length?`<div class="quotes">${kept.map(keptCard).join("")}</div>`:`<p class="note">Nothing kept yet. Press Keep beside a quotation and it stays here.</p><p class="row">${goBtn("quotes","Find lines to keep","sm")}</p>`)}
  ${panel("notes","Your notes and drafts",(noted.length||doneSteps()||answered?`<ul class="list">${noted.length?`<li>${noted.length} note${noted.length===1?"":"s"} on quotations: ${noted.slice(0,8).map(id=>`<button type="button" class="qchip" data-act="explode" data-q="${esc(id)}">${QUOTE(id)?esc(QUOTE(id).text.slice(0,36))+"…":esc(id)}</button>`).join(" ")}</li>`:""}${doneSteps()?`<li>${doneSteps()} step${doneSteps()===1?"":"s"} written in Step by step. ${goBtn("steps","Open","sm")}</li>`:""}${answered?`<li>${answered} Interrogation answer${answered===1?"":"s"}. ${goBtn("games.interrogate","Open","sm")}</li>`:""}</ul>`:`<p class="note">Notes you write in an explosion and in Step by step will gather here.</p>`))}
  ${panel("words",`Terms (${w.length})`,w.length?`<ul class="list words">${w.map((x,i)=>`<li><b>${esc(x.w)}</b> ${esc(x.m)} <button type="button" class="link" data-act="dropWord" data-i="${i}">Remove</button></li>`).join("")}</ul>`:`<p class="note">Press “Keep term” next to a method in an explosion to collect it here.</p>`,{d:2})}
  ${panel("seals","Seals",sealsHTML())}
  ${panel("progress","Your progress",`<ul class="list progress"><li>Staves read: ${acts} of ${ACTL.length}</li><li>Quotations looked closer at: ${looked} of ${QB.filter(q=>q.ex).length}</li><li>Lines kept: ${kept.length}</li><li>Games: ${[["who","Who said it?"],["tf","True or false"],["order","Order the story"],["gap","Fill the gap"]].map(([k,l])=>best(k,"best")?l+" best "+best(k,"best"):"").filter(Boolean).join(", ")||"not played yet"}</li><li>Reviews due: ${dueToday()} ${goBtn("games.review","Review today","sm")}</li><li>Reviews finished: ${cnt("review")}</li><li>Topper’s list: ${U.eggs.length} of ${EGGS.length} found ${goBtn("edna","Open","sm")}</li></ul>`)}
  ${panel("trail","Your trail",trail.length?`<ol class="trail">${trail.slice(0,12).map(([k,t,iso])=>`<li><button type="button" class="link" data-go="${esc(k)}">${esc(t)}</button> <span class="note">${esc(ago(iso))}</span></li>`).join("")}</ol>`:`<p class="note">The pages you open will appear here.</p>`)}
  ${panel("mywork","Save or move my work",`<div class="bp-sw"><p>Save everything in this notebook to a file, or bring it back from one. Do this before you clear your browser, and to move to another computer.</p><div class="row"><button type="button" class="btn pri" data-sw-open>Save or move my work</button></div></div>`)}`};
ACT.dropWord=b=>{const i=+b.dataset.i;if(U.words[i]){U.words.splice(i,1);save();rerender()}};
ACT.addWord=b=>{const w=b.dataset.w;if(!U.words.some(x=>x.w.toLowerCase()===w.toLowerCase())){U.words.push({w,m:b.dataset.m||"",h:""});save();toast("Added to your terms")}else toast("Already in your terms")};

/* ---------- classroom: boards for the front of the room ---------- */
const BOARDS=[["donow","Do Now"],["quote","A line"],["explode","Explode a line"],["voice","How is it said?"],["hinge","Hinge question"],["debate","Debate line"],["argue","Argue it"],["cold","Cold call"],["exit","Exit ticket"],["model","Model paragraphs"],["grade","Guess the grade"],["bingo","Bingo"],["pastq","A question"],["timer","Timer"]];
/* the boards by the part of a lesson they suit; a board no group names goes in the last */
const CLS_GROUPS=[["To start",["donow","moment","cold","timer"]],["To teach",["quote","explode","voice","hinge","argue","debate","pastq","model"]],["To check",null]];
/* the focus: the whole text, one character or one stave. The boards that can follow it do. */
const clsFocus=()=>V.clsF||{k:"all",id:""};
/* We have read up to (Hereafter's control): boards never use a line from beyond the act the class has reached */
const clsUp=()=>V.clsUp||"";const upOk=x=>!clsUp()||x==null||x.act==null||actNo(x.act)<=+clsUp();
const inFocus=q=>{if(!upOk(q))return false;const f=clsFocus();return f.k==="all"||(f.k==="person"&&q.who===f.id)||(f.k==="act"&&String(q.act)===String(f.id))};
const tagFocus=x=>{if(!upOk(x))return false;const f=clsFocus();return f.k==="all"||(f.k==="person"&&x.who===f.id)||(f.k==="act"&&String(x.act)===String(f.id))};
const focusName=()=>{const f=clsFocus();return f.k==="person"?whoName(f.id):f.k==="act"?actLabel(f.id):"the whole novella"};
const focusQ=ex=>{const l=QB.filter(q=>(!ex||q.ex)&&inFocus(q));if(l.length)return l;const u=QB.filter(q=>(!ex||q.ex)&&upOk(q));return u.length?u:QB.filter(q=>!ex||q.ex)};
/* a Do Now made from the focus: who says it, when, and what happens next */
function clsDoNow(){
  const qs=shuffle(focusQ(false).filter(q=>!q.sd)).slice(0,3).map(q=>({q:`Who says “${q.text}”, and in which stave?`,a:`${whoName(q.who,q)}, ${actLabel(q.act)}.`}));
  const f=clsFocus(),p=f.k==="person"?PERSON(f.id):null,a=f.k==="act"?ACTN(f.id):null;
  const extra=[];
  if(p)extra.push({q:`Say one thing about ${p.name} in a sentence, with a quotation.`,a:p.tag||p.role||""});
  if(a&&arr(a.onstage)[0])extra.push({q:`What happens in ${actLabel(a.n)}, in two sentences?`,a:String(a.reveals||a.turning||"")});
  if(!p&&!a){const d=shuffle(arr(SOONC&&SOONC.doNow));return d.slice(0,2).concat(qs).slice(0,5)}
  return qs.concat(extra).slice(0,5)}
/* ---------- pieces the boards share ---------- */
/* a board opens on a line everyone should know, not on whatever comes first in the bank */
const bdFirst=l=>(l.find(q=>q.core&&actNo(q.act)>0)||l[0]||{}).id;
const bdPic=id=>{const r=partRef(id);return r?slideArt(r.split(".")[0],r.split(".")[1],"bd-pic"):""};
const BD_FLAME=`<svg viewBox="0 0 20 34" aria-hidden="true"><path d="M10 34V22" stroke="#2b2419" stroke-width="2"/><path d="M10 1C14 9 18 14 18 19A8 8 0 0 1 2 19C2 14 6 9 10 1Z" fill="#e8a13a"/><path d="M10 11C12 15 14 17.500 14 20A4 4 0 0 1 6 20C6 17.500 8 15 10 11Z" fill="#fbe7a6"/></svg>`;
/* a pasteboard figure for each vote: five coats and three hats, in turn */
const bdMan=i=>{const c=["#a5342f","#4c8a63","#c99a3a","#5f7f9e","#8d6a9b"][i%5],h=["<path d=\"M4 6h12M6 6V1h8v5\"/>","<path d=\"M4 7Q10 -1 16 7Z\"/>","<path d=\"M5 6Q10 2 15 6\"/>"][i%3];return `<svg viewBox="0 0 20 36"><path d="M7 14h6l4 15H3Z" fill="${c}"/><path d="M7 29v6M13 29v6" stroke="#f1e6cf" stroke-width="2"/><circle cx="10" cy="9" r="5" fill="#f3dcc0"/><g fill="#14100c" stroke="#14100c" stroke-width="1.6">${h}</g></svg>`};
/* hands counted for one question: n now, was before the last "Vote again", log to take the last one off. Kept only while the page is open */
const bdVotes=(k,len)=>{const A=V.bdV||(V.bdV={});return A[k]||(A[k]={n:Array(len).fill(0),was:null,log:[]})};
const bdUndo=(k,v)=>v.log.length?`<button type="button" class="btn" data-act="bdOff" data-k="${k}">Take one off</button>`:"";
const bdRedraw=id=>{const y=scrollY;rerender();scrollTo(0,y);const e=id&&$("#"+id);if(e)e.focus({preventScroll:true})};
/* Cold call: the same character, asked five ways, from a plain fact to the writer's reasons. The last two need the whole novella */
const BD_MANY=["children","collectors","joe"];
function coldWays(p){const up=+clsUp()||5,n=p.name.replace(/^The /,"the "),many=BD_MANY.includes(p.id),acts=Object.keys(p.byAct||{}).filter(a=>+a>0&&+a<=up),a=acts[(V.clsCn||0)%Math.max(1,acts.length)],k=arr(p.key).map(QUOTE).filter(q=>q&&actNo(q.act)<=up).slice(0,2),rv=arr(p.readings);
  const W=[["fact","A fact",`Tell me one thing about ${esc(n)}.`,up<5?(p.byAct||{})[acts[0]]||p.tag||"":p.role||p.tag||""]];
  if(a)W.push(["does","What happens",`What ${many?"do":"does"} ${esc(n)} do in ${actLabel(a)}?`,p.byAct[a]]);
  if(k.length)W.push(["line","A line",`Give me a line you would use to write about ${esc(n)}.`,k.map(q=>"“"+esc(q.text)+"”").join(" or ")]);
  if(up>4&&rv[1])W.push(["see","Another view",`${rv[0].text} What else could somebody say?`,rv[1].text]);
  if(up>4&&p.stretch)W.push(["why","The writer",p.stretch,p.foil?`To help, compare ${many?"them":"this character"} with ${esc(((PERSON(p.foil.id)||{}).name||whoName(p.foil.id)).replace(/^The /,"the "))}. ${p.foil.why}`:""]);
  return W}
/* a seat number out of a hat: every number comes up once before any comes up twice */
const bdHat=()=>{const d=V.dip||(V.dip={n:30,left:[],at:0});return `<div class="bd-hat"><svg viewBox="0 0 160 150" role="img" aria-label="${d.at?"Number "+d.at:"A top hat"}"><clipPath id="bdhc"><path d="M0 -20H160V80Q80 98 0 80Z"/></clipPath><ellipse cx="80" cy="78" rx="66" ry="10" fill="#0c0908" stroke="#cdbb95" stroke-width="2"/><g clip-path="url(#bdhc)"><g class="bd-card${d.at?" up":""}"${d.new?' data-new=""':""}><rect x="50" y="6" width="60" height="76" rx="3" fill="#f6ecd4" stroke="#14100c" stroke-width="2"/><text x="80" y="54" text-anchor="middle">${d.at||""}</text></g></g><path d="M14 78Q80 96 146 78Q80 66 14 78Z" fill="none"/><path d="M14 78Q80 100 146 78Q142 90 116 92L110 142Q80 152 50 142L44 92Q18 90 14 78Z" fill="#1b1613" stroke="#cdbb95" stroke-width="2" stroke-linejoin="round"/><path d="M45 97Q80 107 115 97L114 109Q80 119 46 109Z" fill="#a5342f"/></svg><button type="button" class="btn" id="bd-dip" data-act="bdDip">Draw a seat number</button><label for="bd-n">from 1 to <input class="inp" id="bd-n" type="number" min="2" max="40" inputmode="numeric" data-ch="bdN" value="${d.n}"></label></div>`};
/* only methods that a line in the bank can call */
const bgCard=()=>shuffle(termList().filter(t=>QB.some(q=>q.ex&&frAllowed(q.act)&&arr(q.ex.method).includes(t.id)))).slice(0,9).map(t=>t.id),BG_ROWS=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
/* thirty cards, six to a sheet, drawn only for the printer */
const bgSet=()=>`<div class="bg-set" data-print="bingoset">${Array.from({length:30},()=>`<div class="bg-c"><b>A Christmas Carol: methods bingo</b><div>${bgCard().map(id=>`<span>${esc((TERM(id)||{}).term||id)}</span>`).join("")}</div></div>`).join("")}</div>`;
/* after a hinge question: where most hands went wrong, the picture to go back to, and a second question to see if it has gone in */
function hingeBack(h,H,v){if(!h.m||!h.again)return "";const [n,k]=h.m.split("."),R0=H.o.indexOf(h.right),w=v.n.map((c,i)=>i===R0?0:c),top=Math.max(...w),at=w.indexOf(top);
  return `<div class="bd-go">${slideArt(n,k,"bd-pic")}<div><p>${top>0&&top>=v.n[R0]?`<b>The answer is ${"ABCD"[R0]}, and many of you chose ${"ABCD"[at]}.</b> Go back to this moment together, then ask:`:`<b>The answer is ${"ABCD"[R0]}.</b> To see if it has gone in, ask:`}</p><p class="bd-ag">${rich(h.again[0],{plain:true})}</p><p>${hold(rich(h.again[1],{plain:true}))}</p>${goBtn("read."+n+".p"+k,actLabel(n)+": "+PRT[n].parts[k-1].t,"sm")}</div></div>`}
function boardBody(k){
  if(k==="donow"){const dn=V.clsDn||(V.clsDn=clsDoNow());return `<ol class="board-q bd-do">${dn.map(x=>`<li><p>${rich(x.q)}</p>${x.a?`<p>${hold(rich(x.a))}</p>`:""}</li>`).join("")}</ol><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="donow">New Do Now</button><button type="button" class="btn" data-act="bdShow">Show every answer</button></p>`}
  if(k==="quote"){const pool=focusQ(true);const id=V.clsQ&&QUOTE(V.clsQ)?V.clsQ:bdFirst(pool);V.clsNow=id;if(!id)return empty("No quotations yet");
    const q=QUOTE(id),pic=bdPic(id);
    return `<label class="qf-f" for="cls-q"><span class="lab">Line</span><select id="cls-q" data-ch="clsQ">${pool.map(x=>`<option value="${x.id}"${x.id===id?" selected":""}>${esc(x.text.slice(0,80))}</option>`).join("")}</select></label><div class="bd-line${pic?" pic":""}">${pic}<div><p class="bd-q">${qtext(q)}</p><dl class="bd-qa"><div><dt>Who says it, and when?</dt><dd>${hold(esc(whoName(q.who,q)+", "+actLabel(q.act)+(q.moment?": "+q.moment:"")))}</dd></div><div><dt>What does it show?</dt><dd>${hold(rich((q.ex&&q.ex.says)||"",{plain:true}))}</dd></div></dl></div></div><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="quote">A different line</button>${lensBtn(id)}</p>`}
  if(k==="explode"){const pool=focusQ(true);const id=V.clsE&&QUOTE(V.clsE)&&QUOTE(V.clsE).ex?V.clsE:bdFirst(pool);V.clsNow=id;if(!id)return empty("No quotations yet");
    const q=QUOTE(id),lvl=exLvl(),z=exZoom();
    const lens=LENSES.map(L=>{const m=lensModel(q,L[0]);return `<section class="xp-l" data-lens="${L[0]}" aria-label="${esc(L[1])}"><span class="xp-ic" title="${esc(L[1])}">${lensIcon(L[0])}</span><h4 class="xp-h">${esc(L[1])}</h4><p class="xp-p">${esc(lensAsk(q,L[0]))}</p><p class="xp-core">${esc(L[3])}</p>${m?`<p class="xp-note">${hold(rich(m,{plain:true}))}</p>`:""}</section>`}).join("");
    return `<div class="row"><label class="qf-f" for="cls-e"><span class="lab">Line</span><select id="cls-e" data-ch="clsE">${pool.map(x=>`<option value="${x.id}"${x.id===id?" selected":""}>${esc((whoName(x.who)+": "+x.text).slice(0,80))}</option>`).join("")}</select></label><span class="seg xp-lvls" role="group" aria-label="How much help">${EX_LVLS.map(([v,l])=>`<button type="button" data-act="exLvl" data-v="${v}" aria-pressed="${lvl===v}">${l}</button>`).join("")}</span><span class="seg xp-zoom" role="group" aria-label="Zoom">${segBtns("exZoom",z,[["word","A word"],["passage","The passage"],["whole","The whole text"]])}</span></div>
    <div class="xp board-xp" data-lvl="${lvl}" data-zoom="${z}"><div class="xp-q" data-who="${esc(q.who)}"><blockquote class="ex-q board-big"><p>${exQuoteHTML(q,q.ex)}</p></blockquote></div>${lens}<div class="xp-solo"><p class="note">On their own: the quotation alone. Ask for meaning, imagery, feeling, aims and link, in any order.</p></div></div>
    <p class="note">The answers are covered. Tap one to show it. Not every lens is needed every time.</p><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="explode">A different line</button>${lensBtn(id)}</p>`}
  if(k==="voice")return dkBoard();
  if(k==="argue"){const pool=focusQ(true).filter(q=>q.ex.st);if(!pool.length)return empty("No questions to argue yet");const q=V.clsA&&QUOTE(V.clsA)&&QUOTE(V.clsA).ex.st?QUOTE(V.clsA):QUOTE(bdFirst(pool)),pic=bdPic(q.id);
    return `<div class="bd-line${pic?" pic":""}">${pic}<div><p class="board-big">${rich(q.ex.st)}</p><p class="bd-q sm">${qtext(q)}</p></div></div>${arr(q.ex.rv).length?`<div class="xb-rv">${arr(q.ex.rv).map(r=>`<div><h3 class="lh">${esc(r.label||"One reading")}</h3><p>${hold(rich(r.text||""))}</p></div>`).join("")}</div><p class="note">Argue one side first. Then uncover both, and say which has more evidence behind it.</p>`:""}<p class="row"><button type="button" class="btn" data-act="clsNew" data-k="argue">Another question</button></p>`}
  if(k==="cold"){const f=clsFocus();const p=f.k==="person"&&PERSON(f.id)?PERSON(f.id):V.clsC&&PERSON(V.clsC)?PERSON(V.clsC):PPL[0];if(!p)return empty("No characters yet");
    const W=coldWays(p),w=W.find(x=>x[0]===V.clsCw)||W[0];
    return `<div class="bd-cold"><div class="bd-face" aria-hidden="true">${faceArt(p.id)}</div><div><p class="bd-name">${esc(p.name)}</p><p class="board-big">${rich(w[2])}</p><p>${hold(rich(w[3]))}</p><span class="seg" role="group" aria-label="What to ask">${W.map(x=>`<button type="button" data-act="bdAsk" data-v="${x[0]}" aria-pressed="${x===w}">${x[1]}</button>`).join("")}</span></div>${bdHat()}</div><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="cold">Next character</button></p>`}
  if(k==="pastq"){const p=PQ(V.clsP)||PQL[0];if(!p)return empty("No past questions yet");
    return `<label class="qf-f" for="cls-p"><span class="lab">Question</span><select id="cls-p" data-ch="clsP">${PQL.map(x=>`<option value="${esc(x.id)}"${x.id===p.id?" selected":""}>${esc((x.year||"")+" "+(x.n?"Q"+x.n:"")+": "+x.q.slice(0,60))}</option>`).join("")}</select></label><blockquote class="pq-focus board-big"><p class="pq-q">${rich(p.q)}</p></blockquote>${DQX[p.id]?`<p><b>In plain words:</b> ${hold(esc(DQX[p.id].plain))}</p>`:""}<ol class="board-q bd-two">${DEC.map((d,i)=>`<li><p>${rich(decItem(d,i).h)}</p><p class="note">${rich(decItem(d,i).t)}</p></li>`).join("")}</ol>`}
  if(k==="hinge"){const pool=HNG.filter(tagFocus);const l=pool.length?pool:HNG;if(!l.length)return empty("No hinge questions yet");const h=l.find(x=>x.id===V.clsH)||l[0];V.clsNow=h.id;if(!V.clsHo||V.clsHo.k!==h.id)V.clsHo={k:h.id,o:shuffle(h.opts.map((_,i)=>i)),s:false};const H=V.clsHo,v=bdVotes(h.id,4);
    return `<p class="board-big">${rich(h.q)}</p><ol class="bd-opts${H.s?" told":""}">${H.o.map((i,n)=>`<li class="${H.s?(i===h.right?"right":"wrong"):""}"><button type="button" id="bdv-${n}" data-act="bdVote" data-k="${h.id}" data-i="${n}" aria-label="${"ABCD"[n]}. ${esc(h.opts[i])} ${v.n[n]} hands. Add one"><b>${"ABCD"[n]}</b><span>${esc(h.opts[i])}</span><em>${v.n[n]||""}</em></button>${H.s?`<p>${i===h.right?rich(h.why,{plain:true}):h.whys&&h.whys[i]?rich(h.whys[i],{plain:true}):""}</p>`:""}</li>`).join("")}</ol>${H.s?hingeBack(h,H,v):""}
    ${H.s?"":`<p class="note">Everyone answers at once, with a card, a finger or a mini whiteboard. Tap an answer once for each hand if you want to keep count.</p>`}<p class="row"><button type="button" class="btn${H.s?"":" pri"}" data-act="bdHinge">${H.s?"Hide":"Show"} the answer</button><button type="button" class="btn" data-act="clsNew" data-k="hinge">Another question</button>${bdUndo(h.id,v)}</p>`}
  if(k==="debate"){const pool=CDB.filter(tagFocus);const l=pool.length?pool:CDB;if(!l.length)return empty("No statements yet");const d=l.find(x=>x.id===V.clsD)||l[0];V.clsNow=d.id;const v=bdVotes(d.id,5),tot=v.n.reduce((a,b)=>a+b,0);
    return `<p class="board-big">${rich(d.s)}</p><div class="bd-deb" role="group" aria-label="Where the class stands">${["Strongly agree","Agree","Not sure","Disagree","Strongly disagree"].map((t,i)=>`<button type="button" id="bdv-${i}" data-act="bdVote" data-k="${d.id}" data-i="${i}" aria-label="${t}: ${v.n[i]}. Add one"><span class="bd-crowd" aria-hidden="true">${Array.from({length:v.n[i]},(_,j)=>bdMan(i*7+j)).join("")}</span><b>${t}</b><small>${tot||v.was?v.n[i]:""}${v.was?`, was ${v.was[i]}`:""}</small></button>`).join("")}</div>
    <p class="note">${v.was?"Who moved, and which line moved them?":tot?"Now hear two reasons from each end, with a line for each. Then vote again, and see who has moved.":"Tap a place once for each person who stands there. Everybody gives one reason, with a line from the novella."}</p><div class="xb-rv"><div><h3 class="lh">Lines that support it</h3>${arr(d.for).filter(i=>QUOTE(i)).map(i=>hold(qchip(i))).join(" ")}</div><div><h3 class="lh">Lines that push back</h3>${arr(d.against).filter(i=>QUOTE(i)).map(i=>hold(qchip(i))).join(" ")}</div></div><p class="bd-push">${rich(d.push||"")}</p><p class="row">${tot?`<button type="button" class="btn pri" data-act="bdAgain" data-k="${d.id}">Vote again</button>`:""}<button type="button" class="btn" data-act="clsNew" data-k="debate">Another statement</button>${bdUndo(d.id,v)}</p>`}
  if(k==="exit"){const q=QUOTE(V.clsX)&&inFocus(QUOTE(V.clsX))?QUOTE(V.clsX):shuffle(focusQ(true))[0];if(!q)return empty("No lines yet");V.clsX=q.id;
    return `<p class="board-big">Exit ticket: ${esc(focusName())}</p><ol class="board-q"><li><p>One thing you now know that you did not know at the start.</p></li><li><p>Say what this line shows, in one sentence with a tentative verb (may, suggests):</p><figure class="quote board-quote"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure></li><li><p>One question you still have.</p></li></ol><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="exit">A different line</button>${clockHTML("cls-exit",3,"3 minutes")}</p>`}
  if(k==="model"){const ms=MOD.filter(m=>!isEssay(m)&&m.text);if(!ms.length)return empty("No models yet");const qids=[...new Set(ms.map(m=>m.qid))];const qid=qids.includes(V.clsM)?V.clsM:qids[0];
    const g=+V.clsMg||8,m=ms.find(x=>x.qid===qid&&+x.grade===g)||ms.find(x=>x.qid===qid);const A=annotate(m.text,m.ao),pq=PQ(qid);
    return `<div class="row"><label class="qf-f" for="cls-m"><span class="lab">Question</span><select id="cls-m" data-ch="clsM">${qids.map(i=>`<option value="${esc(i)}"${i===qid?" selected":""}>${esc(PQ(i)?pqLabel(PQ(i)):i)}</option>`).join("")}</select></label><span class="seg" role="group" aria-label="Grade">${GRADES.map(x=>`<button type="button" data-act="clsMg" data-v="${x}" aria-pressed="${+m.grade===x}">Grade ${x}</button>`).join("")}</span></div>${pq?`<blockquote class="pq-focus"><p class="pq-q">${rich(pq.q)}</p></blockquote>`:""}<article class="model" data-grade="${esc(m.grade)}"><p class="model-text">${A.html}</p>${A.notes}</article><p class="note">A teaching illustration, not an AQA-marked script.</p>`}
  if(k==="grade"){const ms=gradePool();if(!ms.length)return empty("No models yet");const m=ms[(+V.clsG||0)%ms.length],pq=PQ(m.qid);
    return `${pq?`<blockquote class="pq-focus"><p class="pq-q">${rich(pq.q)}</p></blockquote>`:""}<article class="model guess"><p class="model-text">${esc(m.text)}</p></article><p class="note">Vote with fingers: ${GRADES.slice(0,-1).join(", ")} or ${GRADES[GRADES.length-1]}. Then uncover it.</p><p>${hold(`<b>Grade ${esc(m.grade)}.</b> ${m.lift?rich(m.lift):""}`)}</p><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="grade">Another paragraph</button></p>`}
  if(k==="bingo"){const b=V.bingo&&V.bingo.card?V.bingo:(V.bingo={card:bgCard(),on:{},called:null}),won=BG_ROWS.find(r=>r.every(i=>b.on[b.card[i]]));
    return `<div class="bd-bingo"><div class="bingo" role="group" aria-label="Bingo card">${b.card.map((id,i)=>`<button type="button" id="bg-${i}" class="bingo-cell${b.on[id]?" on":""}${won&&won.includes(i)?" won":""}" data-act="bingoTog" data-id="${esc(id)}" aria-pressed="${!!b.on[id]}">${esc((TERM(id)||{}).term||id)}</button>`).join("")}</div>
    <div>${b.called&&QUOTE(b.called)?`<p class="bd-q">${qtext(QUOTE(b.called))}</p><p>${hold(arr(QUOTE(b.called).ex.method).map(m=>esc((TERM(m)||{}).term||m)).join(", "))}</p>`:`<p class="board-big">Listen for the method.</p>`}<p class="note">${won?"Three in a row. To win, say which line gave you each method.":"Call a line. If a method on your card is in it, mark the card. Three in a row wins."}</p></div></div>
    <p class="row"><button type="button" class="btn pri" data-act="bingoCall">Call a line</button><button type="button" class="btn" data-act="bingoNew">New card</button><button type="button" class="btn" data-act="printPage" data-what="bingoset">Print 30 different cards</button></p>`}
  if(k==="timer"){const m=V.clsTm||5,run=T&&T.id==="clsT",left=run?T.left:m*60;
    return `<div class="bd-time"><div class="bd-wax" data-wax="clsT" style="--p:${(left/(m*60)).toFixed(4)}" aria-hidden="true"><i>${BD_FLAME}</i></div><div><label class="sr" for="bd-job">What the class is doing</label><input id="bd-job" class="inp bd-job" data-in="bdJob" autocomplete="off" placeholder="What are we doing?" value="${esc(V.clsJob||"")}"><p class="clock bd-clock${left<60&&run?" low":""}" data-clock="clsT">${fmt(left)}</p>
     <span class="seg" role="group" aria-label="Minutes">${[1,2,3,5,8,10,15,20].map(x=>`<button type="button" data-act="bdMin" data-v="${x}" aria-pressed="${m===x}">${x}</button>`).join("")}</span> <span class="note">minutes</span>
     <p class="row"><button type="button" class="btn pri" data-act="tStart" data-id="clsT" data-m="${m}">${run&&T.running?"Pause":run&&left<m*60&&left>0?"Resume":"Start"} timer</button><button type="button" class="btn" data-act="tReset" data-id="clsT" data-m="${m}">Reset</button></p></div></div>`}
  return ""}
VIEWS.classroom=()=>`${head("In the classroom","Classroom","Large and plain, for the front of the room. Press Present in the bar for larger text. Answers stay covered until you tap them.")}
  <div class="row cls-tools"><button type="button" class="btn pri" data-act="clsBoardMode">Board mode</button><button type="button" class="btn" data-act="clsFull">Full screen</button><button type="button" class="btn" data-act="clsCopy">Copy text</button><button type="button" class="btn" data-act="printPage" data-what="board">Print</button><button type="button" class="btn" data-act="tglS" data-k="present" aria-pressed="${!!S.present}">Present</button></div>
  <div class="bd-bar"><label for="bd-pick"><span>Board</span> <select id="bd-pick" data-ch="bdPick">${CLS_GROUPS.map(([h,ks])=>`<optgroup label="${h}">${BOARDS.filter(([k])=>ks?ks.includes(k):!CLS_GROUPS.some(g=>g[1]&&g[1].includes(k))).map(([k,l])=>`<option value="${k}"${V.cls===k?" selected":""}>${l}</option>`).join("")}</optgroup>`).join("")}</select></label><button type="button" class="btn sm board-exit" data-act="clsBoardMode">Leave board mode</button></div>
  <div class="cls-set"><div class="row cls-focus" role="group" aria-label="What the boards follow"><span class="lab">Boards follow</span><span class="seg">${segBtns("clsFocusKind",clsFocus().k,[["all","The whole novella"],["person","A character"],["act","A stave"]])}</span>${clsFocus().k==="person"?`<label class="sr" for="cls-fid">Character</label><select id="cls-fid" data-ch="clsFocusId">${PPL.map(p=>`<option value="${p.id}"${clsFocus().id===p.id?" selected":""}>${esc(p.name)}</option>`).join("")}</select>`:clsFocus().k==="act"?`<label class="sr" for="cls-fid">Stave</label><select id="cls-fid" data-ch="clsFocusId">${ACTL.map(a=>`<option value="${a.n}"${String(clsFocus().id)===String(a.n)?" selected":""}>${esc(actLabel(a.n))}</option>`).join("")}</select>`:""}</div>
  <div class="row cls-up" role="group" aria-label="We have read up to"><span class="lab">We have read up to</span><span class="seg">${segBtns("clsUp",clsUp(),[["","The whole novella"]].concat(ACTL.filter(a=>actNo(a.n)>0).map(a=>[String(actNo(a.n)),actLabel(a.n)])))}</span></div></div>
  <div class="cls-pick">${CLS_GROUPS.map(([h,ks])=>{const L=BOARDS.filter(([k])=>ks?ks.includes(k):!CLS_GROUPS.some(g=>g[1]&&g[1].includes(k)));return L.length?`<div class="row" role="group" aria-label="${h}"><span class="lab">${h}</span><span class="cls-bs">${L.map(([k,l])=>`<button type="button" class="tog" data-act="clsPick" data-k="${k}" aria-pressed="${V.cls===k}">${l}</button>`).join("")}</span></div>`:""}).join("")}</div>
  <section class="board" id="board" data-print="board" data-board="${esc(V.cls)}" data-focus="${esc(clsFocus().k+(clsFocus().id?"."+clsFocus().id:""))}"${V.cls==="quote"&&V.clsQ&&QUOTE(V.clsQ)?` data-who="${esc(QUOTE(V.clsQ).who)}"`:V.cls==="cold"&&V.clsC?` data-who="${esc(V.clsC)}"`:""}>${boardBody(V.cls)}</section>${V.cls==="bingo"?bgSet():""}`;
ACT.clsPick=b=>{V.cls=b.dataset.k;rerender()};
/* Board mode hides everything but the board (Escape or the button leaves it); Full screen asks the browser, and falls back to Board mode */
ACT.clsBoardMode=()=>{if(R.dataset.boardmode!==undefined)delete R.dataset.boardmode;else{R.dataset.boardmode="";toast("Press Escape to leave board mode")}};
ACT.clsFull=()=>{const el=$("#board");const no=()=>toast("Full screen isn’t available here: try Board mode");try{const p=el&&el.requestFullscreen?el.requestFullscreen():null;if(!p)no();else if(p.catch)p.catch(no)}catch(e){no()}};
ACT.clsCopy=()=>{const b=$("#board");if(b)copyText(b.innerText.replace(/\n{3,}/g,"\n\n").trim())};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&R.dataset.boardmode!==undefined)delete R.dataset.boardmode});
window.addEventListener("hashchange",()=>{if(R.dataset.boardmode!==undefined&&!/^#(classroom|lesson\.\d\.\d)/.test(location.hash))delete R.dataset.boardmode});
ACT.clsUp=b=>{V.clsUp=b.dataset.v;V.clsDn=null;V.clsH=V.clsD=V.clsX=V.clsQ=V.clsE=null;rerender()};
ACT.clsFocusKind=b=>{V.clsF={k:b.dataset.v,id:b.dataset.v==="person"?(PPL[0]&&PPL[0].id||""):b.dataset.v==="act"?"1":""};V.clsDn=null;V.clsH=V.clsD=V.clsX=V.clsQ=V.clsE=null;rerender()};
CH.clsFocusId=t=>{V.clsF=Object.assign({},clsFocus(),{id:t.value});V.clsDn=null;V.clsH=V.clsD=V.clsX=V.clsQ=V.clsE=null;rerender()};
CH.clsM=t=>{V.clsM=t.value;rerender()};ACT.clsMg=b=>{V.clsMg=b.dataset.v;rerender()};
ACT.bingoTog=b=>{const o=V.bingo.on;o[b.dataset.id]=!o[b.dataset.id];bdRedraw(b.id)};
ACT.bdShow=b=>{const l=$$("#board .cover"),on=l.some(c=>!c.classList.contains("shown"));l.forEach(c=>c.classList.toggle("shown",on));b.textContent=on?"Cover them again":"Show every answer"};
ACT.bdAsk=b=>{V.clsCw=b.dataset.v;if(V.clsCw==="does")V.clsCn=(V.clsCn||0)+1;bdRedraw()};
ACT.bdDip=()=>{const d=V.dip;if(!d.left.length)d.left=shuffle(Array.from({length:d.n},(_,i)=>i+1));d.at=d.left.pop();d.new=1;bdRedraw("bd-dip");d.new=0};
CH.bdN=t=>{const n=Math.max(2,Math.min(40,Math.round(+t.value)||30));V.dip={n,left:[],at:0};bdRedraw()};
ACT.bdVote=b=>{const v=V.bdV&&V.bdV[b.dataset.k],i=+b.dataset.i;if(!v)return;v.n[i]++;v.log.push(i);bdRedraw(b.id)};
ACT.bdOff=b=>{const v=V.bdV&&V.bdV[b.dataset.k];if(!v||!v.log.length)return;v.n[v.log.pop()]--;bdRedraw()};
ACT.bdAgain=b=>{const v=V.bdV&&V.bdV[b.dataset.k];if(!v)return;V.bdV[b.dataset.k]={n:v.n.map(()=>0),was:v.n,log:[]};bdRedraw()};
ACT.bdHinge=()=>{V.clsHo.s=!V.clsHo.s;bdRedraw()};
ACT.bdMin=b=>{V.clsTm=+b.dataset.v;if(T&&T.id==="clsT")T=null;bdRedraw()};
IN.bdJob=t=>{V.clsJob=t.value};
CH.bdPick=t=>{V.cls=t.value;rerender();scrollTo(0,0);const e=$("#bd-pick");if(e)e.focus({preventScroll:true})};
ACT.bingoCall=()=>{const l=QB.filter(q=>q.ex&&arr(q.ex.method).length&&frAllowed(q.act));V.bingo.called=l[Math.floor(Math.random()*l.length)].id;rerender()};
ACT.bingoNew=()=>{V.bingo={card:bgCard(),on:{},called:null};rerender()};
ACT.clsNew=b=>{const k=b.dataset.k;
  if(k==="donow")V.clsDn=clsDoNow();
  if(k==="voice"){const n=dkList().length;V.clsV={i:((V.clsV?V.clsV.i:0)+1)%n,way:""}}
  if(k==="quote"){const p=focusQ(true).filter(q=>q.id!==V.clsNow);if(p.length)V.clsQ=p[Math.floor(Math.random()*p.length)].id}
  if(k==="explode"){const p=focusQ(true).filter(q=>q.id!==V.clsNow);if(p.length)V.clsE=p[Math.floor(Math.random()*p.length)].id}
  if(k==="hinge"){const l=HNG.filter(tagFocus);const p=(l.length?l:HNG).filter(x=>x.id!==V.clsNow);if(p.length)V.clsH=p[Math.floor(Math.random()*p.length)].id}
  if(k==="debate"){const l=CDB.filter(tagFocus);const p=(l.length?l:CDB).filter(x=>x.id!==V.clsNow);if(p.length)V.clsD=p[Math.floor(Math.random()*p.length)].id}
  if(k==="exit"){const p=focusQ(true).filter(q=>q.id!==V.clsX);if(p.length)V.clsX=p[Math.floor(Math.random()*p.length)].id}
  if(k==="grade")V.clsG=(+V.clsG||0)+1;
  if(k==="argue"){const p=QB.filter(q=>q.ex&&q.ex.st&&q.id!==V.clsA);if(p.length)V.clsA=p[Math.floor(Math.random()*p.length)].id}
  if(k==="cold"){const p=PPL.filter(x=>x.id!==V.clsC);if(p.length)V.clsC=p[Math.floor(Math.random()*p.length)].id;V.clsCn=0;if(clsFocus().k==="person")V.clsF={k:"all",id:""}}
  rerender()};
CH.clsQ=t=>{V.clsQ=t.value;rerender()};CH.clsE=t=>{V.clsE=t.value;rerender()};
function boardRefresh(){if(ROUTE.v==="classroom"&&V.cls==="explode")rerender()}
CH.clsP=t=>{V.clsP=t.value;rerender()};

