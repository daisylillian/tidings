/* ENGRAVINGS: the house art of Tidings. Every picture is a small engraved vignette after the icon sheets in Daisy's
   visual references (holly, candle, knocker, chain, bells, pudding, crutch, gravestone and the rest): one ink, cross-
   hatching for shade, carol red and gilt as the only colours, on cream stock. The stave covers and the masthead are
   white-line engravings: the same drawings reversed out of a night ground, with snow falling.
   Symbols (S) are drawn in a 64 by 64 box and reused at any size, so emblems, plates, covers and cameos are one family.
   Ink classes (coloured from the lighting's --lp-* tokens in src/styles/67-stamps.css):
   qk ink, qr red, qg gilt, qp paper (a knock-out), qh hatching, qgl a soft glow; strokes qs ink, qsr red, qsp paper.
   On a night plate (.st-night) ink and paper swap, so the same symbol prints white on black.
   Motion: .an-gl breathes, .an-snow falls, .an-sw sways; all stop under calm motion and reduced motion.
   Contract with the engine: ART.emblem, page, game, symbol, sbs, sbm, idea, plate (idea.*, ctx.*), cover (1 to 5,
   home), era, headpiece, person._ (the narrator's quill; the people are in 45-portraits.js), stage (the masthead), lamp,
   bell, seal, ribbon, calling, peek; ART.kit, the drawing tools below, for 47-scenes.js (sbhero, write, pcard);
   and CSS masks --sil-<person>, --art-thread, --art-tangle, --art-torn, --art-clip, --art-border, --art-tile. */
