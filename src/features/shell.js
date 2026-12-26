/* ================= SHELL =================
   The small things every page shares: Your trail, the ribbon bookmark, focus and the live announcement when a page opens,
   a Next step at the foot of every page, keyboard shortcuts, First reading (later staves stay hidden), content notes,
   toast quips in character, and the “Now use it” task after a game. Content: QUIPS, NOWUSE, CNOTES (src/content/support.js). */

/* ---------- quips: a line in character for the small moments (never the only feedback) ---------- */
function quip(kind,fallback){const l=arr(QPS[kind]).filter(Boolean);return l.length?l[Math.floor(Math.random()*l.length)]:(fallback||"")}
const toastQ=(kind,fallback)=>toast(quip(kind,fallback));
/* the same lines beside an answer, where they cover nothing: which one depends on the question, so it stays put when the page is redrawn */
const saySo=(ok,key)=>{const l=arr(QPS[ok?"right":"wrong"]);let h=0;for(const c of String(key))h=(h*31+c.charCodeAt(0))>>>0;return `<b>${esc(l.length?l[h%l.length]:ok?"Yes.":"Not quite.")}</b>`};

/* ---------- Your trail (Hereafter's): the places opened in this visit, newest last, up to six. Going back to one
   drops the places after it and restores where you were on that page. Memory only: nothing is saved, no key. ---------- */
const TRAIL=[];let TRAIL_Y=null;
function crumbs(r){
  const n=$("#crumbs");if(!n)return;
  const cur=TRAIL[TRAIL.length-1];if(cur&&cur.key!==r.key)cur.y=V.lastY||0;
  const at=TRAIL.findIndex(x=>x.key===r.key);
  if(r.v==="home")TRAIL.length=0;
  else if(at>=0)TRAIL.length=at+1;
  else if(cur&&cur.t===routeTitle(r))cur.key=r.key;   /* another side of the same page: the step moves on, and is not repeated */
  else{TRAIL.push({key:r.key,t:routeTitle(r),y:0});if(TRAIL.length>6)TRAIL.shift()}
  if(TRAIL.length<2){n.hidden=true;n.innerHTML="";return}
  n.hidden=false;
  n.innerHTML=`<span class="tr-h">Your trail</span><ol>${TRAIL.map((x,i)=>i===TRAIL.length-1?`<li><span class="crumb-here" aria-current="page">${esc(x.t)}</span></li>`:`<li><button type="button" class="link" data-act="trailGo" data-k="${i}">${esc(x.t)}</button></li>`).join("")}</ol><button type="button" class="tr-x" data-act="trailClear" title="Clear the trail">Clear</button>`;later(()=>{const o=n.querySelector("ol");if(o)o.scrollLeft=o.scrollWidth})}
ACT.trailGo=b=>{const x=TRAIL[+b.dataset.k];if(!x)return;TRAIL_Y=x.y||0;go(x.key)};
ACT.trailClear=()=>{TRAIL.splice(0,TRAIL.length-1);crumbs(ROUTE)};
addEventListener("scroll",()=>{V.lastY=window.scrollY},{passive:true});

/* ---------- arriving on a page: focus goes to the heading, and a live region says where you are ---------- */
const arriveAt=()=>$("#main .h2")||$("#main .home-title");
function arriveSay(r){
  if(!V.booted)return;
  const h=arriveAt();if(h)h.setAttribute("tabindex","-1");
  const live=$("#announce");if(live)live.textContent=routeTitle(r)+" page";
  document.title=(r.v==="home"?"Tidings":routeTitle(r)+" · Tidings");
}
function arrive(){const h=V.booted&&arriveAt();if(h)try{h.focus({preventScroll:true})}catch(e){}}

