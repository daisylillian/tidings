/* ================= THE STORY AS A CAROL (games.carol) and THE TWELFTH-CAKE (games.cake) =================
   carol: five verses to a traditional tune, played with WebAudio (nothing recorded), each syllable lit as it is sung, and the words
   hidden or cut to their first letters for learning. cake: twelve ten-minute jobs, a slice iced for each one done, and the Twelfth
   Night game of drawing a character. Content: CAROL and CAKE. Kept under U.notes: play.cake {d:{n:1}}, carol_verse. */
const CRL=typeof CAROL!=="undefined"?CAROL:null,CKE=typeof CAKE!=="undefined"?CAKE:null;
/* the tune: one entry for each syllable, each a list of [semitones above the E below middle C's octave, beats] */
const CR_L=(()=>{const n={D:-2,E:0,F:2,G:3,A:5,B:7,c:8,d:10,e:12},p=s=>s.split(" ").map(t=>t.split("+").map(x=>[n[x[0]],+x.slice(1)||1]));
 const a=p("E E B B A G F E D E F G A B3"),b=p("B c A B c d e B A G E F G A2");
 return {l:[a,a,b],r:[p("G+A B2 c B B A G+F E2"),p("G.5 F.5 E A2"),p("G+A B+c d e B A G+F E3")]}})();
const CR_BASS=[["E","C","A","B"],["E","C","A","B"],["A","G","E","D"],["G","B","E","D","G","B","E"]];
const crRefrain=(v,i)=>i===1?v.r[0]:"O ti-dings of "+v.r[0];
const crLines=v=>v.l.concat([0,1,2].map(i=>crRefrain(v,i)));
/* one line of words: a word is a run of syllables, and a starred word can be hidden */
function crLine(t,li){const m=V.crMode||"all";let k=0;return t.split(" ").map(w=>{const key=w[0]==="*",ss=w.replace("*","").split("-").map(s=>`<i data-s="${li}.${k++}">${esc(s.replace(/'/g,"’"))}</i>`).join("");
  return key&&m!=="all"?`<button type="button" class="cr-gap${m==="first"?" first":""}" data-act="crShow" aria-label="Show the missing word"><span>${m==="first"?esc(w[1]):""}</span><b>${ss}</b></button>`:`<span class="cr-w">${ss}</span>`}).join(" ")}
/* the words on paper, all the verses, with the same words missing as on the screen */
function crSheet(){const m=V.crMode||"all";return `<div class="cr-print" data-print="carol"><h2>The story as a carol</h2><p>To the tune of God Rest You Merry, Gentlemen</p><div class="cr-cols">${CRL.v.filter((v,i)=>frAllowed(i+1)).map((v,i)=>`<section><h3>${esc(actLabel(i+1))}</h3>${crLines(v).map((l,k)=>`<p${k>2?' class="r"':""}>${l.split(" ").map(w=>{const t=w.replace(/[*-]/g,"").replace(/'/g,"’");return w[0]==="*"&&m!=="all"?(m==="first"?esc(t[0]):"")+"_________"+(/[,;.]$/.test(t)?t.slice(-1):""):esc(t)}).join(" ")}</p>`).join("")}</section>`).join("")}</div></div>`}
let CR_ON=null;
function crStop(){if(!CR_ON)return;CR_ON.t.forEach(clearTimeout);try{CR_ON.ac.close()}catch(e){}CR_ON=null;$$(".cr i.on").forEach(x=>x.classList.remove("on"));const b=$("#cr-play");if(b)b.textContent="Play the tune"}
VIEW_GAMES.carol=()=>{const T="The story as a carol";if(!CRL)return gameHead(T,"");crStop();
  const vs=CRL.v.filter((v,i)=>frAllowed(i+1)),n=Math.min(V.crV||0,vs.length-1),v=vs[n];if(!v)return `${gameHead(T,"")}${empty("Read Stave 1 first")}`;
  return `${gameHead(T,CRL.intro)}<section class="panel flat cr">
   <div class="row cr-bar"><span class="seg" role="group" aria-label="Verse">${segBtns("crVerse",String(n),vs.map((x,i)=>[String(i),actLabel(i+1)]))}</span><span class="seg" role="group" aria-label="Words">${segBtns("crMode",V.crMode||"all",[["all","All the words"],["gap","Words missing"],["first","First letters"]])}</span></div>
   <div class="cr-sheet">${slideArt(n+1,[4,3,2,4,1][n],"cr-pic")||""}<div class="cr-words"><h3 class="cr-n">${esc(actLabel(n+1))}</h3>${crLines(v).map((l,i)=>{const L=i<3?l.split(" "):null;if(!L)return `<p class="cr-r">${crLine(l,i)}${i<5?",":"."}</p>`;return `<p>${crLine(l,i)}</p>`}).join("")}</div></div>
   <div class="row"><button type="button" class="btn pri" id="cr-play" data-act="crPlay">Play the tune</button>${n<vs.length-1?`<button type="button" class="btn" data-act="crVerse" data-v="${n+1}">Next verse</button>`:""}<button type="button" class="btn" data-act="printPage" data-what="carol">Print the words</button></div>
   <p class="cr-why"><b>For an essay.</b> ${rich(v.why)}</p>
   <details class="fold"><summary>Write a verse of your own</summary><p>Each line has eight syllables, then six. Choose somebody the carol leaves out, such as Fan, Topper or Mrs Dilber. The verse has to be true to the novella.</p>${ta("notes.carol_verse","Eight syllables, then six …",4,"Your own verse")}</details>
   <p class="note">${rich(CRL.boy)}</p></section>${crSheet()}`};
