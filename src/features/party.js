/* ================= FRED'S PARTY =================
   The games Dickens names in Stave 3, played on the novella. Content: src/content/party.js.
   games.yesno     Yes and No: Fred thinks of something, you ask. The same one for everybody each day (yesno), yesterday's
                   (yesno.y) or any (yesno.any). At Must know the page crosses names out for you; above that you do it yourself.
   games.buff      Blind man's buff: a line comes back word by word. Say which moment it is from while most of it is hidden.
   games.how       How, When and Where: for one line, the method, the stave and the moment.
   games.alphabet  I love my love with an A: a word for each letter, the character it fits and the line that proves it.
   games.forfeits  one-minute tasks drawn from a hat.
   Kept under U.notes: play.yesno|buff|how {best, plays}, yesno_day {d, asked, out, n, done}, alphabet {A:1}. */
const YN=typeof YESNO!=="undefined"?YESNO:{ask:[],think:{}},ALF=typeof ALPHA!=="undefined"?ALPHA:{},FFT=typeof FORFEITS!=="undefined"?FORFEITS:[];
const ynIds=Object.keys(YN.think),ynTrue=(a,id)=>a[2].includes(id);
/* 11 shares no factor with the number of things to think of, so every one comes round before any comes back */
const ynOfDay=n=>ynIds[((n*11+16)%ynIds.length+ynIds.length)%ynIds.length];
const ynDate=n=>new Date(n*DAY).toLocaleDateString("en-GB",{day:"numeric",month:"long",timeZone:"UTC"});
const ynPic=(id,cls)=>{const t=YN.think[id];return t.p&&artOf("person",t.p)?`<span class="${cls}" aria-hidden="true">${faceArt(t.p)}</span>`:artOf("symbol",t.sym)?`<span class="${cls}" aria-hidden="true">${artOf("symbol",t.sym)}</span>`:""};
/* today's game is kept as you go, so it is still there after a reload; the others last for the visit */
function ynState(b){
  if(b==="any")return gstate("yesno_any",()=>({id:shuffle(ynIds.filter(x=>frAllowed(YN.think[x].st)))[0],asked:[],out:[],n:0}));
  const day=dayIndex()-(b==="y"?1:0);if(b==="y")return gstate("yesno_y",()=>({id:ynOfDay(day),day,asked:[],out:[],n:0}));
  const k=nb("yesno_day");return isObj(k)&&k.d===day&&Array.isArray(k.asked)&&Array.isArray(k.out)?Object.assign(k,{id:ynOfDay(day),day}):{id:ynOfDay(day),day,d:day,asked:[],out:[],n:0}}
