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
   home), era, headpiece, sbhero, person (cameos), stage (the masthead), lamp, bell, seal, ribbon, calling, peek;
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
 const sprig=(x,y,s,a)=>G(`translate(${x} ${y}) rotate(${a||0}) scale(${s})`,leaf(0,0,26,-150)+leaf(0,0,26,-30)+leaf(0,0,22,-95)+berries(-2,-2,1));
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
  cap:()=>P("qk","M32 4L46 50H18Z")+C("qk",32,4,3)+P("qh","M32 8L44 48H36Z")+R("qr",22,38,20,4)+E("qk",32,51,16,3.6)+L("qsp","M28 14L22 44",1.2),
  /* a sprig of holly */
  holly:()=>sprig(32,30,1),
  /* two bells and a bow */
  bells:()=>G("rotate(-16 22 30)",P("qk","M10 44C10 28 14 16 22 16S34 28 34 44Z")+R("qk",7,42,30,4,2)+C("qr",22,50,3.4)+P("qh","M24 18C30 22 32 32 32 42H26Z")+R("qk",20,10,4,6,1))+G("rotate(16 42 30)",P("qk","M30 44C30 28 34 16 42 16S54 28 54 44Z")+R("qk",27,42,30,4,2)+C("qr",42,50,3.4)+P("qh","M44 18C50 22 52 32 52 42H46Z")+R("qk",40,10,4,6,1))+P("qr","M32 10L24 4V14ZM32 10L40 4V14Z")+C("qr",32,10,2.6),
  /* the pudding with its sprig of holly */
  pudding:()=>E("qk",32,54,24,5)+E("qp",32,53,18,2.6)+P("qk","M10 50C10 34 20 24 32 24S54 34 54 50Z")+P("qh","M40 28C48 33 52 40 52 49H44Z")+P("qp","M14 37C18 29 25 25 32 25S46 29 50 37C47 40 45 36 43 40C41 43 39 38 36 41C34 43 32 38 29 41C26 44 24 38 21 41C18 43 17 37 14 37Z")+[[22,46],[30,44],[38,47],[46,44],[26,50]].map(([x,y])=>C("qp",x,y,1)).join("")+sprig(32,22,.5),
  /* a top hat */
  hat:()=>P("qk","M19 8H45L43 41H21Z")+P("qh","M37 9H44L42.4 40H36Z")+R("qg",20.6,32,22.8,5)+P("qk","M6 44C12 39 52 39 58 44C56 49 8 49 6 44Z"),
  /* a nightcap with its tassel */
  nightcap:()=>P("qk","M12 46C12 30 22 18 36 16C46 15 54 22 56 34C52 30 48 28 44 30C40 24 32 26 30 34C26 42 24 46 12 46Z")+P("qh","M30 34C32 26 40 24 44 30C40 32 36 36 34 44H28Z")+C("qr",56,36,4)+R("qk",10,44,36,7,3)+L("qsp","M12 47.5H44",1),
  /* Marley's chain: links, a padlock and a cash-box */
  chain:()=>links(6,12,40,34,5)+P("qk","M38 38H54V54H38Z")+`<path class="qs" d="M41 38V33A5 5 0 0 1 51 33V38" style="stroke-width:3"/>`+C("qp",46,45,2)+R("qp",45.2,45,1.6,5)+G("rotate(-8 18 50)",R("qk",6,42,22,14,1)+R("qg",6,46,22,2.4)+R("qp",15,49,4,3)),
  /* a key */
  key:()=>`<circle class="qs" cx="18" cy="32" r="9.5" style="stroke-width:5"/>`+R("qk",27,29.6,31,4.8,1)+R("qk",47,34,4.6,9)+R("qk",53,34,4.4,6.4)+C("qg",18,32,3),
  /* a purse and three sovereigns */
  purse:()=>P("qk","M20 20C14 26 10 36 12 46C14 56 50 56 52 46C54 36 50 26 44 20Z")+P("qh","M40 22C46 30 49 38 47 48C45 52 42 53 38 54Z")+R("qk",19,15,26,6,2)+L("qsr","M22 18C26 24 38 24 42 18",2)+[[14,58],[26,59],[38,58.6]].map(([x,y])=>E("qg",x+8,y,6,2.4)).join(""),
  /* the ledger: an open book, ruled in columns */
  ledger:()=>P("qk","M4 18Q18 12 31 18V56Q18 50 4 56Z")+P("qk","M60 18Q46 12 33 18V56Q46 50 60 56Z")+L("qsp","M8 26H28M8 32H28M8 38H28M8 44H28M36 26H56M36 32H56M36 38H56M36 44H56",1)+L("qsr","M22 17V51M50 17V51",1.2)+L("qsp","M24 29H27M24 35H27M52 29H55M52 41H55",1.4),
  /* a quill in its inkpot */
  quill:()=>P("qk","M14 46H38L40 58H12Z")+R("qk",18,40,16,6,1)+E("qg",26,40,8,2)+P("qk","M26 41L54 4C56 8 55 16 50 22C46 28 38 32 30 36Z")+L("qsp","M28 38L52 8M36 30L42 28M40 25L46 22M44 20L49 16",1.2),
  /* a pocket watch on its chain */
  watch:()=>C("qk",32,38,20)+C("qp",32,38,15.6)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return C("qk",f(32+12.4*Math.sin(a)),f(38-12.4*Math.cos(a)),i%3?.9:1.6)}).join("")+L("qs","M32 38V28",2.4)+L("qsr","M32 38L39 42",2)+C("qk",32,38,2)+R("qk",29,12,6,6,1.4)+`<circle class="qs" cx="32" cy="9" r="4" style="stroke-width:2.2"/>`+links(36,8,60,2,3),
  /* the church tower and its clock */
  tower:()=>P("qk","M22 62V22L32 4L42 22V62Z")+C("qp",32,30,6)+L("qs","M32 30V26M32 30L35 31",1.4)+R("qp",28.4,42,7.2,12,3.6)+P("qh","M34 22H42V62H34Z")+R("qk",18,20,28,3)+P("qp","M22 22L32 6L33 7.4L24 22Z"),
  /* the gravestone, with snow on its shoulders */
  grave:()=>P("qk","M14 58V24C14 12 22 6 32 6S50 12 50 24V58Z")+P("qh","M40 9C46 13 50 18 50 24V58H42Z")+P("qp","M14 24C14 12 22 6 32 6S50 12 50 24C46 20 42 22 40 18C36 14 30 16 27 14C22 13 18 18 14 24Z")+L("qsp","M22 30H42M24 36H40M26 42H38",1.6)+P("qk","M4 58Q32 52 60 58V62H4Z")+L("qs","M54 58C54 46 56 40 60 36M56 46L60 44",1.4),
  /* Tiny Tim's crutch */
  crutch:()=>G("rotate(14 32 32)",R("qk",22,4,20,5,2.4)+L("qs","M26 8L30 40M38 8L34 40",3)+R("qk",26.6,24,10.8,3)+R("qk",29.6,39,4.8,20,1)+R("qr",29,56,6,4,1))+sprig(48,52,.42,10),
  /* the Ghost of Christmas Yet to Come: a hooded shape and a pointing hand */
  phantom:()=>P("qk","M30 4C20 4 15 14 15 26C15 34 18 38 16 46C14 54 10 58 8 62H50C48 56 44 50 43 42C42 34 45 28 44 20C43 10 38 4 30 4Z")+P("qh","M38 6C44 12 46 22 44 30C42 38 44 48 50 62H42C40 52 38 40 40 28C41 20 40 12 38 6Z")+E("qk",22,22,5,7)+P("qk","M40 30L56 24L58 26L44 36Z")+P("qp","M52 24.6L60 22L61 24L54 26.4ZM53 26.6L58 26L58 27.6L54 28Z"),
  /* the Ghost of Christmas Present's torch, in the shape of Plenty's horn */
  torch:()=>C("qgl an-gl",44,14,14)+P("qk","M10 58C8 44 18 30 34 24L42 32C30 36 20 46 18 58Z")+P("qh","M14 54C14 44 22 34 34 28L36 30C26 36 20 44 18 56Z")+E("qk",38,28,6,3,"rotate(-45 38 28)")+P("qg","M44 4C50 10 52 16 50 22C48 26 44 28 40 26C36 24 36 18 40 14C40 18 42 18 43 16C44 12 42 8 44 4Z")+P("qr","M44 12C47 16 47 20 45 23C43 24 41 23 41 21C41 19 43 17 44 12Z")+L("qs","M10 58L18 58",2),
  /* the Ghost of Christmas Past: a clear jet of light */
  flame:()=>C("qgl an-gl",32,30,24)+P("qg","M32 4C38 16 48 22 48 36C48 47 41 54 32 54S16 47 16 36C16 26 22 22 24 14C27 20 27 26 29 28C31 20 29 12 32 4Z")+P("qp","M32 26C35 31 39 35 39 41C39 46 36 49 32 49S25 46 25 41C25 36 28 34 29 30C30.6 33 30.6 35 31.4 36C33 33 31.4 29 32 26Z")+[[6,30,12,30],[52,30,58,30],[10,12,15,17],[54,12,49,17],[32,60,32,57]].map(([a,b,c,d])=>L("qs",`M${a} ${b}L${c} ${d}`,1.8)).join(""),
  /* Fezziwig's fiddle and bow */
  fiddle:()=>G("rotate(-30 32 32)",P("qk","M32 22C26 22 22 25 22 30C22 33 24 34 24 36C24 38 21 40 21 44C21 51 26 56 32 56S43 51 43 44C43 40 40 38 40 36C40 34 42 33 42 30C42 25 38 22 32 22Z")+P("qh","M36 23C40 25 42 28 41 32C40 35 40 37 41 40C43 46 41 52 36 55Z")+L("qsp","M28 38Q26 41 28 44M36 38Q38 41 36 44",1.4)+R("qk",30.6,6,2.8,17)+C("qk",32,5,3)+R("qk",28,46,8,3))+L("qs","M8 14L56 50",1.6)+L("qsr","M6 12L10 16",3),
  /* Belle's locket */
  locket:()=>links(32,4,32,22,3)+P("qr","M32 56C22 48 14 42 14 33C14 27 18 23 23 23C27 23 30 25 32 28C34 25 37 23 41 23C46 23 50 27 50 33C50 42 42 48 32 56Z")+P("qg","M32 50C25 44 19 40 19 33C19 30 21 28 23.6 28C27 28 30 31 32 34C34 31 37 28 40.4 28C43 28 45 30 45 33C45 40 39 44 32 50Z").replace('class="qg"','class="qg" opacity=".5"')+L("qsp","M22 31C23 29 25 28 27 28.4",1.4),
  /* Ignorance and Want: two children, close together */
  children:()=>C("qk",22,18,7)+P("qk","M12 62C12 44 14 30 22 28C30 30 32 44 32 62Z")+C("qk",42,22,6.4)+P("qk","M32 62C32 46 34 34 42 32C50 34 52 46 52 62Z")+P("qh","M44 34C48 36 50 46 50 62H44Z")+L("qsp","M16 48L28 50M36 50L48 52",1)+P("qk","M4 62Q32 58 60 62V64H4Z"),
  /* the workhouse: a long block of barred windows and a bell-cote */
  workhouse:()=>P("qk","M4 58V24L32 12L60 24V58Z")+R("qk",29,4,6,10)+P("qk","M27 6L32 1L37 6Z")+[10,20,40,50].map(x=>[28,40].map(y=>R("qp",x-2.6,y,5.2,7)+L("qs",`M${x} ${y}V${y+7}`,.8)).join("")).join("")+P("qp","M26 58V44A6 6 0 0 1 38 44V58Z")+L("qs","M29 44V58M32 42V58M35 44V58",1)+P("qh","M44 22L60 24V58H44Z"),
  /* the scales */
  scales:()=>C("qk",32,9,3.6)+R("qk",30.4,11,3.2,40)+P("qk","M20 57H44L41 51H23Z")+G("rotate(-8 32 16)",R("qk",8,14.4,48,3.2,1.6)+L("qs","M11 17L5 37M11 17L17 37M53 17L47 37M53 17L59 37",1.2)+P("qg","M3 37H19A8 8 0 0 1 3 37Z")+P("qk","M45 37H61A8 8 0 0 1 45 37Z")),
  /* the prize turkey */
  turkey:()=>[0,1,2,3,4,5,6].map(i=>{const a=(-75+i*25)*Math.PI/180;return P(i%2?"qh":"qk",`M24 38L${f(24+26*Math.sin(a)-5*Math.cos(a))} ${f(38-26*Math.cos(a)-5*Math.sin(a))}L${f(24+26*Math.sin(a)+5*Math.cos(a))} ${f(38-26*Math.cos(a)+5*Math.sin(a))}Z`)}).join("")+E("qk",34,42,16,13)+P("qk","M44 36C46 28 46 20 50 16C54 14 56 18 54 22L52 26C50 30 50 34 48 38Z")+P("qr","M54 20C56 22 56 26 54 28C53 26 53 23 54 20Z")+P("qg","M55 17L59 18L55 19Z")+L("qs","M30 54L28 62M38 54L40 62",2.2),
  /* a lantern */
  lantern:()=>C("qgl an-gl",32,36,22)+`<circle class="qs" cx="32" cy="6" r="4" style="stroke-width:2.2"/>`+P("qk","M20 18H44L40 10H24Z")+R("qk",18,18,28,4)+R("qg",22,22,20,26)+L("qs","M22 22V48M32 22V48M42 22V48",2.4)+P("qr","M32 30C34 34 35 36 35 38A3 3 0 0 1 29 38C29 36 30 34 32 30Z")+R("qk",18,48,28,4)+P("qk","M22 52H42L38 58H26Z"),
  /* a holly wreath with a red bow */
  wreath:()=>Array.from({length:12},(_,i)=>{const a=i*30;const r=a*Math.PI/180;return leaf(f(32+18*Math.cos(r)),f(32+18*Math.sin(r)),14,a+100)}).join("")+[30,120,210,300].map(a=>{const r=a*Math.PI/180;return berries(f(30+20*Math.cos(r)),f(30+20*Math.sin(r)),.62)}).join("")+P("qr","M32 52L22 46L22 58ZM32 52L42 46L42 58Z")+C("qr",32,52,3)+P("qr","M30 54L26 64L30 62ZM34 54L38 64L34 62Z"),
  /* a sash window, lit, snow on the sill */
  window:()=>R("qk",10,6,44,50)+R("qg",14,10,36,42)+L("qs","M32 10V52M14 24H50M14 38H50",3)+P("qp","M6 56C14 52 50 52 58 56V60H6Z")+P("qp","M14 10C20 14 24 12 28 10ZM50 10C46 16 40 14 36 10Z").replace('class="qp"','class="qp" opacity=".8"'),
  /* Bob's comforter */
  scarf:()=>P("qk","M14 8C22 4 42 4 50 8C52 16 48 22 44 24L42 58H32L34 24C30 24 22 22 18 20C14 18 12 12 14 8Z")+R("qr",32,34,10.6,3)+R("qr",32.4,42,10,3)+[33,36,39,42].map(x=>L("qs",`M${x} 58L${x-1} 63`,1.4)).join("")+P("qh","M40 24L38 58H42L44 24Z"),
  /* a house, snow on its roof: Fan's "home" */
  house:()=>P("qk","M8 30L32 10L56 30V58H8Z")+P("qp","M5 31L32 8L59 31L55 33L32 14L9 33Z")+R("qk",42,10,6,14)+P("qp","M41 10H49V13H41Z")+R("qg",14,36,9,9)+R("qg",41,36,9,9)+P("qr","M27 58V42A5 5 0 0 1 37 42V58Z")+P("qh","M42 26L56 30V58H42Z"),
  /* a gas lamp */
  lamp:()=>C("qgl an-gl",32,16,16)+R("qk",30,26,4,32)+P("qk","M22 58H42L40 54H24Z")+L("qs","M24 28H40",2)+P("qk","M22 12H42L38 6H26Z")+P("qg","M24 12H40L38 26H26Z")+L("qs","M32 12V26",1.4)+R("qk",22,26,20,3),
  /* a Christmas tree with candles */
  tree:()=>P("qk","M32 6L44 22H38L50 36H42L56 52H8L22 36H14L26 22H20Z")+P("qh","M32 6L44 22H38L50 36H42L56 52H32Z")+R("qr",24,52,16,10,1)+P("qg","M32 0L33.8 4.6L38.6 4.8L34.8 7.8L36.2 12.4L32 9.8L27.8 12.4L29.2 7.8L25.4 4.8L30.2 4.6Z")+[[24,24],[40,30],[20,42],[44,46],[32,38]].map(([x,y])=>R("qp",x-1,y-5,2,5)+C("qg",x,y-6.6,1.6)).join(""),
  /* a bowl of gruel and its spoon */
  bowl:()=>L("qs","M24 18C22 14 26 12 24 8M32 18C30 14 34 12 32 8M40 18C38 14 42 12 40 8",1.4)+E("qp",32,30,22,5)+P("qk","M10 30H54C54 44 44 52 32 52S10 44 10 30Z")+P("qh","M40 31H54C53 42 47 49 40 51Z")+E("qk",32,54,10,2.4)+L("qs","M46 24L58 14",2.6),
  /* a grate with one coal */
  coal:()=>R("qk",8,8,48,6)+P("qk","M12 14H52V56H12ZM16 18V52H48V18Z")+R("qk",18,40,28,3)+L("qs","M22 43V52M28 43V52M34 43V52M40 43V52",2)+P("qk","M28 40C28 34 32 32 36 34C38 36 38 40 36 40Z")+P("qr","M31 34C32 30 34 30 34 27C36 30 36 32 35 34Z"),
  /* an oyster, shut */
  oyster:()=>P("qk","M6 40C8 24 22 12 38 12C50 12 58 20 58 30C58 42 46 52 30 52C16 52 6 48 6 40Z")+L("qsp","M12 40C16 30 26 22 40 18M16 46C22 36 32 28 48 22M24 50C30 42 40 34 54 30",1.3)+P("qh","M40 14C52 14 58 22 57 32C55 42 46 50 34 52C44 44 50 34 48 24C47 20 44 16 40 14Z"),
  /* a Christmas card, holly in the corner */
  card:()=>G("rotate(-6 32 32)",R("qr",10,8,44,50,1)+R("qp",13,11,38,44)+R("qs",16,14,32,38).replace("/>",` style="stroke-width:.8"/>`)+L("qs","M22 40H42M24 45H40",1.4)+C("qk",32,28,6)+P("qk","M26 28L32 20L38 28Z"))+sprig(16,14,.42,-20),
  /* a ghost: an outline that will not hold still, and a length of chain */
  ghost:()=>`<path class="qs" d="M32 4C22 4 17 12 17 22V50L22 46L26 52L32 46L38 52L42 46L47 50V22C47 12 42 4 32 4Z" style="stroke-width:2.2;stroke-dasharray:3 2.4"/>`+L("qs","M23 12C26 4 38 4 41 12",2.4)+E("qk",27,22,2.4,3)+E("qk",37,22,2.4,3)+links(10,58,54,58,6),
  /* the ten-pound note, as a coin */
  coin:()=>E("qk",32,46,18,6)+R("qk",14,36,36,10)+E("qg",32,36,18,6)+E("qk",32,36,12,3.6).replace('class="qk"','class="qk" opacity=".35"')+E("qk",40,26,14,5)+R("qk",26,18,28,8)+E("qg",40,18,14,5),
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
  envelope:()=>R("qk",7,15,50,36,2)+L("qsp","M9 17L32 36L55 17",2.6)+C("qr",32,36,6)+L("qsp","M29 36H35",1.6),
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
  /* a character: a Victorian head in profile, in a top hat */
  bust:()=>P("qk","M24 4H40L39 18H25Z")+P("qk","M18 19C22 17 42 17 46 19L46 21H18Z")+P("qk","M26 21H39C40 25 41 28 43 30L40 31L41 34L39 35C39 38 37 40 34 40V43C40 44 46 48 48 56V60H16V56C18 48 24 44 28 43V39C26 37 25 33 25 29C25 26 25 23 26 21Z")+P("qp","M32 44L36 52L32 58L28 52Z")+P("qr","M30 45H34L32 49Z")
 };

 /* every symbol is wrapped in its own group, so the stylesheet can hand-colour it (the --wash of each, src/styles/67-stamps.css) */
 for(const k in S){const fn=S[k];S[k]=()=>`<g class="sy sy-${k}">${fn()}</g>`}

 /* ================= EMBLEMS: one symbol on no ground ================= */
 const emb=(b,cls)=>`<svg ${NS} class="st st-emb${cls?" "+cls:""}" viewBox="-2 -2 68 68" aria-hidden="true" focusable="false">${b}</svg>`;
 const EM={play:"book",read:"candle",act:"book",people:"hat",ideas:"holly",context:"workhouse",quotes:"quill",glossary:"books",games:"pudding",write:"quill",soon:"watch",planner:"calendar",
  exam:"paper",pastq:"envelope",decode:"key",models:"wreath",organiser:"ledger",book:"journal",classroom:"board",teachers:"board",help:"lantern",edna:"hat",
  steps:"stairs",trace:"chain",chain:"chain",learn:"book",practise:"pudding",examroom:"paper",notebook:"journal",search:"lens",settings:"sliders",home:"knocker",review:"review",arcs:"candle"};
 ART.emblem={};for(const k in EM)ART.emblem[k]=emb(S[EM[k]](),"em-"+k);
 ART.page={};for(const k in EM)if(!/^(learn|practise|examroom|notebook|search|settings|home|teachers)$/.test(k))ART.page[k]=ART.emblem[k];
 ART.page.person=ART.emblem.people;ART.page.idea=ART.emblem.ideas;ART.page.act=ART.emblem.play;
 const GM={review:"review",who:"ghost",gap:"quill",tf:"scales",order:"watch",prompt:"book",blackout:"blackout",cards:"card",grade:"wreath",quiz:"bells"};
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
 const snowCap=(x0,x1,y,h,seed)=>{const r=rnd(seed);let d=`M${x0} ${y}`;for(let x=x0;x<x1;x+=8)d+=`Q${f(x+4)} ${f(y-h-r()*h)} ${f(Math.min(x1,x+8))} ${y}`;return `<path d="${d}Z" style="fill:#fbf9f2;stroke:var(--st-ink,var(--lp-ink));stroke-width:.7px;vector-effect:non-scaling-stroke"/>`};
 ART.cover.home=plate(300,420,
  /* sky: ruled lines, heavy at the top, thinning to the roofline */
  hl(14,286,16,96,3.4,.95,.18)+hl(14,44,99,122,3.4,.2,.15)+hl(256,286,99,122,3.4,.2,.15)+`<circle cx="226" cy="46" r="13" style="fill:var(--lp-paper);stroke:var(--st-ink,var(--lp-ink));stroke-width:.6"/><circle cx="226" cy="46" r="22" style="fill:none;stroke:var(--lp-paper);stroke-width:7;opacity:.85"/>`+
  /* the house front: a light brick wash and its coursing */
  W("color-mix(in srgb,var(--wa-brick) 38%,var(--lp-paper))","M0 122H300V360H0Z",";stroke:none")+brick()+
  /* the door-case: cornice, frieze, fluted pilasters */
  W("var(--wa-stone)","M44 96H256V104H248V114H52V104H44Z")+hl(52,248,106,112,2,.5,.5)+snowCap(42,258,96,4,3)+
  W("var(--wa-cream)","M58 114H82V360H58Z")+W("var(--wa-cream)","M218 114H242V360H218Z")+vl(63,77,124,352,4.6,.6)+vl(223,237,124,352,4.6,.6)+
  `<path class="qs" d="M56 124H84M56 352H84M216 124H244M216 352H244" style="stroke-width:1.4"/>`+
  /* the fanlight, lit from inside */
  C("qgl an-gl qglo",150,180,64)+W("color-mix(in srgb,var(--wa-brass) 75%,var(--lp-paper))","M86 186A64 64 0 0 1 214 186Z")+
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
  C("qgl an-gl qglo",270,154,40)+`<path class="qs" d="M270 386V196M264 386H276M262 214H278" style="stroke-width:3"/>`+
  W("color-mix(in srgb,var(--wa-brass) 80%,var(--lp-paper))","M258 150H282L278 192H262Z")+`<path class="qs" d="M270 150V192M260 171H280" style="stroke-width:.8"/>`+
  W("var(--wa-iron)","M254 150L270 136L286 150Z")+W("var(--wa-iron)","M260 192H280V198H260Z")+C("qk",270,133,3)+
  /* falling snow over everything */
  snow(300,420,64,11),{cls:"st-cover st-title"});
 /* I Marley's Ghost, redrawn in the same line as the title page: the door, grained and panelled, the knocker lit, the chain below */
 ART.cover[1]=leaf280(`<g class="st-title">`+W("var(--td-door)","M44 26H156V254H44Z")+vl(46,154,28,252,2.6,.3)+panelD(54,36,40,52)+panelD(106,36,40,52)+panelD(54,176,40,66)+panelD(106,176,40,66)
  +`<path style="fill:url(#td-hn);opacity:.7" d="M146 26H156V254H146Z"/>`+`</g>`+glow(100,124,60)+at(100,122,2.2,S.knocker())+at(100,214,1,S.chain())+ground(200,280,250),1);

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
 /* Step by step's start plate: the stairs and a candle going up them */
 ART.sbhero=plate(240,200,glow(196,40,50)+at(150,122,2.5,S.stairs())+at(54,150,1.2,S.candle()),{cls:"sb-hero"});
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
 /* Topper, looking in from the corner: the brim of a hat, an eye and a sprig of mistletoe held up */
 ART.peek=`<svg ${NS} viewBox="0 0 64 64" class="art-peek" aria-hidden="true" focusable="false"><rect class="pk-jamb" x="44" y="0" width="20" height="64"/><g class="pk-head"><path class="pk-cut" d="M44 64V30C40 28 36 29 33 31C30 33 27 36 27 41L23 45L26.6 46.4C26 48 26.6 50 28 50.6C27.6 52 28.4 53.4 30 53.6C31.4 54 33 54 34 55C34.6 58 34.6 61 34.6 64Z"/><path class="pk-cut" d="M29 30H44V12H31Z"/><path class="pk-cut" d="M24 30.6C30 28.6 40 28.4 46 30V33C40 31.4 30 31.6 24 33.6Z"/><circle class="pk-eye" cx="30" cy="39.6" r="1.3"/><g class="pk-sprig"><path class="pk-stem" d="M44 22C36 18 30 14 26 8" fill="none" stroke-width="1.4"/><ellipse class="pk-leaf" cx="30" cy="12" rx="4.6" ry="1.8" transform="rotate(-50 30 12)"/><ellipse class="pk-leaf" cx="34" cy="16" rx="4.6" ry="1.8" transform="rotate(20 34 16)"/><circle class="pk-berry" cx="27" cy="9" r="1.8"/><circle class="pk-berry" cx="30.4" cy="8" r="1.6"/></g></g></svg>`;

 /* ================= THE CHARACTERS: an engraved emblem in a gilt oval, 120 by 150 ================= */
 const PSYM={scrooge:["ledger","a ledger, ruled in columns"],marley:["chain","a chain of cash-boxes and padlocks"],fred:["holly","a sprig of holly"],bob:["scarf","a long white comforter"],
  mrsc:["pudding","the pudding, with holly"],tim:["crutch","a little crutch"],fan:["house","a house in the snow: home"],fezziwig:["fiddle","a fiddle and bow"],belle:["locket","a locket on a chain"],
  past:["flame","a clear jet of light"],present:["torch","a torch shaped like Plenty’s horn"],future:["phantom","a hooded shape, pointing"],children:["children","two children, close together"],
  collectors:["purse","a purse and coins"],joe:["scales","a pair of scales"],narrator:["quill","a quill and ink"],_:["bust","a Victorian head in a top hat"]};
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
 try{if(!document.getElementById("st-defs")){const d=document.createElement("div");
  d.innerHTML=`<svg ${NS} id="st-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<pattern id="td-h" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect class="td-h0" width="3" height="3"/><path class="td-h1" d="M0 .6H3" stroke-width=".9"/></pattern>
<linearGradient id="td-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--wa-sky)"/><stop offset="1" stop-color="var(--wa-sky2)"/></linearGradient>
<pattern id="td-hm" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><path class="td-hn1" d="M0 .5H2.4" stroke-width=".55"/></pattern>
<linearGradient id="td-sg" x1="0" y1="0" x2="1" y2=".7"><stop offset=".38" stop-color="#000"/><stop offset=".62" stop-color="#555"/><stop offset="1" stop-color="#fff"/></linearGradient>
<mask id="td-side" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#td-sg)"/></mask>
<filter id="td-rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".18" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale=".7" xChannelSelector="R" yChannelSelector="G"/></filter>
<pattern id="td-hn" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect class="td-hn0" width="3" height="3"/><path class="td-hn1" d="M0 .6H3" stroke-width=".9"/></pattern>
</defs></svg>`;document.body.appendChild(d.firstChild)}}catch(e){}
})();
