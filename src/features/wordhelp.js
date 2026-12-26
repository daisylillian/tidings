/* ================= WORD HELP =================
   The first time a hard word comes up on a page it has a fine dotted line under it. Press it for a gift tag with a plain meaning, to hear
   it, or to keep it in My notebook. Words: PLAIN (src/content/plainwords.js) and the one-word names in the glossary. Settings turns it
   off (S.words). It wraps only text already on the page: never inside a button, a heading, a drawing, a field, a sheet to print, a
   covered answer or the novella itself, which has its own meanings. The idea comes from the Reckoning site. */
const WH={};
if(typeof PLAIN!=="undefined")arr(PLAIN).forEach(([w,m])=>w.split(" ").forEach(x=>{WH[x]={w:x,m}}));
Object.keys(TRM).forEach(k=>{const t=TERM(k),w=t&&String(t.term||"").toLowerCase();if(w&&/^[a-z]{4,}$/.test(w)&&t.def&&!WH[w]&&!["listing","repetition","contrast","register","stave","novella","symbol","exclamation","perspective"].includes(w))WH[w]={w,m:t.def.split(/(?<=[.!?])\s/)[0],id:k}});
const WH_RE=new RegExp("(?<![\\p{L}’'-])("+Object.keys(WH).sort((a,b)=>b.length-a.length).join("|")+")(?![\\p{L}’'-])","iu");
const WH_NOT="button,summary,a,h1,h2,h3,h4,h5,label,svg,textarea,select,[role=button],[data-print],.cover,.rd-text,.sh,.board,.nextstep,.head,.gl-item,.note,.x-para,.lt";
function wordHelp(box){
  if(!box||S.words===false||!Object.keys(WH).length)return;const seen=new Set(),list=[],w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.data.length>3&&WH_RE.test(n.data)?1:2});
  while(w.nextNode())list.push(w.currentNode);
  list.forEach(n=>{let at=n;if(!n.parentElement||!n.parentElement.closest("p,li,dd,td")||n.parentElement.closest(WH_NOT))return;
    for(let k=0;k<3;k++){const m=at.data.match(WH_RE);if(!m)return;const key=m[1].toLowerCase(),hit=at.splitText(m.index),rest=hit.splitText(m[1].length),e=WH[key];
      if(!seen.has(e.m)){seen.add(e.m);const s=document.createElement("span");s.className="whw";s.tabIndex=0;s.setAttribute("role","button");s.setAttribute("aria-haspopup","dialog");s.dataset.act="wordHelp";s.dataset.w=key;hit.replaceWith(s);s.append(hit)}
      at=rest}})}
let WH_AT=null;
const whClose=back=>{const p=$("#whp");if(p)p.remove();if(WH_AT){WH_AT.removeAttribute("aria-expanded");if(back)WH_AT.focus({preventScroll:true});WH_AT=null}};
ACT.wordHelp=b=>{const was=WH_AT===b;whClose();if(was)return;const e=WH[b.dataset.w];if(!e)return;WH_AT=b;b.setAttribute("aria-expanded","true");
  const p=document.createElement("div"),has=U.words.some(x=>x.w.toLowerCase()===e.w);p.id="whp";p.className="whp";p.setAttribute("role","dialog");p.setAttribute("aria-label","What "+e.w+" means");
  p.innerHTML=`<p><b>${esc(b.textContent)}</b> ${esc(e.m)}</p><p class="row">${sbSay(e.w)}<button type="button" class="btn sm" data-act="whKeep" data-w="${esc(e.w)}" data-m="${esc(e.m)}"${has?" disabled":""}>${has?"In your notebook":"Keep it"}</button><button type="button" class="btn sm" data-act="whShut">Close</button></p>`;
  const host=b.closest("dialog")||document.body;host.append(p);
  const r=b.getClientRects()[0]||b.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight,low=r.bottom+h+16>innerHeight&&r.top>h+16,x=Math.max(10,Math.min(innerWidth-w-10,r.left+r.width/2-w/2)),y=low?r.top-h-10:r.bottom+10;
  if(host===document.body){p.style.position="absolute";p.style.left=x+scrollX+"px";p.style.top=y+scrollY+"px"}else{p.style.left=x+"px";p.style.top=y+"px"}
  $("button:not([disabled])",p).focus({preventScroll:true})};
ACT.whKeep=b=>{ACT.addWord(b);whClose(true)};ACT.whShut=()=>whClose(true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#whp")){e.preventDefault();e.stopPropagation();whClose(true)}},true);
document.addEventListener("click",e=>{if($("#whp")&&!e.target.closest("#whp,.whw"))whClose()});
