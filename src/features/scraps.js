/* ================= Hidden scraps (SCRAPS, scraps.js; fifth pass, 9 Dec 2026) =================
   After Hereafter's familiars. One small engraved scrap sits in the head of each page that has one (SCRAPS[].v, and .a
   for a stave). Tap it to find it: a note opens in place with its name and one fact, and it hangs on the tree on the
   title page. Found scraps live in U.notes.scraps ({id:1}); a found scrap stays where it was, quieter, to tap again.
   Nothing moves under calm or reduced motion. */
const SCR=typeof SCRAPS!=="undefined"?SCRAPS:[];
const scrGot=()=>{const o=nb("scraps");return o&&typeof o==="object"?o:{}};
const scrSVG=k=>(ART.symbol&&ART.symbol[k])||"";
function scrapsPlace(r){
  const S=SCR.find(s=>s.v===r.v&&(!s.a||String(s.a)===String(r.a)));if(!S)return;
  const h=document.querySelector("#main .view > header.head")||document.querySelector("#main .view header");if(!h||h.querySelector(".scrap"))return;
  const got=!!scrGot()[S.id];
  h.insertAdjacentHTML("beforeend",`<span class="scrap-wrap"><button type="button" class="scrap${got?" got":""}" data-act="scrapTap" data-id="${S.id}" aria-expanded="false" aria-label="${got?esc(S.name)+": found":"Something small is tucked in here"}" title="${got?esc(S.name):"Something small is tucked in here"}">${scrSVG(S.sym)}</button><span class="scrap-note" role="status" hidden></span></span>`)}
ACT.scrapTap=b=>{const S=SCR.find(s=>s.id===b.dataset.id);if(!S)return;const note=b.nextElementSibling,open=b.getAttribute("aria-expanded")==="true";
  if(open){b.setAttribute("aria-expanded","false");note.hidden=true;return}
  const g=scrGot(),fresh=!g[S.id];if(fresh){g[S.id]=1;nbSet("scraps",g);save()}
  const n=Object.keys(scrGot()).filter(k=>SCR.some(s=>s.id===k)).length;
  note.innerHTML=`<b>${esc(S.name)}</b> ${rich(S.fact)}<small>${fresh?`Found. It is hung on the tree on the title page: ${n} of ${SCR.length}.`:`${n} of ${SCR.length} found.`}${n===SCR.length&&fresh?" That is every one. The tree is lit.":""}</small>`;
  note.hidden=false;b.classList.add("got");b.setAttribute("aria-expanded","true");b.setAttribute("aria-label",S.name+": found");b.title=S.name};
/* an open scrap note closes on a tap anywhere outside it, or on Escape */
function scrapsClose(keep){document.querySelectorAll('.scrap[aria-expanded="true"]').forEach(b=>{if(keep&&keep.contains(b))return;b.setAttribute("aria-expanded","false");const n=b.nextElementSibling;if(n)n.hidden=true})}
document.addEventListener("click",e=>{const w=e.target.closest&&e.target.closest(".scrap-wrap");scrapsClose(w)});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const o=document.querySelector('.scrap[aria-expanded="true"]');if(!o)return;const back=o.parentNode.contains(document.activeElement);scrapsClose();if(back)o.focus()});
/* the tree on the title page: twelve hooks, a found scrap on each it has earned, in the order they were listed */
const SCR_HOOK=[[60,30],[46,48],[74,46],[38,66],[60,62],[84,64],[30,86],[50,82],[72,84],[92,86],[40,104],[80,104]];
function scrapTree(){if(!SCR.length)return "";const g=scrGot(),n=SCR.filter(s=>g[s.id]).length,all=n===SCR.length;
  const orn=SCR.map((s,i)=>{const [x,y]=SCR_HOOK[i%SCR_HOOK.length];return g[s.id]?`<g class="scr-orn" transform="translate(${x-9} ${y-6}) scale(.28)">${(scrSVG(s.sym).match(/<g class="sy[\s\S]*<\/g>(?=<\/svg>)/)||[""])[0]}</g><path class="scr-hook" d="M${x} ${y-9}V${y-5}"/>`:`<circle class="scr-ring" cx="${x}" cy="${y}" r="2.4"/>`}).join("");
  return `<div class="scr-tree${all?" lit":""}"><svg class="st" viewBox="0 0 120 130" aria-hidden="true" focusable="false">
   <path class="scr-fir" d="M60 4L74 26H66L84 46H72L94 68H80L104 92H86L112 116H8L34 92H16L40 68H26L48 46H36L54 26H46Z"/>
   <path class="scr-fir-h" d="M60 4L74 26H66L84 46H72L94 68H80L104 92H86L112 116H60Z"/>
   <rect class="scr-pot" x="52" y="116" width="16" height="12" rx="1"/>
   ${all?`<path class="scr-star" d="M60 0l2.4 5 5.4.6-4 3.7 1.1 5.4L60 12l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>`:""}${orn}</svg>
   <p class="scr-cap"><b>${n} of ${SCR.length} scraps found.</b> ${n?"":"Twelve small pictures are tucked into the pages. "}Each one you tap hangs here.</p></div>`}