/* ---------- the ribbon bookmark: mark a page, and the title page offers it back ---------- */
const bookmark=()=>{const b=nb("bookmark");return isObj(b)&&b.key?b:null};
function ribbonHTML(r){
  if(r.v==="home")return "";
  const b=bookmark(),on=!!b&&b.key===r.key;
  return `<button type="button" class="ribbon-mark${on?" on":""}" data-act="ribbon" aria-pressed="${on}" title="${on?"Take the ribbon out of this page":"Put the ribbon in this page, to come back to it"}"><span class="sr">${on?"Ribbon is in this page":"Put the ribbon in this page"}</span>${art("ribbon")||""}</button>`}
ACT.ribbon=()=>{const b=bookmark(),r=ROUTE;
  if(b&&b.key===r.key){nbSet("bookmark",{});toast("Ribbon taken out")}
  else{nbSet("bookmark",{key:r.key,title:routeTitle(r),t:new Date().toISOString()});toast(quip("ribbon","The ribbon is in this page. The title page will offer it back."))}
  save();const rb=$(".ribbon-mark");if(rb){const on=bookmark()&&bookmark().key===r.key;rb.classList.toggle("on",!!on);rb.setAttribute("aria-pressed",String(!!on))}};

/* ---------- Next step: every page ends with one (pages that make their own keep theirs) ---------- */
const go_=(v)=>`data-go="${v}"`;
const NEXT_DEFAULT={
 quotes:[["Test yourself on them","Finish the line from memory.",go_("games.gap")],["Write a sentence","Use one of the lines in your own words.",go_("write.upgrade")]],
 trace:[["Plan an essay on it","Turn what you traced into a plan.",go_("write.plan")],["Read the novella","See the lines in their place.",go_("read")]],
 write:[["Build a thesis","One sentence that answers the question.",go_("write.thesis")],["Step by step","Five short steps, from the story to a paragraph.",go_("steps")]],
 organiser:[["Test yourself","Review today, a few questions at a time.",go_("games.review")],["Past questions","Pick one and plan it.",go_("pastq")]],
 steps:[["See worked examples","Watch an essay get built, then try it yourself.",go_("write.worked")],["Visit the Exam room","What the marks are for.",go_("exam")]],
 games:[["Review today","Questions due, then something new.",go_("games.review")],["Write something","Use what you know in a sentence.",go_("write")]],
 book:[["Review today","Questions due now, then new ones.",go_("games.review")],["Plan an essay","Build a thesis, then plan your paragraphs.",go_("write.thesis")]],
 classroom:[["Teaching with Step by step","Notes for each step and a plan for six sessions.",go_("steps.teachers")],["Past questions","Pick a question for the board.",go_("pastq")]],
 help:[["Start with the novella","Five staves, and the whole text.",go_("play")],["Settings","Quick set-ups, Recall, text size and more.",`data-act="toggleDisp"`]],
 edna:[["Back to the novella","Some secrets are tied to particular pages.",go_("play")],["Games","Some secrets hide in the games.",go_("games")]],
 soon:[["Review today","A few questions, then done.",go_("games.review")],["Make a plan","More than a week to go?",go_("planner")]],
 "games.review":[["Fill the gap","Finish the line from memory.",go_("games.gap")],["Write a sentence","Use one of the lines in your own words.",go_("write.upgrade")]],
 "write.worked":[["Plan the essay","Three paragraphs, a quotation each.",go_("write.plan")],["Step by step","Five short steps, from the story to a paragraph.",go_("steps")]],
 "write.slips":[["Draft, revise, compare","Write a paragraph of your own and improve it.",go_("write.drc")],["Lose the frame","One move at a time, with less help each time.",go_("write.fade")]],
 "write.thesis":[["Plan the essay","Three paragraphs, a quotation each.",go_("write.plan")],["Sentence upgrade","Sharpen the verbs.",go_("write.upgrade")]],
 "write.plan":[["Draft, revise, compare","Write one paragraph, then improve it.",go_("write.drc")],["50-minute practice","Plan, write, check.",go_("write.timed")]],
 "write.upgrade":[["AO check","Check a paragraph of your own.",go_("write.check")],["Draft, revise, compare","One paragraph, three goes.",go_("write.drc")]],
 "write.check":[["Draft, revise, compare","Improve what is missing.",go_("write.drc")],["Model answers","See the same moves in a model.",go_("models")]],
 "write.drc":[["AO check","Count what your paragraph does.",go_("write.check")],["50-minute practice","Try the whole thing against the clock.",go_("write.timed")]],
 "write.timed":[["AO check","Check the paragraph you wrote.",go_("write.check")],["Model answers","Compare with a model.",go_("models")]]};
