/* ================= LONG AND SHORT =================
   On Extract to essay: every sentence of the extract as an icicle, as long as its number of words. Slide along them (or press one) and the
   sentence is read out in place and lit in the extract. The longest, the shortest and the sharpest drop from long to short are buttons.
   All of it is counted from the text, so it works on any extract, a reader's own as well. Nothing is kept: V.ice {id, i}. */
const icW=s=>(s.match(/[A-Za-z’'-]*[A-Za-z][A-Za-z’'-]*/g)||[]).length;
const icOf=x=>xSent(x).map(o=>({k:o.k,s:o.s,w:icW(o.s)})).filter(o=>o.w);
/* the sharpest drop: the pair of neighbours where a short sentence (eight words or fewer) follows the longest one before it */
const icDrop=L=>{let b=-1,d=14;L.forEach((o,i)=>{if(i&&o.w<=8&&!/:$/.test(o.s)&&L[i-1].w-o.w>d){d=L[i-1].w-o.w;b=i}});return b};
const icSay=(L,i)=>{const o=L[i],p=L[i-1],av=L.reduce((s,x)=>s+x.w,0)/L.length;
 if(o.w<=8&&p&&p.w-o.w>14)return "A short sentence after a long one. It is hard to miss: what does Dickens want you to stop and see?";
 if(o.w<=8)return "Short sentences stand out. What does this one make you notice, or feel?";
 if(o.w>=40)return "A long sentence can pile up details, follow a thought as it runs on, or keep you waiting. Which is happening here?";
 return o.w>av?"Longer than most in this extract. What is it busy describing?":"An ordinary length. Slide along to one that stands out."};
const icPart=(L,i)=>{const o=L[i];return `<p class="icy-n"><b>Sentence ${i+1} of ${L.length}</b> ${o.w} word${o.w===1?"":"s"}</p><blockquote class="icy-q">${esc(o.s)}</blockquote><p>${icSay(L,i)}</p>`};
function icBox(x){const L=icOf(x);if(L.length<5)return "";
 const mx=Math.max(...L.map(o=>o.w)),mn=Math.min(...L.map(o=>o.w)),lo=L.findIndex(o=>o.w===mx),sh=L.findIndex(o=>o.w===mn),dr=icDrop(L);
 if(!V.ice||V.ice.id!==x.id||V.ice.i>=L.length)V.ice={id:x.id,i:dr>0?dr:sh};
 const W=640,st=W/L.length,w=Math.min(26,st*.86),h=n=>14+(n/mx)*150,f=n=>Math.round(n*10)/10;
 const ice=L.map((o,i)=>{const X=f(st*(i+.5)),H=f(h(o.w)),a=f(w/2);return `<path class="icy-i${i===V.ice.i?" on":""}" data-act="icAt" data-i="${i}" d="M${f(X-a)} 14H${f(X+a)}Q${f(X+a*.7)} ${f(14+H*.55)} ${X} ${f(14+H)}Q${f(X-a*.7)} ${f(14+H*.55)} ${f(X-a)} 14Z"/>`}).join("");
 let snow="M0 4";for(let a=0;a<16;a++)snow+=`Q${a*40+20} ${a%2?-3:9} ${a*40+40} 4`;
 const jump=[[lo,"The longest"],[sh,"The shortest"]].concat(dr>0&&dr!==sh?[[dr,"The sharpest change"]]:[]);
 return `<div class="icy" id="ic"><p class="note">Every sentence in the extract is an icicle, as long as its number of words. Slide along them.</p>
  <div class="icy-pic"><svg viewBox="0 0 ${W} 184" aria-hidden="true" focusable="false">${ice}<path class="icy-snow" d="${snow}V20Q${W/2} 14 0 20Z"/></svg></div>
  <label class="sr" for="ic-r">Choose a sentence</label><input type="range" id="ic-r" data-in="icR" min="1" max="${L.length}" step="1" value="${V.ice.i+1}" aria-valuetext="Sentence ${V.ice.i+1}, ${L[V.ice.i].w} words">
  <p class="row icy-j">${jump.map(([i,t])=>`<button type="button" class="btn sm" data-act="icAt" data-i="${i}">${t}</button>`).join("")}</p>
  <div class="icy-t" role="status">${icPart(L,V.ice.i)}</div></div>`}
const icNow=()=>XT(ROUTE.a)||XT(nb("ext.last"))||XTR[0];
function icGo(i,from){const x=icNow(),L=icOf(x),b=$("#ic");if(!b||!L[i])return;V.ice={id:x.id,i};
 $$(".icy-i",b).forEach((p,j)=>p.classList.toggle("on",j===i));$(".icy-t",b).innerHTML=icPart(L,i);
 const r=$("#ic-r");r.setAttribute("aria-valuetext","Sentence "+(i+1)+", "+L[i].w+" words");if(from!=="r")r.value=i+1;
 $$("#main .xs.ic-lit").forEach(s=>s.classList.remove("ic-lit"));const s=$(`#main .xs[data-k="${L[i].k}"]`);
 /* light it in the extract, and bring it into view there when the extract scrolls by itself */
 if(s){s.classList.add("ic-lit");const t=s.closest(".xs2-t");if(t&&t.scrollHeight>t.clientHeight+4){const a=s.getBoundingClientRect(),c=t.getBoundingClientRect();if(a.top<c.top||a.bottom>c.bottom)t.scrollTop+=a.top-c.top-60}}}
ACT.icAt=b=>icGo(+b.dataset.i);
IN.icR=t=>icGo(+t.value-1,"r");
