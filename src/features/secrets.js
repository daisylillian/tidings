/* ================= SECRETS: Topper’s list =================
   The content (EDNA) says which secrets exist: {id, riddle, how (a mechanic id), arg, hint, qid?, reveal}. The engine implements the mechanics:
     type            arg is the word, typed anywhere on the page (not in a box) or into Search and Enter. Several words: arg "a|b"
     bell3           tap the bell in the masthead arg times (3)
     edna-corner     Topper comes up behind the tabs in the masthead, a few pages into a visit; tap him
     dim             tap the candle on the title page: the light dims gently and comes back
     morning         in Settings switch Morning on, then off
     props-all       tap the “Look out for” line on arg (6) different characters’ pages
     tap             tap the thing named in arg: brand, footer, crest, lamp, bell, prop.<person>, mount.<person>, q.<quote id>, title.<route>
     visit           open the page named in arg (a route key such as act.5)
     look            open Look closer on the quotation named in arg (a quote id)
     evening         open the page after six in the evening
     perfect-who     get every line right in Who said it?
     konami          the Konami code on the keyboard (up up down down left right left right B A): everyone dances at Fezziwig’s
   Found ids are kept in U.eggs. */
const EGG_HINTS={type:"A word. You can type it anywhere on the page, or into Search and press Enter.",doorbell:"Something at the top of the page wants ringing, more than once.",props:"Things to look out for, on the characters’ pages. Not all of them are needed.",corner:"Wander about the pages for a while. Somebody may look in.",tap:"Something on a page can be tapped: a name, a line, a picture.",visit:"There is a page you have not opened yet.",look:"One line is worth looking closer at.",morning:"It depends on when you open the page.",evening:"It depends on when you open the page.","perfect-who":"A game of names, played perfectly.",dim:"The candle on the title page is there to be touched."};
const EGG_IDS={"konami":"konami","perfect-who":"perfect-who","bell3":"doorbell","edna-corner":"corner","morning":"morning","props-all":"props"};
function eggMech(e){
  const how=String(e.how||"").trim(),low=how.toLowerCase();let m;
  const words=arr(e.words||e.word).map(String);
  if(words.length)return {mech:"type",words};
  if(low==="type"&&e.arg!=null&&String(e.arg).trim()!=="")return {mech:"type",words:String(e.arg).split("|").map(s=>s.trim()).filter(Boolean)};
  if(low==="dim"||low==="flicker")return {mech:"tap",target:"lamp"};
  if(low==="tap"&&e.arg)return {mech:"tap",target:String(e.arg)};
  if(low==="visit"&&e.arg)return {mech:"visit",target:String(e.arg)};
  if(low==="look"&&e.arg)return {mech:"look",target:String(e.arg)};
  if(low==="evening")return {mech:"evening"};
  if(EGG_IDS[low]){const need=parseInt(e.arg,10);return Object.assign({mech:EGG_IDS[low]},need>0?{need}:{})}
  if((m=how.match(/^(?:type[d]?|word|say)\s*[:=]\s*(.+)$/i)))return {mech:"type",words:m[1].split("|").map(s=>s.trim().replace(/^["“‘']|["”’']$/g,"")).filter(Boolean)};
  if((m=how.match(/^tap\s*[:=]\s*(.+)$/i)))return {mech:"tap",target:m[1].trim()};
  if(e.target&&/tap|click|touch|press|find/i.test(low||"tap"))return {mech:"tap",target:String(e.target)};
  if((m=how.match(/^visit\s*[:=]\s*(.+)$/i)))return {mech:"visit",target:m[1].trim()};
  if((m=how.match(/^(?:look|explode|lens)\s*[:=]\s*(\w+)$/i)))return {mech:"look",target:m[1]};
  if(/typ|search|word|say/.test(low)&&!/doorbell|bell/.test(low)){const q=how.match(/["“‘']([^"”’']+)["”’']/)||how.match(/[:=]\s*(.+)$/);if(q)return {mech:"type",words:q[1].split("|").map(s=>s.trim()).filter(Boolean)}}
  if(/doorbell|door bell|bell/.test(low))return {mech:"doorbell"};
  if(/corner|peek|appears/.test(low))return {mech:"corner"};
  if(/dim|flicker|lamp|light/.test(low))return {mech:"tap",target:"lamp"};
  if(/morning/.test(low))return {mech:"morning"};
  if(/evening/.test(low))return {mech:"evening"};
  return {mech:"type",words:[String(e.id||"")]}
}
/* how a secret is found, in words, for Teachers */
function eggHowText(e){const n=e.need;
  switch(e.mech){
   case "type":return "type “"+arr(e.words).join("” or “")+"” anywhere on the page, or into Search";
   case "doorbell":return "tap the bell in the masthead "+(n||3)+" times";
   case "corner":return "wait for Topper to come up behind the tabs at the top of the page, then tap him";
   case "props":return "tap the “Look out for” line on "+(n||"each")+" different characters’ pages";
   case "morning":return "in Settings, switch Morning on, then off again";
   case "evening":return "open the page after six in the evening";
   case "konami":return "press up, up, down, down, left, right, left, right, B, A";
   case "perfect-who":return "get all eight right in Who said it?";
   case "tap":return e.target==="lamp"?"tap the candle on the title page":"tap “"+e.target+"”";
   case "visit":return "open the page “"+e.target+"”";
   case "look":return "explode “"+e.target+"”";
   default:return String(e.how||e.mech||"")}}
const EGGS=EDL.filter(e=>e&&e.id).map(e=>Object.assign({},e,eggMech(e)));
const eggDo=(mech,quiet)=>EGGS.filter(e=>e.mech===mech&&!eggFound(e.id)).forEach(e=>eggFind(e,quiet));
const eggHas=mech=>EGGS.some(e=>e.mech===mech);
const eggFound=id=>U.eggs.includes(id);
const eggNorm=s=>String(s).toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const eggsLeft=()=>EGGS.filter(e=>!eggFound(e.id));
/* a found secret: no big pop-up. The thing you found gives a soft gilt ripple where it is, and Topper's card slides
   in at the foot of the page with the secret and a way to explode it. It waits while the pointer is over it and goes by
   itself; nothing flashes. The full riddle and reveal stay on Topper's list. */
let EGGT=null,EGGAT=0;
function eggPop(el){if(!el||!el.isConnected)return;el.classList.remove("egg-pop");void el.offsetWidth;el.classList.add("egg-pop");setTimeout(()=>el.classList.remove("egg-pop"),2400)}
function eggReveal(e,quiet){
  const c=$("#eggcard");if(!c)return;const q=e.qid&&QUOTE(e.qid);
  c.innerHTML=`<span class="ec-art" aria-hidden="true">${art("calling")}</span><div class="ec-body"><p class="ec-top">Secret found · ${U.eggs.length} of ${EGGS.length} on Topper’s list</p><h3 class="ec-h">${esc(e.riddle||"You found one.")}</h3><p class="ec-t">${rich(e.reveal||"")}</p>
   <p class="ec-row">${q?`<button type="button" class="btn sm" data-act="explode" data-q="${q.id}">Explode</button>`:""}<button type="button" class="btn sm" data-go="edna">The list</button></p></div><button type="button" class="x ec-x" data-act="closeE" aria-label="Put the card away">×</button>`;
  c.hidden=false;c.classList.remove("in");void c.offsetWidth;c.classList.add("in");
  EGGAT=Date.now();clearTimeout(EGGT);const go=()=>{EGGT=setTimeout(()=>{c.classList.remove("in");setTimeout(()=>{if(!c.classList.contains("in"))c.hidden=true},500)},quiet?7000:11000)};go();
  c.onmouseenter=()=>clearTimeout(EGGT);c.onmouseleave=go;c.onfocusin=()=>clearTimeout(EGGT)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const c=$("#eggcard");if(c&&!c.hidden)ACT.closeE()}});
ACT.closeE=()=>{const c=$("#eggcard");if(c){c.classList.remove("in");c.hidden=true}clearTimeout(EGGT)};
ACT.eggShow=b=>{const e=EGGS.find(x=>x.id===b.dataset.id);$("#toast").hidden=true;if(e)eggReveal(e)};
function eggFind(e,quiet){
  if(eggFound(e.id)){toast("You have found that one already");return false}
  U.eggs.push(e.id);save();playChime();
  eggReveal(e,quiet);try{curtainCallCheck()}catch(x){}
  if($("#v-edna"))rerender();
  return true}
function eggType(v,fromSearch){const n=eggNorm(v);if(!n)return false;
  const hit=EGGS.find(e=>e.mech==="type"&&e.words.some(w=>eggNorm(w)===n));
  if(!hit)return false;
  if(eggFound(hit.id)){toast("You have found that one already");return true}
  eggFind(hit);return true}
function eggTap(target,el){
  if(/^prop\./.test(target))propSeen(target.slice(5));
  EGGS.filter(e=>e.mech==="tap"&&e.target===target&&!eggFound(e.id)).forEach(e=>{if(target==="lamp"||/dim|flicker/i.test(e.how||""))dim();eggPop(el);eggFind(e)})}
/* the Konami code: up, up, down, down, left, right, left, right, B, A */
const KONAMI=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"];let KN=0;
document.addEventListener("keydown",e=>{const k=String(e.key||"").toLowerCase();KN=k===KONAMI[KN]?KN+1:(k===KONAMI[0]?1:0);
  if(KN===KONAMI.length){KN=0;R.dataset.konami="";setTimeout(()=>delete R.dataset.konami,4200);EGGS.filter(x=>x.mech==="konami"&&!eggFound(x.id)).forEach(x=>eggFind(x))}});
function eggVisit(r){
  EGGS.filter(e=>e.mech==="visit"&&!eggFound(e.id)&&(e.target===r.key||e.target===r.v+(r.a?"."+r.a:""))).forEach(e=>eggFind(e,true));
  later(eggCorner)}
function eggCheckEx(){EGGS.filter(e=>e.mech==="look"&&e.target===V.exId&&!eggFound(e.id)).forEach(e=>eggFind(e,true))}
function eggTime(){const h=new Date().getHours();EGGS.filter(e=>!eggFound(e.id)&&e.mech==="evening"&&h>=18).forEach(e=>setTimeout(()=>eggFind(e,true),1800))}
/* Morning: a setting (Settings, How it looks). Switch it on, then off again, and the secret is found. html[data-morning] is the look’s hook. */
function eggMorning(on){if(on){V.morning=true;toast("It is Christmas morning on the page, though Scrooge still has three spirits to meet.");return}
  if(V.morning){V.morning=false;EGGS.filter(e=>e.mech==="morning"&&!eggFound(e.id)).forEach(e=>eggFind(e))}}
/* props: tapping a character’s “Look out for” line is remembered (U.notes.props); enough different ones finds the secret */
function propSeen(id){const o=isObj(nb("props"))?nb("props"):{};if(!o[id]){o[id]=true;nbSet("props",o)}
  const have=PPL.filter(p=>p.prop&&o[p.id]).length;
  EGGS.filter(e=>e.mech==="props"&&!eggFound(e.id)).forEach(e=>{if(have>=Math.min(e.need||99,PPL.filter(p=>p.prop).length))eggFind(e)})}
/* tag each page's title as a tap target: tap:title.<route key>, for example tap:title.act.2 */
function eggTag(){const h=$("#main .h2");if(h&&!h.dataset.egg)h.dataset.egg="title."+ROUTE.key}
/* typed words, anywhere outside a box */
let EGGBUF="";
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;
  if(t&&(/input|textarea|select/i.test(t.tagName)||t.isContentEditable))return;
  if(e.key==="Escape"||e.key==="Enter"){EGGBUF="";return}
  if(e.key.length!==1)return;
  EGGBUF=(EGGBUF+e.key.toLowerCase()).slice(-30);
  const n=eggNorm(EGGBUF);
  const hit=EGGS.find(g=>g.mech==="type"&&!eggFound(g.id)&&g.words.some(w=>{const x=eggNorm(w);return x&&n.endsWith(x)}));
  if(hit){EGGBUF="";eggFind(hit)}
});
/* the bell */
let bellTaps=[];
/* a gentle dimming of the candle: html[data-dim] for 2.4s, set once and removed once (never toggled repeatedly, so nothing can flash) */
function dim(){if(S.calm||window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;R.dataset.dim="";setTimeout(()=>{delete R.dataset.dim},2400)}
ACT.bell=()=>{
  playBell();const now=Date.now();bellTaps=bellTaps.filter(t=>now-t<3000);bellTaps.push(now);
  R.dataset.bell="";setTimeout(()=>{delete R.dataset.bell},700);
  if(!S.rung){S.rung=true;save();toast("Ding, dong, bell.")}
  EGGS.filter(e=>e.mech==="doorbell"&&!eggFound(e.id)&&bellTaps.length>=(e.need||3)).forEach(e=>{bellTaps=[];eggFind(e)})};
/* Topper comes up behind the tabs (or, on a phone, behind the Menu button), blindfolded and feeling about, and goes again if
   nobody catches him. He stays in the masthead and never stands over the page (Dec 2026). */
let CORNER={shown:0,at:0,t:0};
function eggCorner(){const e=eggsLeft().find(x=>x.mech==="corner"),b=$("#edna-peek");if(!b||!b.hidden||!e||RENDERS<4||RENDERS-CORNER.at<(CORNER.shown>=3?12:5))return;
  CORNER.shown++;CORNER.at=RENDERS;b.innerHTML=art("peek");b.hidden=false;
  const row=[$("#tabs"),$("#menu-btn")].find(x=>x&&x.offsetHeight);if(row)b.style.top=(row.offsetTop-b.offsetHeight)+"px";
  void b.offsetWidth;b.classList.add("in");clearTimeout(CORNER.t);CORNER.t=setTimeout(topperOut,14000)}
function topperOut(){const b=$("#edna-peek");if(!b)return;b.classList.remove("in");setTimeout(()=>{if(!b.classList.contains("in"))b.hidden=true},700)}
ACT.ednaPeek=()=>{clearTimeout(CORNER.t);topperOut();EGGS.filter(e=>e.mech==="corner"&&!eggFound(e.id)).forEach(e=>eggFind(e))};
/* sound: off by default (Settings → Sound); synthesised, no files */
let AC=null;
function tone(f,t0,dur,vol,type){try{if(!S.sound)return;AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
  const o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.value=f;const t=AC.currentTime+t0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.15,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05)}catch(e){}}