function autoNext(r){
  const m=$("#main .view");if(!m||r.v==="home"||$(".nextstep",m)||(r.v==="steps"&&r.a)||(r.v==="soon"&&r.a))return;   /* inside Step by step the next step is the one the step itself gives */
  const key=r.v+(r.a&&SUBROUTES.includes(r.v)?"."+r.a:"");
  const g=typeof NEXT_GAME!=="undefined"&&r.v==="games"&&NEXT_GAME[r.a];
  if(g)return m.insertAdjacentHTML("beforeend",whereNext(g));
  const o=NEXT_DEFAULT[key]||NEXT_DEFAULT[r.v];if(!o)return;
  m.insertAdjacentHTML("beforeend",nextStep(o))}
/* after a game: a page that helps, and one that goes further */
const whereNext=([h,e])=>`<section class="nextstep ns-two"><p class="ns-h">Where next?</p><div class="ns-row">${[["If that was hard",h],["If that was easy",e]].map(([w,x])=>`<button type="button" class="ns-go" data-go="${x[0]}"><em>${w}</em><b>${esc(x[1])}</b><span>${esc(x[2])}</span></button>`).join("")}</div></section>`;

/* ---------- First reading: later staves stay hidden until the one before is marked as read ---------- */
const actNo=n=>n==="end"?4:+n||0;
const frReach=()=>{let n=0;ACTL.forEach(a=>{if(U.studied["act."+a.n])n=Math.max(n,actNo(a.n))});return n};
const frAllowed=n=>!S.first||actNo(n)<=frReach()+1;
const frAllRead=()=>ACTL.every(a=>U.studied["act."+a.n]);
const frPrevLabel=n=>{const k=actNo(n)-1;return k<=0?"":actLabel(k)};
function frLocked(n){const p=frPrevLabel(n);return `<div class="locked" data-act-n="${esc(n)}"><p><b>${esc(actLabel(n))}</b> is under wraps. First reading is on.</p><p class="note">${p?`Mark ${esc(p)} as read to open it`:"Open it"}, or turn First reading off in Settings.</p><p class="row">${p?goBtn("act."+(actNo(n)-1),"Go to "+p,"sm pri"):""}<button type="button" class="btn sm" data-act="toggleDisp">Settings</button></p></div>`}
/* a block that may give away the ending: closed behind a button until the novella has been read, or until the pupil chooses to look */
function spoilGate(html,label){if(!S.first||frAllRead()||!html)return html;
  return `<details class="spoil fold"><summary>${esc(label||"This may give away what happens later")}</summary><div class="fold-body">${html}</div></details>`}

/* ---------- content notes: a short note before a page that deals with hard material (Settings: Content notes) ---------- */
function cnoteInto(r,html){
  if(!S.cnotes||!CNT.length)return html;
  const key=r.key,keyA=r.v+(r.a?"."+r.a:"");
  const notes=CNT.filter(c=>arr(c.where).some(w=>w===key||w===keyA||w===r.v));
  if(!notes.length)return html;
  const box=`<aside class="content-note" role="note">${notes.map(c=>`<p><b>${esc(c.h||"A note")}.</b> ${rich(c.text)}</p>`).join("")}</aside>`;
  return html.includes("</header>")?html.replace("</header>","</header>"+box):box+html}

