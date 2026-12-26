/* ================= LISTEN AND ANSWER =================
   #listen: ten questions said aloud by the browser's own voice, time to think, then the answer, with nothing to press. For a bus, a walk, or anybody who would rather hear than read.
   A lamp lights for every question, and burns brighter if ‘I knew it’ is tapped. Without a voice it runs the same way in silence. LSQ (listen.js) and the bank supply the questions;
   the choices are kept in U.notes.listen {set, st, gap}. */
const LSQ=typeof LISTEN!=="undefined"?LISTEN:[];
const LN={tok:0,t:0,lock:null};
const LN_SETS=[["mix","A mixture"],["who","Who says it?"],["end","Finish the line"],["story","What happens?"]],LN_GAPS=[["4","Short"],["7","Medium"],["12","Long"]];
const lnOpt=()=>Object.assign({set:"mix",st:"",gap:"7"},isObj(nb("listen"))?nb("listen"):{});
const lnStaves=()=>[1,2,3,4,5].filter(n=>frAllowed(n));
/* where to stop a line, so that what is left can be said: a break in the sense if there is one, else half way */
const lnCut=t=>{const w=t.split(" "),c=w.map((x,i)=>/[,;:]$/.test(x)&&i>=1&&w.length-i-1>=2?i+1:0).filter(Boolean),k=c.length?c.reduce((a,b)=>Math.abs(b-w.length*.5)<Math.abs(a-w.length*.5)?b:a):Math.ceil(w.length/2);return [w.slice(0,k).join(" "),w.slice(k).join(" ")]};
function lnMake(){const o=lnOpt(),ok=n=>lnStaves().includes(+n)&&(!o.st||+o.st===+n),L=QB.filter(q=>!q.sd&&ok(q.act));
  const who=shuffle(L.filter(q=>q.who!=="narrator")).map(q=>({k:"who",h:"Who says it, and when?",say:"Who says this? "+q.text,line:q.text,a:`${whoName(q.who,q)}, in ${actLabel(q.act)}.`,w:(q.ex&&q.ex.says)||"",id:q.id}));
  const end=shuffle(L.filter(q=>q.text.split(" ").length>=5)).map(q=>{const [x,y]=lnCut(q.text);return {k:"end",h:"Finish the line",say:"Finish this line. "+x,line:x+" …",a:y,q:1,w:whoName(q.who,q)+", "+actLabel(q.act)+".",id:q.id}});
  const story=shuffle(LSQ.filter(x=>ok(x.s))).map(x=>({k:"story",h:actLabel(x.s),say:x.q,line:"",ask:x.q,a:x.a,w:""}));
  const P={who,end,story};if(o.set!=="mix")return P[o.set].slice(0,10);
  const out=[],used=new Set();for(let i=0;out.length<10&&i<60;i++){const l=P[["story","who","end"][i%3]],x=l.shift();if(x&&!used.has(x.id||x.say)){used.add(x.id||x.say);out.push(x)}}return out}
/* say something, then go on; in silence, wait as long as it would take to read */
function lnSay(txt,then){const tok=LN.tok,done=()=>{if(tok===LN.tok)then()};clearTimeout(LN.t);
  const quiet=()=>{LN.t=setTimeout(done,1200+txt.length*55)};
  if(!bmCan()||V.ln.mute)return quiet();
  try{const u=new SpeechSynthesisUtterance(txt.replace(/[‘’“”]/g,m=>m==="’"?"’":" ").replace(/…/g,","));u.lang="en-GB";u.rate=+S.rate||.95;let up=false;
   u.onstart=()=>{up=true};u.onend=done;u.onerror=e=>{if(tok!==LN.tok||/cancel|interrupt/.test(e.error||""))return;V.ln.mute=true;lnDraw();quiet()};LN.u=u;speechSynthesis.speak(u);
   /* a browser with no voices neither speaks nor complains */
   LN.t=setTimeout(()=>{if(tok===LN.tok&&!up&&!speechSynthesis.speaking){V.ln.mute=true;lnDraw();quiet()}},2500)}catch(e){V.ln.mute=true;quiet()}}