const ynKeep=(b,st)=>{if(!b){nbSet("yesno_day",{d:st.day,asked:st.asked,out:st.out,n:st.n,done:!!st.done});save()}else GS[b==="any"?"yesno_any":"yesno_y"]=st};
const ynFits=(st,id)=>st.asked.every(k=>{const a=YN.ask.find(x=>x[0]===k);return !a||ynTrue(a,id)===ynTrue(a,st.id)});
const ynScore=n=>n+(n===1?" question":" questions");
VIEW_GAMES.yesno=(a,b)=>{
  if(!ynIds.length)return `${gameHead("Yes and No","")}${empty("Nothing here yet")}`;
  if(S.first&&!frAllRead()&&b!=="any")return `${gameHead("Yes and No","")}${empty("Wait until you have read Stave 5","First reading is on, and Fred may be thinking of something from later staves.")}<p class="row">${goBtn("games.yesno.any","Play with what you have read","pri")}</p>`;
  const st=ynState(b),when=b==="any"?"":b==="y"?"Yesterday’s":"Today’s",ids=ynIds.filter(id=>frAllowed(YN.think[id].st));
  const top=gameHead("Yes and No",(when?when+": the same for everybody, "+ynDate(st.day)+". ":"")+"Fred is thinking of someone or something in the novella. Ask, and work out what it is.");
  if(st.done){const t=YN.think[st.id];return `${top}<section class="panel flat yn-end">${ynPic(st.id,"yn-big")}<div><p class="big">${esc(t.n)}</p><p>Found in ${ynScore(st.n)}.${best("yesno","best")?` Your best is ${best("yesno","best")}.`:""}</p><p>${rich(t.why)}</p><p>${qchip(t.q)}</p>
    <div class="row">${b==="any"?`<button type="button" class="btn pri" data-act="ynAgain">Play another</button>`:goBtn("games.yesno.any","Play another","pri")}${!b?goBtn("games.yesno.y","Yesterday’s"):b==="y"?goBtn("games.yesno","Today’s"):""}${when?`<button type="button" class="btn" data-act="ynShare" data-t="${esc("Yes and No, "+ynDate(st.day)+": found in "+ynScore(st.n)+".")}">Copy my result</button>`:""}${goBtn("games","All games")}</div></div></section>${nowUse("yesno")}`}
  const auto=S.show===1,left=YN.ask.filter(q=>!st.asked.includes(q[0])),open=ids.filter(id=>auto?ynFits(st,id)&&!st.out.includes(id):!st.out.includes(id));
  return `${top}<section class="yn" data-b="${esc(b||"")}">
   <div class="yn-ask"><h3 class="lh">Ask Fred</h3>
    ${st.asked.length?`<ol class="yn-log">${st.asked.map(k=>{const q=YN.ask.find(x=>x[0]===k),y=q&&ynTrue(q,st.id);return q?`<li>${esc(q[1])} <b class="${y?"y":"n"}">${y?"Yes":"No"}</b></li>`:""}).join("")}</ol>`:`<p class="note">Choose a question that splits the names in half.</p>`}
    <div class="yn-qs">${left.map(q=>`<button type="button" class="opt" data-act="ynAsk" data-k="${q[0]}">${esc(q[1])}</button>`).join("")}</div></div>
   <div class="yn-who"><h3 class="lh">It could be <span class="note">${open.length} of ${ids.length} left</span></h3>
    ${st.miss?`<p class="gfb" role="status">Not ${esc(st.miss)}. That counts as a question.</p>`:""}
    <p class="note">${auto?"Names that no longer fit are crossed out for you. Tap one to guess.":`<span class="seg" role="group" aria-label="When I tap a name">${segBtns("ynMode",V.ynMode||"cross",[["cross","Cross out"],["guess","Guess"]])}</span> Then tap a name.`}</p>
    <ul class="yn-names">${ids.map(id=>{const off=!open.includes(id);return `<li><button type="button" class="yn-n${off?" off":""}" data-act="ynName" data-k="${id}"${auto?(off?" disabled":""):` aria-pressed="${off}"`}>${ynPic(id,"yn-i")}<span>${esc(YN.think[id].n)}</span></button></li>`}).join("")}</ul></div></section>`};
const ynB=el=>{const s=el.closest(".yn");return s?s.dataset.b:""};
ACT.ynAsk=el=>{const b=ynB(el),st=ynState(b);if(st.asked.includes(el.dataset.k))return;st.asked.push(el.dataset.k);st.n++;st.miss="";ynKeep(b,st);rerender();const n=$(".yn-qs .opt");if(n)n.focus({preventScroll:true})};
ACT.ynMode=el=>{V.ynMode=el.dataset.v;rerender()};
ACT.ynName=el=>{const b=ynB(el),st=ynState(b),id=el.dataset.k;
  if(S.show!==1&&(V.ynMode||"cross")==="cross"){const i=st.out.indexOf(id);if(i<0)st.out.push(id);else st.out.splice(i,1);st.miss="";ynKeep(b,st);rerender();const e=$(`.yn-n[data-k="${id}"]`);if(e)e.focus({preventScroll:true});return}
  if(id===st.id){st.n=Math.max(1,st.n);st.done=true;const p=nb("play.yesno")||{};nbSet("play.yesno",{best:p.best?Math.min(p.best,st.n):st.n,plays:(p.plays||0)+1});bump("yesno");ynKeep(b,st);save();toastQ("right");rerender();window.scrollTo(0,0);return}
  st.n++;if(!st.out.includes(id))st.out.push(id);st.miss=YN.think[id].n;ynKeep(b,st);toastQ("wrong");rerender()};
