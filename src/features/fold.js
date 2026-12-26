/* ================= FOLDING PANELS =================
   Long pages are built from <section class="panel"><h3 class="ph3" id="pn-x">. When a view has three or more, each becomes a <details>,
   so a pupil sees the shape of the page before the detail. FOLD_OPEN sets which start open (default: the first); what you open is
   remembered for this visit (V.fold). A link to #view.a.x opens the panel with id pn-x. */
const FOLD_OPEN={home:["lot","cast"],pastq:["y2025"],soon:["-"],play:["-"],act:["moments","key"],person:["about","first"],people:["map"],idea:["about"],exam:["paper","aos"],quotes:["filters","list"],games:["g-remember","g-make"],book:["kept","mywork"],context:["era-1843"],ideas:["five","matrix"],models:["paras"],write:["tools"],arcs:["warm"],trace:["thread","detail"],extract:["micro","tele"]};
/* at Stretch the hard question is the section that stands open */
const FOLD_STRETCH={act:["moments","stretch"],person:["about","stretch"],idea:["stretch"]};
const PNOTES=typeof PANEL_NOTES!=="undefined"?PANEL_NOTES:{};
function foldPanels(r){
  const ps=$$("#main section.panel").filter(s=>s.firstElementChild&&s.firstElementChild.classList.contains("ph3"));
  if(ps.length<3)return;
  const key=r.v+"."+(r.a||""),st=V.fold[key]||(V.fold[key]={});
  ps.forEach((s,i)=>{
    const d=document.createElement("details");for(const a of s.attributes)d.setAttribute(a.name,a.value);
    const head=s.firstElementChild,id=head.id.replace(/^pn-/,"");
    const sum=document.createElement("summary");
    /* numbered as Hereafter numbers its sections, with a line under the title saying what is inside */
    const num=document.createElement("span");num.className="pn-n";num.setAttribute("aria-hidden","true");   /* the figure is a CSS counter (craft.css): sections hidden by the Show level leave no gap */
    sum.append(num,head);const note=PNOTES[r.v+"."+id]||PNOTES[id];
    if(note){const n=document.createElement("span");n.className="pn-note";n.textContent=note;sum.append(n)}
    d.append(sum);while(s.firstChild)d.append(s.firstChild);
    d.open=id in st?st[id]:r.v==="act"&&S.show===1?(innerWidth<700?["onstage"]:["onstage","moments"]).includes(id):S.show===3&&FOLD_STRETCH[r.v]?FOLD_STRETCH[r.v].includes(id):FOLD_OPEN[r.v]?FOLD_OPEN[r.v].includes(id):i<1;
    const first=d.open;   /* only what the pupil opened or closed is remembered, so that changing the Show level can still open the section it is for */
    d.addEventListener("toggle",()=>{if(id in st||d.open!==first)st[id]=d.open;if(!d.open)d.classList.remove("opening")});
    sum.addEventListener("click",()=>{if(!d.open)d.classList.add("opening")});   /* only a fold the pupil opens fades in */
    s.replaceWith(d);
  });
  /* a run of four or more stands two to a row on a laptop while closed (c32-lever.css); an open one takes the full width */
  if(!["act","home","extract"].includes(r.v))$$("#main details.panel").forEach(d=>{if(d.parentElement.classList.contains("folds"))return;
    const run=[d];let n=d.nextElementSibling;while(n&&n.matches("details.panel")){run.push(n);n=n.nextElementSibling}
    if(run.length<4)return;const w=document.createElement("div");w.className="folds";d.before(w);w.append(...run)});
  /* On this page: a jump to each section, then Open all and Close all, as in the sister books. The title page writes its own list. */
  const first=$("#main details.panel");
  if(!first||$("#main .pn-all"))return;
  const ctl=`<span class="pn-all"><button type="button" class="tog" data-act="foldAll" data-v="1">Open all</button><button type="button" class="tog" data-act="foldAll" data-v="0">Close all</button></span>`;
  const otp=$("#main .otp");
  if(otp){otp.insertAdjacentHTML("beforeend",ctl);return}
  /* Sections, then Open all and Close all, as on Hereafter: the numbered titles already show the shape of the page */
  (first.closest(".folds")||first).insertAdjacentHTML("beforebegin",`<div class="otp secbar"><span class="otp-l">Sections</span>${ctl}</div>`);
}
ACT.foldAll=b=>{const open=b.dataset.v==="1";$$("#main details.panel").forEach(d=>{d.open=open})};
