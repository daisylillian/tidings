/* ================= THROUGH THE YEAR =================
   A small charm hangs from the foot of the masthead on certain days, with one thing to tap. Advent (1 to 24 December):
   a garland of holly with 24 candles, one more lit each day; the newest opens that day's door, a line from the bank in story
   order (Who said it?), so the whole book is told by Christmas Eve. Then every candle stays lit until Twelfth Night, and a
   Christmas cracker opens Christmas (New Year on 31 Dec and 1 Jan). Other days (YEAR_DAYS, src/content/year.js) hang
   their own charm. Nothing appears on arrival. Found days and doors are kept in notes.yr (nb/nbSet), already saved. */
const YR_ORDER=["halloween","advent","christmas","newyear","twelfth","birthday","valentine"];
function yrToday(){const t=new Date(),m=t.getMonth()+1,d=t.getDate(),n=m*100+d;
 if(m===12&&d<=24)return {k:"advent",door:d};
 if(n===1231||n===101)return {k:"newyear"};
 if(n===105||n===106)return {k:"twelfth"};
 if(n>=1225||n<=104)return {k:"christmas"};
 if(n>=1024&&n<=1031)return {k:"halloween"};
 if(n===207)return {k:"birthday"};
 if(n>=208&&n<=214)return {k:"valentine"};
 return null}
const YD=typeof YEAR_DAYS!=="undefined"&&isObj(YEAR_DAYS)?YEAR_DAYS:{};
function yrGot(){const a=nb("yr");return new Set(Array.isArray(a)?a.filter(x=>typeof x==="string"):[])}
function yrKeep(id){const f=yrGot();if(f.has(id))return false;f.add(id);nbSet("yr",[...f]);save();return true}
const yrDoors=f=>[...f].filter(x=>/^a\d+$/.test(x)).length;
const yrDays=f=>YR_ORDER.filter(k=>k==="advent"?yrDoors(f)>0:f.has(k)).length;
/* the 24 doors: evenly through the bank, which runs in story order */
const yrDoorQ=n=>QB.length?QB[Math.round((n-1)*(QB.length-1)/23)]:null;

/* ---------- the charms: printer’s ink, carol red, holly green and gilt ---------- */
const YR_ART={
 ghost:'<svg viewBox="0 0 30 36"><path class="yr-ink" d="M15 2C8 2 4 7 4 14V33L8 30L11.5 33L15 30L18.5 33L22 30L26 33V14C26 7 22 2 15 2Z"/><circle class="yr-hole" cx="11" cy="14" r="2"/><circle class="yr-hole" cx="19" cy="14" r="2"/></svg>',
 cracker:'<svg viewBox="0 0 44 20"><path class="yr-red" d="M12 4H32V16H12Z"/><path class="yr-ink" d="M12 4L4 1V19L12 16ZM32 4L40 1V19L32 16Z"/><path class="yr-gold" d="M19 4H25V16H19Z"/></svg>',
 clock:'<svg viewBox="0 0 34 34"><circle class="yr-ink" cx="17" cy="17" r="15"/><circle class="yr-face" cx="17" cy="17" r="12"/><path class="yr-hand" d="M17 17V7M17 17V8.5"/><circle class="yr-ink" cx="17" cy="17" r="1.6"/></svg>',
 cake:'<svg viewBox="0 0 44 26"><path class="yr-ink" d="M3 24L7 9L40 13V24Z"/><path class="yr-gold" d="M5.500 15L39 18V20.500L4.700 18Z"/><path class="yr-face" d="M7 9C16 3 32 4 40 13L38 15.500L34 13.500L30 16L25 12.500L20 14.500L15 11.500L10 13Z"/><circle class="yr-red" cx="24" cy="6" r="3"/></svg>',
 candles:'<svg viewBox="0 0 40 34"><path class="yr-red" d="M4 18H36V32H4Z"/><path class="yr-gold" d="M4 18H36V22Q32 26 28 22Q24 26 20 22Q16 26 12 22Q8 26 4 22Z"/><path class="yr-ink" d="M10 18V10H13V18ZM18.500 18V8H21.500V18ZM27 18V10H30V18Z"/><path class="yr-gold" d="M11.500 2Q15 7 11.500 9.500Q8 7 11.500 2ZM20 0Q23.500 5 20 7.500Q16.500 5 20 0ZM28.500 2Q32 7 28.500 9.500Q25 7 28.500 2Z"/></svg>',
 idol:'<svg viewBox="0 0 30 36"><path class="yr-gold" d="M3 27A12 4 0 0 0 27 27V31A12 4 0 0 1 3 31Z"/><path class="yr-gold" d="M3 20A12 4 0 0 0 27 20V24A12 4 0 0 1 3 24Z"/><ellipse class="yr-gold" cx="15" cy="13" rx="12" ry="4"/><path class="yr-gold" d="M3 13A12 4 0 0 0 27 13V17A12 4 0 0 1 3 17Z"/></svg>'};