ACT.ynShare=b=>copyText(b.dataset.t);
/* leaving a finished game, or pressing Play another on it, thinks of something new */
window.addEventListener("hashchange",()=>{if(location.hash!=="#games.yesno.any"&&GS.yesno_any&&GS.yesno_any.done)delete GS.yesno_any});
ACT.ynAgain=()=>{delete GS.yesno_any;rerender();window.scrollTo(0,0)};

/* ---------- Blind man's buff ---------- */
const BF_N=6;
const momentOf=id=>{const o=partOf(id);return o&&PRT[o.n]&&PRT[o.n].parts[o.k]?{n:+o.n,k:o.k,ref:o.n+"."+(o.k+1),t:PRT[o.n].parts[o.k].t}:null};
const allMoments=()=>ACTL.filter(a=>PRT[a.n]&&frAllowed(a.n)).flatMap(a=>PRT[a.n].parts.map((p,k)=>({ref:a.n+"."+(k+1),t:p.t})));
const momentOpts=id=>{const m=momentOf(id),near=allMoments().filter(x=>x.ref!==m.ref);return shuffle([m].concat(shuffle(near).slice(0,3))).map(x=>[x.ref,x.ref+" "+x.t])};
VIEW_GAMES.buff=()=>{
  const pool=QB.filter(q=>frAllowed(q.act)&&q.act!=="p"&&momentOf(q.id)&&q.text.split(/\s+/).length>=5).map(q=>q.id);
  if(pool.length<BF_N)return `${gameHead("Blind man’s buff","")}${empty("Not enough lines yet","Mark a stave as read to open more.")}`;
  const st=gstate("buff",()=>({l:shuffle(pool).slice(0,BF_N),i:0,up:1,score:0,o:{},ans:null}));
  if(st.i>=st.l.length)return `${gameHead("Blind man’s buff","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.l.length*5}</p><p>Five for a line you knew from its first words, one for a line you had to see whole. Your best is ${best("buff","best")}.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="buff">Play again</button>${goBtn("games.prompt","First letters")}${goBtn("games","All games")}</div></section>${nowUse("buff")}`;
  const id=st.l[st.i],W=QUOTE(id).text.split(/\s+/),n=W.length,done=st.ans!=null,m=momentOf(id);st.up=Math.min(st.up,n);
  const worth=bfWorth(st.up,n),opts=st.o[id]||(st.o[id]=momentOpts(id));
  return `${gameHead("Blind man’s buff",`The line comes back a word at a time. Say where it is from while you are still in the dark. Line ${st.i+1} of ${st.l.length}, ${st.score} points.`)}
  <section class="panel flat bf"><p class="bf-line" aria-label="${done?esc(QUOTE(id).text):"The line so far: "+esc(W.slice(0,st.up).join(" "))}">${W.map((w,j)=>done||j<st.up?`<span class="bf-w">${esc(w)}</span>`:`<span class="bf-w bf-off" style="--c:${w.length}"></span>`).join(" ")}</p>
   ${done?`<div class="gfb" role="status"><p><b>${st.ans===m.ref?"Yes, for "+st.got+(st.got===1?" point":" points")+".":"No, it is from "+m.ref+", "+esc(m.t)+"."}</b> ${esc(whoName(QUOTE(id).who,QUOTE(id)))}, ${esc(actLabel(QUOTE(id).act))}.</p></div>`:`<p class="row"><button type="button" class="btn" data-act="bfMore"${st.up>=n?" disabled":""}>Another word</button><span class="note">Worth ${worth} now</span></p>`}
   <h3 class="lh">Where is it from?</h3>${choices(opts,st.ans,m.ref,"bfAns")}
   ${done?`<div class="row"><button type="button" class="btn pri" data-act="bfNext">${st.i+1>=st.l.length?"See my score":"Next line"}</button>${lensBtn(id)}</div>`:""}</section>`};
