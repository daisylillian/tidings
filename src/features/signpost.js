/* ================= THE SIGNPOST =================
   A fingerpost at the crossroads, at the top of Games and of Write (SIGNPOST, src/content/signpost.js): press the arm that sounds like you, and
   two or three places that help stand beside it, the best one first. It keeps nothing: the arm lives in V.sg while the page is open. */
const SGN=typeof SIGNPOST!=="undefined"?SIGNPOST:{};
const sgOpen=r=>{const [v,k]=r.split("."),c=v==="games"&&k&&gameCards.find(x=>x[0]===k),w=v==="write"&&k&&WRITE_CARDS.find(x=>x[0]===k);
  try{return c?c[3]():w?w[3]():true}catch(e){return false}};
const sgPic=r=>{const [v,k]=r.split(".");return (k?artOf(v==="games"?"game":"write",k):"")||artOf("page",r)||artOf("page",v)||""};
function signpost(k){const P=SGN[k];if(!P)return "";const on=P.arms.find(a=>a.id===(V.sg||{})[k]),go=on?on.go.filter(g=>sgOpen(g[0])):[];
  return `<section class="sg" aria-labelledby="sg-${k}"><h3 class="lh sg-h" id="sg-${k}">${esc(P.ask)}</h3><div class="sg-in">
   <ul class="sg-arms">${P.arms.map((a,i)=>`<li style="--i:${i}"><button type="button" id="sg-${k}-${a.id}" data-act="sgArm" data-k="${k}" data-v="${a.id}" aria-expanded="${a===on}" aria-controls="sg-to-${k}"${a===on&&V.sgNew?' data-new=""':""}>${esc(a.t)}</button></li>`).join("")}</ul>
   <div class="sg-to" id="sg-to-${k}" aria-live="polite">${on?`<ul>${go.map((g,i)=>`<li><button type="button" class="sg-go${i?"":" first"}" data-go="${g[0]}">${sgPic(g[0])?`<span class="sg-p" aria-hidden="true">${sgPic(g[0])}</span>`:""}<span><b>${esc(g[1])}${i?"":` <i>Start here</i>`}</b><span>${esc(g[2])}</span></span></button></li>`).join("")}</ul>`:`<div class="sg-wait">${slideArt(...(k==="write"?[1,1]:[3,5]),"sg-slide")}<p class="note">Press the arm that sounds like you.</p></div>`}</div></div></section>`}
ACT.sgArm=b=>{const k=b.dataset.k,v=b.dataset.v;V.sg=V.sg||{};V.sg[k]=V.sg[k]===v?"":v;V.sgNew=1;const y=scrollY;rerender();V.sgNew=0;scrollTo(0,y);const e=$("#"+b.id);if(e)e.focus({preventScroll:true});
  const t=$("#sg-to-"+k);if(t&&V.sg[k]&&t.getBoundingClientRect().bottom>innerHeight)t.scrollIntoView({block:"nearest",behavior:"smooth"})};
{const _g=VIEWS.games;VIEWS.games=(a,b)=>{const h=_g(a,b);return a&&VIEW_GAMES[a]?h:h.replace('<div class="ghub">',()=>signpost("games")+'<div class="ghub">')}}
{const _w=VIEWS.write;VIEWS.write=(a,b)=>{const h=_w(a,b);return a?h:h.replace('<section class="wgroup"',()=>signpost("write")+'<section class="wgroup"')}}
