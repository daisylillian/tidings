/* ================= TOPPER'S TREE =================
   On Topper's list (#edna): thirty places on a Christmas tree, one for each secret. An ornament hangs in its place when the secret is found; an empty place has its number. One riddle at a time beside it.
   The whole list is folded underneath (VIEWS.edna in secrets.js draws it). Reads U.eggs; stores nothing. */
const TT_PIC={s01:"ledger",s02:"chain",s03:"books",s04:"fiddle",s05:"card",s06:"coin",s07:"phantom",s08:"children",s09:"bells",s10:"candle",s11:"window",s12:"purse",s13:"scarf",s14:"bust",s15:"torch",s16:"lantern",s17:"specs",s18:"holly",s19:"house",s20:"robin",s21:"quill",s22:"book",s23:"knocker",s24:"wreath",s25:"crutch",s26:"pudding",s27:"lens",s28:"turkey",s29:"ghost",s30:"bowl"};
const ttLeft=()=>EGGS.filter(e=>!eggFound(e.id));
const ttAt=()=>EGGS.find(e=>e.id===V.ttAt)||ttLeft()[0]||EGGS[0];
function ttCard(){const e=ttAt(),on=eggFound(e.id),n=EGGS.indexOf(e)+1,L=ttLeft();
  return `<p class="tt-n">${on?`Number ${n}. Found.`:`Number ${n}`}</p><h3 class="tt-r" id="tt-r" tabindex="-1">${esc(e.riddle||"")}</h3>
   ${on?`<div class="tt-f"><span class="tt-pic" aria-hidden="true">${artOf("symbol",TT_PIC[e.id]||"holly")}</span><p>${rich(e.reveal||"")}</p></div>${e.qid&&QUOTE(e.qid)?`<p class="row">${qchip(e.qid)}</p>`:""}`
   :V.ttHint===e.id?`<p class="tt-h" role="status"><b>A hint.</b> ${rich(eggHint(e))}</p>`:`<p class="row"><button type="button" class="btn" data-act="ttHint">Give me a hint</button></p>`}
   ${L.length?`<p class="row"><button type="button" class="btn sm" data-act="ttNext">${on?"Next one to find":"Another riddle"}</button></p>`:`<p>That is every one. “God bless Us, Every One!”</p>`}`}
const ttHTML=()=>{if(!ART.secretTree||!EGGS.length)return "";const now=ttAt(),sp=ART.treeSpots;
  return `<section class="tt" aria-label="Topper’s tree"><div class="tt-t">${ART.secretTree(!ttLeft().length)}${EGGS.slice(0,sp.length).map((e,i)=>{const on=eggFound(e.id),[x,y]=sp[i];return `<button type="button" class="tt-b${on?" on":""}" style="left:${(x/6).toFixed(2)}%;top:${(y/6).toFixed(2)}%" data-act="ttGo" data-k="${e.id}" aria-pressed="${e===now}" aria-label="Secret ${i+1}, ${on?"found":"still to find"}">${on?artOf("symbol",TT_PIC[e.id]||"holly"):i+1}</button>`}).join("")}</div>
   <div class="tt-c" id="tt-c">${ttCard()}</div></section>`};
{const _e=VIEWS.edna;VIEWS.edna=(a,b)=>{const h=_e(a,b),t=ttHTML(),i=h.indexOf('<div class="meter"');if(!t||i<0)return h;const j=h.indexOf("</div>",i)+6;return h.slice(0,j)+t+h.slice(j)}}
const ttGo=()=>{const c=$("#tt-c"),id=ttAt().id;c.innerHTML=ttCard();$$(".tt-b").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.k===id)));$("#tt-r").focus({preventScroll:true});if(innerWidth<860)c.scrollIntoView({block:"nearest",behavior:S.calm?"auto":"smooth"})};
ACT.ttGo=b=>{V.ttAt=b.dataset.k;ttGo()};
ACT.ttHint=()=>{V.ttHint=ttAt().id;ttGo()};
ACT.ttNext=()=>{const L=ttLeft();V.ttAt=L[(L.indexOf(ttAt())+1)%L.length].id;ttGo()};
