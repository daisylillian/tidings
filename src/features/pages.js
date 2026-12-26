/* ================= THE NOVELLA IN PAGES =================
   Read the novella laid out as an open book: two pages on a wide screen, one on a narrow one, turned with the buttons, the arrow keys or a swipe.
   The text is the same markup as Scroll; it is set in CSS columns inside .rd-pages, and a page is turned by moving scrollLeft, so links, search hits and
   find-in-page still work. nb("read.pg") is "pages" or "scroll"; with neither, any screen tall enough for a page gets pages (a phone on its side scrolls). The place is kept for the visit in V.pgAt. */
const rdPaged=()=>{const v=rdSet("pg");return v?v==="pages":innerHeight>=560};
ACT.rdPg=b=>{nbSet("read.pg",b.dataset.v);save();rerender()};
const pgBar=(next,prev)=>`<div class="pg-bar no-print"><button type="button" class="btn sm" data-act="pgTurn" data-d2="-1"${prev?` data-n="${esc(prev)}"`:""}>← Back a page</button><p class="pg-n" role="status"></p><button type="button" class="btn sm pri" data-act="pgTurn" data-d2="1"${next?` data-n="${esc(next)}"`:""}>Turn the page →</button><i class="pg-r" aria-hidden="true"><b></b></i></div>`;
const pgEl=()=>$("#main .rd-pages");
/* W: what is seen at once; step: how far one turn moves; two: is it a pair of pages */
const pgM=e=>{const c=getComputedStyle(e),gap=parseFloat(c.columnGap)||0,W=e.clientWidth,two=c.columnCount==="2",step=W+gap,n=Math.max(1,Math.round((e.scrollWidth+gap)/step));return {gap,W,two,step,n,i:Math.min(n-1,Math.round(e.scrollLeft/step))}};
/* an odd number of pages leaves the last one hanging, so a blank one is put after it */
function pgFit(){const e=pgEl();if(!e)return;const f=e.querySelector(".pg-fill");if(f)f.remove();const m=pgM(e);
  if(m.two){const cols=Math.round((e.scrollWidth+m.gap)/(m.step/2));if(cols%2){const d=document.createElement("div");d.className="pg-fill";d.setAttribute("aria-hidden","true");d.innerHTML=e.closest(".rd-book").dataset.nx?`<p>Next</p>${slideArt(...e.closest(".rd-book").dataset.nx.split("."),"pg-nx")}<p>${esc(e.closest(".rd-book").dataset.nt)}</p>`:"";e.append(d)}}}
function pgSay(){const e=pgEl();if(!e)return;const m=pgM(e),k=m.two?2:1,a=m.i*k+1,odd=!!e.querySelector(".pg-fill"),all=m.n*k-(odd?1:0),lone=m.two&&a===all,box=e.closest(".rd-page");
  box.querySelector(".pg-n").textContent=m.two&&!lone?`Pages ${a} and ${a+1} of ${all}`:`Page ${a} of ${all}`;box.querySelector(".pg-r b").style.transform=`scaleX(${(m.i+1)/m.n})`;
  const bk=e.closest(".rd-book"),[nl,nr]=bk.querySelectorAll(".pg-f");nl.textContent=a;nr.textContent=m.two&&!lone?a+1:"";
  const [p,n]=box.querySelectorAll('[data-act="pgTurn"]'),T=(b,t)=>{if(b.textContent!==t)b.textContent=t};
  T(p,m.i?"← Back a page":p.dataset.n?"← "+p.dataset.n:"← Back a page");p.disabled=!m.i&&!p.dataset.n;
  T(n,m.i<m.n-1?"Turn the page →":n.dataset.n?n.dataset.n+" →":"About this stave →");
  const x=e.getBoundingClientRect(),row=[...e.querySelectorAll(".rd-row")].find(r=>r.getBoundingClientRect().right>x.left+4);if(row)V.pgAt={ref:bk.dataset.ref,id:m.i?row.id:""}}
const pgStill=()=>S.calm||matchMedia("(prefers-reduced-motion:reduce)").matches;
function pgTo(i,turn){const e=pgEl();if(!e)return;const m=pgM(e),j=Math.max(0,Math.min(m.n-1,i));if(j===m.i&&Math.abs(e.scrollLeft-j*m.step)<1)return;
  if(turn&&m.two&&!pgStill()&&Math.abs(j-m.i)===1)pgLeaf(e,m,j);
  e.scrollTo({left:j*m.step,behavior:turn&&!m.two&&!pgStill()?"smooth":"instant"});if(m.two||pgStill())pgSay();else setTimeout(pgSay,420)}
/* the page that holds this element or range */
function pgShow(o){const e=pgEl();if(!e||!o)return;const n=o.commonAncestorContainer||o;if(!e.contains(n))return;const q=(o.getClientRects()[0]||o.getBoundingClientRect()),x=e.getBoundingClientRect(),m=pgM(e);pgTo(Math.floor((q.left-x.left+e.scrollLeft+2)/m.step))}
/* the leaf that turns: the old right-hand page on its face and the new left-hand one on its back (the other way round when going back).
   Each is a copy of only the paragraphs on that page, begun at the same height in the column, without ids and out of reach; gone when the turn is over. */