/* ---------- “Now use it”: one small task after a game, so a score becomes a sentence ---------- */
function nowUse(game){const p=NWU[game];if(!p)return "";
  const path="notes.nowuse."+game;
  return `<section class="now-use panel flat" data-game="${esc(game)}"><h3 class="lh">Now use it</h3><p>${rich(p)}</p>${ta(path,"Write it here. It saves as you type.",3,"Your sentence")}</section>`}

/* ---------- keyboard ---------- */
const typing=t=>!!t&&(/input|textarea|select/i.test(t.tagName||"")||t.isContentEditable);
function siblings(r){
  const f=(list,pre)=>({list:list.map(x=>pre+x),cur:pre+r.a});
  if(r.v==="act")return f(ACTL.map(a=>a.n),"act.");
  if(r.v==="person")return f(PPL.map(p=>p.id),"person.");
  if(r.v==="idea")return f(IDL.map(i=>i.id),"idea.");
  if(r.v==="steps"&&SBST.some(s=>s.id===r.a))return {list:SBST.map(s=>"steps."+s.id),cur:"steps."+r.a};
  const sec=SECTION[r.v];if(sec&&SUB[sec]){const l=SUB[sec]().map(x=>x[0]);return {list:l,cur:r.v+(r.a&&SUBROUTES.concat(["act"]).includes(r.v)?"."+r.a:"")}}
  return null}
function stepPage(d){const s=siblings(ROUTE);if(!s)return;const i=s.list.indexOf(s.cur);if(i<0)return;const j=i+d;if(j<0||j>=s.list.length){toast(d>0?"That is the last one here":"That is the first one here");return}go(s.list[j])}
const ALT_GO={KeyH:"home",KeyS:"steps",KeyG:"games",KeyW:"write",KeyQ:"quotes",KeyP:"play",KeyT:"trace",KeyR:"games.review",KeyO:"organiser",KeyB:"book"};
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey)return;
  const t=e.target;
  if(e.altKey&&!e.shiftKey&&!typing(t)){
    if(ALT_GO[e.code]){e.preventDefault();go(ALT_GO[e.code]);return}
    if(e.code==="KeyC"){e.preventDefault();ACT.setRecall();return}
    if(e.code==="KeyM"){e.preventDefault();ACT.menu($("#menu-btn"));return}
    return}
  if(typing(t)||e.altKey)return;
  if($("#dlg").open||$("#sdlg").open||$("#edlg").open||$("#dlg-sw").open||$("#hdlg").open)return;
  if(e.key==="?"){e.preventDefault();openHelp();return}
  if(e.key==="["){stepPage(-1);return}
  if(e.key==="]"){stepPage(1);return}
});

/* ---------- the clock strikes (the end of a timer) ---------- */
function clockStrike(){R.dataset.clock="strike";setTimeout(()=>{delete R.dataset.clock},2200);try{playStrike()}catch(e){}}

/* ---------- the school crest turns Fisher More purple when pressed, and the school name with it (html .col-crest.lit; a secret on Edna’s list) ---------- */
document.addEventListener("click",e=>{const c=e.target.closest&&e.target.closest(".col-crest, .crest");if(c&&c.classList.contains("col-crest"))c.classList.add("lit")});

/* ---------- on a touch screen there is no hover, so each cameo plays its little movement once as it comes into view (.mount.play; off under Calmer motion by the motion rules) ---------- */
let CAMEO_IO=null;
function cameoPlay(){
 if(!window.IntersectionObserver||!matchMedia("(hover:none)").matches)return;
 if(!CAMEO_IO)CAMEO_IO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const m=e.target;CAMEO_IO.unobserve(m);setTimeout(()=>m.classList.add("play"),300)}}),{threshold:.6});
 document.querySelectorAll("#main .mount:not(.play)").forEach(m=>CAMEO_IO.observe(m));
}