const playBell=()=>{tone(659,0,.7,.16);tone(523,.38,1.1,.16)};
const playChime=()=>{tone(784,0,.25,.08);tone(1047,.14,.45,.08)};
const playStrike=()=>{for(let i=0;i<3;i++)tone(196,i*1.1,1.4,.14,"triangle")};
/* ---------- Topper’s list ---------- */
const eggHint=e=>e.hint||EGG_HINTS[e.mech]||"";
VIEWS.edna=()=>{
  const n=U.eggs.filter(id=>EGGS.some(e=>e.id===id)).length,tot=EGGS.length;
  const found=EGGS.filter(e=>eggFound(e.id)),left=EGGS.filter(e=>!eggFound(e.id));
  return `${head("At Fred’s party","Topper’s list",`Topper plays blind man’s buff at Fred’s party and somehow always catches the plump sister. He has hidden ${tot} small things in this guide, each one about the novella. Solve a riddle, and what you find goes on the tree.`)}
  <div class="meter" role="img" aria-label="${n} of ${tot} found"><span class="meter-bar"><i style="width:${tot?Math.round(n/tot*100):0}%"></i></span><span class="mono">${n} of ${tot} found</span></div>
  ${!tot?empty("Topper has not written his list yet"):""}
  <details class="fold tt-all"><summary>The whole list</summary><div class="fold-body"><h3 class="ph3">Found</h3>${found.length?`<ul class="secrets">${found.map(e=>`<li class="secret found"><p class="riddle">${rich(e.riddle||"")}</p><p class="reveal">${rich(e.reveal||"")}</p>${e.qid&&QUOTE(e.qid)?`<div class="row">${qchip(e.qid)}</div>`:""}</li>`).join("")}</ul>`:(tot?`<p class="note">Nothing yet. Read the riddles below.</p>`:"")}
  <h3 class="ph3">Still to find</h3>${left.length?`<ul class="secrets">${left.map(e=>`<li class="secret"><p class="riddle">${rich(e.riddle||"")}</p><details class="hint"><summary>A hint</summary><p>${rich(eggHint(e))}</p></details></li>`).join("")}</ul>`:(tot?`<p class="note">That is the whole list. “God bless Us, Every One!”</p>`:"")}</div></details>`};