const bfWorth=(up,n)=>Math.max(1,5-Math.floor((up-1)/Math.max(1,n-1)*4.01));
ACT.bfMore=()=>{GS.buff.up++;rerender();const b=$('[data-act="bfMore"]');if(b&&!b.disabled)b.focus({preventScroll:true})};
ACT.bfAns=b=>{const st=GS.buff;if(!st||st.ans!=null)return;const id=st.l[st.i],n=QUOTE(id).text.split(/\s+/).length;st.ans=b.dataset.k;st.got=st.ans===momentOf(id).ref?bfWorth(st.up,n):0;st.score+=st.got;rerender();const e=$('[data-act="bfNext"]');if(e)e.focus({preventScroll:true})};
ACT.bfNext=()=>{const st=GS.buff;st.i++;st.up=1;st.ans=null;if(st.i>=st.l.length)gameDone("buff",st.score);rerender();window.scrollTo(0,0)};
const gameDone=(k,score)=>{const p=nb("play."+k)||{};nbSet("play."+k,{best:Math.max(p.best||0,score),plays:(p.plays||0)+1});bump(k);save()};

/* ---------- How, When and Where ---------- */
const HW_N=5;
VIEW_GAMES.how=()=>{
  const pool=QB.filter(q=>frAllowed(q.act)&&q.act!=="p"&&momentOf(q.id)&&arr((q.ex||{}).method).some(m=>TERM(m))).map(q=>q.id);
  if(pool.length<HW_N)return `${gameHead("How, When and Where","")}${empty("Not enough lines yet","Mark a stave as read to open more.")}`;
  const st=gstate("how",()=>({l:shuffle(pool).slice(0,HW_N),i:0,s:0,score:0,a:[],o:{}}));
  if(st.i>=st.l.length)return `${gameHead("How, When and Where","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.l.length*3}</p><p>Your best is ${best("how","best")}. Knowing where a line falls is what lets you write about the whole novella, beyond the extract.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="how">Play again</button>${goBtn("trace","Trace a character")}${goBtn("games","All games")}</div></section>${nowUse("how")}`;
  const id=st.l[st.i],q=QUOTE(id),m=momentOf(id),done=st.s>=3,Q=hwQs(st,id);
  return `${gameHead("How, When and Where",`The game Fred’s wife was very great at. One line, three questions. Line ${st.i+1} of ${st.l.length}, ${st.score} right.`)}
  <section class="panel flat hw"><p class="gap-line">“${esc(q.text)}”</p>
   <ol class="hw-l">${Q.map(([h,ask,opts,right,say],k)=>k>st.s?"":`<li class="hw-q"><h3 class="lh">${h}</h3>${k===st.s&&!done?`<p>${ask}</p>${choices(opts,null,right,"hwAns")}`:`<p class="${st.a[k]===right?"hw-y":"hw-n"}"><b>${st.a[k]===right?"Yes.":"Not quite."}</b> ${say}</p>`}</li>`).join("")}</ol>
   ${done?`<p>${rich((q.ex||{}).how||(q.ex||{}).says||"")}</p><div class="row"><button type="button" class="btn pri" data-act="hwNext">${st.i+1>=st.l.length?"See my score":"Next line"}</button>${lensBtn(id)}</div>`:""}</section>`};
