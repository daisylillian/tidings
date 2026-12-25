/* ================= THE EXAM CLOCK =================
   #clock   Paper 1 as a candle: put in the start time and any extra time, and read off when to move on. "Start now" burns it down for a mock at home or
   on the board. The split is advice (EXAM in src/content/exam.js: 7 to read and plan, 40 to write, 3 to check, for each essay, with 5 in hand).
   Choices are kept under U.notes.clock {at, extra, first, run}; run is the moment it was started, so a reload does not lose the time. */
const CK_LEN=105,CK_JOBS=[["Read and plan",7],["Write",40],["Check",3]];
const CK_ESSAY={s:{name:"Shakespeare",marks:"30 marks, and 4 for spelling, punctuation and grammar",say:["Read the extract and the question twice. Plan three points.","The extract and the whole play. Keep coming back to the question.","Check spelling and full stops here first: this is the essay with 4 marks for them."]},
 c:{name:"A Christmas Carol",marks:"30 marks",say:["Read the extract and the question twice. Choose moments from other staves.","The extract and the whole novella. Keep coming back to the question.","Did you answer the question in every paragraph? Is there something about 1843 that explains a line?"]}};
const ckSet=()=>Object.assign({at:"09:00",extra:"0",first:"s",run:0},nb("clock")||{});
const ckClock=m=>{m=((Math.round(m)%1440)+1440)%1440;return Math.floor(m/60)+":"+String(m%60).padStart(2,"0")};
const ckLong=m=>{m=Math.round(m);return Math.floor(m/60)+" hour"+(m<120?"":"s")+(m%60?" "+m%60+" minutes":"")};
function ckRows(c){const k=1+(+c.extra||0)/100,order=c.first==="c"?["c","s"]:["s","c"],rows=[];let t=0;
  order.forEach(e=>CK_JOBS.forEach(([job,m],i)=>{rows.push({e,job,say:CK_ESSAY[e].say[i],from:t*k,to:(t+m)*k});t+=m}));
  rows.push({e:"",job:"In hand",say:"Use it wherever you ran over, or read both answers once more.",from:t*k,to:CK_LEN*k});return rows}
const ckStart=c=>{if(c.run){const d=new Date(c.run);return d.getHours()*60+d.getMinutes()+d.getSeconds()/60}const [h,m]=String(c.at).split(":").map(Number);return (h||0)*60+(m||0)};
const ckGone=c=>c.run?(Date.now()-c.run)/60000:0;
VIEWS.clock=()=>{const c=ckSet();if(c.run&&ckGone(c)>CK_LEN*2)c.run=0;
  const R0=ckRows(c),s=ckStart(c),end=R0[R0.length-1].to,on=!!c.run,sec=R0[3];
  return `${head("Exam room","Exam clock","Paper 1 has two essays and one clock. Put in your start time, and see when to move on.")}
  <section class="tk${on?" run":""}" data-print="clock">
   <form class="tk-set no-print" onsubmit="return false">${on?"":`<label class="qf-f" for="ck-at"><span class="lab">The exam starts at</span><input type="time" id="ck-at" data-ch="ckAt" value="${esc(c.at)}"></label>`}
    <div><span class="lab" id="ck-x">Extra time</span><span class="seg" role="group" aria-labelledby="ck-x">${segBtns("ckExtra",c.extra,[["0","None"],["25","25%"],["50","50%"]])}</span></div>
    <div><span class="lab" id="ck-f">First essay</span><span class="seg" role="group" aria-labelledby="ck-f">${segBtns("ckFirst",c.first,[["s","Shakespeare"],["c","Carol"]])}</span></div>
    <div class="row">${on?`<button type="button" class="btn" data-act="ckStop">Stop the clock</button>`:`<button type="button" class="btn pri" data-act="ckRun">Start a mock now</button><button type="button" class="btn" data-act="printPage" data-what="clock">Print</button>`}</div></form>
   <div class="tk-main"><ol class="tk-l" aria-label="When to move on">${R0.map((r,i)=>`${i%3===0?`<li class="tk-h e${r.e||"x"}"><b>${r.e?esc(CK_ESSAY[r.e].name):"The last few minutes"}</b>${r.e?` <span>${CK_ESSAY[r.e].marks}</span>`:""}</li>`:""}<li class="tk-r e${r.e||"x"}" data-i="${i}" style="--m:${(r.to-r.from).toFixed(1)}"><i class="tk-wax" aria-hidden="true"><i></i></i><time>${ckClock(s+r.from)}</time><div><b>${r.job}</b> <span class="tk-m">${Math.round(r.to)-Math.round(r.from)} minutes</span><p>${esc(r.say)}</p></div></li>`).join("")}<li class="tk-r tk-end"><i class="tk-wax" aria-hidden="true"></i><time>${ckClock(s+end)}</time><div><b>Pens down</b></div></li></ol>
    <aside class="tk-side"><div class="tk-now" role="timer" aria-live="off"><p class="tk-big" id="ck-big">${on?"":ckClock(s+sec.from)}</p><p class="tk-what" id="ck-what">${on?"":`Start your second essay by now, even if the first one is not finished.`}</p><p class="tk-left" id="ck-left">${on?"":`The paper ends at ${ckClock(s+end)}. That is ${ckLong(end)}${+c.extra?` with ${c.extra}% extra time`:""}.`}</p></div>
     <p>An essay you never start scores nothing, so moving on matters more than one more sentence.</p>
     <p class="note"><span class="badge lab-note">Advice, not an AQA rule</span> AQA gives the total time and the marks. How you share out the minutes is up to you, and you can answer the two sections in either order. If you have rest breaks, the clock stops for them.</p></aside></div>
  </section>
  ${nextStep([["The morning of","Seven calm minutes before you go in.",`data-go="soon.morning"`],["50-minute practice","One essay against the clock.",`data-go="write.timed"`]])}`};
