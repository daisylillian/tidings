/* ================= FIND YOUR PLACE =================
   #start: ten questions, two for each of five parts of the subject (PLACE, place.js), and five carol singers whose lanterns show the answers so far (ART.singers). At the end: which part
   to start on, a place to go for each, and the level of Show that fits. ‘I’m not sure’ is a real answer. The last result is kept in U.notes.place {d: day, s: {part: 0 to 2}}. */
const PLC=typeof PLACE!=="undefined"?PLACE:[];
const fpLast=()=>{const p=nb("place");return isObj(p)&&isObj(p.s)?p:null};
const fpNew=()=>{const pick=l=>l[Math.floor(Math.random()*l.length)];
  return {i:0,a:[],done:false,q:[0,1].flatMap(h=>PLC.map((p,k)=>{const q=pick(p.q[h]);return {k,q,o:shuffle(q.o.map((t,i)=>[t,i]))}}))}};
/* a lantern: nothing asked −1, else how many of its questions are right */
const fpSt=st=>PLC.map((p,k)=>{const l=st.q.map((x,i)=>[x,st.a[i]]).filter(([x,a])=>x.k===k&&a!=null);return l.length?l.filter(([,a])=>a===0).length:-1});
/* while it runs, one right out of one is already bright */
const fpShow=(st,v)=>v.map((s,k)=>{const n=st.q.filter((x,i)=>x.k===k&&st.a[i]!=null).length;return s<0?-1:n===1&&s===1?2:s});
const fpLab=(v,now)=>`<ol class="fp-l">${PLC.map((p,k)=>`<li${k===now?' class="now"':""} data-v="${v[k]}">${esc(p.name)}<span class="sr">${v[k]<0?": not asked yet":v[k]===2?": bright":v[k]?": burning low":": dark"}</span></li>`).join("")}</ol>`;
const fpPic=(v,now)=>`<div class="fp-w">${ART.singers?ART.singers(v,now):""}${fpLab(v,now)}</div>`;
const fpLevel=n=>n<=4?["1","Must know","It keeps to the things that matter most, so that you can get them firm."]:n<=8?["2","Useful","You know the story well enough for the lines and ideas that make an answer good."]:["3","Stretch","It adds the harder readings and questions that ask you to argue."];
function fpEnd(s,when){const v=PLC.map(p=>s[p.id]||0),n=v.reduce((x,y)=>x+y,0),L=fpLevel(n),ord=PLC.map((p,k)=>({p,v:v[k],k})).sort((a,b)=>a.v-b.v||a.k-b.k),top=ord[0];
  const row=(x,i)=>{const g=x.p.go[x.v];return `<li data-v="${x.v}"><button type="button" class="fp-go${i?"":" first"}" data-go="${g[0]}">${sgPic(g[0])?`<span class="fp-i" aria-hidden="true">${sgPic(g[0])}</span>`:""}<span><b>${esc(x.p.name)}</b> <em>${x.v===2?"Bright. Try something harder":x.v?"Burning low":"Dark"}</em><span>${esc(g[1])}${/[?!]$/.test(g[1])?"":"."} ${esc(g[2])}</span></span></button></li>`};
  return `${fpPic(v)}<section class="fp-end" tabindex="-1" id="fp-end" aria-labelledby="fp-h"><h3 class="h3" id="fp-h">${n===10?"All five lanterns are bright.":top.v===2?"You are ready for harder work.":`Start with ${esc(top.p.name.replace(/^The /,"the "))}.`}</h3>
   <p>${when?`This was ${when}. `:""}${n} of 10. Ten questions cannot tell you everything, but they can tell you where to look first.</p>
   <ul class="fp-to">${ord.map(row).join("")}</ul>
   <div class="fp-sh"><p><b>How much to show: ${L[1]}.</b> ${L[2]}</p>${String(S.show)===L[0]?`<p class="note">The guide is set to this now.</p>`:`<button type="button" class="btn" data-act="fpShowSet" data-v="${L[0]}">Set it to ${L[1]}</button>`}</div>
   <p class="row"><button type="button" class="btn" data-act="fpAgain">Ask me ten more</button></p></section>`}