ACT.crVerse=b=>{V.crV=+b.dataset.v;const y=scrollY;rerender();scrollTo(0,y)};
ACT.crMode=b=>{V.crMode=b.dataset.v;const y=scrollY;rerender();scrollTo(0,y)};
ACT.crShow=b=>b.classList.toggle("open");
ACT.crPlay=()=>{if(CR_ON){crStop();return}
  let ac;try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){toast("This browser can’t play the tune.");return}
  const on=CR_ON={ac,t:[]},beat=.44,t0=ac.currentTime+.15;$("#cr-play").textContent="Stop";
  const note=(semi,at,dur,vol,type)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=329.63*Math.pow(2,semi/12);o.connect(g);g.connect(ac.destination);
    g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.025);g.gain.setTargetAtTime(vol*.55,at+.05,.12);g.gain.setTargetAtTime(0,at+dur*.86,.05);o.start(at);o.stop(at+dur+.35)};
  let t=0;const LS=CR_L.l.concat(CR_L.r);
  LS.forEach((L,li)=>L.forEach((ns,si)=>{on.t.push(setTimeout(()=>{$$(".cr i.on").forEach(x=>x.classList.remove("on"));const e=$(`.cr i[data-s="${li}.${si}"]`);if(e)e.classList.add("on")},(t*beat+.15)*1000));
    ns.forEach(([s,b])=>{note(s,t0+t*beat,b*beat,.13,"triangle");note(s+12,t0+t*beat,b*beat,.025,"sine");t+=b})}));
  const N={E:-12,G:-21+0,A:-19,B:-17,C:-16,D:-14};let bt=1;[0,1,2].forEach(i=>{CR_BASS[i].forEach((k,j)=>{note(N[k],t0+(bt+j*4)*beat,3.6*beat,.09,"triangle")});bt+=16});CR_BASS[3].forEach((k,j)=>note(N[k],t0+(bt+j*4)*beat,3.6*beat,.09,"triangle"));
  on.t.push(setTimeout(crStop,(t*beat+.6)*1000))};
window.addEventListener("hashchange",()=>setTimeout(()=>{if(CR_ON&&!$(".cr"))crStop()},50));

/* ---------- the Twelfth-cake ---------- */
const ckDone=()=>{const p=nb("play.cake");return isObj(p)&&isObj(p.d)?p.d:{}};
const ckIsSeason=()=>{const t=new Date(),n=(t.getMonth()+1)*100+t.getDate();return n>=1225||n<=106};
function cakeArt(d){const cx=150,cy=128,f=n=>n.toFixed(1),K=.86,pt=(r,a)=>[cx+r*Math.cos(a),cy+r*K*Math.sin(a)];let o="";
  for(let i=0;i<12;i++){const a=(i/12)*2*Math.PI-Math.PI/2,b=a+Math.PI/6,p=pt(116,a),q=pt(116,b),m=pt(82,a+Math.PI/12),on=d[i+1];
    o+=`<path class="ck-s${on?" on":""}"${i===6?' data-egg="bean"':""} d="M${cx} ${cy}L${f(p[0])} ${f(p[1])}A116 ${f(116*K)} 0 0 1 ${f(q[0])} ${f(q[1])}Z"/>`;
    if(on&&ART.symbol&&ART.symbol[CKE.jobs[i].s])o+=ART.symbol[CKE.jobs[i].s].replace("<svg",`<svg x="${f(m[0]-18)}" y="${f(m[1]-18)}" width="36" height="36"`);else o+=`<text class="ck-n" x="${f(m[0])}" y="${f(m[1]+6)}">${i+1}</text>`}
  let rim="",dr="";for(let i=0;i<48;i++){const a=i/48*2*Math.PI,p=pt(116,a);rim+=`<circle class="ck-p" cx="${f(p[0])}" cy="${f(p[1])}" r="4.4"/>`}
  for(let i=0;i<=24;i++){const a=i/24*Math.PI,p=pt(118,a),n=pt(118,Math.min(Math.PI,a+Math.PI/24));if(i<24)dr+=`<path class="ck-d" d="M${f(p[0])} ${f(p[1]+26)}Q${f((p[0]+n[0])/2)} ${f((p[1]+n[1])/2+40)} ${f(n[0])} ${f(n[1]+26)}"/>`}
  return `<svg class="ck-svg st" viewBox="0 0 300 292" aria-hidden="true" focusable="false"><ellipse class="ck-pl" cx="150" cy="182" rx="146" ry="106"/><path class="ck-side" d="M32 ${cy}V170A118 101 0 0 0 268 170V${cy}Z"/>${dr}<ellipse class="ck-top" cx="${cx}" cy="${cy}" rx="118" ry="${f(118*K)}"/>${o}${rim}<circle class="ck-c" cx="${cx}" cy="${cy}" r="24"/>${Object.keys(d).length>=12?`<path class="ck-crown" d="M${cx-17} ${cy+9}V${cy-8}L${cx-8} ${cy+1}L${cx} ${cy-14}L${cx+8} ${cy+1}L${cx+17} ${cy-8}V${cy+9}Z"/>`:""}</svg>`}
