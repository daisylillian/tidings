/* ================= THE GAMES HUB, BLACKOUT AND THE PLAN CHECK =================
   The games hub, Hereafter's way: every game on one screen in its groups, with a shelf of best scores underneath.
   games.blackout: a passage of the novella (BLACKOUT, src/content/blackout.js), blacked out word by word until a message is left.
   The plan check sits under #write.plan. Everything kept lives under U.notes (blackout.<id>, blackout_why.<id>), so saved work covers it. */
const BO_L=typeof BLACKOUT!=="undefined"?BLACKOUT.filter(b=>boPara(b)):[];
function boPara(b){const t=TXT.find(x=>String(x.n)===String(b.stave));return t?t.p.find(p=>p.startsWith(b.find))||"":""}
function nqWords(t){const out=[];let i=0;t.split(/(\s+)/).forEach(p=>{if(p&&!/^\s+$/.test(p))out.push({w:p,s:i,e:i+p.length});i+=p.length});return out}
let pkOf=()=>null;

/* ---------- Does the plan hold together? (under the essay planner) ---------- */
{const _p=WRITE_VIEWS.plan;WRITE_VIEWS.plan=()=>{
  const qid=wqid(),o=nb("plan2."+qid)||{},first=s=>{s=String(s||"").trim();const m=s.match(/^[\s\S]*?[.!?](\s|$)/);return m?m[0].trim():s};
  const bones=[["stance","Your stance"],["p1","Claim 1"],["p2","Claim 2"],["p3","Claim 3"],["rival","The rival reading"],["end","Where it ends"]].map(([k,h])=>[h,first(o[k])]);
  const any=bones.some(b=>b[1]);
  return _p()+panel("bones","Does the plan hold together?",`<p>Read only your stance and the first sentence of each box. If the argument makes sense without the evidence, the essay will too.</p>
   <div class="row"><button type="button" class="btn" data-act="planBones" aria-pressed="${!!V.planBones}">${V.planBones?"Hide":"Read"} my argument</button></div>
   ${V.planBones?(any?`<ol class="bones">${bones.map(([h,t])=>`<li${t?"":" class=\"gap\""}><span class="lab">${esc(h)}</span> ${t?esc(t):"<i>Nothing yet</i>"}</li>`).join("")}</ol>
    <ul class="list bones-ask"><li>Does every claim answer the question, not just retell the story?</li><li>Do the claims move forward, from one part of the novella to another?</li><li>Does the last sentence say something the stance did not?</li></ul>`:`<p class="note">Fill in the boxes above first. This reads what you have saved.</p>`):""}`,{cls:"bones-panel"})}}
ACT.planBones=()=>{V.planBones=!V.planBones;rerender()};

/* ---------- the games hub, grouped ---------- */
gameCards.push(["blackout","Blackout","Black out a passage of the novella until a message is left.",()=>BO_L.length>0,()=>{const n=BO_L.filter(b=>arr(nb("blackout."+b.id)).length).length;return n?n+" on the go":""}]);
const GAME_GROUPS=[
 ["remember","Remember it","Quick recall: who said it, the missing word, the order.",["review","who","gap","prompt","tf","order"]],
 ["make","Look closely","Long sentences, other voices, blackout poems and grades.",["untangle","elbow","eyes","blackout","cards","grade","quiz"]]];
{const _g=VIEWS.games;VIEWS.games=(a,b)=>{if(a&&VIEW_GAMES[a])return _g(a,b);
  const stub=k=>{const c=gameCards.find(x=>x[0]===k);if(!c)return "";const [,t,d,ok,stat]=c;let on=false;try{on=ok()}catch(e){}if(!on)return "";const s=stat();
   const due=k==="review"&&dueToday()>0;
   return `<button type="button" class="game-card gstub${due?" due":""}" data-go="games.${k}" data-game="${k}" title="${esc(d)}">${artOf("game",k)?`<span class="gc-e" aria-hidden="true">${artOf("game",k)}</span>`:""}<b>${esc(t)}</b><span class="gc-d">${esc(d)}</span>${s?`<span class="chip">${esc(s)}</span>`:""}</button>`};
  const placed=new Set(GAME_GROUPS.flatMap(g=>g[3])),rest=gameCards.map(c=>c[0]).filter(k=>!placed.has(k));
  const groups=GAME_GROUPS.concat(rest.length?[["more","More","",rest]]:[]).map(g=>[g[0],g[1],g[2],g[3],g[3].map(stub).join("")]).filter(g=>g[4]);
  return `${head("","Games","Short games, each training something the exam asks for. Wrong answers come back in Review today.")}
  <div class="ghub">${groups.map(([id,t,d,,h])=>`<details class="ghub-g" data-gh="${id}"${(V.gh||{})[id]??innerWidth>640?" open":""}><summary><h3 class="ghub-h" id="gh-${id}">${esc(t)}</h3><span class="ghub-n">${(h.match(/<button/g)||[]).length} games</span></summary>${d?`<p class="ghub-d">${esc(d)}</p>`:""}<div class="ghub-l">${h}</div></details>`).join("")}</div>${trophyShelf()}`}}
