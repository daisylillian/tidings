/* ================= LISTEN AND ANSWER =================
   #listen: ten questions said aloud by the browser's own voice, time to think, then the answer, with nothing to press. For a bus, a walk, or anybody who would rather hear than read.
   A lamp lights for every question, and burns brighter if ‘I knew it’ is tapped. Without a voice it runs the same way in silence. LSQ (listen.js) and the bank supply the questions;
   the choices are kept in U.notes.listen {set, st, gap}. */
const LSQ=typeof LISTEN!=="undefined"?LISTEN:[];
const EAR={tok:0,t:0,lock:null};
const EAR_SETS=[["mix","A mixture"],["who","Who says it?"],["end","Finish the line"],["story","What happens?"]],EAR_GAPS=[["4","Short"],["7","Medium"],["12","Long"]];
const earOpt=()=>Object.assign({set:"mix",st:"",gap:"7"},isObj(nb("listen"))?nb("listen"):{});
const earStaves=()=>[1,2,3,4,5].filter(n=>frAllowed(n));
/* where to stop a line, so that what is left can be said: a break in the sense if there is one, else half way */
const earCut=t=>{const w=t.split(" "),c=w.map((x,i)=>/[,;:]$/.test(x)&&i>=1&&w.length-i-1>=2?i+1:0).filter(Boolean),k=c.length?c.reduce((a,b)=>Math.abs(b-w.length*.5)<Math.abs(a-w.length*.5)?b:a):Math.ceil(w.length/2);return [w.slice(0,k).join(" "),w.slice(k).join(" ")]};
function earMake(){const o=earOpt(),ok=n=>earStaves().includes(+n)&&(!o.st||+o.st===+n),L=QB.filter(q=>!q.sd&&ok(q.act));
  const who=shuffle(L.filter(q=>q.who!=="narrator")).map(q=>({k:"who",h:"Who says it, and when?",say:"Who says this? "+q.text,line:q.text,a:`${whoName(q.who,q)}, in ${actLabel(q.act)}.`,w:(q.ex&&q.ex.says)||"",id:q.id}));
  const end=shuffle(L.filter(q=>q.text.split(" ").length>=5)).map(q=>{const [x,y]=earCut(q.text);return {k:"end",h:"Finish the line",say:"Finish this line. "+x,line:x+" …",a:y,q:1,w:whoName(q.who,q)+", "+actLabel(q.act)+".",id:q.id}});
  const story=shuffle(LSQ.filter(x=>ok(x.s))).map(x=>({k:"story",h:actLabel(x.s),say:x.q,line:"",ask:x.q,a:x.a,w:""}));
  const P={who,end,story};if(o.set!=="mix")return P[o.set].slice(0,10);
  const out=[],used=new Set();for(let i=0;out.length<10&&i<60;i++){const l=P[["story","who","end"][i%3]],x=l.shift();if(x&&!used.has(x.id||x.say)){used.add(x.id||x.say);out.push(x)}}return out}
/* say something, then go on; in silence, wait as long as it would take to read */
function earSay(txt,then){const tok=EAR.tok,done=()=>{if(tok===EAR.tok)then()};clearTimeout(EAR.t);
  const quiet=()=>{EAR.t=setTimeout(done,1200+txt.length*55)};
  if(!bmCan()||V.ear.mute)return quiet();
  try{const u=new SpeechSynthesisUtterance(txt.replace(/[‘’“”]/g,m=>m==="’"?"’":" ").replace(/…/g,","));u.lang="en-GB";u.rate=+S.rate||.95;let up=false;
   u.onstart=()=>{up=true};u.onend=done;u.onerror=e=>{if(tok!==EAR.tok||/cancel|interrupt/.test(e.error||""))return;V.ear.mute=true;earDraw();quiet()};EAR.u=u;speechSynthesis.speak(u);
   /* a browser with no voices neither speaks nor complains */
   EAR.t=setTimeout(()=>{if(tok===EAR.tok&&!up&&!speechSynthesis.speaking){V.ear.mute=true;earDraw();quiet()}},2500)}catch(e){V.ear.mute=true;quiet()}}