/* the candle burns down in place: only the clock's own words and the wax change */
const ckTick=()=>{if(ROUTE.v!=="clock")return;const c=ckSet();if(!c.run)return;const g=ckGone(c),R0=ckRows(c),end=R0[R0.length-1].to,i=R0.findIndex(r=>g<r.to),big=$("#ck-big");if(!big)return;
  $$(".tk-r[data-i]").forEach((e,k)=>{const r=R0[k],p=Math.max(0,Math.min(1,(g-r.from)/(r.to-r.from)));e.style.setProperty("--p",p.toFixed(3));e.classList.toggle("now",k===i);e.classList.toggle("gone",i<0||k<i);if(k===i)e.setAttribute("aria-current","step");else e.removeAttribute("aria-current")});
  $$(".tk-h").forEach((h,k)=>h.classList.toggle("gone",i<0||i>=k*3));
  const r=R0[i],left=(r?r.to:end)-g;big.textContent=r?fmt(Math.ceil(left*60)):"Time";
  $("#ck-what").textContent=r?(r.e?CK_ESSAY[r.e].name+": "+r.job.toLowerCase():"Time in hand"):"Pens down. Whatever you wrote, you finished a whole paper.";
  $("#ck-left").textContent=r?(R0[i+1]?"Next, at "+ckClock(ckStart(c)+r.to)+": "+(R0[i+1].e&&R0[i+1].e!==r.e?CK_ESSAY[R0[i+1].e].name+", ":"")+R0[i+1].job.toLowerCase()+". ":"")+"The paper ends at "+ckClock(ckStart(c)+end)+".":"";
  const k=i<0?"end":String(i);if(V.ckAt!=null&&V.ckAt!==k){try{clockStrike()}catch(e){}}V.ckAt=k};
AFTER.clock=()=>{V.ckAt=null;ckTick()};
setInterval(ckTick,1000);
const ckPut=(k,v)=>{nbSet("clock."+k,v);save()};
CH.ckAt=t=>{if(!t.value)return;ckPut("at",t.value);keepFocus("ck-at")};
ACT.ckExtra=b=>{ckPut("extra",b.dataset.v);rerender()};ACT.ckFirst=b=>{ckPut("first",b.dataset.v);rerender()};
ACT.ckRun=()=>{ckPut("run",Date.now());rerender()};
ACT.ckStop=b=>{if(!V.ckSure&&ckGone(ckSet())>1){V.ckSure=1;b.textContent="Press again to stop";setTimeout(()=>{V.ckSure=0;if(b.isConnected)b.textContent="Stop the clock"},4000);return}V.ckSure=0;ckPut("run",0);rerender()};
if(typeof ART!=="undefined"&&ART.page&&ART.write)ART.page.clock=ART.write.timed;