VIEW_GAMES.cake=()=>{const T="The Twelfth-cake";if(!CKE)return gameHead(T,"");const d=ckDone(),n=Object.keys(d).length,p=V.ckP&&PERSON(V.ckP);
  return `${gameHead(T,CKE.intro)}<section class="panel flat ck"><figure class="ck-fig">${cakeArt(d)}<figcaption role="status"><b>${n} of 12 slices iced.</b> ${n>=12?"The whole cake is iced, and you have been right round the novella.":""}</figcaption></figure>
   <ol class="ck-l">${CKE.jobs.map((j,i)=>`<li class="${d[i+1]?"on":""}"><span class="ck-no" aria-hidden="true">${i+1}</span><div><b>${esc(j.t)}</b><p>${esc(j.d)}</p></div><span class="ck-b">${goBtn(j.go,"Go","sm")}<button type="button" class="btn sm" data-act="ckTick" data-n="${i+1}" aria-pressed="${!!d[i+1]}" aria-label="Done: ${esc(j.t)}">${d[i+1]?"Done ✓":"Done"}</button></span></li>`).join("")}</ol></section>
  ${panel("draw","Draw a character",`<p>${esc(CKE.cards)}</p>${p?`<div class="ck-card" role="status">${faceArt(p.id)||""}<div><b>${esc(p.name)}</b><p>${esc(CKE.ask[V.ckQ||0])}</p></div></div>`:""}<p class="row"><button type="button" class="btn pri" data-act="ckDraw">${p?"Draw another":"Draw from the hat"}</button></p>`)}`};
ACT.ckTick=b=>{const d=Object.assign({},ckDone()),k=b.dataset.n;if(d[k])delete d[k];else d[k]=1;nbSet("play.cake",{d});save();const y=scrollY;rerender();scrollTo(0,y);const x=$(`#main [data-act="ckTick"][data-n="${k}"]`);if(x)x.focus({preventScroll:true})};
ACT.ckDraw=()=>{const l=PPL.filter(p=>p.id!==V.ckP&&!/^(children|charity|collectors|joe)$/.test(p.id)&&(!S.first||arr(p.path).some((x,i)=>x&&frAllowed(i+1)))),p=l[Math.floor(Math.random()*l.length)];if(!p)return;V.ckP=p.id;V.ckQ=Math.floor(Math.random()*CKE.ask.length);const y=scrollY;rerender();scrollTo(0,y)};
/* the line under Three for today: the cake until Twelfth Night, the carol the rest of December */
/* the day before a date set in the planner comes first: what to do tonight, and what to leave alone */
function seasonHTML(){const now=new Date(),m=now.getMonth(),dt=rpState().date,left=dt?Math.round((new Date(dt+"T00:00:00")-new Date(now.getFullYear(),m,now.getDate()))/DAY):null;
  if(left===1)return `<p class="td-s"><b>It is tomorrow.</b> <button type="button" class="link" data-go="recap">The story in two minutes</button>, your <button type="button" class="link" data-go="games.eight">eight lines</button> once, then stop. Sleep will do more for you than another hour.</p>`;
  if(left===0)return `<p class="td-s"><b>Today is the day.</b> Read the question twice. You know this story, and nobody else will answer it quite as you do.</p>`;
  if(m===1&&now.getDate()===7)return `<p class="td-s"><b>Charles Dickens was born on this day in 1812.</b> <button type="button" class="link" data-go="act.2">Read about the boy in the empty school</button>.</p>`;
  if(CKE&&ckIsSeason()){const n=Object.keys(ckDone()).length;return `<p class="td-s"><button type="button" class="link" data-go="games.cake">The Twelfth-cake</button>: twelve ten-minute jobs until 6 January. ${n?n+" done.":""}</p>`}
  return CRL&&m===11?`<p class="td-s"><button type="button" class="link" data-go="games.carol">Sing the story</button>: five verses, one for each stave.</p>`:""}
gameCards.push(["carol","The story as a carol","Five verses to sing or learn, one for each stave.",()=>!!CRL,()=>""],["cake","The Twelfth-cake","Twelve ten-minute jobs. Ice a slice for each one.",()=>!!CKE,()=>{const n=Object.keys(ckDone()).length;return n?n+" of 12 iced":""}]);
{const a=GAME_GROUPS.find(g=>g[0]==="remember"),b=GAME_GROUPS.find(g=>g[0]==="party");if(a)a[3].push("carol");(b||a)[3].push("cake")}
