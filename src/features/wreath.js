/* ================= THE WREATH OF THEMES, AND THE SMALL PARTS =================
   Themes: eight ornaments on a wreath. Tap any two and a ribbon joins them, with one way they meet and the lines that carry both. Each new pair
   adds a berry (U.notes.wreath.<pair>); a sentence of the pupil's own is kept in U.notes.wreath_say.<pair>.
   Characters: the people who are there for a page or two, and what the novella would lose without them. Content: src/content/links.js. */
const TLK=typeof THEME_LINKS!=="undefined"?THEME_LINKS:{},SMP=typeof SMALL_PARTS!=="undefined"?SMALL_PARTS:[];
const WT_ORD="RPGKITCF",WT_SHORT={R:"Duty",P:"Poverty",G:"Greed",K:"Kindness",I:"Loneliness",T:"Change",C:"Christmas",F:"Family"};
const wtPair=(a,b)=>WT_ORD.indexOf(a)<WT_ORD.indexOf(b)?a+b:b+a,wtSeen=()=>{const o=nb("wreath");return isObj(o)?o:{}};
const wtTitle=k=>`${WT_SHORT[k[0]]} and ${k[1]==="C"?"Christmas":WT_SHORT[k[1]].toLowerCase()}`;
function themeWreath(){
  const K=Object.keys(TLK);if(!K.length||!ART.themeRing||(S.first&&!frAllRead()))return "";
  const st=V.wt||(V.wt={a:"P",b:"G",held:false,fresh:""}),k=wtPair(st.a,st.b),x=TLK[k],seen=wtSeen(),n=K.filter(y=>seen[y]).length;
  const both=QB.filter(q=>q.id!==x[0]&&[...k].every(t=>arr(q.themes).includes(t))).map(q=>q.id).slice(0,4);
  const orn=[...WT_ORD].map((t,i)=>{const r=(i*45-90)*Math.PI/180,on=t===st.a||t===st.b;return `<button type="button" class="wt-o${on?" on":""}" id="wt-${t}" data-act="wtTap" data-k="${t}" aria-pressed="${on}" style="left:${(50+37.6*Math.cos(r)).toFixed(2)}%;top:${(50+37.6*Math.sin(r)).toFixed(2)}%"><span class="wt-d" aria-hidden="true">${artOf("idea",t)}</span><span class="wt-n">${WT_SHORT[t]}</span></button>`}).join("");
  const say=`<p class="wt-say">${rich(x[1])}</p>`;
  return `<div class="wt"><div class="wt-w" role="group" aria-label="Choose two themes">${ART.themeRing({seen:K.map(y=>y===st.fresh?2:seen[y]?1:0),a:WT_ORD.indexOf(st.a),b:WT_ORD.indexOf(st.b),still:!st.fresh&&!st.moved})}${orn}</div>
   <div class="wt-t" role="status"><p class="note">Tap a theme to tie it to the last one you chose. ${n?`${n} of ${K.length} pairs found: a berry for each.`:`There are ${K.length} pairs, and a berry for each.`}</p>
   <h4 class="wt-h">${esc(wtTitle(k))}</h4>
   ${st.held?`<p>How are they joined? Say it in a sentence before you look.</p>${hold(`<span class="wt-say">${rich(x[1],{plain:true})}</span>`)}`:say}
   <p class="wt-q">${qchip(x[0])}<span class="note">${esc(whoName(QUOTE(x[0]).who,QUOTE(x[0])))}, ${esc(actLabel(QUOTE(x[0]).act))}</span></p>
   ${both.length?`<div data-d="2"><p class="lab">${both.length===1?"Another line that carries both":"More lines that carry both"}</p><div class="chips">${both.map(qchip).join("")}</div></div>`:""}
   <div data-d="2">${ta("notes.wreath_say."+k,"In A Christmas Carol, … and … meet when …",2,"Now open a paragraph with both of them")}</div>
   <p class="row"><button type="button" class="btn" data-act="wtNew">${n>=K.length?"Any pair":"A pair I have not found"}</button>${goBtn("idea."+st.b,"More on "+(IDEA(st.b)||{}).name.toLowerCase().replace("christmas","Christmas"),"sm")}</p></div></div>`}
const wtShow=(id)=>{const k=wtPair(V.wt.a,V.wt.b),was=wtSeen()[k];V.wt.fresh=was?"":k;V.wt.moved=true;V.wt.held=true;if(!was){nbSet("wreath."+k,1);bump("wreath");saveSoon()}const y=scrollY;rerender();scrollTo(0,y);V.wt.fresh="";V.wt.moved=false;const e=document.getElementById(id);if(e)e.focus({preventScroll:true})};
ACT.wtTap=b=>{const t=b.dataset.k,W=V.wt||(V.wt={a:"P",b:"G"});if(t===W.b||t===W.a){[W.a,W.b]=[t===W.b?W.a:W.b,t];rerender();const e=document.getElementById("wt-"+t);if(e)e.focus({preventScroll:true});return}W.a=W.b;W.b=t;wtShow("wt-"+t)};
ACT.wtNew=()=>{const s=wtSeen(),cur=wtPair(V.wt.a,V.wt.b),l=Object.keys(TLK).filter(k=>!s[k]&&k!==cur),p=shuffle(l.length?l:Object.keys(TLK).filter(k=>k!==cur))[0];[V.wt.a,V.wt.b]=[p[0],p[1]];wtShow("wt-"+p[1])};

/* ---------- small parts ---------- */
const smOk=x=>frAllowed(x.m[0]);
function smallParts(){const L=SMP.filter(smOk);if(!L.length)return "";const x=L.find(y=>y.id===V.smp)||L[0],i=L.indexOf(x);
  return `<p class="note">Most essays leave these people out. One of them, used well, can make a point that nobody else in the room has made.</p>
  <div class="smp-r" role="group" aria-label="Choose a person">${L.map(y=>`<button type="button" class="smp-b" id="smp-${y.id}" data-act="smGo" data-k="${y.id}" aria-pressed="${y===x}"><span aria-hidden="true">${faceArt(y.id)}</span><b>${esc(y.name)}</b></button>`).join("")}</div>
  <div class="smp">${gtSlide(x.m,true,esc(lpAt(x.m)),true)}<div role="status"><h4 class="wt-h">${esc(x.name)}</h4><p class="note">${esc(x.who)}</p><p>${rich(x.job)}</p><blockquote class="smp-q">“${esc(x.q)}”</blockquote>
   <p><b>Take ${x.id==="caroline"?"them":"this person"} out. What does the novella lose?</b></p>${hold(rich(x.out,{plain:true}))}
   <p class="smp-u" data-d="2"><b>In an essay.</b> ${rich(x.use)}</p>
   <p class="row"><button type="button" class="btn" data-act="smGo" data-k="${L[(i+1)%L.length].id}">Next person</button>${goBtn("read."+x.m.replace(".",".p"),"Read this moment","sm")}</p></div></div>`}
ACT.smGo=b=>{V.smp=b.dataset.k;const y=scrollY;rerender();scrollTo(0,y);const e=document.getElementById("smp-"+V.smp);if(e)e.focus({preventScroll:true})};