function lnHush(){LN.tok++;clearTimeout(LN.t);try{if(bmCan())speechSynthesis.cancel()}catch(e){}}
const lnWake=on=>{try{if(on&&navigator.wakeLock)navigator.wakeLock.request("screen").then(l=>{LN.lock=l}).catch(()=>{});else if(LN.lock){LN.lock.release();LN.lock=null}}catch(e){}};
function lnRun(ph){const st=V.ln;if(!st)return;lnHush();const x=st.q[st.i];if(!x)return lnEnd();st.ph=ph;st.play=true;lnDraw();
  if(ph==="ask")lnSay(x.say,()=>lnRun("think"));
  else if(ph==="think"){const tok=LN.tok;LN.t=setTimeout(()=>{if(tok===LN.tok)lnRun("tell")},+lnOpt().gap*1000)}
  else lnSay(x.a+" "+x.w,()=>{const tok=LN.tok;LN.t=setTimeout(()=>{if(tok===LN.tok){st.i++;st.i<st.q.length?lnRun("ask"):lnEnd()}},1600)})}
function lnEnd(){const st=V.ln;lnHush();lnWake(false);st.play=false;st.ph="end";st.i=st.q.length;bump("listen");lnDraw();const n=Object.values(st.knew).filter(Boolean).length;lnSay(`That was the last stop. ${n?`You knew ${n}.`:""}`,()=>{});const e=$("#ln-go");if(e)e.focus({preventScroll:true})}
function lnCard(){const st=V.ln;if(!st)return `<div class="ln-c"><p class="ln-h">Ten questions, ten stops</p><p class="ln-q">Press Start, then look away.</p><p class="note">Each question is read aloud. You get time to think, or to say the answer under your breath. Then you hear it.</p></div>`;
  if(st.ph==="end"){const n=Object.values(st.knew).filter(Boolean).length,miss=st.q.filter((x,i)=>!st.knew[i]);return `<div class="ln-c" role="status"><p class="ln-h">The last stop</p><p class="ln-q">${n?`You knew ${n} of ${st.q.length}.`:"All ten heard."}</p>${n&&miss.length?`<details class="fold"><summary>Hear these again another day (${miss.length})</summary><ul class="fold-body">${miss.map(x=>`<li>${x.line?`“${esc(x.line)}”`:esc(x.ask)} <b>${x.q?`“… ${esc(x.a)}”`:esc(x.a)}</b></li>`).join("")}</ul></details>`:n?"":`<p class="note">Tap I knew it as you go, and the lamps keep count.</p>`}</div>`}
  const x=st.q[st.i],tell=st.ph==="tell";return `<div class="ln-c"><p class="ln-h">${esc(x.h)} <span>${st.i+1} of ${st.q.length}</span></p><p class="ln-q">${x.line?`“${esc(x.line)}”`:esc(x.ask)}</p>
   ${tell?`<p class="ln-a"><b>${x.q?`“… ${esc(x.a)}”`:esc(x.a)}</b> ${esc(x.w)}</p>`:`<div class="ln-t${st.ph==="think"&&st.play?" go":""}" style="--g:${lnOpt().gap}s"><i></i></div><p class="note">${st.ph==="think"?"Time to think.":"Listen."}</p>`}</div>`}