const YR_HOLLY='<svg viewBox="0 0 30 22"><path class="yr-leaf" d="M15 11C12 6 7 4 2 5C4 7 3 9 5 10C3 12 4 14 6 14C9 15 13 13 15 11ZM15 11C18 6 23 4 28 5C26 7 27 9 25 10C27 12 26 14 24 14C21 15 17 13 15 11Z"/><circle class="yr-berry" cx="13" cy="13" r="2.3"/><circle class="yr-berry" cx="17" cy="13" r="2.3"/><circle class="yr-berry" cx="15" cy="16.5" r="2.3"/></svg>';
const YR_BOW='<svg viewBox="0 0 28 26"><path class="yr-red" d="M14 9C10 3 3 2 3 7C3 12 10 12 14 9ZM14 9C18 3 25 2 25 7C25 12 18 12 14 9Z"/><path class="yr-red" d="M13 10L8 24L11 22L13 25ZM15 10L20 24L17 22L15 25Z"/><circle class="yr-gold" cx="14" cy="9.5" r="2.4"/></svg>';
const YR_MIST='<svg viewBox="0 0 32 30"><path d="M16 0V9" stroke="var(--string)" stroke-width="1.2"/><path class="yr-leaf" d="M16 9C11 9 5 12 3 18C8 18 13 15 16 9ZM16 9C21 9 27 12 29 18C24 18 19 15 16 9ZM16 9C14 14 13 20 15 27C18 21 18 14 16 9Z"/><circle class="yr-berry" cx="13" cy="12" r="2.2"/><circle class="yr-berry" cx="19" cy="12" r="2.2"/><circle class="yr-berry" cx="16" cy="14.5" r="2.2"/></svg>';
/* each bulb's place in the twinkle: scattered so neighbours never glow in step */
const YR_J=[3,19,7,17,11,20,9,2,21,14,1,12,6,16,10,5,23,15,4,22,13,0,8,18];
function yrTrim(){const old=document.getElementById("yr");if(old)old.remove();const T=yrToday();R.classList.remove("yr-on");R.classList.toggle("yr-xmas",!!T&&["advent","christmas","newyear","twelfth"].includes(T.k));if(!T)return;const host=$("#mast");if(!host)return;let h="";
 if(["advent","christmas","newyear","twelfth"].includes(T.k)){const lit=T.k==="advent"?T.door:24;let w="M0 3";for(let i=0;i<24;i++)w+="Q"+(i*100+50)+" 22 "+(i*100+100)+" 3";
  h='<svg class="yr-wire" viewBox="0 0 2400 24" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="'+w+'" vector-effect="non-scaling-stroke"/></svg>';
  for(let i=1;i<=24;i++){const x=(7+(i-.5)*(86/24)).toFixed(2),st='left:'+x+'%;--i:'+i+';--j:'+YR_J[i-1],cls="yr-b"+(i<=lit?" lit":"")+(i%2||(T.k==="advent"&&i===lit)?"":" ev");
   h+=(T.k==="advent"&&i===lit)?'<button type="button" class="'+cls+' today" data-act="yrDoor" data-n="'+i+'" style="'+st+'" aria-label="A candle for '+i+' December. Open today’s door"><i></i></button>':'<span class="'+cls+'" style="'+st+'" aria-hidden="true"><i></i></span>'}
  /* an 1843 parlour: sprigs of holly tied along the garland, a red bow between */
  for(const k of [3,6,9,12,15,18,21]){h+='<span class="yr-orn'+(k%6?' yr-holly':' yr-bow')+'" style="left:'+(7+k*(86/24)).toFixed(2)+'%" aria-hidden="true">'+(k%6?YR_HOLLY:YR_BOW)+'</span>'}
  h+='<span class="yr-mist" aria-hidden="true">'+YR_MIST+'</span>';
  h+=T.k==="advent"?'<span class="yr-end" aria-hidden="true">'+YR_ART.cracker+'</span>':'<button type="button" class="yr-end yr-tap" data-act="yrDay" data-k="'+T.k+'" aria-label="'+(T.k==="twelfth"?"A slice of Twelfth-cake. Take it":"A Christmas cracker. Pull it")+'">'+(T.k==="twelfth"?YR_ART.cake:YR_ART.cracker)+'</button>'}
 else{const D=YD[T.k];if(!D||!QUOTE(D.qid))return;h='<button type="button" class="yr-hang yr-'+esc(D.charm)+'" data-act="yrDay" data-k="'+T.k+'" aria-label="'+esc(D.name)+': something hanging from the masthead"><i class="yr-str" aria-hidden="true"></i>'+(YR_ART[D.charm]||"")+'</button>'}
 const d=document.createElement("div");d.id="yr";d.className="yr yr-"+T.k;d.innerHTML=h;host.appendChild(d);R.classList.add("yr-on")}

/* ---------- the card: Topper's card, with its own words ---------- */
/* laid out as in Hereafter and Commonplace (Daisy, 9 Dec 2026): a framed card at the foot of the page on the left, a small
   label line, a heading, the line, then what to do with it and the buttons */