function hwQs(st,id){if(st.o[id])return st.o[id];const q=QUOTE(id),m=momentOf(id),mine=arr(q.ex.method).filter(x=>TERM(x)),r=mine[0],t=TERM(r);
  const others=shuffle(Object.keys(TRM).filter(k=>!mine.includes(k)&&TERM(k)&&/Language|Imagery|Structure/i.test(TRM[k].g||""))).slice(0,3);
  const here=PRT[m.n].parts.map((p,k)=>({ref:m.n+"."+(k+1),t:p.t})),away=shuffle(here.filter(x=>x.ref!==m.ref)).slice(0,3);
  return st.o[id]=[
   ["When?","Which stave is it from?",ACTL.filter(a=>PRT[a.n]).map(a=>[String(a.n),actLabel(a.n)]),String(m.n),esc(actLabel(m.n))+": "+esc((ACTN(m.n)||{}).title||"")+"."],
   ["Where?","Which moment in "+esc(actLabel(m.n))+"?",[m].concat(away).sort((a,b)=>a.ref<b.ref?-1:1).map(x=>[x.ref,x.t]),m.ref,esc(m.ref+", "+m.t)+"."],
   ["How?","Which method can you name in it?",shuffle([r].concat(others)).map(k=>[k,TERM(k).term]),r,"<b>"+esc(t.term)+"</b>: "+rich(t.def||"")]]}
ACT.hwAns=b=>{const st=GS.how;if(!st||st.s>=3)return;const Q=hwQs(st,st.l[st.i])[st.s],ok=b.dataset.k===Q[3];st.a[st.s]=b.dataset.k;if(ok)st.score++;st.s++;rerender();const e=$(".hw .choices .opt, .hw [data-act=\"hwNext\"]");if(e)e.focus({preventScroll:true})};
ACT.hwNext=()=>{const st=GS.how;st.i++;st.s=0;st.a=[];if(st.i>=st.l.length)gameDone("how",st.score);rerender();window.scrollTo(0,0)};