(()=>{
 if(typeof ART==="undefined")return;
 const NS='xmlns="http://www.w3.org/2000/svg"';
 /* every washed shape (qk) also carries its own modelling: a copy laid in engraver's hatching that fades in towards the
    shadow side, lower right, so a shape reads as turned in the light rather than flat. Shown on plates and covers only. */
 const M=(c,s)=>/^qk\b/.test(c)?s+s.replace(/class="[^"]*"/,'class="qm"'):s;
 const P=(c,d)=>M(c,`<path class="${c}" d="${d}"/>`);
 const C=(c,x,y,r)=>M(c,`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`);
 const E=(c,x,y,rx,ry,t)=>M(c,`<ellipse class="${c}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${t?` transform="${t}"`:""}/>`);
 const R=(c,x,y,w,h,r)=>M(c,`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:""}/>`);
 const L=(c,d,w)=>`<path class="${c}" d="${d}" style="stroke-width:${w||2}"/>`;
 const G=(t,b,c)=>`<g${t?` transform="${t}"`:""}${c?` class="${c}"`:""}>${b}</g>`;
 const at=(x,y,s,b,r)=>G(`translate(${x} ${y})${r?` rotate(${r})`:""} scale(${s}) translate(-32 -32)`,b);
 const f=n=>+n.toFixed(1);
 /* a seeded scatter, so the snow falls the same way every time */
 const rnd=seed=>()=>{seed=(seed*9301+49297)%233280;return seed/233280};
 /* a holly leaf from (x,y), length l, turned a degrees: five spines a side and a midrib */
 const leaf=(x,y,l,a,c)=>{const w=l*.3,pts=[];for(let i=0;i<=10;i++){const t=i/10,s=Math.sin(Math.PI*t)*w*(i%2?1:.62);pts.push([t*l,-s])}
  for(let i=10;i>=0;i--){const t=i/10,s=Math.sin(Math.PI*t)*w*(i%2?1:.62);pts.push([t*l,s])}
  const r=a*Math.PI/180,co=Math.cos(r),si=Math.sin(r);
  const d="M"+pts.map(([u,v])=>f(x+u*co-v*si)+" "+f(y+u*si+v*co)).join("L")+"Z";
  return P(c||"ql",d)+L("qsp",`M${f(x+l*.08*co)} ${f(y+l*.08*si)}L${f(x+l*.9*co)} ${f(y+l*.9*si)}`,Math.max(.6,l*.03))};
 const berries=(x,y,s)=>C("qr",x,y,3.2*s)+C("qr",x+5*s,y+2*s,3*s)+C("qr",x+1.6*s,y+5.6*s,2.9*s)+C("qp",x-1*s,y-1*s,.8*s);
 const SPRIG=leaf(0,0,26,-150)+leaf(0,0,26,-30)+leaf(0,0,22,-95)+berries(-2,-2,1),sprig=(x,y,s,a)=>G(`translate(${x} ${y}) rotate(${a||0}) scale(${s})`,SPRIG);
 const links=(x0,y0,x1,y1,n,c)=>{let o="";const dx=(x1-x0)/n,dy=(y1-y0)/n,a=Math.atan2(dy,dx)*180/Math.PI,len=Math.hypot(dx,dy);
  for(let i=0;i<n;i++){const cx=x0+dx*(i+.5),cy=y0+dy*(i+.5);o+=i%2?`<rect class="${c||"qs"}" x="${f(cx-len*.62)}" y="${f(cy-1.3)}" width="${f(len*1.24)}" height="2.6" rx="1.3" transform="rotate(${f(a)} ${f(cx)} ${f(cy)})" style="stroke-width:2.2"/>`
   :`<rect class="${c||"qs"}" x="${f(cx-len*.62)}" y="${f(cy-len*.34)}" width="${f(len*1.24)}" height="${f(len*.68)}" rx="${f(len*.34)}" transform="rotate(${f(a)} ${f(cx)} ${f(cy)})" style="stroke-width:2.6"/>`}return o};

 /* ================= THE SYMBOLS: 64 by 64, centred on 32, 32 ================= */
 const S={
  /* Marley's knocker: a brass face on its plate, the ring hanging below */
  /* the knocker: a lion's-head boss with a curled mane, and the ring hanging from its mouth (redrawn 8 Dec 2026) */
  knocker:()=>P("qk","M"+Array.from({length:97},(_,i)=>{const t=i/96*Math.PI*2,r=16+3*Math.abs(Math.sin(t*7));return f(32+r*Math.sin(t))+" "+f(24-r*Math.cos(t))}).join("L")+"Z").replace('class="qk"','class="qk qmane"')
   +L("qs",Array.from({length:14},(_,i)=>{const t=(i+.5)/14*Math.PI*2;return `M${f(32+13*Math.sin(t))} ${f(24-13*Math.cos(t))}Q${f(32+17*Math.sin(t+.12))} ${f(24-17*Math.cos(t+.12))} ${f(32+17*Math.sin(t+.3))} ${f(24-17*Math.cos(t+.3))}`}).join(""),.8)
   +P("qg","M32 10C40 10 45 16 45 24C45 32 39 37 32 37C25 37 19 32 19 24C19 16 24 10 32 10Z")+P("qh","M38 11C44 15 46 23 43 31C41 34 37 36 34 37C39 30 40 19 38 11Z")
   +L("qs","M23 18L30 20M41 18L34 20M32 21V29Q30 31 28 30M32 29Q34 31 36 30M27 34Q32 32.4 37 34M22 27Q23 31 26 33M42 27Q41 31 38 33",1)+E("qk",27,23,2.4,1.5)+E("qk",37,23,2.4,1.5)+C("qs",27,23,.5)+C("qs",37,23,.5)
   +`<circle class="qs" cx="32" cy="49" r="10" style="stroke-width:3.6"/>`+L("qsp","M25 50A7 7 0 0 0 30 57",1),
  /* a chamber candlestick */
  candle:()=>C("qgl an-gl",32,13,13)+P("qg","M32 3C35.6 8 36.6 11.4 36.6 13.8A4.6 4.6 0 0 1 27.4 13.8C27.4 11.4 28.4 8 32 3Z")+P("qr","M32 9C33.4 11.4 34 12.8 34 14A2 2 0 0 1 30 14C30 12.8 30.6 11.4 32 9Z")+R("qk",31.4,17,1.2,3)+R("qk",26,20,12,30,1)+P("qh","M33 21H37V49H33Z")+L("qsp","M28.6 23V45",1.2)+R("qk",23,48,18,4,1)+E("qk",32,54,22,5.2)+E("qp",32,53,15,2.2)+`<circle class="qs" cx="54" cy="50" r="4.4" style="stroke-width:2.4"/>`,
  /* the extinguisher cap */
  cap:()=>C("qgl an-gl",32,54,16)+P("qg","M20 50H44L52 60H12Z").replace('class="qg"','class="qg" opacity=".55"')+L("qs","M14 58L8 62M24 58L22 63M40 58L42 63M50 58L56 62",1)+P("qk","M32 6L45 50H19Z")+P("qh","M32 8L44 48H37Z")+L("qs","M24 36H40M26 28H38M22 44H42",1)+C("qk",32,5,2.6)+L("qs","M43 42C51 42 56 38 56 31",2)+C("qk",56,30,2.6)+R("qr",19,47,26,3),
  /* a sprig of holly */
  holly:()=>sprig(32,30,1),
  /* two bells and a bow */
  bells:()=>G("rotate(-16 22 30)",P("qk","M10 44C10 28 14 16 22 16S34 28 34 44Z")+R("qk",7,42,30,4,2)+C("qr",22,50,3.4)+P("qh","M24 18C30 22 32 32 32 42H26Z")+R("qk",20,10,4,6,1))+G("rotate(16 42 30)",P("qk","M30 44C30 28 34 16 42 16S54 28 54 44Z")+R("qk",27,42,30,4,2)+C("qr",42,50,3.4)+P("qh","M44 18C50 22 52 32 52 42H46Z")+R("qk",40,10,4,6,1))+P("qr","M32 10L24 4V14ZM32 10L40 4V14Z")+C("qr",32,10,2.6),
  /* the pudding with its sprig of holly */
  pudding:()=>E("qk",32,54,24,5)+E("qp",32,53,18,2.6)+P("qk","M10 50C10 34 20 24 32 24S54 34 54 50Z")+P("qh","M40 28C48 33 52 40 52 49H44Z")+P("qp","M14 37C18 29 25 25 32 25S46 29 50 37C47 40 45 36 43 40C41 43 39 38 36 41C34 43 32 38 29 41C26 44 24 38 21 41C18 43 17 37 14 37Z")+[[22,46],[30,44],[38,47],[46,44],[26,50]].map(([x,y])=>C("qp",x,y,1)).join("")+sprig(32,22,.5),
  /* a top hat */
  hat:()=>P("qk","M19 8H45L43 41H21Z")+P("qh","M37 9H44L42.4 40H36Z")+R("qg",20.6,32,22.8,5)+P("qk","M6 44C12 39 52 39 58 44C56 49 8 49 6 44Z"),
  /* the gruff old bell in its Gothic window */
  belfry:()=>P("qk","M11 60V28C11 14 24 7 32 4C40 7 53 14 53 28V60Z")+C("qr",32,51,4)+P("qg","M32 13C40 13 42 21 43 31C44 39 46 43 49 47H15C18 43 20 39 21 31C22 21 24 13 32 13Z")+C("qk",28,33,1.8)+C("qk",38,33,1.8)+L("qs","M27 40Q34 44 39 38"),
  /* a nightcap with its tassel */
  nightcap:()=>P("qk","M12 46C12 30 22 18 36 16C46 15 54 22 56 34C52 30 48 28 44 30C40 24 32 26 30 34C26 42 24 46 12 46Z")+P("qh","M30 34C32 26 40 24 44 30C40 32 36 36 34 44H28Z")+C("qr",56,36,4)+R("qk",10,44,36,7,3)+L("qsp","M12 47.5H44",1),
  /* Marley's chain: links, a padlock and a cash-box */
  chain:()=>links(6,12,40,34,5)+P("qk","M38 38H54V54H38Z")+`<path class="qs" d="M41 38V33A5 5 0 0 1 51 33V38" style="stroke-width:3"/>`+C("qp",46,45,2)+R("qp",45.2,45,1.6,5)+G("rotate(-8 18 50)",R("qk",6,42,22,14,1)+R("qg",6,46,22,2.4)+R("qp",15,49,4,3)),
  /* a key */
  key:()=>`<circle class="qs" cx="18" cy="32" r="9.5" style="stroke-width:5"/>`+R("qk",27,29.6,31,4.8,1)+R("qk",47,34,4.6,9)+R("qk",53,34,4.4,6.4)+C("qg",18,32,3),
  /* a purse and three sovereigns */
  purse:()=>P("qk","M24 18C16 24 10 34 11 44C12 54 22 58 32 58S52 54 53 44C54 34 48 24 40 18Z")+P("qh","M44 22C50 30 52 40 50 48C48 53 44 56 39 57C45 48 46 34 44 22Z")+L("qs","M28 22C25 32 24 44 26 54M36 22C38 32 39 44 37 55M32 23V56M24 24C20 32 18 40 19 48",.7)+P("qk","M22 9L26 13L29 8L32 13L35 8L38 13L42 9L41 19H23Z")+L("qs","M26 13V18M32 13V18M38 13V18",.6)+L("qsr","M21 19C27 23 37 23 43 19",2)+L("qsr","M43 19C47 22 48 27 46 31",1.4)+C("qr",46,32,2)+E("qg",13,59,7,2.2)+E("qg",13,56,7,2.2)+E("qg",13,53,7,2.2)+E("qg",54,58,6,2.2),
  /* the ledger: an open book, ruled in columns */
  ledger:()=>P("qk","M4 18Q18 12 31 18V56Q18 50 4 56Z")+P("qk","M60 18Q46 12 33 18V56Q46 50 60 56Z")+L("qsp","M8 26H28M8 32H28M8 38H28M8 44H28M36 26H56M36 32H56M36 38H56M36 44H56",1)+L("qsr","M22 17V51M50 17V51",1.2)+L("qsp","M24 29H27M24 35H27M52 29H55M52 41H55",1.4),
  /* a quill in its inkpot */
  quill:()=>P("qk","M14 46H38L40 58H12Z")+R("qk",18,40,16,6,1)+E("qg",26,40,8,2)+P("qk","M26 41L54 4C56 8 55 16 50 22C46 28 38 32 30 36Z")+L("qsp","M28 38L52 8M36 30L42 28M40 25L46 22M44 20L49 16",1.2),
  /* a pocket watch on its chain */
  watch:()=>C("qk",32,38,20)+C("qp",32,38,15.6)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return C("qk",f(32+12.4*Math.sin(a)),f(38-12.4*Math.cos(a)),i%3?.9:1.6)}).join("")+L("qs","M32 38V28",2.4)+L("qsr","M32 38L39 42",2)+C("qk",32,38,2)+R("qk",29,12,6,6,1.4)+`<circle class="qs" cx="32" cy="9" r="4" style="stroke-width:2.2"/>`+links(36,8,60,2,3),
  /* the church tower and its clock */
  tower:()=>P("qk","M22 62V22L32 4L42 22V62Z")+C("qp",32,30,6)+L("qs","M32 30V26M32 30L35 31",1.4)+R("qp",28.4,42,7.2,12,3.6)+P("qh","M34 22H42V62H34Z")+R("qk",18,20,28,3)+P("qp","M22 22L32 6L33 7.4L24 22Z"),
  /* the gravestone, with snow on its shoulders */
  grave:()=>P("qk qside","M48 22C48 14 46 9 42 7C48 8 52 14 52 22V58H48Z")+P("qh","M48 16H52V58H48Z")+P("qk","M16 58V22C16 12 23 6 32 6S48 12 48 22V58Z")+L("qs","M20 22C20 14 25 10 32 10S44 14 44 22",.5)+`<text x="32" y="30" text-anchor="middle" style="font:700 4.6px Georgia,serif;letter-spacing:.2px;fill:var(--st-ink,var(--lp-ink))">EBENEZER</text><text x="32" y="37" text-anchor="middle" style="font:700 4.6px Georgia,serif;letter-spacing:.2px;fill:var(--st-ink,var(--lp-ink))">SCROOGE</text>`+L("qs","M24 42H40M26 46H38",.5)+L("qs","M21 47L25 50L23 54",.6)+P("qk qgrass","M2 58Q32 54 62 58V63H2Z")+L("qs","M8 58C8 50 11 46 14 43M13 58C14 52 17 48 20 46M18 58C18 54 20 52 22 51M46 58C47 52 50 48 54 46M52 58C53 52 56 50 60 48",1)+leaf(56,47,9,-60),
  /* Tiny Tim's crutch */
  crutch:()=>G("rotate(14 32 32)",R("qk",22,4,20,5,2.4)+L("qs","M26 8L30 40M38 8L34 40",3)+R("qk",26.6,24,10.8,3)+R("qk",29.6,39,4.8,20,1)+R("qr",29,56,6,4,1))+sprig(48,52,.42,10),
  /* the Ghost of Christmas Yet to Come: a hooded shape and a pointing hand */
  phantom:()=>P("qk","M30 4C20 4 15 13 15 25C15 34 17 40 15 48C13 55 9 59 7 62H52C49 56 45 49 44 41C43 33 46 27 45 19C44 9 39 4 30 4Z")+P("qh","M38 6C44 12 46 22 44 30C42 38 44 48 50 62H42C40 52 38 40 40 28C41 20 40 12 38 6Z")+P("qk qvoid","M23 15C23 10 26 8 30 8C35 8 38 11 38 16C38 22 35 27 30 27C26 27 23 21 23 15Z")+L("qsp","M22 32C21 42 19 51 15 60M29 31C29 43 28 52 26 61M36 32C37 43 39 52 43 61",.7)+P("qk","M40 30L54 24L56 27L44 36Z")+L("qs","M55 25L62 21M55.6 26.2L62.6 25M55.4 27.2L60.6 29",1.1),
  /* the Ghost of Christmas Present's torch, in the shape of Plenty's horn */
  torch:()=>C("qgl an-gl",44,14,14)+P("qk","M10 58C8 44 18 30 34 24L42 32C30 36 20 46 18 58Z")+P("qh","M14 54C14 44 22 34 34 28L36 30C26 36 20 44 18 56Z")+E("qk",38,28,6,3,"rotate(-45 38 28)")+P("qg","M44 4C50 10 52 16 50 22C48 26 44 28 40 26C36 24 36 18 40 14C40 18 42 18 43 16C44 12 42 8 44 4Z")+P("qr","M44 12C47 16 47 20 45 23C43 24 41 23 41 21C41 19 43 17 44 12Z")+L("qs","M10 58L18 58",2),
  /* the Ghost of Christmas Past: a clear jet of light */
  flame:()=>C("qgl an-gl",32,30,24)+P("qg","M32 4C38 16 48 22 48 36C48 47 41 54 32 54S16 47 16 36C16 26 22 22 24 14C27 20 27 26 29 28C31 20 29 12 32 4Z")+P("qp","M32 26C35 31 39 35 39 41C39 46 36 49 32 49S25 46 25 41C25 36 28 34 29 30C30.6 33 30.6 35 31.4 36C33 33 31.4 29 32 26Z")+[[6,30,12,30],[52,30,58,30],[10,12,15,17],[54,12,49,17],[32,60,32,57]].map(([a,b,c,d])=>L("qs",`M${a} ${b}L${c} ${d}`,1.8)).join(""),
  /* Fezziwig's fiddle and bow */
  fiddle:()=>G("rotate(-30 32 32)",P("qk","M32 22C26 22 22 25 22 30C22 33 24 34 24 36C24 38 21 40 21 44C21 51 26 56 32 56S43 51 43 44C43 40 40 38 40 36C40 34 42 33 42 30C42 25 38 22 32 22Z")+P("qh","M36 23C40 25 42 28 41 32C40 35 40 37 41 40C43 46 41 52 36 55Z")+L("qsp","M28 38Q26 41 28 44M36 38Q38 41 36 44",1.4)+R("qk",30.6,6,2.8,17)+C("qk",32,5,3)+R("qk",28,46,8,3))+L("qs","M8 14L56 50",1.6)+L("qsr","M6 12L10 16",3),
  /* Belle's locket */
  locket:()=>links(32,2,32,20,3)+`<circle class="qs" cx="32" cy="23" r="3" style="stroke-width:1.8"/>`+E("qg",32,42,14,17)+E("qg",32,42,10.5,13.4)+P("qh","M40 29C45 33 47 40 45 48C44 53 41 56 37 58C42 50 43 38 40 29Z")+L("qs","M32 33C28 35 27 39 29 42C31 45 35 44 35 41C35 38 31 38 30 41M32 51C36 49 37 45 35 42",.8)+L("qsp","M22 36C23 32 26 29 29 28",1),
  /* Ignorance and Want: two children, close together */
  children:()=>P("qk qrobe","M0 2H64V10C56 16 46 12 38 16C28 21 16 14 8 18L0 20Z")+[6,14,22,30,38,46,54].map((x,i)=>C("qp",x,[16,15,17,15,14,14,12][i],2.2)).join("")+C("qk",22,22,6)+P("qh","M17 18C19 14 25 14 28 18C26 17 21 17 17 18Z")+L("qs","M20 21.5H21M23.5 21.5H24.5M21 26Q22.4 25 24 26",.8)+P("qk","M12 62L14 38C14 31 17 28 22 28C27 28 30 31 30 38L31 62L27 58L24 63L20 58L16 63Z")+L("qs","M18 34L17 50M26 34L27 50",.6)+C("qk",43,27,5.4)+P("qh","M38.6 25C40 21 46 21 48 24C45 23 42 23 38.6 25Z")+L("qs","M41 27H42M44.4 27H45.4M42 31Q43.2 30 44.6 31",.8)+P("qk","M34 62L35 42C35 36 38 33 43 33C48 33 51 36 51 42L52 62L48 59L45 63L41 59L37 63Z")+P("qh","M46 34C50 36 51 40 51 46L52 62L48 59Z")+L("qs","M33 46C30 44 30 40 33 39M53 46C56 44 56 40 53 39",1),
  /* the workhouse: a long block of barred windows and a bell-cote */
  workhouse:()=>P("qk","M4 58V24L32 12L60 24V58Z")+R("qk",29,4,6,10)+P("qk","M27 6L32 1L37 6Z")+[10,20,40,50].map(x=>[28,40].map(y=>R("qp",x-2.6,y,5.2,7)+L("qs",`M${x} ${y}V${y+7}`,.8)).join("")).join("")+P("qp","M26 58V44A6 6 0 0 1 38 44V58Z")+L("qs","M29 44V58M32 42V58M35 44V58",1)+P("qh","M44 22L60 24V58H44Z"),
  /* the scales */
  scales:()=>C("qk",32,9,3.6)+R("qk",30.4,11,3.2,40)+P("qk","M20 57H44L41 51H23Z")+G("rotate(-8 32 16)",R("qk",8,14.4,48,3.2,1.6)+L("qs","M11 17L5 37M11 17L17 37M53 17L47 37M53 17L59 37",1.2)+P("qg","M3 37H19A8 8 0 0 1 3 37Z")+P("qk","M45 37H61A8 8 0 0 1 45 37Z")),
  /* the prize turkey */
  turkey:()=>E("qk qplat",32,53,29,7)+E("qp",32,52,23,4.4)+P("qk","M11 47C11 33 21 25 33 25C46 25 54 33 54 45C54 49 50 51 46 51H16C13 51 11 49 11 47Z")+P("qh","M44 28C51 32 54 39 54 45C54 48 52 50 48 50C50 43 49 34 44 28Z")+L("qsp","M18 38C22 31 28 29 34 29M20 44C24 39 30 37 36 37",.9)+L("qs","M33 25C32 33 32 42 34 51",.6)+P("qk","M41 41C47 37 53 31 55 26L58 28C57 35 51 42 45 45Z")+P("qp","M55 24L59 21L61 25L58 28Z")+L("qs","M55 24L59 21L61 25L58 28Z",.6)+P("qk","M22 41C16 37 10 32 8 27L5 29C7 36 13 42 19 45Z")+P("qp","M8 25L4 22L3 26L5 29Z")+L("qs","M8 25L4 22L3 26L5 29Z",.6)+sprig(14,56,.34,-20),
  /* a lantern */
  lantern:()=>C("qgl an-gl",32,36,22)+`<circle class="qs" cx="32" cy="6" r="4" style="stroke-width:2.2"/>`+P("qk","M20 18H44L40 10H24Z")+R("qk",18,18,28,4)+R("qg",22,22,20,26)+L("qs","M22 22V48M32 22V48M42 22V48",2.4)+P("qr","M32 30C34 34 35 36 35 38A3 3 0 0 1 29 38C29 36 30 34 32 30Z")+R("qk",18,48,28,4)+P("qk","M22 52H42L38 58H26Z"),
  /* a holly wreath with a red bow */
  wreath:()=>Array.from({length:12},(_,i)=>{const a=i*30;const r=a*Math.PI/180;return leaf(f(32+18*Math.cos(r)),f(32+18*Math.sin(r)),14,a+100)}).join("")+[30,120,210,300].map(a=>{const r=a*Math.PI/180;return berries(f(30+20*Math.cos(r)),f(30+20*Math.sin(r)),.62)}).join("")+P("qr","M32 52L22 46L22 58ZM32 52L42 46L42 58Z")+C("qr",32,52,3)+P("qr","M30 54L26 64L30 62ZM34 54L38 64L34 62Z"),
  /* a sash window, lit, snow on the sill */
  window:()=>R("qk",8,4,48,54)+R("qh",50,4,6,54)+R("qg",13,9,38,42)+P("qgl","M13 9H51V51H13Z").replace('class="qgl"','class="qg" opacity=".0"')+L("qs","M32 9V51M13 23H51M13 37H51",2.4)+L("qs","M19.3 9V51M25.6 9V23M38.4 9V23M44.7 9V51",.0)+P("qr","M13 9H22C20 18 21 30 19 51H13Z")+P("qr","M51 9H42C44 18 43 30 45 51H51Z")+L("qs","M16 12C17 24 16 38 15.6 50M48 12C47 24 48 38 48.4 50",.6)+P("qk qplat","M4 52C14 48 50 48 60 52L60 58H4Z")+P("qk qplat","M10 9C16 12 22 11 28 9ZM54 9C48 12.6 40 12 36 9Z"),
  /* Bob's comforter */
  /* Bob's long white comforter, hung on a peg: two ends of different lengths, red bars, fringes (fifth pass: the old one read as trousers) */
  scarf:()=>G("translate(32 0) scale(1.3 1) translate(-32 0)",C("qk",32,7,2.6)+L("qs","M32 4V2",1.6)+P("qk","M26 10C22 24 21 40 20 54H30C30 40 31 26 32 13Z")+P("qh","M28.5 16C27 30 26.4 42 26 54H30C30 40 31 26 32 13Z")+P("qk","M38 10C42 22 44 34 46 46H36.4C35.6 34 34.4 24 32 13Z")+P("qh","M40 16C42 26 43.4 36 44.6 46H40.4C39.6 36 38.6 26 36.6 16Z")+P("qk","M25 11C27 5 37 5 39 11C36 9 28 9 25 11Z")+L("qsr","M21.6 44.5H30.2M21.3 48.5H30.1",2.2)+L("qsr","M35.8 36H43.8M36.1 40H44.6",2.2)+L("qs","M21 54V59.5M23.6 54V59.5M26.2 54V59.5M28.8 54V59.5M37 46V51.5M39.6 46V51.5M42.2 46V51.5M44.8 46V51.5",.9)),
  /* a house, snow on its roof: Fan's "home" */
  house:()=>P("qk","M8 27L32 12L56 27V58H8Z")+P("qh","M44 19.5L56 27V58H44Z")+L("qsp","M8 33H56M8 39H26M38 39H56M8 45H26M38 45H56M8 51H26M38 51H56",.45)+P("qk qplat","M3 28L32 9L61 28L58 30.6L32 13.6L6 30.6Z")+R("qk",41,5,7,13)+P("qk qplat","M40 4.6H49V7.6H40Z")+L("qs","M44.5 3C43 1 46 -0.6 44.4 -2.6",.9)+R("qg",12,33,10,12)+L("qs","M17 33V45M12 39H22",.9)+R("qg",42,33,10,12)+L("qs","M47 33V45M42 39H52",.9)+R("qk qplat",11,45,12,1.8)+R("qk qplat",41,45,12,1.8)+P("qg","M27 41A5 5 0 0 1 37 41Z")+L("qs","M29.5 39.6L32 36M34.5 39.6L32 36M32 36V41",.6)+P("qr","M27 58V42H37V58Z")+L("qs","M32 42V58M28.6 47H31M33 47H35.4",.6)+C("qg",35.6,51,.9)+R("qk qplat",24,58,16,2)+R("qk qplat",22,60,20,2),
  /* a gas lamp */
  lamp:()=>C("qgl an-gl",32,15,17)+R("qk",30.4,27,3.2,28)+L("qs","M29 34H35M29 44H35",.8)+P("qk","M24 60H40L38 55H26Z")+R("qk",27,53,10,3)+L("qs","M20 27C22 29 42 29 44 27",1.6)+L("qs","M23 28.4L20 31M41 28.4L44 31",1.4)+P("qk","M21 11H43L38 4H26Z")+C("qk",32,2.6,1.6)+P("qg","M23 11H41L37.5 25H26.5Z")+L("qs","M32 11V25M27.6 11L29 25M36.4 11L35 25",.9)+P("qg","M32 15.4C33.4 17.4 34 18.6 34 19.6A2 2 0 0 1 30 19.6C30 18.6 30.6 17.4 32 15.4Z")+R("qk",22,24.6,20,2.6),
  /* a Christmas tree with candles */
  tree:()=>P("qk","M32 5C30 11 26 15 20 19C23 19.5 25.5 19 28 17.5C26 23.5 20 28.5 13 32C17.5 32.5 22 31.5 25.5 29.5C22.5 36 15.5 41.5 8 45.5C16 46.5 24 44.5 28.5 42H35.5C40 44.5 48 46.5 56 45.5C48.5 41.5 41.5 36 38.5 29.5C42 31.5 46.5 32.5 51 32C44 28.5 38 23.5 36 17.5C38.5 19 41 19.5 44 19C38 15 34 11 32 5Z")+P("qh","M32 5C34 11 38 15 44 19C41 19.5 38.5 19 36 17.5C38 23.5 44 28.5 51 32C46.5 32.5 42 31.5 38.5 29.5C41.5 36 48.5 41.5 56 45.5C48 46.5 40 44.5 35.5 42H32Z")+L("qs","M20 19.5C24 21 28 20.5 30 19M13 32C19 34 25 33 28 31M8 45.5C16 48 24 47 29 44",.5)+R("qk",29,42,6,6)+P("qr","M21 48H43L40 60H24Z")+L("qs","M22.4 52H41.6M23.4 56H40.6",.6)+P("qg","M32 -1L33.6 3.2L38 3.4L34.6 6L35.8 10.2L32 7.8L28.2 10.2L29.4 6L26 3.4L30.4 3.2Z")+[[25,24],[39,26],[19,37],[45,39],[32,34]].map(([x,y])=>R("qk qplat",x-.9,y-4.5,1.8,4.5)+P("qg",`M${x} ${y-8.4}C${x+1} ${y-7} ${x+1.2} ${y-6.2} ${x+1.2} ${y-5.6}A1.2 1.2 0 0 1 ${x-1.2} ${y-5.6}C${x-1.2} ${y-6.2} ${x-1} ${y-7} ${x} ${y-8.4}Z`)).join("")+[[28,27],[40,33],[22,41],[36,40]].map(([x,y])=>C("qr",x,y,1.6)).join(""),
  /* a bowl of gruel and its spoon */
  bowl:()=>L("qs","M24 18C22 14 26 12 24 8M32 18C30 14 34 12 32 8M40 18C38 14 42 12 40 8",1.4)+E("qp",32,30,22,5)+P("qk","M10 30H54C54 44 44 52 32 52S10 44 10 30Z")+P("qh","M40 31H54C53 42 47 49 40 51Z")+E("qk",32,54,10,2.4)+L("qs","M46 24L58 14",2.6),
  /* a grate with one coal */
  coal:()=>P("qk qcoal","M18 30L22 22L27 26L31 19L36 24L41 20L45 26L48 30Z")+L("qsp","M24 25L26 24M33 22L34 21M41 24L43 23",.8)+P("qk","M12 54C10 44 12 34 18 28H46L57 18L60 21L54 32C56 40 56 48 52 54Z")+P("qh","M46 30L54 32C56 40 56 48 52 54H45C49 46 49 38 46 30Z")+L("qs","M12 41H55M13 48H54",.9)+[16,24,32,40,48].map(x=>C("qk",x,41,.9)).join("")+R("qk",14,54,38,4,1)+L("qs","M24 28C24 16 40 16 40 28",2.4),
  /* an oyster, shut */
  oyster:()=>P("qk","M6 42C10 52 22 58 34 57C46 56 56 50 58 40C50 44 40 46 30 46C20 46 12 45 6 42Z")+P("qh","M46 44C52 43 56 42 58 40C56 48 50 53 42 56Z")+L("qs","M14 48C22 52 30 54 40 53M22 54C30 56 38 56 46 54",.6)+E("qp",31,41,22,4)+C("qp",30,40,4.2)+`<circle class="qs" cx="30" cy="40" r="4.2" style="stroke-width:.9"/>`+L("qs","M28.4 38.6A2 2 0 0 1 30.6 37.8",.7)+P("qk","M8 38C10 26 20 12 36 8C46 6 54 10 57 18C58 26 56 32 52 36C44 34 34 34 24 35C16 36 11 37 8 38Z")+L("qs","M14 34C20 26 26 18 36 12M22 34C27 26 33 18 42 11M30 33C35 26 40 20 48 13M38 33C42 28 47 22 54 18M46 34C49 30 53 26 56 25",.7)+P("qh","M50 12C55 16 58 22 56 30C54 33 52 35 50 35C53 28 53 19 50 12Z"),
  /* a Christmas card, holly in the corner */
  card:()=>G("rotate(-6 32 32)",R("qr",10,8,44,50,1)+R("qp",13,11,38,44)+R("qs",16,14,32,38).replace("/>",` style="stroke-width:.8"/>`)+L("qs","M22 40H42M24 45H40",1.4)+C("qk",32,28,6)+P("qk","M26 28L32 20L38 28Z"))+sprig(16,14,.42,-20),
  /* a ghost: an outline that will not hold still, and a length of chain */
  ghost:()=>P("qk qghost","M32 6C25 6 21 11 21 18C21 24 24 28 26 30C20 33 16 40 16 50L14 62H50L48 50C48 40 44 33 38 30C40 28 43 24 43 18C43 11 39 6 32 6Z")+L("qs","M22 40L24 62M42 40L40 62M32 34V62",.5)+P("qk qband","M20 16C20 23 24 29 32 30C40 29 44 23 44 16L40 17C40 23 37 26 32 26C27 26 24 23 24 17Z")+P("qk qband","M29 6L32 1L35 6L32 8Z")+C("qk",28,19,1.4)+C("qk",36,19,1.4)+L("qs","M30 23Q32 24 34 23",.8)+links(8,44,56,49,9)+R("qk",4,46,11,8,1)+R("qg",4,49,11,1.6)+P("qk","M52 48H60V56H52Z")+`<path class="qs" d="M54 48V45A2 2 0 0 1 58 45V48" style="stroke-width:1.4"/>`,
  /* the ten-pound note, as a coin */
  coin:()=>E("qk",30,54,20,5)+R("qk",10,48,40,6)+E("qk",30,48,20,5)+R("qk",12,40,40,6)+E("qk",32,40,20,5)+R("qk",14,32,40,6)+E("qk",34,32,20,5)+E("qs",34,32,14,3).replace('class="qs"','class="qs" style="stroke-width:.6"')+L("qs","M28 31Q34 28 40 31M30 33.4Q34 35 38 33.4",.7)+L("qs","M10 50.6V52.6M14 51V53.6M18 51.4V54M22 51.6V54.4M12 42.6V44.6M16 43V45.6M20 43.4V46M24 43.6V46.4M14 34.6V36.6M18 35V37.6M22 35.4V38M26 35.6V38.4",.5)+E("qk",50,22,9,3)+R("qk",41,16,18,6)+E("qk",50,16,9,3),
  /* an open book with a ribbon */
  book:()=>P("qk","M5 17Q19 11 31 17V55Q19 49 5 55Z")+P("qk","M59 17Q45 11 33 17V55Q45 49 59 55Z")+L("qsp","M10 25Q18 21 26 24M10 32Q18 28 26 31M10 39Q18 35 26 38M38 24Q46 21 54 25M38 31Q46 28 54 32M38 38Q46 35 54 39",1.4)+P("qr","M43 13H48V33L45.5 30.5L43 33Z"),
  /* a stack of books */
  books:()=>R("qk",8,46,48,10,1.5)+R("qr",12,35,42,10,1.5)+G("rotate(-6 32 30)",R("qk",11,23,40,10,1.5))+L("qsp","M14 51H50",1.4)+L("qsp","M18 40H48",1.4)+R("qg",44,46,3,10),
  /* a journal with a clasp */
  journal:()=>R("qk",14,6,36,52,2)+P("qh","M42 6H50V58H42Z")+R("qp",20,14,18,12)+L("qs","M23 19H35M23 22H32",1)+R("qg",46,26,8,10,2)+R("qr",17,6,3,56),
  /* the blackboard on its easel */
  board:()=>`<path class="qs" d="M14 50L9 62M50 50L55 62" style="stroke-width:3.4"/>`+R("qk",6,8,52,42,2)+L("qsp","M13 18H35M13 26H43M13 34H29",2.2)+L("qsr","M38 32L42 37L50 26",2.4),
  /* a page blacked out to a few words */
  blackout:()=>R("qs",12,6,40,52,1.5).replace("/>",` style="stroke-width:2.4"/>`)+[[16,12,32],[16,20,24],[16,28,32],[16,44,28],[16,52,18]].map(([x,y,w])=>R("qk",x,y,w,5)).join("")+R("qr",16,36,12,5)+R("qk",30,36,18,5),
  /* an exam paper, a tick in red */
  paper:()=>R("qk",14,5,36,54,2)+[14,21,28,35].map(y=>R("qp",20,y,24,2.4)).join("")+R("qp",20,42,14,2.4)+L("qsr","M30 50L36 56L52 36",4.4),
  /* a sealed letter */
  envelope:()=>R("qk qplat",6,16,52,34,1.5)+P("qh","M46 18L57 18V49L46 40Z")+L("qs","M7 17L32 37L57 17",1.4)+L("qs","M7 49L26 33M57 49L38 33",1)+P("qr","M27 41L24.5 50L28.6 47.6L30 51L31.5 42Z")+P("qr","M"+Array.from({length:24},(_,i)=>{const t=i/24*Math.PI*2,r=i%2?6.2:7.2;return f(32+r*Math.sin(t))+" "+f(37-r*Math.cos(t))}).join("L")+"Z")+C("qp",32,37,3.2)+L("qsr","M30.4 37H33.6M32 35.4V38.6",1),
  /* a wall calendar */
  calendar:()=>R("qk",9,10,46,46,2)+R("qr",9,10,46,10,2)+C("qp",20,10,2.2)+C("qp",44,10,2.2)+[16,28,40].map(x=>[26,36,46].map(y=>R("qp",x,y,8,6)).join("")).join("")+`<rect class="qsr" x="26" y="34" width="12" height="10" rx="5" style="stroke-width:2.4"/>`,
  /* settings: three sliders */
  sliders:()=>[16,32,48].map((y,i)=>R("qk",8,y-1.6,48,3.2,1.6)+C(i===1?"qr":"qk",[22,42,30][i],y,6)).join(""),
  /* review: a card that comes back round */
  review:()=>G("rotate(-8 32 32)",R("qk",16,14,32,40,2)+R("qp",22,24,20,2.6)+R("qp",22,31,20,2.6)+R("qp",22,38,12,2.6))+L("qsr","M52 22A24 24 0 0 0 14 12",3)+P("qr","M10 6L18 6L14 15Z"),
  /* the stairs, a candle at the top */
  stairs:()=>P("qk","M6 58V48H18V38H30V28H42V18H58V58Z")+P("qh","M42 18H58V58H42Z")+R("qp",50,6,3,8)+P("qg","M51.5 0C53 2.4 53.6 3.6 53.6 4.4A2 2 0 0 1 49.4 4.4C49.4 3.6 50 2.4 51.5 0Z"),
  /* a reading glass */
  lens:()=>`<circle class="qs" cx="26" cy="26" r="15" style="stroke-width:6"/>`+P("qk","M36.5 40.5L40.5 36.5L56 52Q57 56 52 56Z")+L("qs","M17 22A10 10 0 0 1 24 15",2.4),
  /* a pair of round spectacles, a candle flame in one glass */
  specs:()=>C("qp",17,36,12)+C("qp",47,36,12)+`<circle class="qs" cx="17" cy="36" r="12" style="stroke-width:3.4"/><circle class="qs" cx="47" cy="36" r="12" style="stroke-width:3.4"/>`+L("qs","M28 33Q32 28 36 33",3)+L("qs","M6 32L2 22M58 32L62 22",2.6)+P("qg","M47 27C50 32 52 35 52 38A5 5 0 0 1 42 38C42 35 44 32 47 27Z")+L("qs","M10 34A8 8 0 0 1 15 29",1.6),
  /* a ball of thread, one end pulled straight */
  knot:()=>C("qr",27,30,19)+L("qsp","M10 24C20 14 36 14 44 24M9 32C18 20 38 20 45 33M12 41C20 30 36 30 43 41M18 14C14 26 16 40 24 48M32 12C40 22 40 38 32 48",1.6)+L("qsr","M38 45C44 52 50 46 46 42C42 38 38 46 46 52C50 55 56 55 62 55",2.6),
  /* a robin on a twig (fifth pass): the bird of the Victorian Christmas card */
  palette:()=>P("qg","M6 34C4 18 20 8 36 9C52 10 62 22 60 34C58 44 46 38 42 44C38 52 48 58 34 60C18 61 7 50 6 34Z")+C("qp",42,48,3)+C("qr",18,26,4.6)+C("qk",32,18,4.4)+C("qp",46,22,4.2)+C("qr",17,42,4)+C("qk",27,51,3.6),
  vane:()=>R("qk",30.6,34,2.8,24,1)+C("qg",32,60,3)+R("qg",10,38,42,3,1.5)+P("qg","M12 32L2 39.5L12 47Z")+P("qg","M50 33H61L56 39.5L61 46H50Z")+P("qk","M16 16C16 11 22 9 25 12C27 15 28 20 33 21C39 21 42 17 42 12C43 6 51 3 58 6C53 8 53 10 54 12C58 12 60 15 60 18C56 17 53 18 51 21C48 30 41 34 35 34V38H29V33C21 31 17 25 16 16Z")+P("qr","M17 10C15 6 18 4 20 6C21 3 24 4 24 7C26 6 28 8 26 11L22 9Z")+P("qg","M16 14L10 17L17 19Z")+C("qp",21,14,1.5),
  robin:()=>L("qs","M4 55C20 53 40 55 60 51",2.2)+L("qs","M48 53L54 47M52 50L58 49",1.2)+P("qk","M17 33L3 24L5 31L13 40Z")+E("qk",30,37,16,12)+C("qk",44,26,8.5)+P("qh","M18 40C24 47 36 49 44 44C38 50 26 50 18 40Z")+P("qr","M40 30C47 31 50 40 44 46C38 49 33 45 33 40C34 35 36 32 40 30Z")+P("qh","M19 32C25 27 33 29 36 37C30 42 22 40 19 32Z")+L("qs","M21 34C26 33 30 35 33 38M22 37C26 37 29 38 31 40",.8)+C("qp",46.6,24.2,1.7)+C("qk",47,24.2,.85)+P("qk","M52 25L58 26.4L52 28.4Z")+L("qs","M27 48L25 54M34 48L35 54",1.3),
  /* a character: a Victorian head in profile, in a top hat */
  bust:()=>E("qk qplat",32,56,22,10)+P("qk qplat","M22 44C22 38 26 35 32 35C38 35 42 38 42 44V50H22Z")+P("qk","M25 20H39C40.4 24 40.8 27.6 40 31C39 34 36 36.4 32 36.4C28 36.4 25 34 24 31C23.2 27.6 23.6 24 25 20Z").replace('class="qk"','class="qk qplat"')+P("qh","M35 21H39C40.4 24 40.8 27.6 40 31C39 34 37 35.6 35 36Z")+L("qs","M28.4 27.6H30.6M33.4 27.6H35.6M32 28.4L31 31.6H33M29.6 33.4Q32 34.6 34.4 33.4",.8)+P("qk","M24 4H40L39 18H25Z")+P("qk","M19 19C23 17 41 17 45 19V21.4H19Z")+R("qr",25,15,14,2.4)+P("qk qplat","M28 36.4L32 42L36 36.4L36 44L32 48L28 44Z")+P("qr","M30 37.6H34L32 41Z")+L("qs","M23 50L20 58M41 50L44 58",.6)
 };

 /* every symbol is wrapped in its own group, so the stylesheet can hand-colour it (the --wash of each, src/styles/67-stamps.css) */
 for(const k in S){const fn=S[k];S[k]=()=>`<g class="sy sy-${k}">${fn()}</g>`}

 /* ================= EMBLEMS: one symbol on no ground ================= */
 const emb=(b,cls)=>`<svg ${NS} class="st st-emb${cls?" "+cls:""}" viewBox="-2 -2 68 68" aria-hidden="true" focusable="false">${b}</svg>`;
 const EM={play:"book",read:"candle",act:"book",people:"hat",ideas:"holly",context:"workhouse",quotes:"quill",glossary:"books",games:"pudding",write:"quill",soon:"watch",planner:"calendar",
  exam:"paper",pastq:"envelope",decode:"key",models:"wreath",essays:"paper",organiser:"ledger",book:"journal",classroom:"board",teachers:"board",help:"lantern",edna:"hat",
  steps:"stairs",trace:"chain",chain:"chain",learn:"book",practise:"pudding",examroom:"paper",notebook:"journal",search:"lens",settings:"sliders",home:"knocker",review:"review",arcs:"candle",fireside:"candle"};
 ART.emblem={};for(const k in EM)ART.emblem[k]=emb(S[EM[k]](),"em-"+k);
 ART.page={};for(const k in EM)if(!/^(learn|practise|examroom|notebook|search|settings|home|teachers)$/.test(k))ART.page[k]=ART.emblem[k];
 ART.page.person=ART.emblem.people;ART.page.idea=ART.emblem.ideas;ART.page.act=ART.emblem.play;
 const GM={fit:"scarf",shut:"nightcap",strokes:"belfry",resolve:"calendar",review:"review",eight:"tree",elbow:"candle",desk:"book",painter:"palette",wind:"vane",dark:"lantern",eyes:"specs",untangle:"knot",who:"ghost",gap:"quill",tf:"scales",order:"watch",prompt:"book",blackout:"blackout",cards:"card",grade:"wreath",quiz:"bells",pick:"lens",link:"robin",ladder:"stairs",chain:"chain",thennow:"envelope",yesno:"bowl",buff:"scarf",how:"watch",alphabet:"book",forfeits:"hat",fifteen:"purse",carol:"bells",cake:"pudding",heart:"candle",class:"board"};
 ART.game={};for(const k in GM)ART.game[k]=emb(S[GM[k]](),"em-"+GM[k]);
 ART.symbol={};for(const k in S)ART.symbol[k]=emb(S[k]());
 /* Step by step: one emblem per step, one per moment on the spine */
 const SBS={story:"book",people:"hat",ideas:"holly",quotes:"quill",essay:"paper"};
 ART.sbs={};for(const k in SBS)ART.sbs[k]=emb(S[SBS[k]](),"em-"+SBS[k]);
 const SBM={office:"coal",collectors:"purse",marley:"knocker",school:"book",fezziwig:"fiddle",cratchits:"pudding",children:"children",death:"phantom",grave:"grave",morning:"bells"};
 ART.sbm={};for(const k in SBM)ART.sbm[k]=emb(S[SBM[k]](),"em-"+SBM[k]);
 /* the eight themes, small */
 const IDS={R:"chain",P:"workhouse",G:"purse",K:"turkey",I:"oyster",T:"bells",C:"wreath",F:"crutch"};
 ART.idea={};for(const k in IDS)ART.idea[k]=emb(S[IDS[k]](),"ic ic-idea ic-idea-"+k);

 /* ================= PLATES: cream stock, a ruled border with cut corners, an engraved vignette ================= */
 const rule=(w,h)=>{const c=10,o=5,i=9;return `<path class="qs st-rule" d="M${o+c} ${o}H${w-o-c}L${w-o} ${o+c}V${h-o-c}L${w-o-c} ${h-o}H${o+c}L${o} ${h-o-c}V${o+c}Z" style="stroke-width:1.4"/><rect class="qs st-rule" x="${i+4}" y="${i+4}" width="${w-2*i-8}" height="${h-2*i-8}" style="stroke-width:.5"/>`+[[o+c/2,o+c/2],[w-o-c/2,o+c/2],[o+c/2,h-o-c/2],[w-o-c/2,h-o-c/2]].map(([x,y])=>C("qr st-nick",x,y,1.6)).join("")};
 const plate=(w,h,body,o)=>{o=o||{};return `<svg ${NS} class="st st-plate${o.night?" st-night":""}${o.cls?" "+o.cls:""}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"${o.ratio?` preserveAspectRatio="${o.ratio}"`:""}><rect class="${o.night?"qn":"qp"} st-ground" width="${w}" height="${h}"/>${body}${o.norule?"":rule(w,h)}</svg>`};
 const glow=(x,y,r)=>C("qgl an-gl qglo",x,y,r);
 /* the ground: a hatched mound with snow along its top */
 const ground=(w,h,y)=>P("qhk",`M0 ${y+6}Q${w*.3} ${y-4} ${w*.55} ${y+2}T${w} ${y}V${h}H0Z`)+P("qp",`M0 ${y+6}Q${w*.3} ${y-4} ${w*.55} ${y+2}T${w} ${y}V${y+4}Q${w*.7} ${y+8} ${w*.5} ${y+6}T0 ${y+10}Z`);
 /* snow falling: dots in two layers, the near layer drifting */
 const snow=(w,h,n,seed)=>{const r=rnd(seed||7);let a="",b="";for(let i=0;i<n;i++){const x=f(r()*w),y=f(r()*h),s=f(.8+r()*1.8);if(i%3)a+=C("qsn",x,y,s);else b+=C("qsn",x,y,s)}
  return G("",a,"snow-a")+G("",G("",b,"an-snow")+G(`translate(0 ${-h})`,b,"an-snow"),"snow-b")};
 const sq=(sym,o)=>{o=o||{};return plate(200,200,(o.disc===false?"":glow(o.dx||100,o.dy||92,o.dr||62))+(o.under||"")+at(o.x||100,o.y||100,o.s||2.2,S[sym](),o.r)+(o.over||""),{cls:o.cls})};
 ART.plate={};
 /* the eight themes: one plate each */
 const IDEA={R:sq("chain",{s:2.3}),P:sq("workhouse",{s:2.2,y:96,over:L("qs","M46 166H154",1.2)+L("qs","M60 171H140",.6)}),G:sq("purse",{s:2.1,over:at(150,150,.8,S.key(),-30)}),
  K:sq("turkey",{s:2.2}),I:sq("oyster",{s:2.3}),T:sq("bells",{s:2.2,over:sprig(100,40,.9)}),C:sq("wreath",{s:2.4}),F:sq("crutch",{s:2.2,x:92,over:at(150,150,.8,S.pudding())})};
 for(const k in IDEA)ART.plate["idea."+k]=IDEA[k];
 /* the context tiles: one symbol, centred for the round crop */
 const CX={poorlaw:"workhouse",malthus:"scales",children:"children",ragged:"books",hungry:"bowl",work:"coal",childhood:"book",writer:"quill",festival:"tree",
  charity:"purse",novella:"ledger",ghost:"ghost",allegory:"lantern",publish:"card",piracy:"envelope"};
 for(const k in CX)ART.plate["ctx.c-"+k]=plate(200,200,at(100,100,2.1,S[CX[k]]()),{norule:true,cls:"st-ctx"});
 ART.plate.chain=sq("chain",{s:2.4});ART.plate.trace=sq("chain",{s:2.3});ART.plate.steps=sq("stairs",{s:2.2});

 /* ================= THE STAVES: white-line engravings on a night ground, 200 by 280 ================= */
 const leaf280=(b,seed)=>plate(200,280,snow(200,280,46,seed)+b,{night:true,cls:"st-act"});
 ART.cover={};
 /* I Marley's Ghost: the knocker on Scrooge's door, the chain below */
 ART.cover[1]=leaf280(P("qk","M40 30H160V256H40Z")+R("qp",40,30,120,226).replace('class="qp"','class="qs" style="stroke-width:1.2"')+glow(100,112,64)+at(100,112,2.5,S.knocker())+at(100,214,1.1,S.chain())+ground(200,280,248),1);
 /* II The First of the Three Spirits: the candle and the cap */
 ART.cover[2]=leaf280(glow(100,124,78)+at(82,134,2.6,S.candle())+at(148,70,1.2,S.cap(),-20)+ground(200,280,236),2);
 /* III The Second of the Three Spirits: the torch, the holly, the pudding */
 ART.cover[3]=leaf280(glow(100,120,84)+at(100,118,2.5,S.torch())+sprig(40,50,1.1,-20)+at(152,212,1.1,S.pudding())+ground(200,280,240),3);
 /* IV The Last of the Spirits: the hooded shape, pointing at the stone */
 ART.cover[4]=leaf280(at(76,130,2.6,S.phantom())+at(150,200,1.3,S.grave())+ground(200,280,236),4);
 /* V The End of It: the bells and the window flung open */
 ART.cover[5]=leaf280(glow(100,110,80)+at(100,92,2.2,S.bells())+at(100,196,1.5,S.window())+sprig(150,40,.9,30)+ground(200,280,244),5);
 /* the title page (redrawn 8 Dec 2026): Scrooge's door on Christmas Eve, engraved in line rather than flat colour.
    A night sky of ruled lines that thicken towards the top, as the old plates did; brick coursing; a door-case of
    fluted pilasters and a cornice with snow on it; the fanlight lit from within; a six-panel door with grain and
    bevelled panels; the knocker; the steps in snow; area railings; a gas lamp. Washes are light, the line does the work. */
 const hl=(x0,x1,y0,y1,gap,w0,w1,c)=>{let d="",n=Math.round((y1-y0)/gap),o="";for(let i=0;i<=n;i++){const y=f(y0+i*gap),w=f(w0+(w1-w0)*i/Math.max(1,n));o+=`<path class="${c||"qs"}" d="M${x0} ${y}H${x1}" style="stroke-width:${w}"/>`}return o};
 const vl=(x0,x1,y0,y1,gap,w,c)=>{let d="";for(let x=x0;x<=x1+.01;x+=gap)d+=`M${f(x)} ${y0}V${y1}`;return `<path class="${c||"qs"}" d="${d}" style="stroke-width:${w}"/>`};
 const W=(fill,d,extra)=>`<path d="${d}" style="fill:${fill};stroke:var(--st-ink,var(--lp-ink));stroke-width:1.1px;vector-effect:non-scaling-stroke;stroke-linejoin:round${extra||""}"/>`;
 const panelD=(x,y,w,h)=>{const i=6;return W("var(--td-door2)",`M${x} ${y}H${x+w}V${y+h}H${x}Z`)+W("var(--td-door)",`M${x+i} ${y+i}H${x+w-i}V${y+h-i}H${x+i}Z`)
  +`<path class="qs" d="M${x} ${y}L${x+i} ${y+i}M${x+w} ${y}L${x+w-i} ${y+i}M${x} ${y+h}L${x+i} ${y+h-i}M${x+w} ${y+h}L${x+w-i} ${y+h-i}" style="stroke-width:.7"/>`
  +`<path style="fill:url(#td-hn);opacity:.8" d="M${x+w} ${y}L${x+w-i} ${y+i}V${y+h-i}H${x+i}L${x} ${y+h}H${x+w}Z"/>`};
 const brick=()=>{let d="";for(let y=126,r=0;y<360;y+=7,r++){d+=`M0 ${y}H52M248 ${y}H300`;for(let x=(r%2?6:0);x<300;x+=16)if(x<52||x>248)d+=`M${x} ${y}V${y+7}`}return `<path class="qs" d="${d}" style="stroke-width:.4;opacity:.55"/>`};
 const brickOn=(x0,x1,y0,y1)=>{let d="";for(let y=y0,r=0;y<y1;y+=6,r++){d+=`M${x0} ${y}H${x1}`;for(let x=x0+(r%2?6:0);x<x1;x+=13)d+=`M${x} ${y}V${Math.min(y1,y+6)}`}return `<path class="qs" d="${d}" style="stroke-width:.35;opacity:.55"/>`};
 const snowCap=(x0,x1,y,h,seed)=>{const r=rnd(seed);let d=`M${x0} ${y}`;for(let x=x0;x<x1;x+=8)d+=`Q${f(x+4)} ${f(y-h-r()*h)} ${f(Math.min(x1,x+8))} ${y}`;return `<path d="${d}Z" style="fill:#fbf9f2;stroke:var(--st-ink,var(--lp-ink));stroke-width:.7px;vector-effect:non-scaling-stroke"/>`};
 ART.cover.home=plate(300,420,
  /* sky: ruled lines, heavy at the top, thinning to the roofline */
  hl(14,286,16,96,3.4,.95,.18)+hl(14,44,99,122,3.4,.2,.15)+hl(256,286,99,122,3.4,.2,.15)+`<circle cx="226" cy="46" r="13" style="fill:var(--lp-paper);stroke:var(--st-ink,var(--lp-ink));stroke-width:.6"/><circle cx="226" cy="46" r="22" style="fill:none;stroke:var(--lp-paper);stroke-width:7;opacity:.85"/>`+
  /* the house front: London stock brick, a pale grey-yellow wash, and its coursing (fifth pass: no pink) */
  W("color-mix(in srgb,var(--wa-stone) 42%,var(--lp-paper))","M0 122H300V360H0Z",";stroke:none")+brick()+
  /* the door-case: cornice, frieze, fluted pilasters */
  W("var(--wa-stone)","M44 96H256V104H248V114H52V104H44Z")+hl(52,248,106,112,2,.5,.5)+snowCap(42,258,96,4,3)+
  W("var(--wa-cream)","M58 114H82V360H58Z")+W("var(--wa-cream)","M218 114H242V360H218Z")+vl(63,77,124,352,4.6,.6)+vl(223,237,124,352,4.6,.6)+
  `<path class="qs" d="M56 124H84M56 352H84M216 124H244M216 352H244" style="stroke-width:1.4"/>`+
  /* the fanlight, lit from inside */
  W("color-mix(in srgb,var(--wa-brass) 75%,var(--lp-paper))","M86 186A64 64 0 0 1 214 186Z")+
  `<path class="qs" d="M150 186V122M150 186L105 141M150 186L195 141M150 186L91 162M150 186L209 162M110 186A40 40 0 0 1 190 186M130 186A20 20 0 0 1 170 186" style="stroke-width:1.1"/>`+
  W("var(--wa-cream)","M84 186H216V194H84Z")+
  /* the door: green paint over grained wood, six bevelled panels */
  W("var(--td-door)","M88 194H212V360H88Z")+vl(90,210,196,358,2.6,.32)+
  panelD(98,204,46,38)+panelD(156,204,46,38)+panelD(98,256,46,48)+panelD(156,256,46,48)+panelD(98,314,46,38)+panelD(156,314,46,38)+
  `<path style="fill:url(#td-hn);opacity:.7" d="M200 194H212V360H200Z"/>`+
  /* the knocker: a face in a boss, a ring hanging below */
  `<g class="knock">`+C("qgl an-gl",150,248,24)+
  W("color-mix(in srgb,var(--wa-brass) 80%,var(--lp-ink))","M"+Array.from({length:97},(_,i)=>{const t=i/96*Math.PI*2,r=15.5+2.6*Math.abs(Math.sin(t*7));return f(150+r*Math.sin(t))+" "+f(246-r*Math.cos(t))}).join("L")+"Z")+
  `<path class="qs" d="${Array.from({length:14},(_,i)=>{const t=(i+.5)/14*Math.PI*2;return `M${f(150+13.5*Math.sin(t))} ${f(246-13.5*Math.cos(t))}Q${f(150+17*Math.sin(t+.12))} ${f(246-17*Math.cos(t+.12))} ${f(150+16.5*Math.sin(t+.3))} ${f(246-16.5*Math.cos(t+.3))}`}).join("")}" style="stroke-width:.6"/>`+
W("var(--wa-brass)","M150 233C158 233 163 239 163 246C163 254 157 259 150 259C143 259 137 254 137 246C137 239 142 233 150 233Z")+
  `<path style="fill:url(#td-hm)" d="M156 234C162 238 164 246 161 253C159 256 155 258 152 259C157 252 158 242 156 234Z"/>`+
  `<path class="qs" d="M142 241Q146 238 149 241M151 241Q154 238 158 241M144 244.5H147.5M152.5 244.5H156M150 242V250Q148 252 146 251M150 250Q152 252 154 251M145 254Q150 257 155 254" style="stroke-width:.9"/>`+
  `<path d="M150 268m-9 0a9 11 0 1 0 18 0a9 11 0 1 0-18 0" style="fill:none;stroke:var(--st-ink,var(--lp-ink));stroke-width:3.4"/><path d="M143 271A8 10 0 0 0 147 283" style="fill:none;stroke:var(--wa-brass);stroke-width:1.1"/></g>`+
C("qg",200,300,3.2)+W("var(--wa-brass)","M146 330H154V336H146Z")+
  /* the steps, and the snow on them */
  W("var(--wa-stone)","M78 360H222V372H78Z")+hl(80,220,364,370,2,.4,.4)+snowCap(76,224,360,3,5)+
  W("var(--wa-stone)","M62 372H238V386H62Z")+hl(64,236,376,384,2,.4,.4)+snowCap(60,240,372,3,9)+
  W("#fbf9f2","M0 386H300V420H0Z")+`<path class="qs" d="M0 390Q80 386 150 391T300 389" style="stroke-width:.6;opacity:.6"/>`+
  /* the area railings, left */
  `<path class="qs" d="M8 312H52M8 378H52${[10,17,24,31,38,45].map(x=>`M${x} 304V384`).join("")}" style="stroke-width:1.6"/>`+[10,17,24,31,38,45].map(x=>`<path class="qk" style="fill:var(--lp-ink)" d="M${x} 296L${x+2.2} 304H${x-2.2}Z"/>`).join("")+
  /* the gas lamp, right, on its post */
  `<path class="qs" d="M270 386V196M264 386H276M262 214H278" style="stroke-width:3"/>`+
  W("color-mix(in srgb,var(--wa-brass) 80%,var(--lp-paper))","M258 150H282L278 192H262Z")+`<path class="qs" d="M270 150V192M260 171H280" style="stroke-width:.8"/>`+
  W("var(--wa-iron)","M254 150L270 136L286 150Z")+W("var(--wa-iron)","M260 192H280V198H260Z")+C("qk",270,133,3)+
  /* falling snow over everything */
  snow(300,420,64,11),{cls:"st-cover st-title"});
 /* I Marley's Ghost, redrawn in the same line as the title page: the door, grained and panelled, the knocker lit, the chain below */
 ART.cover[1]=leaf280(`<g class="st-title">`+W("var(--td-door)","M44 26H156V254H44Z")+vl(46,154,28,252,2.6,.3)+panelD(54,36,40,52)+panelD(106,36,40,52)+panelD(54,176,40,66)+panelD(106,176,40,66)
  +`<path style="fill:url(#td-hn);opacity:.7" d="M146 26H156V254H146Z"/>`+`</g>`+glow(100,124,60)+at(100,122,2.2,S.knocker())+at(100,214,1,S.chain())+ground(200,280,250),1);
 /* Staves II to V (9 Dec 2026): scenes in the same engraved line as the title page and Stave I, in place of the floating
    emblems on a dusk sky. Paper ground, ruled skies and walls, light washes. */
 const scene=(b)=>plate(200,280,b,{cls:"st-act st-title st-scene"});
 const boards=(y0,y1)=>hl(14,186,y0,y1,6,.35,.35);
 const bareTree=(x,y,s)=>`<path class="qs" d="M${x} ${y}V${y-60*s}M${x} ${y-30*s}L${x-22*s} ${y-52*s}M${x} ${y-40*s}L${x+20*s} ${y-62*s}M${x-11*s} ${y-41*s}L${x-20*s} ${y-44*s}M${x+10*s} ${y-51*s}L${x+18*s} ${y-50*s}M${x} ${y-60*s}L${x-8*s} ${y-74*s}M${x} ${y-60*s}L${x+6*s} ${y-72*s}" style="stroke-width:${2.2*s}"/>`;
 /* II The First of the Three Spirits: the bed-curtains drawn aside, light flooding in, the candle on its stand */
 ART.cover[2]=scene(W("color-mix(in srgb,var(--wa-stone) 50%,var(--lp-paper))","M10 10H190V262H10Z",";stroke:none")+boards(14,258)+vl(14,186,14,258,30,.5)
  +C("qgl an-gl qglo",112,108,70)+`<path class="qs" d="${Array.from({length:13},(_,i)=>{const a=-Math.PI*.9+i*Math.PI*.8/12;return `M${f(112+30*Math.cos(a))} ${f(108+30*Math.sin(a)+20)}L${f(112+78*Math.cos(a))} ${f(108+78*Math.sin(a)+20)}`}).join("")}" style="stroke-width:.6;stroke:var(--wa-brass)"/>`
  +W("var(--wa-red)","M14 12H66C60 60 58 120 70 226H14Z")+vl(20,60,14,224,6,.45)+`<path style="fill:url(#td-hn);opacity:.6" d="M14 12H32V226H14Z"/>`
  +W("var(--wa-red)","M186 12H158C164 60 160 120 150 226H186Z")+vl(160,184,14,224,6,.45)+L("qs","M10 12H190",4)+`<path class="qs" d="M66 12Q70 40 64 60M158 12Q154 40 160 60" style="stroke-width:1.2"/>`
  +`<path class="qs" d="M64 60Q60 62 58 66M160 60Q164 62 166 66" style="stroke-width:2;stroke:var(--wa-brass)"/>`
  +at(112,118,1.5,S.flame())+W("var(--wa-wood)","M10 214H190V268H10Z")+hl(12,188,218,266,4,.35,.35)
  +at(150,190,.9,S.candle())+at(52,232,.6,S.cap(),-70)+L("qs","M10 268H190",1.4),2);
 /* III The Second of the Three Spirits: the room hung with holly, the feast heaped on the floor, the torch held high */
 ART.cover[3]=scene(W("color-mix(in srgb,var(--wa-green) 30%,var(--lp-paper))","M10 10H190V218H10Z",";stroke:none")+vl(14,186,14,216,8,.35)
  +`<path class="qs" d="M10 40Q55 62 100 40T190 40" style="stroke-width:1.2"/>`+[30,60,100,140,170].map((x,i)=>sprig(x,i%2?50:44,.42,i*30)).join("")
  +C("qgl an-gl qglo",100,96,52)+at(100,100,1.4,S.torch())
  +W("var(--wa-wood)","M10 218H190V268H10Z")+hl(12,188,222,266,4,.35,.35)
  +at(54,206,1.15,S.turkey())+at(144,204,1,S.pudding())+at(100,222,.75,S.bowl())+sprig(20,226,.5,-30)+sprig(180,226,.5,30)+L("qs","M10 268H190",1.4),3);
 /* IV The Last of the Spirits: a churchyard walled in by houses, a bare tree, the hooded Phantom pointing at one stone */
 ART.cover[4]=scene(hl(14,186,16,120,3.2,1,.2)+W("color-mix(in srgb,var(--wa-brick) 30%,var(--lp-paper))","M10 96H54V140H10ZM146 88H190V140H146Z")+brickOn(10,54,100,140)+brickOn(146,190,92,140)+`<path class="qs" d="M10 96L32 80L54 96M146 88L168 72L190 88" style="stroke-width:1.4"/>`
  +W("var(--wa-stone)","M10 140H190V154H10Z")+hl(12,188,143,152,3,.35,.35)+snowCap(10,190,140,2,4)
  +bareTree(36,226,1.3)
  +W("color-mix(in srgb,var(--wa-green) 55%,var(--lp-paper))","M10 214Q100 204 190 214V268H10Z")+L("qs","M14 232C30 228 60 230 80 234M110 244C130 240 160 240 186 244M20 256C50 252 90 254 120 258",.5)
  +at(150,222,1.15,S.grave())+at(64,186,1.6,S.phantom())+W("var(--wa-stone)","M98 238V222C98 216 102 213 107 213S116 216 116 222V238Z")+W("var(--wa-stone)","M176 250V238C176 234 179 232 182 232S188 234 188 238V250Z")+L("qs","M10 268H190",1.4),4);
 /* V The End of It: the casement flung open on Christmas morning: a bright sky, roofs in snow, a church spire and its bells */
 ART.cover[5]=scene(hl(30,170,22,150,4.2,.3,.12)+C("qgl an-gl qglo",134,56,38)+`<circle cx="134" cy="56" r="14" style="fill:color-mix(in srgb,var(--wa-brass) 45%,var(--lp-paper));stroke:var(--st-ink,var(--lp-ink));stroke-width:.8"/>`
  +at(100,120,1.7,S.tower())+at(100,70,.55,S.bells())
  +W("color-mix(in srgb,var(--wa-brick) 40%,var(--lp-paper))","M30 214V168L52 150L74 168V214Z")+W("color-mix(in srgb,var(--wa-brick) 40%,var(--lp-paper))","M126 214V160L148 142L170 160V214Z")+brickOn(30,74,170,214)+brickOn(126,170,162,214)
  +snowCap(28,76,168,2,5)+snowCap(124,172,160,2,6)+W("color-mix(in srgb,var(--wa-stone) 60%,var(--lp-paper))","M74 214V180H126V214Z")+hl(76,124,184,212,4,.3,.3)
  +`<path d="M10 10H190V268H10ZM30 22H170V214H30Z" style="fill:var(--wa-wood);fill-rule:evenodd;stroke:var(--st-ink,var(--lp-ink));stroke-width:1.1px;vector-effect:non-scaling-stroke"/>`+vl(12,28,12,266,3,.3)+vl(172,188,12,266,3,.3)+hl(30,170,12,20,2.6,.3,.3)
  +W("color-mix(in srgb,var(--wa-sky) 35%,transparent)","M30 22L12 34V206L30 214Z")+L("qs","M21 28V210M12 120L30 118",1.2)
  +W("color-mix(in srgb,var(--wa-sky) 35%,transparent)","M170 22L188 34V206L170 214Z")+L("qs","M179 28V210M170 118L188 120",1.2)
  +W("var(--wa-cream)","M22 214H178V226H22Z")+snowCap(22,178,214,2.6,8)+sprig(52,212,.55,-20)+sprig(150,212,.5,20)+hl(12,188,232,266,6,.35,.35)+L("qs","M10 268H190",1.4),5);

 /* ================= THE ERAS on Context, 300 by 190 ================= */
 const era=b=>plate(300,190,b,{cls:"st-era"});
 ART.era={1843:era(glow(150,90,70)+at(150,92,2.4,S.workhouse())+at(250,132,.9,S.children())+ground(300,190,150)),
  dickens:era(glow(120,92,62)+at(120,96,2.2,S.quill())+at(216,100,1.6,S.book())),
  christmas:era(glow(150,92,70)+at(110,98,2.1,S.tree())+at(206,110,1.4,S.pudding())+sprig(250,40,.9)),
  form:era(glow(150,96,70)+at(120,96,2.1,S.ledger())+at(214,96,1.6,S.ghost())),
  after:era(glow(150,96,70)+at(150,92,2.2,S.bells())+ground(300,190,152))};

 /* ================= SMALL PIECES ================= */
 /* the catalogue's headpiece: a double rule, holly at the ends, the bells at its heart */
 ART.headpiece=`<svg ${NS} class="st headpiece" viewBox="0 0 600 64" aria-hidden="true" focusable="false">`+R("qk",60,30,200,1.4)+R("qk",60,34,200,.6)+R("qk",340,30,200,1.4)+R("qk",340,34,200,.6)+
  sprig(48,32,.62,-90)+sprig(552,32,.62,90)+at(300,32,.72,S.bells())+`</svg>`;
 /* the candle on the title-page desk (tap it to dim the light) */
 ART.lamp=`<svg ${NS} class="st st-emb desk-candle" viewBox="-2 -2 68 68" aria-hidden="true" focusable="false">${S.candle()}</svg>`;
 /* the bell in the masthead */
 ART.bell='<svg viewBox="0 0 24 24" class="ic ic-bell" aria-hidden="true" focusable="false"><path d="M11 1.4h2v2.4h-2z" fill="currentColor"/><g class="bell-b"><path d="M12 3.6c-4.2 0-6 3.6-6.2 8.2L4 17.4h16l-1.8-5.6C18 7.2 16.2 3.6 12 3.6z" fill="currentColor"/><path d="M3 17.2h18v2H3z" fill="currentColor"/><circle cx="12" cy="21.2" r="1.8" fill="currentColor"/></g></svg>';
 /* a wax seal, for each seal earned */
 ART.seal=`<svg ${NS} class="st st-emb seal-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path class="qr" d="M32 4C38 4 40 8 45 9S55 12 56 18S60 26 60 32S56 40 55 46S50 54 45 55S38 60 32 60S24 56 19 55S10 52 9 46S4 38 4 32S8 24 9 18S14 10 19 9S26 4 32 4Z"/><circle class="qsp" cx="32" cy="32" r="18" style="stroke-width:1.4;opacity:.6"/>${at(32,32,.5,leaf(0,0,26,-150,"qp")+leaf(0,0,26,-30,"qp")+leaf(0,0,22,-95,"qp"))}</svg>`;
 /* the ribbon marker */
 ART.ribbon=`<svg ${NS} viewBox="0 0 24 40" class="ribbon-svg" aria-hidden="true" focusable="false"><path d="M4 0H20V38L12 31L4 38Z" fill="currentColor"/><path d="M7 0V30" stroke="#fff" stroke-opacity=".25" stroke-width="1"/></svg>`;
 /* a secret's card: a Christmas card */
 ART.calling=emb(S.card(),"ec-card");
 /* Topper, playing blind man's buff: a toy-theatre figure, face on, blindfolded, feeling about in front of him */
 {const I="var(--st-ink,#222b25)",sk="#f0d2b4",w=(c,d,k)=>`<path d="${d}" style="fill:${c};stroke:${I};stroke-width:${k||1.6};stroke-linejoin:round"/>`,l=(d,k,c)=>`<path d="${d}" style="fill:none;stroke:${c||I};stroke-width:${k||1.4};stroke-linecap:round;stroke-linejoin:round"/>`;
 ART.peek=`<svg ${NS} viewBox="0 0 96 78" class="art-peek" aria-hidden="true" focusable="false">`
  +w("#4a5a4f","M22 80C22 62 32 55 41 53H55C64 55 74 62 74 80Z")+w("#f6f1e2","M41 53L48 66L55 53Z")+w("#bb4540","M40 56L48 60L56 56V64L48 61L40 64Z",1.2)
  +`<g class="tp-arm tp-l">${l("M29 66L15 56L11 46",8.6)}${l("M29 66L15 56L11 46",5.6,"#4a5a4f")}${w(sk,"M7 45C4 40 5 36 7 36.6L9 40L9.4 34C10 32 12 32 12 34.4L12.6 39.6L15 36C16.6 34.8 18 36 17 38.4L15.6 44.6C14.6 48 9 48.4 7 45Z",1.2)}</g>`
  +`<g class="tp-arm tp-r">${l("M67 66L81 56L85 46",8.6)}${l("M67 66L81 56L85 46",5.6,"#4a5a4f")}${w(sk,"M89 45C92 40 91 36 89 36.6L87 40L86.6 34C86 32 84 32 84 34.4L83.4 39.6L81 36C79.4 34.8 78 36 79 38.4L80.4 44.6C81.4 48 87 48.4 89 45Z",1.2)}</g>`
  +`<g class="tp-head">${w(sk,"M34 28C34 42 39 53 48 53S62 42 62 28C62 18 34 18 34 28Z")}${w("#6f4a33","M33 32C28 18 36 9 48 9S68 18 63 32C61 26 58 22 54 21C46 23 38 22 36 24C34 27 34 29 33 32Z")}<circle cx="39.6" cy="42.6" r="3.2" style="fill:#dc7a62;opacity:.6"/><circle cx="56.4" cy="42.6" r="3.2" style="fill:#dc7a62;opacity:.6"/>`
  +w("#bb4540","M33 29Q48 25 63 29V37Q48 34 33 37Z")+w("#bb4540","M62 31L72 26L70 32L75 36L63 35Z",1.3)+[[39,32],[45,30.6],[51,30.6],[57,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" style="fill:#f6f1e2"/>`).join("")
  +l("M48 37.6V41.4H46",1.2)+w("#6b2320","M42 45Q48 47.4 54 45Q53 50.4 48 50.4T42 45Z",1)+`</g></svg>`}

 /* ================= THE CHARACTERS: an engraved emblem in a gilt oval, 120 by 150 ================= */
 /* the characters themselves are drawn in 45-portraits.js; these two have no face to draw */
 const PSYM={narrator:["quill","a quill and ink"],_:["bust","a Victorian head in a top hat"]};
 const mount=(id,label,body)=>`<svg ${NS} viewBox="0 0 120 150" class="sil sil-${id} st" role="img" aria-label="${label}"><ellipse class="m-fr" cx="60" cy="75" rx="57.6" ry="72.6"/><ellipse class="m-bg" cx="60" cy="75" rx="53.6" ry="68.6"/><ellipse class="m-ln" cx="60" cy="75" rx="55.4" ry="70.4"/><g class="cut cprop">${at(60,76,1.34,body)}</g></svg>`;
 for(const k in PSYM)ART.person[k]=mount(k,"{{name}}: "+PSYM[k][1],S[PSYM[k][0]]());

 /* ================= THE MASTHEAD: a City street on Christmas Eve, 1200 by 170 ================= */
 const roofs=(x0,x1,base,seed,cls)=>{const r=rnd(seed);let d=`M${x0} 170V${base}`,x=x0,caps="";while(x<x1){const w=40+r()*50,h=base-(10+r()*40);d+=`H${f(x)}V${f(h)}`;
   if(r()>.35){const cx=x+8+r()*(w-24);d+=`H${f(cx)}V${f(h-14-r()*10)}H${f(cx+10)}V${f(h)}`;caps+=`M${f(cx-1)} ${f(h-16)}h12v3h-12z`}
   caps+=`M${f(x)} ${f(h)}h${f(w)}v2.4q-${f(w/2)} 2 -${f(w)} 0z`;x+=w;d+=`H${f(Math.min(x,x1))}`}return P(cls,d+`V170Z`)+P("sv-snow",caps)};
 const wins=(xs,ys,cls)=>xs.map(x=>ys.map(y=>R(cls,x,y,9,13)).join("")).join("");
 const fig=(x,y,s,d)=>G(`translate(${x} ${y}) scale(${s})`,P("sv-near",d));
 /* Scrooge, walking home: hat, muffler, a stick */
 const walker="M-4 -60H5L4.4 -50H-3.4ZM-7 -50H8V-48H-7ZM-3 -48H4L5 -43L3 -42V-39C8 -37 9 -32 9 -26L8 -8L6 0H2L1 -12L-1 -12L-3 0H-7L-6 -10L-8 -26C-8 -33 -7 -37 -2 -39V-42L-4 -43ZM9 -30L16 0H14.6L7.6 -28Z";
 ART.stage=`<svg ${NS} class="st stage-svg" viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">`+
  `<rect class="sv-sky" width="1200" height="170"/>`+C("sv-moon",1080,40,20)+C("sv-sky",1088,34,17)+
  roofs(0,1200,110,3,"sv-far")+
  /* the church tower, the clock, the gruff old bell */
  P("sv-near","M300 170V40L328 4L356 40V170Z")+R("sv-near",292,40,72,6)+C("sv-face",328,66,11)+L("sv-hand","M328 66V58M328 66L333 68",1.6)+R("sv-snow",292,38,72,3)+P("sv-snow","M300 40L328 6L330 8L304 40Z")+R("sv-win",320,96,16,22,8)+
  /* Scrooge and Marley's: the counting-house, its sign, its one dim window, its door and knocker */
  P("sv-near","M420 170V70L540 52L660 70V170Z")+R("sv-snow",418,68,244,3)+R("sv-near",440,84,200,20)+`<text class="sv-sign" x="540" y="98.6" text-anchor="middle">SCROOGE AND MARLEY</text>`+
  R("sv-dim",446,116,52,34)+L("sv-bar","M472 116V150M446 133H498",2)+fig(472,150,.42,"M-6 0V-20C-6 -26 -2 -30 4 -30S12 -26 12 -20V0ZM-2 -32a5 5 0 1 0 .01 0Z")+
  R("sv-dark",520,112,34,58)+C("sv-gold",537,138,3)+R("sv-win",582,116,52,34)+L("sv-bar","M608 116V150M582 133H634",2)+
  /* the lamp in the street */
  C("sv-glow an-gl",712,96,46)+R("sv-near",709,100,6,70)+P("sv-near","M698 82H726L722 76H702Z")+P("sv-win","M701 82H723L719 98H705Z")+R("sv-near",698,98,28,3)+
  fig(756,166,1.2,walker)+
  /* the houses where Christmas is kept: warm windows, a wreath on the door */
  P("sv-near","M800 170V84L860 60L920 84V170ZM920 170V96L980 74L1040 96V170Z")+R("sv-snow",796,82,128,3)+R("sv-snow",918,94,126,3)+
  wins([814,840,880,900],[98,128],"sv-win")+wins([934,960,1000,1020],[110],"sv-win")+R("sv-dark",964,134,24,36)+`<circle class="sv-holly" cx="976" cy="146" r="7" style="stroke-width:3.4"/>`+C("sv-red",976,153,2)+
  wins([150,190],[124],"sv-win")+wins([1120],[120],"sv-win")+
  /* the street under snow, and the snow still coming */
  P("sv-snow","M0 160Q300 154 600 160T1200 158V170H0Z")+snow(1200,170,110,5)+`</svg>`;

 /* ================= CSS MASKS ================= */
 try{
  const mono=s=>s.replace(/class="(qp|qgl[^"]*|qsp)"[^>]*\/>/g,"").replace(/class="(qs|qsr)"/g,'fill="none" stroke="#000"').replace(/class="[^"]*"/g,"");
  const url=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const box=b=>`<svg ${NS} viewBox="-2 -2 68 68">${mono(b)}</svg>`;
  let css="";
  for(const k in PSYM)if(k!=="_")css+=`--sil-${k}:${url(box(S[PSYM[k][0]]()))};`;
  /* a chain running down the page, link by link; tangled where the book doubles back */
  css+=`--art-thread:${url(`<svg ${NS} viewBox="0 0 24 96">`+[0,1,2,3].map(i=>`<rect x="${i%2?10.4:6}" y="${i*24+2}" width="${i%2?3.2:12}" height="22" rx="${i%2?1.6:6}" fill="none" stroke="#000" stroke-width="2.6"/>`).join("")+`</svg>`)};`;
  css+=`--art-tangle:${url(`<svg ${NS} viewBox="0 0 24 96">`+[0,1,2,3].map(i=>`<rect x="6" y="${i*24+2}" width="12" height="22" rx="6" transform="rotate(${[20,-30,40,-15][i]} 12 ${i*24+13})" fill="none" stroke="#000" stroke-width="2.6"/>`).join("")+`</svg>`)};`;
  css+=`--art-torn:${url(`<svg ${NS} viewBox="0 0 240 14" preserveAspectRatio="none"><path d="M0 14V6l6-2 5 3 7-4 6 2 4-3 8 4 5-2 6 3 7-4 5 2 6-1 5 3 8-4 4 2 7-2 5 4 6-3 7 2 4-2 6 3 8-3 5 1 6-2 5 4 7-3 6 2 5-3 7 4 4-2 8 2 5-3 6 3 5-1 7 3 6-4 5 2 7-1 6 3 5-2V14z"/></svg>`)};`;
  css+=`--art-clip:${url(`<svg ${NS} viewBox="0 0 24 64"><path d="M8 50V12a5 5 0 0 1 10 0v40a7 7 0 0 1-14 0V18" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round"/></svg>`)};`;
  css+=`--art-border:${url(box(sprig(16,32,.5,-90)+sprig(48,32,.5,90)))};`;
  css+=`--art-tile:${url(box(S.holly()))};`;
  document.documentElement.setAttribute("style",(document.documentElement.getAttribute("style")||"")+css);
 }catch(e){}
 /* the hatching, once */
 /* the engraver's tools, for the pictures drawn in other files (47-scenes.js) */
 ART.kit={NS,P,C,E,R,L,G,at,f,rnd,S,leaf,berries,sprig,links,emb,rule,plate,glow,ground,snow,hl,vl,W,brickOn,snowCap,bareTree};
 try{if(!document.getElementById("st-defs")){const d=document.createElement("div");
  d.innerHTML=`<svg ${NS} id="st-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<pattern id="td-h" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect class="td-h0" width="3" height="3"/><path class="td-h1" d="M0 .6H3" stroke-width=".9"/></pattern>
<linearGradient id="td-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--wa-sky)"/><stop offset="1" stop-color="var(--wa-sky2)"/></linearGradient>
<pattern id="td-hm" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><path class="td-hn1" d="M0 .5H2.4" stroke-width=".55"/></pattern>
<linearGradient id="td-sg" x1="0" y1="0" x2="1" y2=".7"><stop offset=".38" stop-color="#000"/><stop offset=".62" stop-color="#555"/><stop offset="1" stop-color="#fff"/></linearGradient>
<mask id="td-side" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#td-sg)"/></mask>
<filter id="td-rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".18" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale=".7" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="td-ink" x="-2%" y="-10%" width="104%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1" xChannelSelector="R" yChannelSelector="G"/></filter>
<pattern id="td-hn" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect class="td-hn0" width="3" height="3"/><path class="td-hn1" d="M0 .6H3" stroke-width=".9"/></pattern>
</defs></svg>`;document.body.appendChild(d.firstChild)}}catch(e){}
})();