function earHush(){EAR.tok++;clearTimeout(EAR.t);try{if(bmCan())speechSynthesis.cancel()}catch(e){}}
const earWake=on=>{try{if(on&&navigator.wakeLock)navigator.wakeLock.request("screen").then(l=>{EAR.lock=l}).catch(()=>{});else if(EAR.lock){EAR.lock.release();EAR.lock=null}}catch(e){}};
function earRun(ph){const st=V.ear;if(!st)return;earHush();const x=st.q[st.i];if(!x)return earEnd();st.ph=ph;st.play=true;earDraw();
  if(ph==="ask")earSay(x.say,()=>earRun("think"));
  else if(ph==="think"){const tok=EAR.tok;EAR.t=setTimeout(()=>{if(tok===EAR.tok)earRun("tell")},+earOpt().gap*1000)}
  else earSay(x.a+" "+x.w,()=>{const tok=EAR.tok;EAR.t=setTimeout(()=>{if(tok===EAR.tok){st.i++;st.i<st.q.length?earRun("ask"):earEnd()}},1600)})}
function earEnd(){const st=V.ear;earHush();earWake(false);st.play=false;st.ph="end";st.i=st.q.length;bump("listen");earDraw();const n=Object.values(st.knew).filter(Boolean).length;earSay(`That was the last stop. ${n?`You knew ${n}.`:""}`,()=>{});const e=$("#ear-go");if(e)e.focus({preventScroll:true})}
function earCard(){const st=V.ear;if(!st)return `<div class="ear-c"><p class="ear-h">Ten questions, ten stops</p><p class="ear-q">Press Start, then look away.</p><p class="note">Each question is read aloud. You get time to think, or to say the answer under your breath. Then you hear it.</p></div>`;
  if(st.ph==="end"){const n=Object.values(st.knew).filter(Boolean).length,miss=st.q.filter((x,i)=>!st.knew[i]);return `<div class="ear-c" role="status"><p class="ear-h">The last stop</p><p class="ear-q">${n?`You knew ${n} of ${st.q.length}.`:"All ten heard."}</p>${n&&miss.length?`<details class="fold"><summary>Hear these again another day (${miss.length})</summary><ul class="fold-body">${miss.map(x=>`<li>${x.line?`“${esc(x.line)}”`:esc(x.ask)} <b>${x.q?`“… ${esc(x.a)}”`:esc(x.a)}</b></li>`).join("")}</ul></details>`:n?"":`<p class="note">Tap I knew it as you go, and the lamps keep count.</p>`}</div>`}
  const x=st.q[st.i],tell=st.ph==="tell";return `<div class="ear-c"><p class="ear-h">${esc(x.h)} <span>${st.i+1} of ${st.q.length}</span></p><p class="ear-q">${x.line?`“${esc(x.line)}”`:esc(x.ask)}</p>
   ${tell?`<p class="ear-a"><b>${x.q?`“… ${esc(x.a)}”`:esc(x.a)}</b> ${esc(x.w)}</p>`:`<div class="ear-t${st.ph==="think"&&st.play?" go":""}" style="--g:${earOpt().gap}s"><i></i></div><p class="note">${st.ph==="think"?"Time to think.":"Listen."}</p>`}</div>`}
