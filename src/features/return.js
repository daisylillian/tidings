/* ================= COMING BACK =================
   For a pupil who has been here before. (1) The door on the title page changes with each stave marked as read (ART.doorstep, DOORSTEP). (2) Before anything new, one picture from
   what they have already read: what was happening here? They say it, then check. (3) Two small courtesies: after a gap, what is due is offered as ten and no more, and the way in is
   the next stave they have not read. The days are kept in U.notes.visit {l: last day here, p: the day before that one}, written only once there is something to come back to. */
const DSTEP=typeof DOORSTEP!=="undefined"?DOORSTEP:[];
const rtStep=()=>Math.min(5,actsRead());
const rtVisit=()=>{const v=nb("visit");return isObj(v)?v:{}};
function rtTouch(){const v=rtVisit(),d=dayIndex();if(v.l===d||(!trailRows().length&&!actsRead()))return;nbSet("visit",v.l==null?{l:d}:{l:d,p:v.l});save()}
window.addEventListener("hashchange",()=>setTimeout(rtTouch,80));setTimeout(rtTouch,1200);
/* the moments they have met: opened in the reader, or in a stave marked as read; the newest last */
function rtMoments(){const seen=Object.keys(momentSeen()).filter(k=>PRT[k[0]]&&PRT[k[0]].parts[k.slice(2)-1]),all=[1,2,3,4,5].filter(n=>U.studied["act."+n]&&PRT[n]).flatMap(n=>PRT[n].parts.map((_,i)=>n+"."+(i+1)));
  return [...new Set(all.filter(k=>!seen.includes(k)).concat(seen))].filter(k=>frAllowed(+k[0])&&(READING[k]||{}).sum)}
const rtGap=()=>{const v=rtVisit(),d=dayIndex();return v.l===d?(v.p==null?0:d-v.p):v.l==null?0:d-v.l};
const rtWhen=g=>g===1?"yesterday":g<7?"on "+new Date(Date.now()-g*DAY).toLocaleDateString("en-GB",{weekday:"long"}):g<14?"about a week ago":Math.floor(g/7)+" weeks ago";
function returnHTML(){const g=rtGap(),L=rtMoments();if(g<1||!L.length)return "";
  /* the day after, the last thing they read; later on, a different one each day */
  const d=dayIndex(),k=g===1?L[L.length-1]:L[d%L.length],[n,p]=k.split("."),on=V.rtOn===d;
  return `<section class="rt" aria-labelledby="rt-h"><div class="rt-p">${slideArt(n,p)}</div><div><h3 id="rt-h" class="rt-h">Before anything new</h3><p>You were last here ${rtWhen(g)}. What was happening in this picture? Say it aloud, or in your head.</p>
   ${on?`<p class="rt-a" id="rt-a" tabindex="-1"><b>${esc(PRT[n].parts[p-1].t)}.</b> ${rich(READING[k].sum)}</p><p class="row"><button type="button" class="btn sm" data-go="read.${n}.p${p}">Read it again</button></p>`:`<p class="row"><button type="button" class="btn sm" data-act="rtShow">Check</button></p>`}</div></section>`}
ACT.rtShow=()=>{V.rtOn=dayIndex();const e=$(".rt");if(!e)return;const t=document.createElement("div");t.innerHTML=returnHTML();e.lastElementChild.replaceWith($(".rt",t).lastElementChild);const a=$("#rt-a");if(a)try{a.focus({preventScroll:true})}catch(x){}};
/* what is due, said kindly */
const dueSay=n=>n>REVIEW_MAX?n+" lines have come round again. Ten is plenty for one day.":n+(n===1?" line has":" lines have")+" come round again.";
/* the way in: the first stave not yet marked as read */
function wayIn(first){const x=ACTL.find(a=>!U.studied["act."+a.n]&&frAllowed(a.n)),n=actsRead();
  return !n?["Begin the novella","play","Five staves, and the whole text to read",first]:x?["Go on to "+actLabel(x.n),"act."+x.n,esc(x.title||"The next stave")]:["The whole novella","play","You have read it all. Go back to any moment"]}
/* the door */
{const _h=VIEWS.home;VIEWS.home=()=>{const n=rtStep(),d=DSTEP[n],fresh=nb("visit.s")!==n&&n>0;let h=_h();if(!n||!d||!ART.doorstep)return h;
  return h.replace('<div class="bk-door">',`<div class="bk-door" data-ds="${n}">`).replace('<button type="button" class="knock-btn"',`<div class="ds-w${fresh?" new":""}">${ART.doorstep[n]}</div>$&`)
   .replace(/<figcaption>Christmas Eve, 1843\.[\s\S]*?<\/figcaption>/,`<figcaption>${esc(d[0])} <span>${esc(d[1])}</span></figcaption>`)}}
{const _a=AFTER.home;AFTER.home=(a,b)=>{_a(a,b);const n=rtStep();if(n&&nb("visit.s")!==n)setTimeout(()=>{nbSet("visit.s",n);save()},1500)}}