function yrCard(art,top,body,title){const c=$("#eggcard");if(!c)return;
 c.innerHTML=`<span class="ec-art yr-art" aria-hidden="true">${art}</span><div class="ec-body yr-ec"><p class="ec-top">${top}</p>${title?`<h3 class="ec-h">${esc(title)}</h3>`:""}${body}</div><button type="button" class="x ec-x" data-act="closeE" aria-label="Put the card away">×</button>`;
 c.hidden=false;c.classList.remove("in");void c.offsetWidth;c.classList.add("in");clearTimeout(EGGT);
 const go=()=>{EGGT=setTimeout(()=>{c.classList.remove("in");setTimeout(()=>{if(!c.classList.contains("in"))c.hidden=true},500)},16000)};go();
 c.onmouseenter=()=>clearTimeout(EGGT);c.onmouseleave=go;c.onfocusin=()=>clearTimeout(EGGT)}
function yrRing(b){if(b&&b.closest(".yr")&&!$("html").hasAttribute("data-calm")){b.classList.remove("rung");void b.offsetWidth;b.classList.add("rung")}}
const yrLook=q=>`<button type="button" class="btn sm" data-act="explode" data-q="${q.id}">Explode</button>`;
ACT.yrDay=b=>{const k=b.dataset.k,D=YD[k],q=D&&QUOTE(D.qid);if(!q)return;yrRing(b);const isNew=yrKeep(k);
 const body=frAllowed(q.act)?`<p class="ec-t yr-q">“${esc(q.text)}”</p><p class="yr-who">${esc(whoName(q.who,q))} · ${esc(actLabel(q.act))}</p><p class="ec-t">${rich(D.note)}</p>`:`<p class="ec-t">A line from ${esc(actLabel(q.act))}, under wraps while First reading is on.</p>`;
 yrCard(YR_ART[D.charm]||"",`${esc(D.name)} · ${isNew?yrDays(yrGot())+" of "+YR_ORDER.length+" days found":"found before"}`,`${body}<p class="ec-row">${frAllowed(q.act)?yrLook(q):""}<button type="button" class="btn sm" data-go="edna">Through the year</button></p>`,D.title)};
ACT.yrDoor=b=>{const T=yrToday(),max=T&&T.k==="advent"?T.door:24;const n=Math.max(1,Math.min(+b.dataset.n||1,max));const q=yrDoorQ(n);if(!q)return;yrRing(b);yrKeep("a"+n);
 const nav=(n>1?`<button type="button" class="btn sm" data-act="yrDoor" data-n="${n-1}">← Door ${n-1}</button>`:"")+(n<max?`<button type="button" class="btn sm" data-act="yrDoor" data-n="${n+1}">Door ${n+1} →</button>`:"");
 const close=`<button type="button" class="btn sm" data-act="closeE">Close</button>`;
 const body=frAllowed(q.act)?`<blockquote class="ec-q yr-q">${q.sd?"<i>"+esc(q.text)+"</i>":"“"+esc(q.text)+"”"}</blockquote><details class="yr-which"><summary>Name ${q.sd?"the moment":"the speaker"}, then check</summary><p class="yr-who">${esc(whoName(q.who,q))} · ${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</p></details><p class="ec-t">Then say what one word in it does.</p><p class="ec-row">${yrLook(q)}${nav}${close}</p>`:`<p class="ec-t">A line from ${esc(actLabel(q.act))}, under wraps while First reading is on.</p><p class="ec-row">${nav}${close}</p>`;
 yrCard(YR_ART.cracker,`Advent · door ${n} of 24`,body,q.sd?"Where is it?":"Who said it?")};

/* ---------- Through the year, on Topper's list (a plain section, not a panel: a third panel would fold the list) ---------- */
{const _e=VIEWS.edna;VIEWS.edna=(a,b)=>{const f=yrGot(),n=yrDoors(f);
 const row=(ok,t,r,c)=>`<li class="yr-li${ok?" got":""}"><span class="yr-li-a" aria-hidden="true">${YR_ART[c]||""}</span><p class="yr-li-t">${ok?"✓ "+t:t}</p><p class="note">${r}</p></li>`;
 return _e(a,b)+`<section class="yr-sec"><h3 class="ph3">Through the year</h3><p class="note">On certain days something hangs from the top of the page. Come back then and tap it. ${yrDays(f)} of ${YR_ORDER.length} days found.</p><ul class="yr-ul">`+
  YR_ORDER.map(k=>k==="advent"?row(n>0,"Advent: "+n+" of 24 doors opened","1 to 24 December: a candle for each day, and a line to place","candles"):YD[k]?row(f.has(k),esc(YD[k].name)+(f.has(k)?": "+esc(YD[k].title):""),f.has(k)?"Found":"Come back "+esc(YD[k].when),YD[k].charm):"").join("")+`</ul></section>`}}
yrTrim();