function lnBtns(){const st=V.ln,on=st&&st.ph!=="end";return `${!on?`<button type="button" class="btn pri" id="ln-go" data-act="lnGo">${st?"Ten more":"Start"}</button>`:`<button type="button" class="btn pri" id="ln-go" data-act="lnPlay">${st.play?"Pause":"Go on"}</button><button type="button" class="btn" data-act="lnAgain">Say it again</button><button type="button" class="btn" data-act="lnNext">${st.ph==="tell"?"Next":"Tell me"}</button><button type="button" class="btn" data-act="lnKnew" aria-pressed="${!!st.knew[st.i]}">I knew it</button>`}`}
const lnLamps=()=>{const st=V.ln,s=$("#ln-st");if(!s)return;const i=st?Math.min(st.i,9):0;s.style.setProperty("--i",i);$$(".om-l",s).forEach((l,k)=>l.dataset.v=st&&st.knew[k]?"2":st&&(k<st.i||k===st.i&&st.ph==="tell")?"1":"0")};
function lnDraw(){const c=$("#ln-c"),b=$("#ln-b");if(!c)return;const f=b.contains(document.activeElement)&&document.activeElement.dataset.act;c.innerHTML=lnCard();b.innerHTML=lnBtns();$("#ln-m").hidden=!(V.ln&&V.ln.mute);if(f){const e=$(`[data-act="${f}"]`,b)||$("#ln-go");if(e)e.focus({preventScroll:true})}lnLamps()}
VIEWS.listen=()=>{const o=lnOpt(),S5=lnStaves();if(!S5.length)return `${head("Listen and answer","Listen and answer","")}${empty("Read a stave first")}`;
  return `${head("Listen and answer","Listen and answer","A quiz to hear, for the bus, a walk or a rest from the screen. Turn the sound up, and keep the page open.")}
  <div class="om"><div class="om-far" id="ln-st">${ART.busStreet?ART.busStreet():""}</div>${ART.omnibus?ART.omnibus():""}</div>
  <div class="ln-g"><div><div id="ln-c">${lnCard()}</div><div class="row" id="ln-b">${lnBtns()}</div><p class="note" id="ln-m"${V.ln&&V.ln.mute?"":" hidden"}>This browser has no voice to use, so the questions run in silence. You can still say the answers aloud.</p></div>
  <div class="ln-o"><div role="group" aria-label="What to ask"><span class="lab">What to ask</span><span class="seg">${segBtns("lnSet",o.set,LN_SETS)}</span></div>
   <div role="group" aria-label="Which stave"><span class="lab">From</span><span class="seg">${segBtns("lnSt",String(o.st),(S5.length>1?[["",S5.length===5?"Everywhere":"What I have read"]]:[]).concat(S5.map(n=>[String(n),actLabel(n)])))}</span></div>
   <div role="group" aria-label="Time to think"><span class="lab">Time to think</span><span class="seg">${segBtns("lnGap",o.gap,LN_GAPS)}</span></div></div></div>
  ${nextStep([["Learn it by heart","Say a line while the snow covers it.",`data-go="games.heart"`],["By the fireside","Somebody at home asks the questions.",`data-go="fireside"`]])}`};
AFTER.listen=()=>lnLamps();
ACT.lnGo=()=>{if(BM.on)bmStop();V.ln={q:lnMake(),i:0,ph:"ask",play:true,knew:{},mute:false};lnWake(true);lnRun("ask")};
ACT.lnPlay=()=>{const st=V.ln;if(st.play){lnHush();st.play=false;lnDraw()}else lnRun(st.ph)};
ACT.lnAgain=()=>lnRun("ask");
ACT.lnNext=()=>{const st=V.ln;if(st.ph!=="tell")return lnRun("tell");lnHush();st.i++;st.i<st.q.length?lnRun("ask"):lnEnd()};
ACT.lnKnew=()=>{const st=V.ln;st.knew[st.i]=!st.knew[st.i];lnDraw()};
{const set=(k,b)=>{lnHush();lnWake(false);V.ln=null;nbSet("listen",Object.assign(lnOpt(),{[k]:b.dataset.v}));save();const y=scrollY;rerender();scrollTo(0,y);const e=$(`#main [data-act="${b.dataset.act}"][data-v="${b.dataset.v}"]`);if(e)e.focus({preventScroll:true})};
 ACT.lnSet=b=>set("set",b);ACT.lnSt=b=>set("st",b);
 /* the time to think can change without starting again */
 ACT.lnGap=b=>{nbSet("listen",Object.assign(lnOpt(),{gap:b.dataset.v}));save();$$('#main [data-act="lnGap"]').forEach(x=>x.setAttribute("aria-pressed",String(x===b)));if(V.ln&&V.ln.play&&V.ln.ph==="think")lnRun("think")}}
/* leaving the page stops it, and coming back starts afresh */
{const _cr=crumbs;crumbs=function(r){_cr(r);if(r.v!=="listen"&&V.ln){lnHush();lnWake(false);V.ln=null}}}
addEventListener("pagehide",()=>{if(V.ln)lnHush()});