function earBtns(){const st=V.ear,on=st&&st.ph!=="end";return `${!on?`<button type="button" class="btn pri" id="ear-go" data-act="earGo">${st?"Ten more":"Start"}</button>`:`<button type="button" class="btn pri" id="ear-go" data-act="earPlay">${st.play?"Pause":"Go on"}</button><button type="button" class="btn" data-act="earAgain">Say it again</button><button type="button" class="btn" data-act="earNext">${st.ph==="tell"?"Next":"Tell me"}</button><button type="button" class="btn" data-act="earKnew" aria-pressed="${!!st.knew[st.i]}">I knew it</button>`}`}
const earLamps=()=>{const st=V.ear,s=$("#ear-st");if(!s)return;const i=st?Math.min(st.i,9):0;s.style.setProperty("--i",i);$$(".om-l",s).forEach((l,k)=>l.dataset.v=st&&st.knew[k]?"2":st&&(k<st.i||k===st.i&&st.ph==="tell")?"1":"0")};
function earDraw(){const c=$("#ear-c"),b=$("#ear-b");if(!c)return;const f=b.contains(document.activeElement)&&document.activeElement.dataset.act;c.innerHTML=earCard();b.innerHTML=earBtns();$("#ear-m").hidden=!(V.ear&&V.ear.mute);if(f){const e=$(`[data-act="${f}"]`,b)||$("#ear-go");if(e)e.focus({preventScroll:true})}earLamps()}
VIEWS.listen=()=>{const o=earOpt(),S5=earStaves();if(!S5.length)return `${head("Listen and answer","Listen and answer","")}${empty("Read a stave first")}`;
  return `${head("Listen and answer","Listen and answer","A quiz to hear, for the bus, a walk or a rest from the screen. Turn the sound up, and keep the page open.")}
  <div class="om"><div class="om-far" id="ear-st">${ART.busStreet?ART.busStreet():""}</div>${ART.omnibus?ART.omnibus():""}</div>
  <div class="ear-g"><div><div id="ear-c">${earCard()}</div><div class="row" id="ear-b">${earBtns()}</div><p class="note" id="ear-m"${V.ear&&V.ear.mute?"":" hidden"}>This browser has no voice to use, so the questions run in silence. You can still say the answers aloud.</p></div>
  <div class="ear-o"><div role="group" aria-label="What to ask"><span class="lab">What to ask</span><span class="seg">${segBtns("earSet",o.set,EAR_SETS)}</span></div>
   <div role="group" aria-label="Which stave"><span class="lab">From</span><span class="seg">${segBtns("earSt",String(o.st),(S5.length>1?[["",S5.length===5?"Everywhere":"What I have read"]]:[]).concat(S5.map(n=>[String(n),actLabel(n)])))}</span></div>
   <div role="group" aria-label="Time to think"><span class="lab">Time to think</span><span class="seg">${segBtns("earGap",o.gap,EAR_GAPS)}</span></div></div></div>
  ${nextStep([["Learn it by heart","Say a line while the snow covers it.",`data-go="games.heart"`],["By the fireside","Somebody at home asks the questions.",`data-go="fireside"`]])}`};
AFTER.listen=()=>earLamps();
ACT.earGo=()=>{if(BM.on)bmStop();V.ear={q:earMake(),i:0,ph:"ask",play:true,knew:{},mute:false};earWake(true);earRun("ask")};
ACT.earPlay=()=>{const st=V.ear;if(st.play){earHush();st.play=false;earDraw()}else earRun(st.ph)};
ACT.earAgain=()=>earRun("ask");
ACT.earNext=()=>{const st=V.ear;if(st.ph!=="tell")return earRun("tell");earHush();st.i++;st.i<st.q.length?earRun("ask"):earEnd()};
ACT.earKnew=()=>{const st=V.ear;st.knew[st.i]=!st.knew[st.i];earDraw()};
{const set=(k,b)=>{earHush();earWake(false);V.ear=null;nbSet("listen",Object.assign(earOpt(),{[k]:b.dataset.v}));save();const y=scrollY;rerender();scrollTo(0,y);const e=$(`#main [data-act="${b.dataset.act}"][data-v="${b.dataset.v}"]`);if(e)e.focus({preventScroll:true})};
 ACT.earSet=b=>set("set",b);ACT.earSt=b=>set("st",b);
 /* the time to think can change without starting again */
 ACT.earGap=b=>{nbSet("listen",Object.assign(earOpt(),{gap:b.dataset.v}));save();$$('#main [data-act="earGap"]').forEach(x=>x.setAttribute("aria-pressed",String(x===b)));if(V.ear&&V.ear.play&&V.ear.ph==="think")earRun("think")}}
/* leaving the page stops it, and coming back starts afresh */
{const _cr=crumbs;crumbs=function(r){_cr(r);if(r.v!=="listen"&&V.ear){earHush();earWake(false);V.ear=null}}}
addEventListener("pagehide",()=>{if(V.ear)earHush()});