/* ---------- I love my love with an A ---------- */
const alfGot=()=>{const o=nb("alphabet");return isObj(o)?o:{}},alfHe={scrooge:"he",fezziwig:"he",fred:"he",bob:"he",tim:"he",marley:"he",present:"he",children:"they",mrsc:"she",fan:"she",belle:"she",past:"it",future:"it"};
const alfOK=k=>QUOTE(ALF[k].q)&&frAllowed(QUOTE(ALF[k].q).act);
VIEW_GAMES.alphabet=(a,b)=>{
  const L=Object.keys(ALF);if(!L.length)return `${gameHead("I love my love","")}${empty("Nothing here yet")}`;
  const got=alfGot(),n=L.filter(k=>got[k]).length,k=ALF[b]&&alfOK(b)?b:"";
  const grid=`<div class="al-grid" role="group" aria-label="The alphabet">${L.map(x=>`<button type="button" class="al-t${got[x]?" got":""}" data-go="games.alphabet.${x}"${alfOK(x)?"":" disabled"}${x===k?' aria-current="true"':""} aria-label="${x}${got[x]?", "+esc(ALF[x].w):""}">${x}</button>`).join("")}</div>`;
  let card="";
  if(k){const t=ALF[k],st=gstate("alphabet",()=>({})),o=st[k]||(st[k]={s:got[k]?2:0,bad:"",who:shuffle([t.p].concat(shuffle(Object.keys(alfHe).filter(p=>p!==t.p&&PERSON(p)&&!alfAlso(k,p))).slice(0,3))),qs:shuffle([t.q].concat(shuffle(QB.filter(q=>q.id!==t.q&&frAllowed(q.act)&&!arr(PERSON(t.p).key).includes(q.id)&&q.who!==t.p).map(q=>q.id)).slice(0,2)))}),he=alfHe[t.p]||"they",p=PERSON(t.p);
   card=`<section class="panel flat al-card"><p class="al-w"><b>${esc(t.w)}</b> <span>${esc(t.d)}</span></p>
    ${o.s===0?`<h3 class="lh">Who is it?</h3>${o.bad?`<p class="gfb" role="status">Not ${esc(whoFirst(o.bad))}. Read the meaning again.</p>`:""}${choices(o.who.map(w=>[w,whoFirst(w),faceArt(w)]),null,t.p,"alWho")}`
    :o.s===1?`<p class="al-s">“I know ${esc(whoFirst(t.p))} by ${/[AEFHILMNORSX]/.test(k)?"an":"a"} ${k}, because ${he} ${he==="they"?"are":"is"} <b>${esc(t.w)}</b>.”</p><h3 class="lh">Which line proves it?</h3>${o.bad?`<p class="gfb" role="status">That line is about somebody or something else.</p>`:""}${choices(o.qs.map(q=>[q,"“"+QUOTE(q).text+"”"]),null,t.q,"alQ")}`
    :`<div class="al-done">${artOf("person",t.p)?`<span class="al-f" aria-hidden="true">${faceArt(t.p)}</span>`:""}<div><p class="al-s">“I know ${esc(whoFirst(t.p))} by ${/[AEFHILMNORSX]/.test(k)?"an":"a"} ${k}, because ${he} ${he==="they"?"are":"is"} <b>${esc(t.w)}</b>.”</p><p>${qchip(t.q)}</p><p class="row">${(()=>{const nx=L.find(x=>!got[x]&&alfOK(x)&&x!==k);return nx?goBtn("games.alphabet."+nx,"Next letter: "+nx,"pri"):goBtn("games.alphabet","See the whole alphabet","pri")})()}</p></div></div>`}</section>`}
  const list=n&&!k?panel("alf","Your alphabet so far",`<ul class="al-list">${L.filter(x=>got[x]).map(x=>`<li><b>${x}</b> <span><i>${esc(ALF[x].w)}</i>: ${esc(ALF[x].d)}. ${esc((p=>p?p.name:"")(PERSON(ALF[x].p)))}.</span></li>`).join("")}</ul><p class="row no-print"><button type="button" class="btn sm" data-act="printPage">Print it</button></p>`):"";
  return `${gameHead("I love my love with an A",`An alphabet of words for describing characters. Each letter needs the right person and a line that proves it. ${n} of ${L.length} done.`)}${grid}${card||(n?"":`<p>${goBtn("games.alphabet.A","Start with A","pri")}</p>`)}${list}${n===L.length&&!k?nowUse("alphabet"):""}`};
/* other people a word could fairly describe are never offered as wrong answers */
const ALF_ALSO={A:["children"],B:["fred","present","fan","bob"],C:["bob","fan","tim","present","belle","fezziwig"],D:["bob","tim","mrsc"],E:["tim","mrsc","children"],F:["bob","tim","present","fan"],G:["fezziwig","fred","bob"],H:["fred","bob","fan","mrsc"],I:["marley","children"],J:["fred","fezziwig","fan","present","tim","bob"],K:["fred","bob","tim","fezziwig","present","belle","mrsc"],L:["mrsc","fan","fred","tim","belle"],M:["marley"],N:["children","tim","bob"],O:["marley","past"],P:["marley"],Q:["fred","past","present"],R:["marley"],S:["bob","tim","belle"],T:["scrooge","children"],U:["marley"],V:["children","bob","fan"],W:["fred","past","present","tim","fezziwig"],X:["marley","future","past"],Y:["fan","fred","tim","children"],Z:["fred","marley","present"]};
const alfAlso=(k,p)=>(ALF_ALSO[k]||[]).includes(p);
const alCur=()=>{const k=ROUTE.b,o=(GS.alphabet||{})[k];return o?{k,o,t:ALF[k]}:null};
ACT.alWho=b=>{const c=alCur();if(!c)return;if(b.dataset.k===c.t.p){c.o.s=1;c.o.bad=""}else c.o.bad=b.dataset.k;rerender();const e=$(".al-card .opt");if(e)e.focus({preventScroll:true})};
ACT.alQ=b=>{const c=alCur();if(!c)return;if(b.dataset.k===c.t.q){c.o.s=2;c.o.bad="";const g=alfGot();g[c.k]=1;nbSet("alphabet",g);save()}else c.o.bad=b.dataset.k;rerender();const e=$(".al-card .btn, .al-card .opt");if(e)e.focus({preventScroll:true})};

