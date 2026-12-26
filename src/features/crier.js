/* ================= THE CRIER (25 Dec 2026) =================
   Any page, read aloud by the browser's own voice, a paragraph at a time: the sentence is tinted and the word lit as it is said (CSS highlights, so nothing in the page changes).
   The list of what to read is made afresh from the page at each step, so opening a section or answering a question while he is reading is fine. He skips controls, pictures,
   closed sections and anything still covered. Tap a paragraph while he is out and he goes on from there. The pace is S.rate, an old setting; nothing else is kept. */
const BM={on:false,play:false,sel:"",cur:null,s:0,tok:0,hand:0};
const bmCan=()=>"speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
const BM_SKIP="svg,nav,textarea,input,select,label,script,style,[aria-hidden=true],[hidden],.sr:not(.h2 .sr),.chip,.otp,.head figure,.scrap-wrap,.nextstep,.recall-ban,.ribbon-mark,.bm-go,.seg,.cover:not(.shown),.no-bm";
const BM_RATES=[[.75,"Slow"],[.95,"Steady"],[1.15,"Quick"]];
/* is this piece of text on the page, and meant to be read? */
function bmReads(t,root){
  for(let e=t.parentElement;e&&e!==root.parentElement;e=e.parentElement){
    if(e.matches(BM_SKIP))return false;
    if(e.matches(".kw[role=button]:not(.shown)")&&S.recall)return false;
    if(e.tagName==="BUTTON"&&!e.matches(".opt")){const p=e.closest("p,li,dd,blockquote,figcaption,td,h3,h4");if(!p||p.classList.contains("row")||p.textContent.trim().length<e.textContent.trim().length+12)return false}
    if(e.tagName==="DETAILS"&&!e.open){const s=e.querySelector(":scope>summary");if(!s||!s.contains(t))return false}
  }
  const p=t.parentElement;if(p.matches(".sr"))return true;return p.getClientRects().length>0&&getComputedStyle(p).visibility!=="hidden"}
/* the page as a list of paragraphs: {el, text, at:[[node, offset] for each letter]} */
function bmGather(){
  const root=$("#main");if(!root)return [];
  const from=BM.sel?$$(BM.sel):[root],out=[],inl=new Map(),block=n=>{let e=n.parentElement;for(;e&&e!==root;e=e.parentElement){let i=inl.get(e);if(i===undefined){i=/^(inline|contents|inline-block|inline-flex)$/.test(getComputedStyle(e).display)&&!e.matches(".opt")||e.matches(".sr");inl.set(e,i)}if(!i)break}return e||root};
  let g=null;
  from.forEach(r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;
    while(n=w.nextNode()){if(!/\S/.test(n.data)){if(g&&g.text&&!/\s$/.test(g.text)){g.text+=" ";g.at.push([n,0])}continue}
      if(!bmReads(n,r))continue;const b=block(n);if(!g||g.el!==b){g={el:b,text:"",at:[]};out.push(g)}
      for(let i=0;i<n.data.length;i++){const c=n.data[i];if(/\s/.test(c)){if(!g.text||/\s$/.test(g.text))continue;g.text+=" "}else g.text+=c;g.at.push([n,i])}}});
  const L=out.filter(x=>/[\p{L}\d]/u.test(x.text)),h=L.findIndex(x=>x.el.matches(".h2"));return h>0?L.slice(h):L}   /* the page begins at its heading */
/* sentences, with where each begins; a very long one is cut at a comma or semicolon, as some voices stop after a quarter of a minute */
function bmSents(t){const out=[];const re=/(?:[^.!?]|\.(?=\d))+(?:[.!?]+[”’)]*|$)\s*/g;let m;
  while(m=re.exec(t)){let s=m[0],a=m.index;if(/\b(?:Mr|Mrs|Dr|St)\.\s*$/.test(out.length?out[out.length-1].t:"")){out[out.length-1].t+=s;continue}
    while(s.length>240){const k=s.slice(0,240).search(/[;,:—][^;,:—]*$/);if(k<60)break;out.push({t:s.slice(0,k+1),a});s=s.slice(k+1);a+=k+1}
    out.push({t:s,a})}
  return out.filter(x=>/[\p{L}\d]/u.test(x.t))}
