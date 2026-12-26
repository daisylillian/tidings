/* SCENES: pictures added on 23 Dec 2026, in the same engraved line and washes as 40-engravings.js, with small figures cut
   from the same toy theatre as the portraits in 45-portraits.js.
   · ART.sbhero   Step by step: the lamplighter of Stave 3, who ran on before, dotting the dusky street with specks of light.
                  Five street lamps, one for each step. A lamp burns once its step has all three ticks; he runs towards the
                  next one. The page says which: classes k-<step id> (kept) and n-<step id> (next) on the figure.
   · ART.write    one picture for each writing tool
   · ART.pcard    the picture side of a postcard, one scene for each stave and one for the preface
   The lamplighter's run (three strides, slowing to a stand) is worked out so that his feet do not slide.
   Motion is in src/styles/c13-scenes.css, and all of it stops under calm motion and reduced motion. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {P,C,E,R,L,at,f,S,sprig,emb,plate,hl,vl,W,brickOn,snowCap,snow,bareTree}=ART.kit;
 const INK="var(--st-ink,var(--lp-ink))",SKIN="#f0d2b4",SNOW="#fbf9f2",LIT="#f4d080";
 const G=(t,b,c)=>`<g${t?` transform="${t}"`:""}${c?` class="${c}"`:""}>${b}</g>`;
 const mix=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--lp-paper)"})`;
 const D=(d,w,c)=>`<path d="${d}" style="fill:none;stroke:${c||INK};stroke-width:${w||1};stroke-linecap:round;stroke-linejoin:round"/>`;
 const hatch=(d,o)=>`<path d="${d}" style="fill:url(#td-hn);opacity:${o||.5}"/>`;
 /* an arm or a leg: one line with round joints, inked round its edge */
 const limb=(d,w,c)=>D(d,w+1.9)+D(d,w,c);

 /* ================= THE LAMPLIGHTER, 640 by 300 ================= */
 const win=(x,y,w,h,lit)=>W(lit?LIT:"#8296a0",`M${x} ${y}H${x+w}V${y+h}H${x}Z`)+D(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,.8)+W(SNOW,`M${x-2} ${y+h}H${x+w+2}V${y+h+2.4}H${x-2}Z`);
 const door=(x,y,w,h,c,wreath)=>W("var(--wa-cream)",`M${x-3} ${y+h}V${y-9}H${x+w+3}V${y+h}Z`)+W(LIT,`M${x} ${y-1}A${w/2} ${w/2.6} 0 0 1 ${x+w} ${y-1}Z`)+W(c,`M${x} ${y}H${x+w}V${y+h}H${x}Z`)+D(`M${x+w/2} ${y+3}V${y+h-2}`,.6)+(wreath?`<circle cx="${x+w/2}" cy="${y+11}" r="3.8" style="fill:none;stroke:#4f7a5c;stroke-width:2.6"/><circle cx="${x+w/2}" cy="${y+14.6}" r="1.5" style="fill:var(--wa-red)"/>`:C("qg",x+w-3.4,y+h/2,1));
 const smoke=(x,y,k)=>D(`M${x} ${y}c-5 -7 6 -11 1 -18s5 -10 ${k||2} -16`,1.6,"rgba(251,249,242,.85)")+D(`M${x} ${y}c-5 -7 6 -11 1 -18s5 -10 ${k||2} -16`,.4);
 /* one house of the terrace: x, width, roof line, wash, and what is on it; lit lists the windows with a light in them */
 const house=(x,w,top,wash,o)=>{let b=W(mix(wash,87,"#61788a"),`M${x} 214V${top}H${x+w}V214Z`)+(o.brick===0?hl(x+1,x+w-1,top+8,206,9,.25,.25):brickOn(x,x+w,top+4,212))+hatch(`M${x+w-7} ${top}H${x+w}V214H${x+w-7}Z`,.45);
  (o.pots||[]).forEach(px=>{b+=W(mix("var(--wa-brick)",70,"var(--wa-brown)"),`M${px} ${top-2}V${top-21}H${px+15}V${top-2}Z`)+W("var(--wa-stone)",`M${px+2} ${top-21}v-6h4v6zM${px+9} ${top-21}v-6h4v6z`)+snowCap(px-1,px+16,top-20,1.6,px)+smoke(px+5,top-29,o.wind)});
  b+=W("var(--wa-stone)",`M${x-1} ${top-4}H${x+w+1}V${top+2}H${x-1}Z`)+snowCap(x-1,x+w+1,top-4,2.6,x+3);
  let n=0;o.rows.forEach(y=>{for(let i=0;i<o.cols;i++){const gap=(w-o.cols*o.ww)/(o.cols+1);b+=win(f(x+gap+i*(o.ww+gap)),y,o.ww,o.wh||19,o.lit.includes(n));n++}});
  return b+(o.base||"")};
 const shop=(x,y,w,h)=>W("#5c4637",`M${x} ${y+h}V${y-8}H${x+w}V${y+h}Z`)+W("var(--wa-cream)",`M${x+2} ${y-6}H${x+w-2}V${y}H${x+2}Z`)+W(LIT,`M${x+3} ${y+2}H${x+w-3}V${y+h-6}H${x+3}Z`)+vl(x+3+(w-6)/4,x+w-4,y+2,y+h-6,(w-6)/4,1)+D(`M${x+3} ${y+2+(h-8)/2}H${x+w-3}`,1)+W(SNOW,`M${x-2} ${y-8}q${w/4} -5 ${w/2+2} -3t${w/2+2} 3Z`);
 const lamp=(x,n,id,name)=>`<g class="ll ll-${id}"><g class="ll-on"><circle class="an-gl" cx="${x}" cy="112" r="50" style="fill:${LIT};opacity:.3"/><circle cx="${x}" cy="112" r="31" style="fill:${LIT};opacity:.42"/><ellipse cx="${x}" cy="261" rx="42" ry="8" style="fill:${LIT};opacity:.6"/></g>`
  +G("translate(0 -8)",W("#54584f",`M${x-8} 270V264L${x-4.4} 254L${x-2.6} 246V148H${x+2.6}V246L${x+4.4} 254L${x+8} 264V270Z`)+D(`M${x-5} 254H${x+5}M${x-3.6} 176H${x+3.6}M${x-3.6} 180H${x+3.6}`,1.1)+D(`M${x-13} 157H${x+13}`,3.4)+C("qk",x-13,157,2.1)+C("qk",x+13,157,2.1)
  +`<path class="ll-g" d="M${x-19} 99H${x+19}L${x+12} 140H${x-12}Z"/>`+D(`M${x-19} 99L${x-12} 140H${x+12}L${x+19} 99Z`,1.8)
  +W("#54584f",`M${x-22} 99L${x-9} 87H${x+9}L${x+22} 99Z`)+W("#54584f",`M${x-5} 87V81H${x+5}V87Z`)+C("qk",x,78,2.8)+W("#54584f",`M${x-13} 140H${x+13}L${x+4} 148H${x-4}Z`)+W(SNOW,`M${x-20} 97.4Q${x-12} 88 ${x-8} 86.4H${x+8}Q${x+12} 88 ${x+20} 97.4Q${x+12} 94 ${x+6} 95.6T${x-6} 95T${x-20} 97.4Z`)
  +`<text class="ll-n" x="${x}" y="131" text-anchor="middle">${n}</text>`)+`<g class="ll-k">${W("var(--lp-paper)",`M${x-39} 267.5H${x+39}V282.5H${x-39}Z`)}<text x="${x}" y="278.8" text-anchor="middle">${name}</text></g></g>`;
 /* the lamplighter, running to the right: his ladder on his shoulder, a light in his hand, his comforter flying behind */
 /* a leg in two pieces, jointed at hip and knee like a toy-theatre figure, drawn hanging straight down; the stylesheet bends it.
    The shin is laid down twice, its edge under the thigh and its colour over it, so that no line crosses the knee */
 const leg=(k,x,w,c,boot)=>{const sh=`M${x} -17V-3`,th=`M${x} -34V-17`;return `<g class="ll-th ll-${k}" style="transform-origin:${x}px -34px"><g class="ll-sh" style="transform-origin:${x}px -17px">${D(sh,w+1.9)}${limb(`M${x} -2L${x+7.4} -1.2`,4.6,boot)}</g>${limb(th,w,c)}<g class="ll-sh" style="transform-origin:${x}px -17px">${D(sh,w,c)}</g></g>`};
 const lighter=()=>{const br="#8a6646",dk="#3d3a35",gr="#4f7a5c",rail="#c19a64";
  return `<g class="ll-body">`+D("M-47 -47L24 -58M-47 -55L24 -66",3.8)+D("M-47 -47L24 -58M-47 -55L24 -66",2.1,rail)+D([-42,-33,-24,-15,-6,3,12,20].map(x=>`M${x} ${f(-47.8-(x+42)*.155)}v-8`).join(""),1.9)+D([-42,-33,-24,-15,-6,3,12,20].map(x=>`M${x} ${f(-47.8-(x+42)*.155)}v-8`).join(""),.9,rail)
  +`</g>`  +leg("b",-1,5.8,br,dk)+leg("f",2,6.2,br,dk)+`<g class="ll-body">`
  +W(gr,"M-6 -57C0 -61 8 -61 12 -57L14 -45L12 -32C4 -28.6 -4 -29.6 -8 -32C-14 -27 -21 -24 -29 -25C-24 -30 -20 -36 -12 -44Z")+hatch("M-6 -57L-12 -44C-20 -36 -24 -30 -29 -25C-21 -24 -14 -27 -8 -32C-7 -40 -6 -48 -3 -58Z",.55)+D("M8 -52V-34M3 -50v1M3 -44v1M3 -38v1",1)
  +`<g class="ll-scarf">`+W("#bb4540","M0 -60C-9 -67 -18 -61 -28 -66L-30 -60C-20 -56 -11 -59 -1 -55Z")+D("M-28 -66l-4 -1M-29 -63.6l-4 -.4M-30 -61l-4 .6",1,"#a3242c")+"</g>"
  +W(SKIN,"M0 -69C0 -78 14 -79 15 -71L18.6 -68L15 -66.6C14.6 -62.6 11 -60 7.4 -60C2.6 -60 0 -64 0 -69Z")+`<circle cx="6.4" cy="-65.8" r="2.4" style="fill:#dc7a62;opacity:.55"/>`+E("qi",10.6,-70.6,1,1.4)+`<path d="M8.6 -65.4Q12.6 -64.6 14.4 -66.6Q14 -61.8 10.8 -62Q8.8 -62.6 8.6 -65.4Z" style="fill:#6b2320;stroke:${INK};stroke-width:.6"/>`
  +W("#6f4a33","M5.4 -76.4C-1 -77 -3 -72 -1.4 -66C-.4 -64.4 1 -65 1.4 -67C1.4 -71 3 -73 5.4 -73.6Z")
  +W("#4a4a45","M-1 -77L-3.6 -90Q4 -93 11.4 -92L14.4 -79Z")+W("#bb4540","M-1.6 -80L13.8 -82L14.4 -79L-1 -77Z")+W("#4a4a45","M-6 -76.4Q6 -81 20 -79.6Q20 -77 17.6 -77Q6 -77.6 -4 -73.8Q-6.4 -74 -6 -76.4Z")+G("translate(0 -79) rotate(-14) scale(.2)",sprig(0,0,1.2))
  +W("#bb4540","M-2 -61Q7 -56 14.6 -60.4L15 -56Q6 -51.6 -3 -56.6Z")
  +D("M31 -40L37 -61",4.2)+D("M31 -40L37 -61",2.4,rail)+`<g class="ll-fl"><circle class="an-gl" cx="38" cy="-68" r="18" style="fill:${LIT};opacity:.3"/><circle cx="38" cy="-68" r="9" style="fill:${LIT};opacity:.55"/>`+P("qg","M38 -80C42 -74 43.4 -70 43 -66.6C42.6 -62.6 40 -60.6 37.4 -60.8C33.8 -61 32 -64 32.6 -67.4C33.2 -71 36.6 -73.6 38 -80Z")+P("qr","M38 -71.6C39.8 -69 40.4 -67 40 -65C39.6 -63 38.4 -62.4 37.2 -62.6C35.4 -63 35 -64.6 35.6 -66.4C36.2 -68.2 37.6 -69 38 -71.6Z")+"</g>"
  +limb("M1 -53L14 -43L30 -48",5.4,gr)+W(SKIN,"M29 -51.6C32 -53 35.4 -51 35.2 -47.8C35 -44.6 32 -43.6 29.6 -45Z")+"</g>"};
 const XS=[94,204,314,424,534],STEPS5=[["story","Story"],["people","Characters"],["ideas","Themes"],["quotes","Quotations"],["essay","Essay"]];
 const street=()=>{const b="var(--wa-brick)",st="var(--wa-stone)",cr="var(--wa-cream)";
  return `<rect x="9" y="9" width="622" height="206" style="fill:url(#td-dusk)"/><rect x="9" y="9" width="622" height="206" style="fill:#5f7683;opacity:.34"/>`+hl(9,631,11,150,3.4,.72,.12)
  +`<circle cx="585" cy="44" r="25" style="fill:#f6efd8;opacity:.3"/><circle cx="585" cy="44" r="15" style="fill:#f8f1dc;stroke:${INK};stroke-width:.8"/>`+D("M578 38q4 -3 7 0M588 50q4 1 6 -2",.7)
  /* the church over the roofs */
  +W(mix(st,70,"#8296a0"),"M282 118V70H306V118ZM282 70L294 30L306 70Z")+D("M294 30V20M290.6 24H297.4",1.4)+W(LIT,"M289 88V80A5 5 0 0 1 299 80V88Z")
  +house(9,70,104,mix(b,78),{pots:[20],rows:[114,146],cols:2,ww:15,lit:[1,2],base:door(20,182,15,32,"#4f7a5c")+win(48,182,18,20,1)})
  +house(79,86,88,mix(st,88),{brick:0,pots:[84,142],rows:[98,130],cols:3,ww:14,lit:[0,4,5],base:shop(92,182,58,32)})
  +house(165,64,112,mix(b,92,"var(--wa-brown)"),{pots:[208],rows:[122,152],cols:2,ww:14,wh:18,lit:[2],base:door(174,184,14,30,"#7d4a55",1)+win(203,184,16,18,1)})
  +house(229,92,94,mix(cr,92),{brick:0,pots:[234],rows:[104,136],cols:3,ww:15,lit:[1,3,5],base:win(238,180,16,20,1)+door(267,182,16,32,"#4e6f58",1)+win(296,180,16,20,1)})
  +house(321,74,106,mix(b,70),{pots:[330,372],rows:[116,148],cols:2,ww:16,lit:[0,3],base:shop(334,184,48,30)})
  +house(395,84,86,mix(st,70),{brick:0,pots:[452],rows:[96,128],cols:3,ww:14,lit:[2,3],base:door(404,182,15,32,"#3f5b6b")+win(430,182,15,20,0)+win(456,182,15,20,1)})
  +house(479,70,110,mix(b,88,"var(--wa-brown)"),{pots:[486],rows:[120,151],cols:2,ww:15,wh:18,lit:[1,2],base:win(488,184,16,18,1)+door(522,184,15,30,"#4f7a5c",1)})
  +house(549,82,96,mix(cr,80,"var(--wa-stone)"),{brick:0,pots:[600],rows:[106,138],cols:3,ww:14,lit:[0,5],base:shop(562,182,56,32)})
  /* the pavement and the snow in the road */
  +W("var(--wa-stone)","M9 214H631V227H9Z")+vl(30,620,214,227,34,.5)+D("M9 220H631",.4)+snowCap(9,631,227.4,2.2,12)
  +`<rect x="9" y="227" width="622" height="64" style="fill:${SNOW}"/>`+D("M9 238C120 232 240 242 360 236S560 232 631 238M9 246C140 240 260 250 380 244S570 241 631 246",.6)+D("M20 256q16 -3 34 0M130 252q20 -4 40 0M470 254q22 -4 46 0M350 288q24 -3 50 0",.5)};
 const prints=()=>{let o="";for(let i=0;i<40;i++){const x=16+i*15.4;o+=`<ellipse cx="${f(x)}" cy="${i%2?259:263}" rx="3.2" ry="1.3" style="fill:#9fb0b8;opacity:.75"/>`}return o};
 /* one ruled frame with cut corners, and everything inside it */
 const FRAME="M19 5H621L635 19V281L621 295H19L5 281V19Z",frame=G("",D(FRAME,1.4))+[[12,12],[628,12],[12,288],[628,288]].map(([x,y])=>C("qr",x,y,1.7)).join("");
 /* the street is one still picture; the lamplighter and his footprints lie over it, and the falling snow over them, so the street is never redrawn */
 const over=(cls,b)=>`<svg class="st ${cls}" viewBox="0 0 640 300" aria-hidden="true" focusable="false">${b}</svg>`;
 ART.sbhero=plate(640,300,`<g clip-path="url(#ll-fr)">`+street()+STEPS5.map(([id,t],i)=>lamp(XS[i],i+1,id,t)).join("")+"</g>"+frame,{cls:"sb-hero st-title",norule:true})
  .replace("<rect",`<defs><clipPath id="ll-fr"><path d="M20.6 9H619.4L631 20.6V279.4L619.4 291H20.6L9 279.4V20.6Z"/></clipPath></defs><rect`)
  +`<div class="ll-over">${over("ll-prints",prints())}${over("ll-man",G("translate(0 262) scale(.98)",lighter()))}${over("ll-snow",snow(640,300,64,23))}</div>`;

 /* ================= THE WRITING TOOLS: 64 by 64, like the emblems ================= */
 const chalk="#f3efe2",WR={
  /* the thesis: one line on the sign over the door */
  thesis:D("M9 5V40M9 11H56",3.2)+D("M10 22L20 12",2)+D("M20 12V22M49 12V22",1.7)+W("#4f7a5c","M12 22H57V51H12Z")+D("M15.6 25.6H53.4V47.4H15.6Z",.9,chalk)+D("M21 33.4H48",2.9,chalk)+D("M27 40.8H42",1.6,chalk)+W(SNOW,"M7 9.6Q10 5.6 17 6.8Q26 4.6 34 6.6Q46 4.4 57.6 9.6Z"),
  /* the plan: a scroll with three things on it */
  plan:W("#efe3c4","M15 12H49V52H15Z")+hatch("M43 12H49V52H43Z",.4)+[21.6,31.4,41.2].map((y,i)=>C("qr",22,y,2.5)+D(`M28 ${y}H${[45,41,44][i]}`,2)).join("")+W("#ddcb9d","M12 5H52A4 4 0 0 1 52 13H12A4 4 0 0 1 12 5Z")+W("#ddcb9d","M12 51H52A4 4 0 0 1 52 59H12A4 4 0 0 1 12 51Z")+D("M14 9H50M14 55H50",.9),
  /* two questions, one extract: one page, two ribbons */
  twoq:W("#efe3c4","M12 8H46L53 15V59H12Z")+W("#ddcb9d","M46 8V15H53Z")+D("M18 38H47M18 44H47M18 50H38M34 26H47M34 32H47",1.7)+W("var(--wa-red)","M18 4H25V32L21.5 27.6L18 32Z")+W("#4f7a5c","M27.6 4H34.6V25L31.1 20.6L27.6 25Z")+hatch("M23 5H25V29L23 27.4Z",.5),
  /* worked examples: a slate whose lines fade */
  worked:W("#b9925e","M7 7H57V49H7Z")+W("#46524c","M12.6 12.6H51.4V43.4H12.6Z")+D("M18 20.4H46",2.4,chalk)+`<path d="M18 28.4H46" style="fill:none;stroke:${chalk};stroke-width:2.2;stroke-linecap:round;stroke-dasharray:5 4;opacity:.85"/><path d="M18 36.4H46" style="fill:none;stroke:${chalk};stroke-width:2;stroke-linecap:round;stroke-dasharray:.1 5.6;opacity:.7"/>`+[[9.8,9.8],[54.2,9.8],[9.8,46.2],[54.2,46.2]].map(([x,y])=>C("qk",x,y,.7)).join("")+limb("M35 57L50 54",3.4,chalk),
  /* weigh it up: a ledger lying open, a page for each side */
  ledger:W("#7b4c3a","M3 14H61V56H3Z")+W("#f6eed8","M6 12Q20 7 32 13V52Q20 46 6 51Z")+W("#efe3c4","M58 12Q44 7 32 13V52Q44 46 58 51Z")+D("M10 20q9 -3 17 0M10 26q9 -3 17 0M10 32q9 -3 17 0M37 20q9 -3 17 0M37 26q9 -3 17 0",1.500)+D("M23.500 11.600V47.500M49.500 10.500V46.500",1.100,"#a3242c")+D("M10 43q9 -3 17 0M37 43q9 -3 17 0M10 45.600q9 -3 17 0M37 45.600q9 -3 17 0",.9),
  /* lose the frame: three picture frames, the last one only a dotted line */
  fade:W("#b9925e","M4 8H36V42H4Z")+W("#f6eed8","M9 13H31V37H9Z")+D("M13 20H27M13 25H27M13 30H22",1.700)+W("#ddcb9d","M24 18H50V46H24Z")+W("#f6eed8","M27 21H47V43H27Z")+D("M31 28H36M31 34H35",1.700)+`<path d="M40 28H61V58H40Z" style="fill:#fbf6e6;stroke:${INK};stroke-width:1.800;stroke-dasharray:3.200 3.200"/>`+D("M45 37H56M45 43H56M45 49H52",1.700,"#a3242c"),
  /* a paragraph in slips: three strips of paper, one of them pinned */
  slips:G("rotate(-5 32 16)",W("#f6eed8","M8 8H56V21H8Z")+D("M13 14.5H44",1.8))+G("rotate(3 32 33)",W("#f6d98a","M6 26H54V39H6Z")+D("M11 32.5H46",1.8))+G("rotate(-3 32 50)",W("#efe3c4","M10 44H58V57H10Z")+D("M15 50.5H48",1.8))+C("qr",50,12,3.2)+C("qr",49,31,3.2),
  /* sentence upgrade: a poor fire made up into a good one */
  upgrade:W("var(--wa-stone)","M9 14H55V58H9Z")+D("M9 24H17M9 34H17M9 44H17M47 24H55M47 34H55M47 44H55",.8)+W("#2f2c28","M17 24H47V58H17Z")+P("qg","M32 27C38 34 43 39 42 47C41 52 37 54 32 54S23 52 22 47C21 41 25 40 25.6 34C28.4 36 29 38 29.4 40C31 36 32.4 32 32 27Z")+P("qr","M33 38C36 42 38 44.6 37.6 48.4C37 51.4 34.6 52.4 32 52.4S27 51.4 26.6 48.6C26.4 46 28.4 45 29 43C30.4 44 30.8 45 31 46C32.4 43.6 33.2 41 33 38Z")+[22,28,34,40].map(x=>C("qk qcoal",x+1,53.4,3)).join("")+D("M18.6 50H45.4M18.6 56H45.4",1.8)+W("#e2d6b7","M5 8H59V15H5Z")+at(32,8,.2,sprig(32,32,1)),
  /* draft, revise, compare: the struck-out page and the fair copy */
  drc:G("rotate(-9 24 34)",W("#ddcb9d","M7 10H39V54H7Z")+D("M12 18H34M12 25H34M12 32H34M12 39H28",1.6)+D("M10.6 21L35 15.6M10.6 35L35 29",2,"#a3242c"))+G("rotate(5 42 36)",W("#f6eed8","M26 14H58V59H26Z")+D("M31 23H53M31 30H53M31 37H53M31 44H46",1.8)+D("M46 51l2.6 3L54 47.6",2.2,"#4f7a5c")),
  /* first sentences: an open door with the light coming out */
  leap:W(SNOW,"M4 50Q14 44 24 50V60H4ZM40 44Q50 38 60 44V60H40Z")+W("#fbf6e6","M8 24H22V46H8Z")+D("M11 29H19M11 33H19M11 37H17",1.2)+D("M20 24C26 6 40 6 48 26",1.8)+D("M42.500 21.500L48.300 27L51 19.500",1.8)+W("#7b4c3a","M42 30H57V44H42Z")+D("M49.500 30V44M45 33.500H47M52 33.500H54.500",1),
  open:W("#7b4c3a","M14 6H50V58H14Z")+W("#f6d98a","M18 10H46V58H18Z")+W("#4f7a5c","M18 10L33 15V62L18 58Z")+C("qr",29.4,37,1.7)+D("M36 26H43M36 33H43M36 40H41",2)+W(SNOW,"M7 58Q20 54 32 58T57 58V61H7Z"),
  context:S.pudding(),check:S.scales(),fix:S.lens(),timed:S.watch()};
 ART.write={};for(const k in WR)ART.write[k]=emb(WR[k],"em-w-"+k);
 /* and beside the tool’s own heading */
 if(ART.page)for(const k in WR)ART.page["write."+k]=ART.write[k];

 /* ================= THE POSTCARDS: 360 by 190, one for the preface and one for each stave ================= */
 /* a small round face: hair and hats are laid over it */
 const face=(x,y,r,o)=>{o=o||{};const e=r*.34,k=o.look||0;return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${o.skin||SKIN};stroke:${INK};stroke-width:1.1"/>`+(o.shut?D(`M${f(x-e-1.6+k)} ${f(y-r*.08)}q1.6 -1.8 3.2 0M${f(x+e-1.6+k)} ${f(y-r*.08)}q1.6 -1.8 3.2 0`,1):E("qi",f(x-e+k),f(y-r*.1),f(r*.1),f(r*.14))+E("qi",f(x+e+k),f(y-r*.1),f(r*.1),f(r*.14)))
  +`<circle cx="${f(x-r*.58+k)}" cy="${f(y+r*.26)}" r="${f(r*.2)}" style="fill:#dc7a62;opacity:.5"/><circle cx="${f(x+r*.58+k)}" cy="${f(y+r*.26)}" r="${f(r*.2)}" style="fill:#dc7a62;opacity:.5"/>`
  +(o.grin?`<path d="M${f(x-r*.36+k)} ${f(y+r*.26)}h${f(r*.72)}q-${f(r*.08)} ${f(r*.5)} -${f(r*.36)} ${f(r*.5)}t-${f(r*.36)} -${f(r*.5)}z" style="fill:#6b2320;stroke:${INK};stroke-width:.7"/>`:D(`M${f(x-r*.28+k)} ${f(y+r*(o.sad?.5:.38))}q${f(r*.28)} ${f(r*(o.sad?-.22:.24))} ${f(r*.56)} 0`,1))};
 const swag=(x0,x1,y,dip,n)=>{let o=`<path d="M${x0} ${y}Q${(x0+x1)/2} ${y+dip*2} ${x1} ${y}" style="fill:none;stroke:#4f7a5c;stroke-width:3.4"/>`+D(`M${x0} ${y}Q${(x0+x1)/2} ${y+dip*2} ${x1} ${y}`,.5);for(let i=0;i<=n;i++){const t=i/n,X=x0+(x1-x0)*t,Y=y+dip*4*t*(1-t);o+=sprig(f(X),f(Y),.34,(t-.5)*70)}return o};
 const floor=(y,c)=>W(c||"var(--wa-wood)",`M0 ${y}H360V190H0Z`)+hl(2,358,y+6,188,7,.4,.4)+[40,120,210,300,80,170,260,330].map((x,i)=>D(`M${x} ${y+6+(i%4)*7}v7`,.4)).join("");
 const pc=(k,b)=>{const id="pc-c-"+k;return plate(360,190,`<g clip-path="url(#${id})">${b}</g>`+D("M5 5H355V185H5Z",1.3)+D("M8.4 8.4H351.6V181.6H8.4Z",.5),{norule:true,cls:"st-title st-pc"}).replace("<rect",`<defs><clipPath id="${id}"><path d="M10 10H350V180H10Z"/></clipPath></defs><rect`)};
 const candle2=(x,y,h)=>`<circle class="an-gl" cx="${x}" cy="${y-h-8}" r="22" style="fill:${LIT};opacity:.3"/>`+W("#f3edda",`M${x-3.4} ${y}V${y-h}H${x+3.4}V${y}Z`)+`<g class="mv-fl">`+P("qg",`M${x} ${y-h-14}C${x+3.6} ${y-h-8} ${x+4} ${y-h-5} ${x+3} ${y-h-3}A3.4 3.4 0 0 1 ${x-3} ${y-h-3}C${x-4} ${y-h-5} ${x-3} ${y-h-9} ${x} ${y-h-14}Z`)+"</g>"+W("var(--wa-brass)",`M${x-8} ${y}H${x+8}L${x+6} ${y+4}H${x-6}Z`);
 ART.pcard={};
 /* the preface: the ghost of an idea getting up out of the book */
 ART.pcard.p=pc("p",W(mix("var(--wa-green)",46),"M0 0H360V134H0Z",";stroke:none")+vl(6,354,0,134,12,.35)
  +W("#5f7683","M246 18H336V104H246Z")+hl(247,335,20,60,4,.6,.15)+[[262,34],[284,52],[318,30],[306,70],[268,82],[326,90],[292,94]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${1.4+i%3*.5}" style="fill:${SNOW}"/>`).join("")+W(SNOW,"M246 104V98Q262 90 280 95T312 93T336 97V104Z")+D("M291 18V104M246 60H336",2.6)+D("M291 18V104M246 60H336",1.2,"var(--wa-cream)")+D("M246 18H336V104H246Z",3.4)+D("M246 18H336V104H246Z",1.6,"var(--wa-cream)")
  +W("var(--wa-red)","M236 12H262C258 44 252 74 240 112H232Z")+vl(238,256,12,60,5,.4)+W("var(--wa-red)","M346 12H322C326 44 334 74 344 112H352Z")+D("M228 12H354",3.4)
  +floor(134)+hatch("M96 172Q168 182 246 172L240 178Q168 186 102 178Z",.6)
  +W("#7d2f2f","M92 168V130Q130 118 168 130Q206 118 246 130V168Q206 158 169 171Q130 158 92 168Z")+W("#f6eed8","M97 162V126Q132 112 168 127V165Q132 151 97 162Z")+W("#f6eed8","M241 162V126Q204 112 169 127V165Q204 151 241 162Z")+hatch("M158 122Q164 124 168 127V165Q164 162 158 160Z",.5)
  +D("M105 131Q130 123 158 130M105 138Q130 130 158 137M105 145Q130 137 158 144M105 152Q126 146 146 150M180 130Q206 123 232 131M180 137Q206 130 232 138M180 144Q206 137 232 145",.9,"#8a8371")
  +`<g class="pc-gh"><path d="M168 128C160 120 172 112 163 102C150 96 140 80 142 62C144 42 158 31 172 32C188 33 198 46 198 64C198 76 193 84 194 92C196 100 190 106 184 101C180 106 184 116 176 122C172 125 170 127 168 128Z" style="fill:#f7fafa;opacity:.93;stroke:${INK};stroke-width:1.1"/>`+hatch("M186 38C196 46 198 56 198 64C198 76 193 84 194 92C196 100 190 106 184 101C188 84 192 60 186 38Z",.28)
  +E("qi",163,58,2.3,3.2)+E("qi",179,58,2.3,3.2)+`<circle cx="156.6" cy="67" r="3.6" style="fill:#dc7a62;opacity:.4"/><circle cx="185.6" cy="67" r="3.6" style="fill:#dc7a62;opacity:.4"/>`+D("M165 68q6 5.6 12 0",1.4)+`<path d="M143 76C134 74 128 66 124 60C130 58 137 61 143 66Z" style="fill:#f7fafa;stroke:${INK};stroke-width:1.1;stroke-linejoin:round"/>`+sprig(121,57,.42,-30)+"</g>"
  +candle2(60,152,34)+at(286,132,1.1,S.quill()));
 /* the parts of a slide that a lever moves (src/features/lantern.js, c32-lever.css): lv() names a moving part; lvo() is a part
    drawn only in the lantern, for how things stood before the lever was pulled */
 const lv=(c,b)=>`<g class="lv-${c}">${b}</g>`,lvo=(c,b)=>`<g class="lv-only lv-${c}">${b}</g>`;
 /* I: Bob at his desk in the counting-house, and a very small fire */
 ART.pcard[1]=pc("1",W(mix("var(--wa-stone)",70),"M0 0H360V142H0Z",";stroke:none")+vl(0,360,0,142,22,.4)+D("M0 104H360",1)
  +W("var(--wa-wood)","M140 40H248V122H140Z")+W("#aebcc0","M146 46H242V116H146Z")+`<path d="M146 116V88q14 -9 28 -3t30 -4t38 -5V116Z" style="fill:#dfe3dc;opacity:.9"/>`+D("M168 116V72",3,"#6b757a")+`<circle cx="168" cy="67" r="13" style="fill:${LIT};opacity:.5"/><circle cx="168" cy="67" r="5" style="fill:${LIT}"/>`+D("M194 46V116M146 81H242",3)+D("M194 46V116M146 81H242",1.4,"var(--wa-wood)")
  +W("#4f5a50","M118 14H270V32H118Z")+D("M121 17H267V29H121Z",.6,"#d9c48c")+`<text x="194" y="26.4" text-anchor="middle" class="pc-sg">SCROOGE AND MARLEY</text>`
  +floor(142)
  /* the high desk, its ledger, and Bob on his stool in his comforter */
  +W("var(--wa-brown)","M22 96L104 88V98L22 106Z")+W("var(--wa-brown)","M26 105V166H34V104ZM92 99V166H100V98Z")+D("M34 134H92",2.4)+W("#f6eed8","M52 91.4L80 88.6L84 84L56 87Z")+D("M60 88.4l18 -1.8",.8)+candle2(34,95,14)
  +W("var(--wa-wood)","M100 132H126V138H100Z")+D("M103 138L99 168M123 138L127 168M101 154H125",2.6)
  +limb("M114 128L98 136L98 156",6,"#6d675c")+limb("M97 158L90 158",4.6,"#3d3a35")+W("#8a6646","M104 96C106 90 122 90 125 98L127 132H104Z")+hatch("M118 92L125 98L127 132H118Z",.5)+limb("M112 100L98 100L84 92",5,"#8a6646")+W(SKIN,"M86 94.6a3 3 0 1 1 -4 -4z")+D("M83 90L90 78",1.4,"#3d3a35")
  +face(113,80,10,{look:-3,sad:1})+W("#6f4a33","M103.4 77C102 66 126 64 124 82C122 78 121 74 116 73C112 74 107 73 103.4 77Z")+W("#f3edda","M103 90Q113 95 124 89L125 96Q113 101 102 96Z")+W("#f3edda","M118 94L128 116L121 118L113 97Z")+D("M121 118l-.6 4M124.6 117l0 4M128 116l.8 3.6",1)
  /* the grate, with one coal in it */
  +W("var(--wa-stone)","M272 82H342V150H272Z")+hatch("M334 82H342V150H334Z",.5)+W("#e2d6b7","M266 74H348V83H266Z")+W("#2f2c28","M284 98H330V150H284Z")+`<circle class="an-gl" cx="307" cy="131" r="15" style="fill:#e8883a;opacity:.24"/>`+P("qk qcoal","M300 133C299 128 303 125 308 125.4C313 126 315.6 129 314.6 133Z")+`<path d="M303 131.4q3 -3.6 8 -1.6" style="fill:none;stroke:#f0a04a;stroke-width:1.8;stroke-linecap:round"/>`+D("M287 134H327M287 140H327M287 146H327M289 131V149M301 134V149M313 134V149M325 131V149",1.6,"#9a978c")+W("#54584f","M282 150H332V153.6H282Z"));
 /* II: the Fezziwigs' ball: the fiddler up on the desk, and the two of them in the middle of the floor */
 const dress=(x,y,c,o)=>W(c,`M${x-9} ${y-46}C${x-6} ${y-52} ${x+6} ${y-52} ${x+9} ${y-46}L${x+7} ${y-32}C${x+22} ${y-24} ${x+27} ${y-10} ${x+28} ${y}H${x-28}C${x-27} ${y-10} ${x-22} ${y-24} ${x-7} ${y-32}Z`)+D(`M${x-14} ${y-20}C${x-18} ${y-12} ${x-19} ${y-6} ${x-19} ${y-1}M${x} ${y-30}V${y-1}M${x+14} ${y-20}C${x+18} ${y-12} ${x+19} ${y-6} ${x+19} ${y-1}M${x-7} ${y-32}H${x+7}`,.7)+W("#f3edda",`M${x-8} ${y-48}Q${x} ${y-40} ${x+8} ${y-48}L${x+5} ${y-51}H${x-5}Z`);
 const palm=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${SKIN};stroke:${INK};stroke-width:1"/>`;
 ART.pcard[2]=pc("2",W(mix("var(--wa-brick)",50),"M0 0H360V136H0Z",";stroke:none")+brickOn(0,360,0,136)+W("var(--wa-brown)","M0 0H360V15H0Z")+hl(0,360,4,13,4,.4,.4)+[60,180,300].map(x=>W("var(--wa-brown)",`M${x-6} 15H${x+6}V136H${x-6}Z`)+vl(x-3,x+4,15,136,3.5,.35)).join("")
  +swag(10,60,20,10,4)+swag(60,180,20,14,7)+swag(180,300,20,14,7)+swag(300,352,20,10,4)
  +[120,240].map(x=>`<circle class="an-gl" cx="${x}" cy="60" r="34" style="fill:${LIT};opacity:.34"/>`+D(`M${x} 15V44`,1.4)+W("var(--wa-iron)",`M${x-9} 50L${x-4} 44H${x+4}L${x+9} 50Z`)+W(LIT,`M${x-8} 50H${x+8}L${x+5} 68H${x-5}Z`)+W("var(--wa-iron)",`M${x-6} 68H${x+6}V72H${x-6}Z`)).join("")
  +floor(136)
  /* the desk made into an orchestra, and the fiddler: one hand holds the neck of the fiddle, the other draws the bow */
  +W("var(--wa-wood)","M18 112L78 108V118L18 122Z")+W("var(--wa-wood)","M22 121H74V160H22Z")+D("M22 134H74M48 121V160",.9)+limb("M42 108L41 94",5,"#5d5a52")+limb("M52 107L53 94",5,"#5d5a52")+limb("M41 109.4H36.6",4,"#3d3a35")+limb("M53 108.4H57.4",4,"#3d3a35")+W("#3f5b6b","M36 72C38 66 56 66 58 72L59 97H35Z")+D("M47 68V97",.7)+face(47,58,9,{shut:1,grin:1})+W("#4a4a45","M37.6 55C36 46 58 45 56.6 55C52 50 42 50 37.6 55Z")
  +limb("M56 75L65 82L71 71",4.6,"#3f5b6b")
  +G("translate(-4.6 1.4) rotate(-16 62 72) translate(8.7 10.1) scale(.86)",W("#a5673b","M52 68C56 65 60 66 62 69C64 66 69 65 72 68C74 71 73 75 70 76C67 76.6 64 75 62 73.6C60 75.6 56 76.6 54 75.6C51 74 50.6 70 52 68Z")+W("#3d3a35","M71 70.4H88V73H71Z")+C("qk",88.4,71.7,1.7))+palm(71.6,69.6,2.5)
  +D("M40 88.4L65 57.6",1.4)+limb("M38 75L30 84L40.4 86.4",4.6,"#3f5b6b")+palm(42.6,86.2,2.6)
  /* Mrs Fezziwig, one vast substantial smile, and Mr Fezziwig, cutting: hand in hand, one leg under him and the other kicked out, heel first */
  +dress(208,166,"#a4433f")+limb("M201 121L194 111.6L186.4 103.6",5,"#a4433f")+limb("M215 121L225 115.4L230 105.6",5,"#a4433f")+palm(231,103.4,2.8)+face(208,108,11,{grin:1,look:-2})+W("#f3edda","M196 105C193 92 223 92 220 105C214 100 202 100 196 105Z")+W("var(--wa-red)","M197 101Q208 94 219 101L219.6 104.6Q208 98 196.6 104.6Z")
  +lv("fez",lv("lega",limb("M157.4 145L156.6 158",4.8,"#f3edda")+limb("M157 160.4H164.4",4.6,"#3d3a35")+limb("M156.6 130L157.4 144",7.4,"#7f5e41"))+lv("legb",limb("M133.4 138.4L121.6 144.6",4.8,"#f3edda")+limb("M119.6 145L116.2 138.4",4.6,"#3d3a35")+limb("M145.6 130L134.4 137.8",7.4,"#7f5e41"))+W("#7f5e41","M136 98C138 90 162 90 165 98L168 128C158 131 146 131 134 128Z")+W("#e4b95c","M145 95H157L158 129Q151 131 144 129Z")+D("M151 98V128",.8)+[102,110,118].map(y=>C("qk",153.6,y,.9)).join("")+limb("M163 100L174 107L183.4 103",5,"#7f5e41")+limb("M138 100L126 95.6L121 84.6",5,"#7f5e41")+palm(120,82.4,2.9)+palm(185.2,102.6,3.1)
  +face(151,80,12,{grin:1,shut:1})+W("#e0d0a8","M138.6 80C136 64 166 64 163.4 80C166 84 165 88 161 88C161 82 159 76 157 74Q151 71 145 74C143 76 141 82 141 88C137 88 136 84 138.6 80Z")+D("M140 72q3 -3 5 0M147 69q3 -3 6 0M155 70q3 -2 5 1",.8))+palm(185.2,102.6,3.1)
  /* another pair, further off, hand in hand */
  +G("translate(66 40) scale(.8)",limb("M270 126L265 144",5,"#5d5a52")+limb("M279 126L288 142",5,"#5d5a52")+limb("M264 146.4H258.4",4.2,"#3d3a35")+limb("M289.4 144L295 142.4",4.2,"#3d3a35")+W("#4f7a5c","M262 97C264 90 284 90 286 97L287 128H261Z")+D("M274 93V128",.7)+limb("M264.6 100L256 107.4L262.4 115",4.6,"#4f7a5c")+palm(264.2,116.4,2.6)+face(274,83,9.5,{grin:1,look:2})+W("#6f4a33","M264 82C261 69 287 69 284 81C280 76 270 76 264 82Z")
   +dress(319,150,"#6f8fa0")+limb("M312 105.4L305 104L300.4 95",4.4,"#6f8fa0")+limb("M326 105.4L335.4 111.4L333.4 120",4.4,"#6f8fa0")+palm(333,122.2,2.5)+face(319,92,9,{look:-2})+W("#99724a","M309 90C306 77 332 77 329 90C325 84 315 84 309 90Z")+C("qk",319,79,3)
   +limb("M283.4 100L291 104.6L297 95.6",4.6,"#4f7a5c")+palm(298.8,93.6,2.8))+"");
 /* III: the Cratchits round the table, the goose, the pudding, and the crutch by the fire */
 ART.pcard[3]=pc("3",W(mix("var(--wa-green)",34),"M0 0H360V146H0Z",";stroke:none")+vl(4,356,0,146,9,.3)+swag(96,226,17,14,8)+swag(226,352,17,14,8)
  +floor(146)
  /* the chimney corner */
  +W("var(--wa-stone)","M10 62H88V152H10Z")+brickOn(10,88,74,150)+W("#e2d6b7","M4 54H94V63H4Z")+W("#2f2c28","M24 92H74V152H24Z")+`<circle class="an-gl" cx="49" cy="126" r="34" style="fill:#e8a94a;opacity:.36"/>`+at(49,132,.74,S.flame())+D("M28 146H70M28 140H70",2,"#8c8a80")+candle2(20,54,12)+at(72,45,.32,S.jug?S.jug():S.bowl())
  +D("M100 152L88 84",4.6)+D("M100 152L88 84",2.6,"#c19a64")+D("M79 86L97 82",5.6)+D("M79 86L97 82",3.6,"#c19a64")
  /* the family, behind the cloth */
  +W("#6f8fa0","M116 140C116 112 122 106 134 106S152 112 152 140Z")+face(134,92,11,{grin:1})+W("#99724a","M122 92C119 76 149 76 146 92C142 84 126 84 122 92Z")+W("#f3edda","M126 104Q134 110 142 104L145 110Q134 116 123 110Z")
  +W("#8a6646","M210 140C210 108 218 102 232 102S254 108 254 140Z")+face(232,86,12,{grin:1,look:-1})+W("#6f4a33","M219.4 86C216 69 248 69 244.6 86C240 77 224 77 219.4 86Z")+W("#f3edda","M221 98Q232 105 243 98L246 105Q232 112 218 105Z")
  +lv("tim",W("#4f7a5c","M252 140C252 118 256 112 264 112S277 118 277 140Z")+face(264,101,9,{grin:1})+W("#5b8a53","M254 98C252 86 276 86 274 98Q264 93 254 98Z")+W("#5b8a53","M253 97Q264 91 276 98L278 101Q264 95 252 101Z")+W("#bb4540","M256 110Q264 114 272 110L273 114.6Q264 118 255 114.6Z")+lv("knife",limb("M273 118L282 126",4,"#4f7a5c")+D("M284 129V108",3.4)+D("M284 128V117",2,"#c19a64")+D("M284 116V108",1.8,"#dfe9ea")+W(SKIN,"M281 124.4a3.2 3.2 0 1 1 6 1.6z")))
  +W("#7d4a55","M164 140C164 108 170 102 182 102S200 108 200 140Z")+face(182,88,11,{grin:1,look:1})+W("#f3edda","M169.6 86C166 71 198 71 194.4 86C190 79 174 79 169.6 86Z")+W("var(--wa-red)","M170 82Q182 74 194 82L194.6 85.6Q182 78 169.4 85.6Z")+W("var(--wa-red)","M170 86L164 104L170 102L174 88ZM194 86L200 104L194 102L190 88Z")
  +W("#3f5b6b","M292 140C292 112 298 106 308 106S324 112 324 140Z")+face(308,93,10,{look:-3})+W("#6f4a33","M298 92C295 78 321 78 318 92C314 85 302 85 298 92Z")+W("#faf6ea","M296 108L304 100H312L320 108L308 114Z")
  +W("#faf6ea","M104 134H342V160Q330 166 318 160T294 160T270 160T246 160T222 160T198 160T174 160T150 160T126 160T104 160Z")+D("M104 140H342",.7)+D("M126 142V158M174 142V158M222 142V158M270 142V158M318 142V158",.5)
  +at(152,125,1.12,S.turkey())+`<g class="ll-fl"><path d="M189 124C184 115 190 111 188 103C195 106 195 99 200 95C202 102 208 98 212 91C216 98 222 98 226 95C227 102 233 101 237 103C235 110 242 115 236 124Z" style="fill:#a9cde0;opacity:.85;stroke:#5a7d92;stroke-width:.9;stroke-linejoin:round"/></g>`+at(213,122,.9,S.pudding())
  +candle2(306,133,15)+[[112,134],[250,134],[330,134]].map(([x,y])=>W("rgba(215,228,232,.8)",`M${x-5} ${y-13}H${x+5}L${x+4} ${y}H${x-4}Z`)+W("var(--wa-red)",`M${x-4.6} ${y-8}H${x+4.6}L${x+4} ${y}H${x-4}Z`)).join(""));
 /* IV: the churchyard: the Phantom's one outstretched hand, and Scrooge on his knees before the stone */
 const tree=(x,y)=>W("#4a4a42",`M${x-6} ${y}C${x-3} ${y-26} ${x-4} ${y-44} ${x-6} ${y-62}L${x+1} ${y-46}L${x+5} ${y-70}L${x+5} ${y-40}C${x+4} ${y-22} ${x+5} ${y-10} ${x+8} ${y}Z`)+D(`M${x-6} ${y-60}C${x-10} ${y-74} ${x-18} ${y-80} ${x-28} ${y-84}M${x-9} ${y-70}C${x-8} ${y-84} ${x-12} ${y-92} ${x-10} ${y-102}M${x+5} ${y-68}C${x+8} ${y-84} ${x+18} ${y-92} ${x+30} ${y-96}M${x+7} ${y-80}C${x+6} ${y-92} ${x+2} ${y-100} ${x+4} ${y-110}`,2.4)+D(`M${x-18} ${y-80}l-3 -10M${x-24} ${y-82}l-10 2M${x-11} ${y-88}l7 -8M${x+18} ${y-91}l2 -11M${x+25} ${y-94}l10 4M${x+4} ${y-98}l8 -7M${x-28} ${y-84}l-6 -6M${x+30} ${y-96}l7 -6M${x+1} ${y-46}l-14 -6l-8 2M${x+5} ${y-52}l13 -5l7 3`,1.1);
 const stone=(x,y,s,b)=>G(`translate(${x} ${y}) scale(${s})`,W("var(--wa-stone)","M-10 6V-14A10 10 0 0 1 10 -14V6Z")+hatch("M4 -22Q10 -20 10 -14V6H4Z",.5)+(b||D("M-5 -12H5M-5 -7H5",.8))+W(SNOW,"M-10.6 -15Q-8 -25 0 -25T10.6 -15Q6 -20 0 -20T-10.6 -15Z")+W(SNOW,"M-14 7Q-8 2 0 4T14 7Z"));
 ART.pcard[4]=pc("4",`<rect width="360" height="126" style="fill:#7e919b;opacity:.75"/>`+hl(0,360,4,112,3.4,.7,.12)+`<circle cx="112" cy="38" r="22" style="fill:#f6efd8;opacity:.24"/><circle cx="112" cy="38" r="12.6" style="fill:#e9e2cd;stroke:${INK};stroke-width:.7"/>`
  +W(mix("var(--wa-stone)",60,"#7e919b"),"M262 116V50H290V116ZM262 50L276 18L290 50Z")+D("M276 18V9M272.4 12.6H279.6",1.4)+W("#46525a","M271 72V62A5 5 0 0 1 281 62V72Z")+W(mix("var(--wa-stone)",60,"#7e919b"),"M290 116V78H360V116Z")+W("#54636b","M288 78L298 62H360V78Z")+snowCap(296,360,63,2.4,4)+[306,326,346].map(x=>W("#46525a",`M${x-5} 104V92A5 5 0 0 1 ${x+5} 92V104Z`)).join("")
  +W("var(--wa-stone)","M0 112H360V126H0Z")+hl(2,358,115,124,3,.35,.35)+snowCap(0,360,112,2.4,14)
  +`<rect y="126" width="360" height="64" style="fill:${SNOW}"/>`+D("M0 141Q80 131 170 139T360 135M0 162Q120 152 220 160T360 156",.6)
  +tree(46,152)+stone(92,140,.95)+stone(326,140,1.02)+stone(24,170,1.1)+stone(344,170,1.25)
  /* the stone */
  +G("translate(268 158) scale(1.9)",W("var(--wa-stone)","M-16 8V-17A16 16 0 0 1 16 -17V8Z")+hatch("M11 -29Q16 -25 16 -17V8H11Z",.45)+D("M-12.6 8V-16.6A12.6 12.6 0 0 1 12.6 -16.6V8",.4)+`<text x="-1.6" y="-14" text-anchor="middle" class="pc-gr">EBENEZER</text><text x="-1.6" y="-8.4" text-anchor="middle" class="pc-gr">SCROOGE</text>`+D("M-8 -4H7M-6 -.6H5",.6)+W(SNOW,"M-16.6 -18Q-13 -33.6 0 -33.6T16.6 -18Q9 -27.6 0 -27.6T-16.6 -18Z")+W(SNOW,"M-23 10Q-15 3 0 6T23 10Z"))
  /* the Phantom, shrouded, one hand out */
  +W("#45463f","M150 34C130 34 124 52 124 72C122 104 112 142 100 172Q128 180 154 175T204 171C194 140 184 108 178 74C176 52 170 34 150 34Z")+hatch("M164 38C174 46 176 60 178 74C184 108 194 140 204 171Q190 176 178 175C176 140 172 90 164 38Z",.6)
  +W("#1f211d","M150 46C138 46 134 58 135 70C136 82 142 90 150 90S164 82 165 70C166 58 162 46 150 46Z")+D("M137 98C134 124 128 150 120 172M152 98C152 124 150 150 146 174M166 100C170 126 174 150 180 172",1,"#7d7f74")
  +lv("arm",W("#54564d","M164 82C180 80 200 82 216 88L222 112C216 108 212 112 208 108C204 114 200 106 196 112C186 112 172 114 166 118Z")+D("M172 90C186 88 200 90 212 95M172 104C184 100 194 100 204 102",.9,"#7d7f74")
  +W("#e4e0d2","M216 92C222 91 226 92 230 93L243 95.6C245 96.4 244.6 98.8 242.6 98.8L231 98C232 100 231 102 229 102.6C230 104.6 228 106.4 226 106C224 107.6 220 106 218 104Z")+D("M231 98L225 97.4M229 102.6L223.6 101",.7))
  /* Scrooge on his knees in his nightgown */
  +G("translate(222 170)",W("#f3edda","M-18 6C-20 -4 -14 -18 -6 -24C0 -27 8 -24 10 -16C12 -8 12 0 16 6Q0 10 -18 6Z")+hatch("M-18 6C-20 -4 -14 -18 -6 -24C-8 -12 -8 -2 -6 8Z",.45)+D("M-4 -8C-4 -2 -3 2 -2 7M4 -8C5 -2 7 2 8 7",.7)+limb("M4 -16L14 -14L20 -22",4.6,"#f3edda")+W(SKIN,"M17.6 -23a2.8 2.8 0 1 1 4.6 1z")
   +face(3,-34,9.4,{look:3,sad:1})+W("#faf6ea","M-5.6 -36C-9 -32 -8 -27 -5 -26C-5 -30 -5 -33 -3.6 -35Z")+W("#f3edda","M-7 -37C-7 -47 4 -50 11 -44C13 -42 13 -40 12.6 -38Q3 -42 -7 -37ZM-6 -41C-12 -42 -18 -38 -21 -31C-16 -34 -10 -35 -6 -36Z")+D("M-6.6 -38.4Q3 -43.6 12.4 -39.4",.8)+C("qr",-21.6,-29.6,2.8)));
 /* V: Christmas morning, and Scrooge at his window in his nightcap */
 ART.pcard[5]=pc("5",`<rect width="360" height="190" style="fill:#cfe0e4"/>`+`<circle class="an-gl" cx="252" cy="52" r="52" style="fill:${LIT};opacity:.45"/>`+D(Array.from({length:18},(_,i)=>{const a=i*Math.PI/9;return `M${f(252+27*Math.cos(a))} ${f(52+27*Math.sin(a))}L${f(252+(i%2?38:46)*Math.cos(a))} ${f(52+(i%2?38:46)*Math.sin(a))}`}).join(""),1.4,"#d6a640")+`<circle cx="252" cy="52" r="20" style="fill:${LIT};stroke:${INK};stroke-width:1"/>`
  +W(mix("var(--wa-stone)",80),"M176 172V58H212V172ZM174 58H214V52H174Z")+W("#54636b","M178 52L194 18L210 52Z")+D("M194 18V8M190 12H198",1.4)+W("#46525a","M184 90V74A10 10 0 0 1 204 74V90Z")+`<g class="pc-bell">${at(194,84,.34,S.bells())}</g>`+snowCap(174,214,53,2,6)+D("M168 66q-6 7 0 15M162 62q-9 11 0 23M220 66q6 7 0 15M226 62q9 11 0 23",1.2,"#d6a640")
  +[[132,54,104,"var(--wa-brick)",70],[212,50,112,"var(--wa-stone)",86],[258,56,102,"var(--wa-brick)",80],[310,56,114,"var(--wa-cream)",90]].map(([x,w,t,c,m],i)=>W(mix(c,m),`M${x} 172V${t}L${x+w/2} ${t-20}L${x+w} ${t}V172Z`)+(i%2?hl(x+1,x+w-1,t+6,168,9,.25,.25):brickOn(x,x+w,t+3,170))+W(SNOW,`M${x-4} ${t+3}L${x+w/2} ${t-25}L${x+w+4} ${t+3}Q${x+w} ${t+7} ${x+w-4} ${t+3}L${x+w/2+9} ${t-11}Q${x+w/2+5} ${t-7} ${x+w/2} ${t-13}Q${x+w/2-4} ${t-6} ${x+w/2-9} ${t-10}L${x+5} ${t+3}Q${x} ${t+7} ${x-4} ${t+3}Z`)+win(x+w/2-7,t+8,14,16,0)+(i===3?"":win(x+w/2-18,t+34,13,16,i%2)+win(x+w/2+5,t+34,13,16,(i+1)%2))).join("")
  +`<rect y="168" width="360" height="22" style="fill:${SNOW}"/>`+D("M0 168H360",.9)+D("M130 177q40 -4 90 0t130 -1",.5)
  /* the boy in his Sunday clothes, looking up */
  +G("translate(166 176) scale(.86)",limb("M-3 -14L-4.4 -3",4.6,"#5d5a52")+limb("M4 -14L5.6 -3",4.6,"#5d5a52")+limb("M-5 -1.6H-8.6",4,"#3d3a35")+limb("M6 -1.6H9.6",4,"#3d3a35")+W("#3f5b6b","M-9 -36C-7 -41 7 -41 9 -36L10 -13H-10Z")+limb("M-7 -35L-16 -38L-20 -49",4,"#3f5b6b")+palm(-20.6,-51,2.5)+limb("M7 -35L13.4 -27L11.6 -18",4,"#3f5b6b")+palm(11.2,-16,2.5)+W("#faf6ea","M-7 -38L0 -34L7 -38L4 -42H-4Z")+face(0,-50,9,{grin:1,look:-3})+W("#6e8f70","M-10 -53C-10 -64 9 -64 10 -54Q0 -58 -10 -53Z"))
  /* the window flung up, and Scrooge as merry as a schoolboy */
  +W(mix("var(--wa-brick)",72),"M0 0H116V190H0Z")+brickOn(0,116,2,190)+hatch("M106 0H116V190H106Z",.5)+W("var(--wa-cream)","M12 22H102V126H12Z")+W("#2f3a40","M20 30H94V120H20Z")+`<path d="M20 30H94V120H20Z" style="fill:${LIT};opacity:.35"/>`+W("#dfe9ea","M20 30H94V58H20Z")+D("M57 30V58M20 44H94",1.6)+D("M20 58H94",3)
  +W("var(--wa-red)","M20 30H32C32 56 28 74 22 92H20Z")+W("var(--wa-red)","M94 30H82C82 56 86 74 92 92H94Z")
  +lv("scr",limb("M42 104L30 92L16 78",7,"#f3edda")+limb("M74 104L90 94L112 84",7,"#f3edda")+W(SKIN,"M12 80a4 4 0 1 1 6 -3.4z")+W(SKIN,"M111 87.4a4 4 0 1 1 5 -5z")+W("#f3edda","M38 126C38 104 44 98 58 98S78 104 78 126Z")+D("M58 102V124M50 104v20M66 104v20",.6)
  +face(58,84,13.4,{grin:1,shut:1,look:2})+W("#faf6ea","M44.6 82C40 88 42 94 46 95C45 90 46 86 47 83ZM71.4 82C76 88 74 94 70 95C71 90 70 86 69 83Z")+W("#f3edda","M43 80C43 64 54 58 64 60C76 62 84 70 90 82C82 78 76 74 72.6 80Q58 72 43 80Z")+D("M44 78Q58 70 72.4 78",.8)+C("qr",91,84,3.6))+lvo("sash",W("#dfe9ea","M20 58H94V120H20Z")+`<path d="M20 58H94V120H20Z" style="fill:#7e919b;opacity:.35"/>`+D("M57 58V120M20 90H94",1.6)+D("M20 119H94",3)+D("M28 82l12 -14M34 84l8 -10",1,"#fbf9f2"))
  +W("var(--wa-cream)","M6 122H108V132H6Z")+snowCap(6,108,122.6,2.6,8)+swag(14,100,134,6,6));
 /* the tools of this file, handed on to 48-lantern.js */
 Object.assign(ART.kit,{INK,SKIN,SNOW,LIT,G,mix,D,hatch,limb,win,door,house,shop,face,swag,floor,pc,candle2,tree,stone,lv,lvo});
})();