/* ---------- Forfeits ---------- */
VIEW_GAMES.forfeits=()=>{if(!FFT.length)return `${gameHead("Forfeits","")}${empty("Nothing here yet")}`;
  const st=gstate("forfeits",()=>({l:shuffle(FFT),i:-1}));const t=st.i>=0?st.l[st.i%st.l.length]:"";
  return `${gameHead("Forfeits","Draw a slip from the hat and do what it says, aloud or on paper. One minute each.")}
  <section class="panel flat ff"><div class="ff-hat${t?" ff-out":""}" aria-hidden="true">${t?`<i class="ff-slip"></i>`:""}${artOf("symbol","hat")}</div>
   ${t?`<p class="ff-t" role="status">${rich(t)}</p>${clockHTML("forfeit",1)}`:`<p>${st.l.length} slips in the hat.</p>`}
   <div class="row"><button type="button" class="btn pri" data-act="ffDraw">${t?"Draw another":"Draw a slip"}</button>${goBtn("games","All games")}</div></section>`};
ACT.ffDraw=()=>{const st=GS.forfeits;st.i++;if(T&&T.id==="forfeit")T=null;bump("forfeits");save();rerender();const b=$('[data-act="ffDraw"]');if(b)b.focus({preventScroll:true})};

/* ---------- on the Games page: a group of their own, and today's Yes and No above everything ---------- */
gameCards.push(
 ["yesno","Yes and No","Fred is thinking of something. Ask, and name it. A new one every day.",()=>ynIds.length>0,()=>{const k=nb("yesno_day");return isObj(k)&&k.d===dayIndex()&&k.done?"Found today":best("yesno","best")?"Best: "+best("yesno","best"):""}],
 ["buff","Blind man’s buff","A line comes back word by word. Where is it from?",()=>QB.length>BF_N,()=>{const b=best("buff","best");return b?"Best: "+b:""}],
 ["how","How, When and Where","One line, three questions: the stave, the moment, the method.",()=>QB.length>HW_N,()=>{const b=best("how","best");return b?"Best: "+b+" of 15":""}],
 ["alphabet","I love my love with an A","Twenty-six words for characters, each with its proof.",()=>Object.keys(ALF).length>0,()=>{const n=Object.keys(alfGot()).length;return n?n+" of 26":""}],
 ["forfeits","Forfeits","One-minute tasks drawn from a hat. Good for a whole class.",()=>FFT.length>0,()=>""]);
GAME_GROUPS.unshift(["party","Fred’s party","The games they play in Stave 3, played on the novella.",["yesno","buff","how","alphabet","forfeits"]]);
function ynTodayHTML(){if(!ynIds.length||S.first&&!frAllRead())return "";const st=ynState("");
  return `<section class="yn-today" aria-labelledby="ynt-h">${slideArt(3,5)}<div><h3 id="ynt-h">Today’s Yes and No</h3><p>${st.done?`You found it in ${ynScore(st.n)}: ${esc(YN.think[st.id].n)}. There will be another tomorrow.`:"Fred is thinking of someone or something in the novella, the same for everybody today. How few questions do you need?"}</p><p class="row">${st.done?goBtn("games.yesno.any","Play another","pri"):goBtn("games.yesno",st.n?"Carry on":"Play","pri")}${goBtn("games.yesno.y","Yesterday’s")}</p></div></section>`}
{const _g=VIEWS.games;VIEWS.games=(a,b)=>{const h=_g(a,b);return a&&VIEW_GAMES[a]?h:h.replace('<div class="ghub">',()=>ynTodayHTML()+'<div class="ghub">')}}