const bmFind=L=>{const c=BM.cur;if(!c)return 0;let i=L.findIndex(x=>x.el===c.el&&x.text===c.text);if(i<0)i=L.findIndex(x=>x.text===c.text);if(i<0)i=L.findIndex(x=>x.el===c.el);return i<0?Math.min(c.i,L.length-1):i};
const bmLit=(name,g,a,b)=>{try{if(!CSS.highlights)return false;if(!g){CSS.highlights.delete(name);return true}const A=g.at[a],B=g.at[Math.min(b,g.at.length)-1];if(!A||!B||!A[0].isConnected)return true;
  const r=document.createRange();r.setStart(A[0],Math.min(A[1],A[0].length));r.setEnd(B[0],Math.min(B[1]+1,B[0].length));CSS.highlights.set(name,new Highlight(r));return r}catch(e){return false}};
const bmDark=()=>{bmLit("bm-s");bmLit("bm-w");$$(".bm-on").forEach(e=>e.classList.remove("bm-on"))};
function bmHush(){BM.tok++;try{speechSynthesis.cancel()}catch(e){}}
function bmSay(){
  bmHush();const L=bmGather();if(!L.length)return bmStop();
  const i=bmFind(L),g=L[i],ss=bmSents(g.text),tok=BM.tok;BM.cur={el:g.el,text:g.text,i};BM.s=Math.min(BM.s,ss.length-1);bmBar(i,L.length);
  const s=ss[BM.s];bmDark();const r=bmLit("bm-s",g,s.a,s.a+s.t.trimEnd().length);if(!r)g.el.classList.add("bm-on");
  if(Date.now()-BM.hand>3500){pgShow(r&&r.getBoundingClientRect?r:g.el);const q=(r&&r.getBoundingClientRect?r:g.el).getBoundingClientRect();if(q.top<90||q.bottom>innerHeight-130)scrollTo({top:scrollY+q.top-innerHeight*.3,behavior:S.calm||matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
  if(!BM.play)return;
  const u=new SpeechSynthesisUtterance(s.t.replace(/_{2,}/g,m=>"blank".padEnd(m.length)).replace(/[·›→✓✗]/g,","));u.lang="en-GB";u.rate=+S.rate||.95;
  u.onboundary=e=>{if(tok!==BM.tok||e.name&&e.name!=="word")return;const w=/^\S+/.exec(s.t.slice(e.charIndex));if(w)bmLit("bm-w",g,s.a+e.charIndex,s.a+e.charIndex+(e.charLength||w[0].length))};
  u.onend=()=>{if(tok!==BM.tok)return;if(BM.s<ss.length-1){BM.s++;bmSay()}else bmStep(1)};
  u.onerror=e=>{if(tok!==BM.tok||/cancel|interrupt/.test(e.error||""))return;BM.play=false;bmBar(i,L.length);toast("This browser could not read that aloud. Try another browser, or turn the sound up.")};
  BM.u=u;speechSynthesis.speak(u)}
function bmStep(d){const L=bmGather(),i=bmFind(L)+d;if(i>=L.length)return bmStop(true);const g=L[Math.max(0,i)];if(!g)return bmStop();BM.cur={el:g.el,text:g.text,i:Math.max(0,i)};BM.s=0;bmSay()}
function bmStart(sel){if(!bmCan())return;BM.on=BM.play=true;BM.sel=sel||"";BM.cur=null;BM.s=0;BM.hand=0;BM.key=LASTKEY;bmSay()}
function bmStop(done){const was=BM.on;bmHush();BM.on=BM.play=false;BM.cur=null;bmDark();const e=$("#bm");R.classList.remove("bm-up");if(e){const had=e.contains(document.activeElement);e.hidden=true;const b=$("#main .bm-go,#main [data-act=rdAloud]");if(had&&b)b.focus({preventScroll:true})}
  bmMark();if(done&&was)toast("That is the end of the page.")}
const bmMark=()=>$$("#main [data-act=rdAloud]").forEach(b=>{b.setAttribute("aria-pressed",String(BM.on));b.textContent=BM.on?"Stop reading":"Read aloud"});
/* the man himself, and his buttons */
function bmBar(i,n){let e=$("#bm");if(!e){e=document.createElement("div");e.id="bm";e.className="bm";e.setAttribute("role","group");e.setAttribute("aria-label","Reading this page aloud");
    e.innerHTML=`<div class="bm-w">${ART.crier||""}</div><div class="bm-in"><p class="bm-t"><b></b><span></span></p><div class="bm-r"><button type="button" class="bm-p" data-bm="play"></button><button type="button" data-bm="back" aria-label="Back a paragraph"><i>◀</i><span> Back</span></button><button type="button" data-bm="next" aria-label="Next paragraph"><span>Next </span><i>▶</i></button><button type="button" data-bm="rate"><span>Pace: </span><b></b></button><button type="button" data-bm="stop">Stop</button></div></div>`;
    e.addEventListener("click",x=>{const b=x.target.closest("[data-bm]");if(!b)return;x.stopPropagation();const k=b.dataset.bm;BM.hand=0;
      if(k==="stop")return bmStop();if(k==="back"){if(BM.s>0){BM.s=0;return bmSay()}return bmStep(-1)}if(k==="next")return bmStep(1);
      if(k==="rate"){const j=BM_RATES.findIndex(r=>r[0]===(+S.rate||.95));S.rate=BM_RATES[(j+1)%3][0];saveSoon();return bmSay()}
      BM.play=!BM.play;bmSay()});
    document.body.append(e)}
  e.hidden=false;R.classList.add("bm-up");e.classList.toggle("on",BM.play);const T=(q,t)=>{const x=e.querySelector(q);if(x.textContent!==t)x.textContent=t};
  T(".bm-t b",BM.play?"Oyez!":"Waiting");T(".bm-t span",`Paragraph ${i+1} of ${n}. Tap any paragraph to hear it.`);T('[data-bm="play"]',BM.play?"Pause":"Go on");
  const j=BM_RATES.findIndex(r=>r[0]===(+S.rate||.95));T('[data-bm="rate"] b',j<0?"Steady":BM_RATES[j][1]);bmMark()}
ACT.bmGo=()=>{BM.on?bmStop():bmStart()};
ACT.rdAloud=()=>{BM.on?bmStop():bmStart("#main .rd-p")};
ACT.rwSay=()=>bmStart("#main .rw-x");
/* Read with me: turning the card while he reads, he reads the new one */
{const _go=ACT.rwGo;ACT.rwGo=b=>{const on=BM.on;_go(b);if(on)$("#main .rw-x")?bmStart("#main .rw-x"):bmStop()}}
{const _say=ACT.sbSay;ACT.sbSay=b=>{if(BM.on)bmStop();_say(b)};
 /* leaving the page stops him; the same page drawn again does not */
 const _cr=crumbs;crumbs=function(r){_cr(r);if(BM.on&&BM.key!==r.key)bmStop();
  if(!bmCan()||/^(home|read|with|classroom|lantern|help|listen)$/.test(r.v))return;const h=$("#main .head")||($("#main .h2")||0).parentElement;if(!h||h.querySelector(".bm-go"))return;
  const b=document.createElement("button");b.type="button";b.className="bm-go";b.dataset.act="bmGo";b.innerHTML=(ART.crierbell||"")+"<span>Read this page to me</span>";(h.querySelector(".lede")||h.querySelector(".h2")||h.lastElementChild).after(b)};
 ["wheel","touchmove"].forEach(k=>addEventListener(k,()=>{BM.hand=Date.now()},{passive:true}));
 addEventListener("pagehide",()=>{if(BM.on)bmStop()});
 document.addEventListener("click",e=>{if(!BM.on||!(e.target instanceof Element)||e.target.closest("button,a,summary,input,textarea,select,label,dialog,[role=button],#main [data-act],#main [data-go]")||!e.target.closest("#main")||String(getSelection()))return;
  const g=bmGather().find(x=>x.el===e.target||x.el.contains(e.target)&&x.el!==$("#main")||e.target.contains(x.el)&&e.target.matches("li,p,blockquote,td,dd"));if(!g)return;BM.cur={el:g.el,text:g.text,i:0};BM.s=0;BM.hand=0;BM.play=true;bmSay()})}
