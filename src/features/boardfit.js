/* ================= THE BOARD FILLS THE SCREEN =================
   In Board mode and Full screen, each class board is drawn at the largest size that fits without scrolling. It only changes size for a new board, or when something no longer fits,
   so the writing does not jump about as answers are given. Below the smallest size the board scrolls, because words nobody can read are no use at the back. */
const BF_MIN=.8,BF_MAX=1.6;let bfNow=null;
const bfOn=()=>ROUTE.v==="classroom"&&(R.dataset.boardmode!==undefined||!!(document.fullscreenElement&&document.fullscreenElement.id==="board"));
function boardFit(fresh){const b=$("#board");if(!b)return;if(!bfOn()){b.style.removeProperty("--bfz");bfNow=null;return}
  const full=document.fullscreenElement===b,H=full?innerHeight:innerHeight-54,set=z=>b.style.setProperty("--bfz",z.toFixed(3));
  const fits=z=>{set(z);return b.offsetHeight<=H+1&&b.scrollHeight<=b.clientHeight+1&&b.scrollWidth<=b.clientWidth+1};
  const key=V.cls+"."+innerWidth+"."+innerHeight+"."+full;if(!fresh&&bfNow&&bfNow.key===key&&fits(bfNow.z))return;
  let lo=BF_MIN,hi=!fresh&&bfNow&&bfNow.key===key?bfNow.z:BF_MAX;if(fits(hi))lo=hi;else for(let i=0;i<6;i++){const m=(lo+hi)/2;if(fits(m))lo=m;else hi=m}set(lo);bfNow={key,z:lo}}
{const _a=AFTER.classroom;AFTER.classroom=(a,b)=>{if(_a)_a(a,b);boardFit()}}
{const _m=ACT.clsBoardMode;ACT.clsBoardMode=b=>{_m(b);boardFit(1)}}
{const _n=ACT.clsNew;ACT.clsNew=b=>{bfNow=null;_n(b)}}
addEventListener("resize",()=>boardFit());if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",()=>{if(bfOn())boardFit(1)});   /* a typeface is only fetched the first time it is needed */
document.addEventListener("fullscreenchange",()=>boardFit(1));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setTimeout(()=>boardFit(1))});