VIEWS.start=()=>{if(!PLC.length)return empty("No questions yet");
  const h=head("Find your place","Find your place","Ten questions, about three minutes. Nobody else sees the answers. If you are not sure, say so: it helps more than a guess.");
  if(S.first&&!frAllRead())return `${h}<section class="panel flat"><p>Some of these questions give away the ending, so they wait until you have read all five staves.</p><p class="row">${goBtn("play","Go on reading")}</p></section>`;
  const st=GS.fp,last=fpLast();
  if(!st){if(last)return `${h}${fpEnd(last.s,last.d===dayIndex()?"today":rtWhen(dayIndex()-last.d))}`;return `${h}${fpPic(PLC.map(()=>-1))}<p class="row"><button type="button" class="btn pri" data-act="fpAgain">Start</button></p>`}
  if(st.done)return `${h}${fpEnd(fpLast().s,"")}`;
  const x=st.q[st.i],a=st.a[st.i],ans=a!=null,v=fpShow(st,fpSt(st));
  return `${h}<div class="fp-sm">${fpPic(v,x.k)}</div><section class="fp-q" aria-labelledby="fp-t"><p class="fp-n">Question ${st.i+1} of 10</p><h3 id="fp-t" tabindex="-1">${rich(x.q.q,{plain:true})}</h3>
   <div class="fp-o">${x.o.map(([t,i])=>`<button type="button" class="opt${ans?i===0?" right":a===i?" wrong":" out":""}" data-act="fpPick" data-i="${i}"${ans?" disabled":""}>${rich(t,{plain:true})}</button>`).join("")}</div>
   ${ans?`<div class="gfb" role="status"><p><b>${a===0?"Yes.":a<0?"Now you know.":"Not quite."}</b> ${rich(x.q.why)}</p></div><p class="row"><button type="button" class="btn pri" id="fp-nx" data-act="fpNext">${st.i<9?"Next question":"Where should I start?"}</button></p>`
    :`<p class="row"><button type="button" class="btn" data-act="fpPick" data-i="-1">I’m not sure</button></p>`}</section>`};
const fpFocus=id=>{const e=$(id);if(e)try{e.focus({preventScroll:true})}catch(x){}};
const fpStay=id=>{const y=scrollY;rerender();scrollTo(0,y);fpFocus(id);const e=$(id);if(e&&(e.getBoundingClientRect().bottom>innerHeight-8||e.getBoundingClientRect().top<60))e.scrollIntoView({block:"center",behavior:S.calm?"auto":"smooth"})};
ACT.fpAgain=()=>{GS.fp=fpNew();rerender();fpFocus("#fp-t")};
ACT.fpPick=b=>{const st=GS.fp;if(!st||st.a[st.i]!=null)return;st.a[st.i]=+b.dataset.i;fpStay("#fp-nx")};
ACT.fpNext=()=>{const st=GS.fp;if(st.i<9){st.i++;return fpStay("#fp-t")}
  const v=fpSt(st);nbSet("place",{d:dayIndex(),s:Object.fromEntries(PLC.map((p,k)=>[p.id,v[k]]))});save();st.done=true;rerender();scrollTo(0,0);fpFocus("#fp-end")};
ACT.fpShowSet=b=>{const x=$(`[data-act="setShow"][data-v="${b.dataset.v}"]`);if(x)x.click();else{S.show=+b.dataset.v;save();rerender()}};
/* leaving it unfinished drops the ten; the way in from the title page */
{const _h=VIEWS.home;VIEWS.home=()=>_h().replace('<p class="bk-sh2" id="exl-who">',()=>`<p class="bk-ask"><button type="button" class="link" data-go="start">${fpLast()?"Find my place again":"Not sure where to start?"}</button></p><p class="bk-sh2" id="exl-who">`)}