/* the shelf, under the hub: each game you have a score or a saved piece for, with the seals beside it */
function trophyShelf(){
  const got=gameCards.filter(c=>{try{return c[0]!=="review"&&c[3]()&&c[4]()}catch(e){return false}});
  const sl=typeof sealsEarned==="function"?sealsEarned():[],tot=typeof SEALS!=="undefined"?SEALS.length:0;
  return `<section class="tshelf" aria-labelledby="ts-h"><h3 class="ghub-h" id="ts-h">Your shelf</h3>
   ${got.length?`<ul class="ts-row">${got.map(c=>`<li><button type="button" class="ts-item" data-go="games.${c[0]}"><span class="ts-stamp" aria-hidden="true">${artOf("game",c[0])||""}</span><b>${esc(c[1])}</b><span>${esc(c[4]())}</span></button></li>`).join("")}</ul>`:`<p class="note">Play a game and your best score is entered here.</p>`}
   ${tot?`<p class="ts-seals"><span>${sl.length} of ${tot} seals${sl.length?": "+sl.slice(-3).map(id=>esc((SEALS.find(x=>x[0]===id)||[])[1]||"")).join(", "):""}.</span> ${goBtn("book","See them all in My notebook","sm")}</p>`:""}</section>`}
SUB.games=()=>{const base=[["games","All games"],["games.review","Review today"]];
  const c=ROUTE.v==="games"&&ROUTE.a&&ROUTE.a!=="review"&&gameCards.find(x=>x[0]===ROUTE.a);return c?base.concat([["games."+c[0],c[1]]]):base};

/* ---------- Blackout: a passage of the novella, blacked out word by word ---------- */
const boCur=()=>{const id=V.boId||(BO_L[0]&&BO_L[0].id);const b=BO_L.find(x=>x.id===id&&frAllowed(x.stave))||BO_L.find(x=>frAllowed(x.stave));return b||null};
VIEW_GAMES.blackout=()=>{
  const B=boCur();if(!B)return `${gameHead("Blackout","")}${empty("Nothing here yet","Mark a stave as read to open a passage.")}`;
  const off=new Set(arr(nb("blackout."+B.id))),W=nqWords(boPara(B));
  const left=W.filter((x,j)=>!off.has(j)).map(x=>x.w),runs=[];W.forEach((x,j)=>{if(off.has(j))return;if(j&&!off.has(j-1)&&runs.length)runs[runs.length-1].push(x.w);else runs.push([x.w])});
  return `${gameHead("Blackout","Every word here is Dickens’s own. Tap words to black them out. What is left should say something new.")}
  <div class="seg bo-who" role="group" aria-label="Which passage">${BO_L.filter(b=>frAllowed(b.stave)).map(b=>`<button type="button" data-act="boPick" data-id="${esc(b.id)}" aria-pressed="${b.id===B.id}">${esc(b.label)}</button>`).join("")}</div>
  <section class="panel flat bo" data-print="blackout"><p class="bo-ask">${rich(B.ask)}</p><p class="note">${esc(actLabel(B.stave))}</p>
   <div class="bo-g"><div class="bo-page"><p class="bo-line">${W.map((x,j)=>{const o=off.has(j);return `<button type="button" class="bo-w${o?" off":""}" data-act="boTap" data-k="${j}" aria-pressed="${o}" aria-label="${esc(x.w)}${o?", blacked out":""}">${esc(x.w)}</button>`}).join(" ")}</p></div>
   <div class="bo-side"><div class="bo-left"><span class="lab">What is left: ${left.length} of ${W.length} words</span> ${!off.size?"<p><i>Nothing blacked out yet.</i></p>":left.length>40?`<p class="note">Keep going. Your words will be set out here when there are forty or fewer.</p>`:left.length?`<p class="bo-poem">${runs.map(r=>`<span>${esc(r.join(" "))}</span>`).join(" ")}</p>`:`<p class="note">Everything is blacked out. Tap a word to bring it back.</p>`}</div>
   <div class="row no-print"><button type="button" class="btn" data-act="boAll">Black out everything</button><button type="button" class="btn" data-act="boClear"${off.size?"":" disabled"}>Clear</button><button type="button" class="btn" data-act="printPage" data-what="blackout">Print</button></div></div></div></section>
   ${off.size>=Math.max(4,W.length-16)?`<div class="panel flat"><p class="lh">Why these words?</p>${ta("notes.blackout_why."+B.id,"One sentence: what does your message reveal about the passage?",2,"Why these words")}</div>`:""}`};
ACT.boPick=b=>{V.boId=b.dataset.id;rerender()};
ACT.boTap=b=>{const B=boCur();if(!B)return;const k="blackout."+B.id,j=+b.dataset.k,m=arr(nb(k)).slice(),at=m.indexOf(j);if(at<0)m.push(j);else m.splice(at,1);nbSet(k,m);save();rerender()};
ACT.boAll=()=>{const B=boCur();if(!B)return;nbSet("blackout."+B.id,nqWords(boPara(B)).map((x,j)=>j));save();toast("All blacked out. Tap words to bring them back.");rerender()};
ACT.boClear=()=>{const B=boCur();if(!B)return;V.boUndo=[B.id,arr(nb("blackout."+B.id))];nbSet("blackout."+B.id,[]);save();rerender();toastUndo("Cleared","boUndo")};
ACT.boUndo=()=>{if(!V.boUndo)return;nbSet("blackout."+V.boUndo[0],V.boUndo[1]);V.boUndo=null;save();$("#toast").hidden=true;rerender()};
/* on a phone the lists start folded; one you open stays open while you are here */
document.addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.gh){V.gh=V.gh||{};V.gh[d.dataset.gh]=d.open}},true);