function pgLeaf(e,m,j){const bk=e.closest(".rd-book"),old=bk.querySelector(".pg-turn");if(old)old.remove();const fw=j>m.i,col=m.step/2,x=e.getBoundingClientRect(),H=e.offsetHeight,sl=e.scrollLeft;
  const K=[...e.children].map(k=>{const r=[...k.getClientRects()],c=q=>Math.round((q.left-x.left+sl-4)/col);return r.length?{k,a:c(r[0]),b:c(r[r.length-1]),y:r[0].top-x.top}:null}).filter(Boolean);
  const side=(cls,c)=>{const s=document.createElement("div"),b=e.cloneNode(false),on=K.filter(q=>q.a<=c&&q.b>=c);s.className="pg-s "+cls;b.removeAttribute("tabindex");b.removeAttribute("role");
    b.style.cssText=`position:absolute;top:0;left:${on.length?-(c-on[0].a)*col+(cls.includes("pg-in")?m.gap/2:0):0}px;width:${m.W}px;height:${H}px;margin:0;overflow:visible`;
    if(on.length){const g=document.createElement("div");g.style.height=Math.max(0,on[0].y)+"px";b.append(g,...on.map(q=>q.k.cloneNode(true)))}b.querySelectorAll("[id]").forEach(q=>q.removeAttribute("id"));s.append(b);return s};
  const t=document.createElement("div");t.className="pg-turn "+(fw?"fw":"bk");t.setAttribute("aria-hidden","true");t.inert=true;t.style.cssText=`top:${e.offsetTop}px;left:${e.offsetLeft}px;width:${m.W}px;height:${H}px`;
  /* right-hand pages begin half a gutter in from the fold (pg-in) */
  const L=i=>i*2,Rt=i=>i*2+1,under=side(fw?"pg-l":"pg-rt pg-in",fw?L(m.i):Rt(m.i)),leaf=document.createElement("div");leaf.className="pg-leaf";
  leaf.append(side("pg-face"+(fw?" pg-in":""),fw?Rt(m.i):L(m.i)),side("pg-back"+(fw?"":" pg-in"),fw?L(j):Rt(j)));t.append(under,leaf);bk.append(t);
  const done=()=>t.remove();leaf.addEventListener("animationend",e2=>{if(e2.target===leaf)done()});setTimeout(done,1200)}
ACT.pgTurn=b=>{const e=pgEl();if(!e)return;const d=+b.dataset.d2,m=pgM(e),i=m.i+d;
  if(i<0||i>=m.n){const f=$("#main .rd-foot"),q=d>0?f.lastElementChild:f.firstElementChild;if(q&&q.dataset.go){if(d<0)V.pgEnd=true;go(q.dataset.go)}return}
  pgTo(i,true);const r=e.getBoundingClientRect(),top=($(".mast")?Math.max(0,$(".mast").getBoundingClientRect().bottom):0)+34;if(r.top<top-6||r.bottom>innerHeight-50)scrollTo({top:scrollY+r.top-top,behavior:pgStill()?"instant":"smooth"})};
{const _r=AFTER.read;AFTER.read=(a,b)=>{_r(a,b);const e=pgEl();if(!e){V.pgEnd=false;return}
  const at=V.pgAt,end=V.pgEnd;V.pgEnd=false;let hold=0,w=0;
  pgFit();const ref=e.closest(".rd-book").dataset.ref;
  if(end)pgTo(pgM(e).n-1);else if(!/^\d+$/.test(b||"")&&at&&at.ref===ref&&at.id){const q=document.getElementById(at.id);if(q)pgShow(q)}
  pgSay();
  /* a swipe, a found word or a focused line can leave it between pages: settle on the nearest */
  e.addEventListener("scroll",()=>{clearTimeout(w);w=setTimeout(()=>{if(!e.isConnected)return;const m=pgM(e);if(Math.abs(e.scrollLeft-m.i*m.step)>1)e.scrollTo({left:m.i*m.step,behavior:pgStill()?"instant":"smooth"});pgSay()},160)},{passive:true});
  /* opening a meaning or an answer moves the text on */
  const again=()=>later(()=>{if(!e.isConnected)return;const y=pgM(e).i;pgFit();const m=pgM(e);e.scrollLeft=Math.min(y,m.n-1)*m.step;pgSay()});
  e.addEventListener("click",x=>{if(x.target.closest(".rd-g"))again()});e.addEventListener("toggle",again,true);
  if(typeof ResizeObserver!=="undefined"){let first=true;new ResizeObserver(()=>{if(first){first=false;return}clearTimeout(hold);hold=setTimeout(()=>{if(!e.isConnected)return;const q=V.pgAt&&V.pgAt.id&&document.getElementById(V.pgAt.id);pgFit();if(q)pgShow(q);else e.scrollLeft=0;pgSay()},150)}).observe(e)}
  if(document.fonts&&document.fonts.status!=="loaded")document.fonts.ready.then(again)}}
document.addEventListener("keydown",e=>{if(ROUTE.v!=="read"||!/^Arrow(Left|Right)$/.test(e.key)||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]")||(e.target.closest&&e.target.closest("input,textarea,select,.seg")))return;
  const e2=pgEl();if(!e2)return;const b=$$('#main [data-act="pgTurn"]')[e.key==="ArrowRight"?1:0];if(b&&!b.disabled){e.preventDefault();ACT.pgTurn(b)}});
