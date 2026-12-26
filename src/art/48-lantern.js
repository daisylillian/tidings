/* THE MAGIC LANTERN: a drawn slide for every moment of the novella (ART.slide, keyed "stave.part" as in PARTS), 360 by 190,
   in the line and washes of the postcards in 47-scenes.js; five of the slides are those postcards. 25 Dec 2026.
   Everyone is cut from the same toy theatre as the portraits (45-portraits.js) and wears the same clothes there and here, so
   a pupil can name them: Scrooge's nightcap or his side hair, Bob's white comforter, Fred's red scarf, the green robe.
   fig() is the one figure: feet at (x, y), about 92 tall at scale 1; o.coat, o.legs, arms [shoulder x, elbow x, y, hand x, y].
   When Scrooge and a Spirit look on unseen, they stand at the edge of the slide and are drawn faintly (seen()).
   Shown on the Timeline, on the stave pages, in the reader and in the lantern show (src/features/lantern.js). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.pc)return;
 const {P,C,E,at,f,S,sprig,plate,hl,vl,W,brickOn,snowCap,snow,INK,SKIN,SNOW,LIT,G,mix,D,hatch,limb,win,door,house,shop,face,swag,floor,candle2,tree,stone,lv,lvo}=ART.kit;
 const st="var(--wa-stone)",br="var(--wa-brown)",wd="var(--wa-wood)",cr="var(--wa-cream)",rd="var(--wa-red)",gn="var(--wa-green)",bs="var(--wa-brass)",bk="var(--wa-brick)";
 const BLK="#4a4a45",PLUM="#7a5568",GRN="#4f7a5c",WHT="#f3edda",HAIR="#6f4a33",GREY="#cfccc0";
 const pc=(k,b)=>ART.kit.pc("s"+k.replace(".","-"),b);
 const glow=(x,y,r,o,c)=>`<circle class="an-gl" cx="${x}" cy="${y}" r="${r}" style="fill:${c||LIT};opacity:${o||.3}"/>`;
 const seen=b=>`<g style="opacity:.5">${b}</g>`;

 /* ---------- people ---------- */
 const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" style="fill:${SKIN};stroke:${INK};stroke-width:1"/>`;
 /* what moves in a slide (c23-games.css): a raised arm waves or points (mv-ar), somebody walking rocks (mv-wk), flames (mv-fl) and
    snow (mv-sn). Everything else stays still, as in a real slide with one moving slip of glass. */
 const arm=(a,c,w)=>a[4]<-49?`<g class="mv-ar" style="transform-origin:${a[0]}px -59px">${arm0(a,c,w)}</g>`:arm0(a,c,w);
 const arm0=(a,c,w)=>limb(`M${a[0]} -59L${a[1]} ${a[2]}L${a[3]} ${a[4]}`,w||5.4,c)+hand(f(a[3]+(a[3]-a[1])/Math.hypot(a[3]-a[1],a[4]-a[2])*2.2),f(a[4]+(a[4]-a[2])/Math.hypot(a[3]-a[1],a[4]-a[2])*2.2));
 const SHAPE={
  coat:(w,h)=>`M${-w*.82} -61C${-w*.5} -68 ${w*.5} -68 ${w*.82} -61C${w+2} -50 ${w+2} -40 ${w} ${h}Q0 ${h+3} ${-w} ${h}C${-w-2} -40 ${-w-2} -50 ${-w*.82} -61Z`,
  gown:(w)=>`M${-w*.82} -61C${-w*.5} -68 ${w*.5} -68 ${w*.82} -61C${w+3} -44 ${w+5} -20 ${w+6} -1H${-w-6}C${-w-5} -20 ${-w-3} -44 ${-w*.82} -61Z`,
  dress:(w)=>`M${-w*.8} -61C${-w*.5} -67 ${w*.5} -67 ${w*.8} -61L${w*.66} -43C${w+8} -35 ${w+14} -17 ${w+15} 0H${-w-15}C${-w-14} -17 ${-w-8} -35 ${-w*.66} -43Z`};
 const HAIRS={
  none:()=>"",
  short:c=>W(c,"M-11.4 0C-14 -17 14 -17 11.4 0C9 -6 4 -8 -2 -8C-7 -7 -10 -4 -11.4 0Z"),
  boy:c=>W(c,"M-11.6 1C-14 -18 14 -18 11.6 1C10 -5 6 -5 3 -8C-1 -4 -7 -5 -11.6 1Z"),
  bun:c=>C("qk",0,-14,0)+W(c,"M-5 -11A5.4 5.4 0 1 1 5 -11Z")+W(c,"M-11.6 3C-14 -16 14 -16 11.6 3C9 -5 5 -7 0 -8C-5 -7 -9 -5 -11.6 3Z"),
  long:c=>W(c,"M-11 -2C-15 -17 15 -17 11 -2C14 4 11 10 14 15C10 17 7 14 8 8C10 0 6 -6 0 -8C-6 -6 -10 0 -8 8C-7 14 -10 17 -14 15C-11 10 -14 4 -11 -2Z"),
  side:()=>W("#faf6ea","M-10.6 -3C-14.4 0 -14 6 -10.6 8C-10 4 -10 1 -9 -2ZM10.6 -3C14.4 0 14 6 10.6 8C10 4 10 1 9 -2Z")+D("M-7 -5.4l4.4 1M7 -5.4l-4.4 1",1.5,"#8b887c"),
  cap:()=>W("#faf6ea","M-10.6 -2C-14.4 1 -14 7 -10.6 9C-10 5 -10 2 -9 -1ZM10.6 -2C14 1 13.6 6 10.6 8C10 5 10 2 9 -1Z")+W(WHT,"M-12 -3C-12 -16 -3 -21 5 -19.6C15 -18 22 -11 26 -2C20 -5 15 -8 11.6 -3Q0 -9.6 -12 -3Z")+D("M-11.4 -5Q0 -11.6 11.6 -5",.8)+C("qr",26.6,-.6,3.1),
  hat:(c,b)=>W(c,"M-9 -7L-10.6 -26Q0 -29 10.6 -26L9 -7Z")+(b?W(b,"M-9.4 -11.4Q0 -14 9.4 -11.4L9 -7H-9Z"):"")+hatch("M4 -27Q8 -27 10.6 -26L9 -8H5Z",.5)+W(c,"M-15 -6Q0 -11.4 15 -6Q14 -2.4 0 -3.8T-15 -6Z"),
  bonnet:(c,h)=>W(c,"M-14 8C-19 -10 -8 -20 0 -20S19 -10 14 8C12 2 12 -6 0 -9C-12 -6 -12 2 -14 8Z")+W(h||HAIR,"M-10.4 0C-10 -8 -4 -10 0 -10S10 -8 10.4 0C7 -4 3 -5 0 -6.4C-3 -5 -7 -4 -10.4 0Z")+D("M-9 -15Q-12 -8 -13 0M9 -15Q12 -8 13 0",.7),
  mob:(h)=>W(WHT,"M-13 2C-17 -8 -12 -17 0 -17S17 -8 13 2C10 -5 6 -7 0 -8C-6 -7 -10 -5 -13 2Z")+W(h||HAIR,"M-10.6 0C-9 -6 -4 -8 0 -8.6C4 -8 9 -6 10.6 0C7 -4 4 -4.6 0 -5.4C-4 -4.6 -7 -4 -10.6 0Z"),
  flat:c=>W(c,"M-11 -3C-14 -14 -6 -17 0 -17S14 -14 11 -3Q0 -8 -11 -3Z")+W(c,"M-12 -4Q-4 -8 6 -6.6Q12 -5 16 -2Q4 -4 -12 -1.4Z")
 };
 const fig=(x,y,s,o)=>{const w=o.w||11,k=o.kind||"coat",h=o.hem||-30,leg=o.legs||"#5d5a52",ft=o.foot||"#3d3a35",st2=o.step||0,hr=o.hr||11.4,hy=o.hy||-79;
  const legs=k==="coat"?limb(`M-5 ${h+2}L${-6-st2} -4`,5.6,leg)+limb(`M5 ${h+2}L${6+st2} -4`,5.6,leg)+limb(`M${-6-st2} -2.4L${-9-st2} -2`,4.4,ft)+limb(`M${6+st2} -2.4L${9.6+st2} -2`,4.4,ft):o.feet===0?"":limb("M-5 -1.4h-3",4,ft)+limb("M5 -1.4h3",4,ft);
  const d=SHAPE[k](w,h);
  const arms=o.still?arm0:arm;
  return G(`translate(${x} ${y}) scale(${o.flip?-s:s} ${s})`,(o.step?`<g class="mv-wk">`:"")+(o.under||"")+(o.back?arms(o.back,o.sleeve||o.coat):"")+legs+W(o.coat,d)+(k==="dress"?D("M-13 -22C-17 -14 -18 -7 -18 -1M0 -40V-1M13 -22C17 -14 18 -7 18 -1M-7 -43H7",.7):k==="gown"?D("M-5 -40C-6 -24 -7 -12 -7 -2M5 -40C6 -24 7 -12 7 -2",.7):D(`M0 -61V${h+1}`,.7))
   +hatch(k==="dress"?"M6 -60L9 -61L8 -44C18 -34 24 -18 25 0H15C15 -18 11 -36 4 -44Z":`M${w*.3} -64Q${w*.7} -64 ${w*.82} -61C${w+3} -46 ${w+3} -30 ${w} ${k==="gown"?-1:h}H${w*.4}C${w*.9} -30 ${w*.8} -50 ${w*.3} -64Z`,.42)
   +(o.over||"")+(o.la===0?"":arms(o.la||[-w*.8,-w-4,-47,-w-2,-34],o.sleeve||o.coat))+(o.ra===0?"":arms(o.ra||[w*.8,w+4,-47,w+2,-34],o.sleeve||o.coat))
   +(o.mid||"")+`<g transform="translate(${o.hx||0} ${hy})">${o.behind||""}${face(0,0,hr,Object.assign({},o.f))}${o.hair?HAIRS[o.hair[0]](...o.hair.slice(1)):""}${o.top||""}</g>`+(o.step?"</g>":""))};
 const collar=W("#faf6ea","M-6.6 -64L0 -58L6.6 -64L4 -68H-4Z"),scarf=c=>W(c,"M-9.4 -67Q0 -61 9.4 -67L10 -61.4Q0 -55 -10 -61.4Z"),tails=c=>W(c,"M3 -62L9 -40L3.6 -38.4L-2 -60Z");
 const buttons=D("M2.4 -52v.1M2.4 -45v.1M2.4 -38v.1",1.8);
 /* Scrooge by day: a black coat, bald on top; by night: nightgown, plum dressing-gown, nightcap */
 const scrooge=(x,y,s,o)=>fig(x,y,s,Object.assign({coat:"#54564f",hair:["side"],over:collar+buttons,f:{sad:1}},o));
 const night=(x,y,s,o)=>fig(x,y,s,Object.assign({kind:"gown",coat:WHT,sleeve:PLUM,hair:["cap"],f:{sad:1},over:W(PLUM,"M-9 -61C-7 -65 -4 -66 -3 -65L-5 -40L-6 -1H-17C-16 -20 -14 -44 -9 -61Z")+W(PLUM,"M9 -61C7 -65 4 -66 3 -65L5 -40L6 -1H17C16 -20 14 -44 9 -61Z")+hatch("M9 -61C14 -44 16 -20 17 -1H11C11 -24 10 -44 6 -64Z",.4)+D("M-9 -36Q0 -32 9 -36",1.6,"#4f3341")},o));
 const bob=(x,y,s,o)=>fig(x,y,s,Object.assign({coat:"#8a6646",hair:["short",HAIR],mid:scarf(WHT)+W(WHT,"M2 -62L7 -36L.6 -35L-3 -60Z")+D("M1 -35l-.4 4M4 -35.4v4M6.6 -36l.6 4M.6 -41L6.4 -42",1),f:{grin:0}},o));
 const fred=(x,y,s,o)=>fig(x,y,s,Object.assign({coat:GRN,hair:["boy",HAIR],mid:scarf("#bb4540")+tails("#bb4540"),f:{grin:1}},o));
 const mrsc=(x,y,s,o)=>fig(x,y,s,Object.assign({kind:"dress",coat:"#6f8fa0",hair:["mob",HAIR],top:C("qr",-11,-8,2.6)+C("qr",11,-8,2.6),over:W(WHT,"M-6 -42H6L9 -8Q0 -4 -9 -8Z")},o));
 const tim=(x,y,s,o)=>fig(x,y,s*.62,Object.assign({coat:"#8a6646",hr:14,hy:-80,hair:["flat",BLK],mid:scarf("#bb4540")+D("M17 0V-44M10 -45H24",4.6)+D("M17 0V-44M10 -45H24",2.8,"#c19a64"),ra:[9,15,-50,17,-38],f:{}},o));
 /* the Ghost of Christmas Past: a child and an old man at once, a jet of light from its crown, holly in its hand, the cap under its arm */
 const past=(x,y,s,o)=>glow(x,y-92*s,34*s,.36)+fig(x,y,s,Object.assign({coat:"#fbf8ee",hem:-19,legs:SKIN,foot:SKIN,sleeve:SKIN,hair:["none"],f:{},
   behind:W("#fdfbf4","M-11 -4C-15 -17 15 -17 11 -4C13 4 18 8 15 16C13 20 9 17 8 22C4 26 -4 26 -8 22C-9 17 -13 20 -15 16C-18 8 -13 4 -11 -4Z")+D("M-12 4q-1 7 1 12M12 4q1 7 -1 12M-9 8q0 8 1 12M9 8q0 8 -1 12",.6,"#a39d8c"),top:W("#fdfbf4","M-11.8 3C-15 -8 -9 -14 0 -14S15 -8 11.8 3C11 -3 8 -7 3 -8.6C-3 -7 -9 -4 -11.8 3Z")+D("M-9.6 -5Q-6 -9 0 -11M9.6 -5Q7 -9 3 -11",.6,"#a39d8c")+P("qg","M0 -12C-7 -18 -6 -26 0 -36C6 -26 7 -18 0 -12Z")+P("qp","M0 -13C-3 -17 -3 -21 0 -26C3 -21 3 -17 0 -13Z")+D("M-12 -22l-6 -5M12 -22l6 -5M-8 -32l-4 -7M8 -32l4 -7",1.2,"#d6a640"),
   over:W(bs,"M-12.8 -44Q0 -40 12.8 -44L13 -39Q0 -35 -13 -39Z")+[[-9,-23,"#bb4540"],[-4,-21,"#d9b25c"],[1,-20.6,"#6f8fa0"],[6,-21.4,"#bb4540"],[10,-23,"#d9b25c"]].map(([X,Y,c])=>`<circle cx="${X}" cy="${Y}" r="2" style="fill:${c};stroke:${INK};stroke-width:.5"/>`).join("")},o));
 const cap=(x,y,r,s)=>G(`translate(${x} ${y}) rotate(${r||0}) scale(${s||1})`,W("#9c9a90","M0 -16L10 8H-10Z")+W(rd,"M-10 6H10V9H-10Z")+C("qk",0,-17,1.8));
 /* the Ghost of Christmas Present: a jolly giant in a green robe bordered with white fur, a holly wreath, dark brown curls */
 const present=(x,y,s,o)=>fig(x,y,s,Object.assign({kind:"gown",still:1,w:17,coat:"#4f7a5c",foot:SKIN,hr:12.6,hy:-80,hair:["none"],f:{},
   behind:W(HAIR,"M-11 -8C-20 -6 -20 4 -16 8C-20 14 -14 22 -8 20H8C14 22 20 14 16 8C20 4 20 -6 11 -8Z"),
   over:W(SKIN,"M-7 -64L0 -40L7 -64Z")+D("M-8 -65L0 -39L8 -65",4.8)+D("M-8 -65L0 -39L8 -65",3.4,WHT)+D("M0 -39V-3",4.8)+D("M0 -39V-3",3.4,WHT)+W(WHT,"M-23 -5Q0 -1 23 -5L23.4 0Q0 4 -23.4 0Z"),
   top:W(HAIR,"M-10 3C-9 16 -4 20 0 20S9 16 10 3C8 8 5 8.6 3 7.4Q0 6 -3 7.4C-5 8.6 -8 8 -10 3Z")+W("#6b2320","M-4.4 8.6H4.4Q4 13.6 0 13.6T-4.4 8.6Z")+W(HAIR,"M-12 -1C-14 -14 14 -14 12 -1C8 -6 4 -7 0 -7S-8 -6 -12 -1Z")+[-10,-4,3,9].map((X,i)=>sprig(X,-9-(i%3?3:0),.24,(X)*4)).join("")},o));
 const torch=(x,y,r,s)=>G(`translate(${x} ${y}) rotate(${r||0}) scale(${s||1})`,glow(0,-26,20,.36)+W(bs,"M-2.4 6L-5.4 -16H5.4L2.4 6Z")+hatch("M1 -16H5.4L2.4 6H.6Z",.5)+P("qg","M0 -40C6 -32 8 -28 7 -22C5 -17 -5 -17 -7 -22C-8 -28 -3 -32 0 -40Z")+P("qr","M0 -30C3 -26 4 -24 3 -21C1 -18.6 -1 -18.6 -3 -21C-4 -24 -1 -26 0 -30Z"));
 /* the Ghost of Christmas Yet to Come: a shroud and one outstretched hand, pointing right (flip to point left) */
 const phantom=(x,y,s,fl,nohand)=>G(`translate(${x} ${y}) scale(${fl?-s:s} ${s})`,W("#45463f","M-4 -138C-24 -138 -30 -120 -30 -100C-32 -68 -40 -30 -52 0Q-26 8 0 3T50 -1C40 -32 30 -64 24 -98C22 -120 16 -138 -4 -138Z")+hatch("M10 -134C20 -126 22 -112 24 -98C30 -64 40 -32 50 -1Q36 4 24 3C22 -32 18 -82 10 -134Z",.6)
  +W("#1f211d","M-4 -126C-16 -126 -20 -114 -19 -102C-18 -90 -12 -82 -4 -82S10 -90 11 -102C12 -114 8 -126 -4 -126Z")+D("M-17 -74C-20 -48 -26 -22 -34 0M-2 -74C-2 -48 -4 -22 -8 2M12 -72C16 -46 20 -22 26 0",1,"#7d7f74")
  +(nohand?"":W("#54564d","M10 -90C26 -92 46 -90 62 -84L68 -60C62 -64 58 -60 54 -64C50 -58 46 -66 42 -60C32 -60 18 -58 12 -54Z")+D("M18 -82C32 -84 46 -82 58 -77M18 -68C30 -72 40 -72 50 -70",.9,"#7d7f74")+W("#e4e0d2","M62 -80C68 -81 72 -80 76 -79L89 -76.4C91 -75.6 90.6 -73.2 88.6 -73.2L77 -74C78 -72 77 -70 75 -69.4C76 -67.4 74 -65.6 72 -66C70 -64.4 66 -66 64 -68Z")+D("M77 -74L71 -74.6M75 -69.4L69.6 -71",.7)));
 /* Marley: see-through, his kerchief, his chain of cash-boxes */
 const GH="#dfeaec",ghost=(x,y,s,o)=>{o=o||{};return G(`translate(${x} ${y}) scale(${o.flip?-s:s} ${s})`,`<g style="opacity:.92">`+W(GH,"M-9 -61C-6 -68 6 -68 9 -61C14 -44 14 -24 18 -4C14 2 10 -4 6 1C2 6 -2 -3 -6 2C-10 5 -13 -3 -18 -2C-14 -22 -14 -44 -9 -61Z")+hatch("M3 -65Q7 -65 9 -61C14 -44 14 -24 18 -4C15 0 12 -3 9 -1C10 -26 8 -46 3 -65Z",.3)+limb("M-8 -58L-17 -47L-24 -56",5,GH)+limb("M8 -58L20 -54L30 -62",5,GH)+D("M30 -62l5 -4M30 -62l6 -1M30 -62l6 2M-24 -56l-3 -5M-24 -56l-5 -3",1.3)
   +`<circle cx="0" cy="-79" r="11.4" style="fill:${GH};stroke:${INK};stroke-width:1.1"/>`+E("qi",-4,-79,1.7,2.2)+E("qi",4,-79,1.7,2.2)+(o.jaw?lv("jaw",W(GH,"M-8 -74C-8 -62 8 -62 8 -74Z"))+lv("mouth",`<ellipse cx="0" cy="-73" rx="3.4" ry="3.4" style="fill:#54636b;stroke:${INK};stroke-width:.7"/>`):`<ellipse cx="0" cy="-71.6" rx="2.6" ry="3.4" style="fill:#54636b;stroke:${INK};stroke-width:.7"/>`)+D("M-7 -84l5 1.6M7 -84l-5 1.6",1.2)
   +(b=>o.jaw?lv("ker",b):b)(W("#faf6ea","M-12 -84C-13 -74 -9 -67 0 -66C9 -67 13 -74 12 -84L9.4 -84C9.4 -76 6 -70 0 -70S-9.4 -76 -9.4 -84Z")+W("#faf6ea","M-12 -83Q0 -96 12 -83L10 -81Q0 -90 -10 -81Z")+W("#faf6ea","M-1 -91L-8 -97L-7 -90ZM1 -91L8 -97L7 -90Z"))+"</g>"
   +chain(-16,-32,17,-30,8,8)+chain(17,-30,34,-3,6,3)+box(37,-1,1)+box(-22,-22,.7)+G("translate(6 -16)",W("#9c9a90","M-4 -3H4V5H-4Z")+D("M-2.4 -3V-5.4a2.4 2.4 0 0 1 4.8 0V-3",1.3)))};
 const chain=(x0,y0,x1,y1,n,sag)=>{let o="";for(let i=0;i<n;i++){const t=(i+.5)/n,X=x0+(x1-x0)*t,Y=y0+(y1-y0)*t+(sag||0)*4*t*(1-t),a=Math.atan2((y1-y0)/n+(sag||0)*4*(1-2*t)/n,(x1-x0)/n)*180/Math.PI;o+=`<ellipse cx="${f(X)}" cy="${f(Y)}" rx="3.4" ry="${i%2?1:2.1}" transform="rotate(${f(a)} ${f(X)} ${f(Y)})" style="fill:none;stroke:${INK};stroke-width:1.5"/>`}return o};
 const box=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,W("#8c8a80","M-8 -5H8V6H-8Z")+D("M-8 -1.6H8",.8)+C("qg",0,1.6,1.4));
 /* the pair looking on, unseen */
 const watch=(k,x,y,s,fl)=>seen(k==="past"?past(x,y,s*.86,{flip:fl})+night(x+(fl?-30:30)*s,y+3,s,{flip:fl}):k==="present"?present(x,y,s*1.3,{flip:fl})+night(x+(fl?-46:46)*s,y+3,s,{flip:fl}):phantom(x,y,s,fl,1)+night(x+(fl?-46:46)*s,y+4,s,{flip:fl}));

 /* ---------- places ---------- */
 const wall=(c,y,p)=>W(mix(c,p||50),`M0 0H360V${y}H0Z`,";stroke:none"),stripes=(y,g)=>vl(4,356,0,y,g||10,.32);
 const snowy=y=>`<rect y="${y}" width="360" height="${190-y}" style="fill:${SNOW}"/>`+D(`M0 ${y+12}Q90 ${y+4} 180 ${y+11}T360 ${y+8}M0 ${y+30}Q110 ${y+22} 220 ${y+30}T360 ${y+27}`,.55);
 const nightSky=(y,c)=>`<rect width="360" height="${y}" style="fill:${c||"#7e919b"};opacity:.85"/>`+hl(0,360,4,y-4,3.4,.7,.12);
 const grate=(x,y,w,h,fire)=>W(st,`M${x} ${y}H${x+w}V${y+h}H${x}Z`)+hatch(`M${x+w-8} ${y}H${x+w}V${y+h}H${x+w-8}Z`,.5)+W("#e2d6b7",`M${x-6} ${y-8}H${x+w+6}V${y+1}H${x-6}Z`)+W("#2f2c28",`M${x+12} ${y+16}H${x+w-12}V${y+h}H${x+12}Z`)
  +(fire?glow(x+w/2,y+h-20,fire>1?36:20,.36,"#e8a94a")+`<g class="mv-fl">${at(x+w/2,y+h-(fire>1?18:12),fire>1?.72:.42,S.flame())}</g>`:"")+D(`M${x+15} ${y+h-6}H${x+w-15}M${x+15} ${y+h-11}H${x+w-15}`,1.8,"#8c8a80");
 const shelf=(x,y,w,n)=>W(wd,`M${x} ${y}H${x+w}V${y+4}H${x}Z`)+Array.from({length:n},(_,i)=>{const bw=(w-6)/n,c=["#7d4a55","#4e6f58","#8a6646","#5c6f7a","#a08c5a"][i*7%5],h=[17,20,15,19,16][i*3%5];return W(c,`M${f(x+3+i*bw)} ${y}V${y-h}H${f(x+3+(i+1)*bw-1)}V${y}Z`)+D(`M${f(x+4+i*bw)} ${y-h+4}h${f(bw-3)}`,.7,"#e4d6ae")}).join("");
 const opendoor=(x,y,w,h,out)=>W("#5c4637",`M${x-5} ${y+h}V${y-6}H${x+w+5}V${y+h}Z`)+W("#a9bac2",`M${x} ${y+h}V${y}H${x+w}V${y+h}Z`)+(out||"")+D(`M${x} ${y+h}V${y}H${x+w}V${y+h}`,1.2);
 const flakes=(x,y,w,h,n,seed)=>{let o="",r=seed||5;const R=()=>{r=(r*9301+49297)%233280;return r/233280};for(let i=0;i<n;i++)o+=`<circle cx="${f(x+R()*w)}" cy="${f(y+R()*h)}" r="${f(.9+R()*1.3)}" style="fill:${SNOW};stroke:${INK};stroke-width:.25"/>`;return `<g class="mv-sn">${o}</g>`};
 const table=(x,y,w,h)=>W(wd,`M${x} ${y}H${x+w}V${y+6}H${x}Z`)+W(wd,`M${x+4} ${y+6}H${x+9}V${y+h}H${x+4}ZM${x+w-9} ${y+6}H${x+w-4}V${y+h}H${x+w-9}Z`);
 const chair=(x,y,c,fl)=>G(`translate(${x} ${y}) scale(${fl?-1:1} 1)`,W(c,"M-22 -76C-24 -84 14 -84 12 -76L10 -34H-20Z")+hatch("M4 -82Q12 -82 12 -76L10 -34H3Z",.45)+W(c,"M-24 -44H24C28 -44 28 -34 24 -34H20V-14H-22V-34H-24C-28 -34 -28 -44 -24 -44Z")+D("M-18 -14V0M16 -14V0",3.4));
 const spire=(x,y,c)=>W(c,`M${x-14} ${y}V${y-62}H${x+14}V${y}ZM${x-14} ${y-62}L${x} ${y-94}L${x+14} ${y-62}Z`)+D(`M${x} ${y-94}v-9M${x-3.6} ${y-99}h7.2`,1.4)+W("#46525a",`M${x-5} ${y-40}v-10a5 5 0 0 1 10 0v10Z`);

 const Z=ART.slide={};
 /* ================= STAVE 1 ================= */
 Z["1.1"]=ART.pcard[1];
 Z["1.2"]=pc("1.2",wall(st,142,70)+vl(0,360,0,142,22,.4)+D("M0 104H360",1)+floor(142)
  +shelf(28,44,96,11)+shelf(28,72,96,10)
  +opendoor(276,30,58,118,glow(300,60,30,.2)+`<path d="M276 148V96q14 -7 28 -2t30 -3V148Z" style="fill:#dfe3dc"/>`+flakes(278,34,54,108,26,9))+W("#4e6f58","M270 24L246 34V160L270 148Z")+D("M250 62L267 56V92L250 98ZM250 108L267 101V136L250 146Z",.8)+C("qg",251,103,2)
  /* the desk, the ledger, the candle; Scrooge behind it */
  +scrooge(94,160,1,{la:[-9,-17,-52,-4,-48],ra:[9,18,-58,25,-72],f:{sad:1,look:2}})+W(br,"M24 116H150V124H24Z")+W(br,"M30 124H144V166H30Z")+D("M68 124V166M106 124V166M50 136h2M87 136h2M124 136h2",1)+W("#f6eed8","M58 114L86 111L112 114V118L86 115L58 118Z")+D("M64 114l16 -1.6M92 112.6l14 1.4",.7)+candle2(38,115,17)
  /* Fred, all in a glow */
  +fred(214,168,1.06,{step:5,la:[-9,-23,-66,-37,-79],ra:[9,20,-70,29,-86],mid:scarf("#bb4540")+W("#bb4540","M6 -64C16 -62 22 -70 33 -65L31 -58C22 -62 15 -55 4 -58Z"),f:{grin:1,look:-2}})+sprig(173,82,.5,-20)+D("M196 72c-5 -2 -4 -7 -9 -7s-5 -5 -9 -3",1.4,"rgba(251,249,242,.95)"));
 Z["1.3"]=pc("1.3",wall(st,142,70)+vl(0,360,0,142,22,.4)+D("M0 104H360",1)+floor(142)+shelf(238,40,100,11)+shelf(238,68,100,12)
  +W(wd,"M118 26H196V92H118Z")+W("#aebcc0","M124 32H190V86H124Z")+`<path d="M124 86V64q14 -8 30 -3t36 -4V86Z" style="fill:#dfe3dc"/>`+D("M157 32V86M124 58H190",2.6)+D("M157 32V86M124 58H190",1.2,wd)
  /* two portly gentlemen, their hats off, a book and papers */
  +fig(70,168,1.04,{w:17,coat:BLK,hair:["short","#b9b3a3"],over:W("#e4b95c","M-7 -64H7L10 -31Q0 -28 -10 -31Z")+collar+buttons,la:[-13,-22,-46,-17,-33],ra:[13,24,-50,35,-54],f:{grin:0,look:2},top:`<circle cx="-2" cy="-1.2" r="3.4" style="fill:none;stroke:${INK};stroke-width:.9"/><circle cx="6" cy="-1.2" r="3.4" style="fill:none;stroke:${INK};stroke-width:.9"/>`})+G("translate(107 111) rotate(-8)",W("#f6eed8","M-9 -7H10V7H-9Z")+D("M-6 -3H7M-6 0H7M-6 3H3",.8))+G("translate(50 136) rotate(10)",W(BLK,"M-8 -12H8L7 2H-7Z")+W(BLK,"M-13 1H13V4H-13Z"))
  +fig(142,166,.98,{w:16,coat:"#7f5e41",hair:["short","#8d887a"],over:W(WHT,"M-6 -64H6L8 -31Q0 -28 -8 -31Z")+collar+buttons,la:[-12,-19,-46,-13,-34],ra:[12,23,-48,31,-59],f:{look:2}})+D("M172 109l9 -12",1.6)
  /* Scrooge, one palm up */
  +scrooge(284,168,1.04,{la:[-9,-20,-60,-31,-66],ra:[9,16,-46,11,-34],f:{sad:1,look:-2}})+W(br,"M302 118H350V126H302Z")+W(br,"M308 126H350V166H308Z")+candle2(330,117,18)+D("M247 97l-4 -5M246 101l-6 -1M247 105l-5 3",1.3));
 Z["1.4"]=pc("1.4",nightSky(176,"#6f818b")+W(mix(st,60,"#7e919b"),"M0 0H360V170H0Z")+brickOn(0,360,2,168)+glow(178,78,62,.5)
  +W("#e2d6b7","M112 170V16H244V170H232V28H124V170Z")+snowCap(110,246,16,3,8)+W("var(--td-door)","M124 28H232V170H124Z")+vl(127,230,30,168,3,.3)+W("var(--td-door2)","M134 38H170V94H134ZM186 38H222V94H186ZM134 118H170V160H134ZM186 118H222V160H186Z")+hatch("M222 28H232V170H222Z",.6)
  /* the knocker is Marley's face, with a dismal light about it */
  +G("translate(178 84) scale(1.35)",W("#8c7a4c","M-9 -3A9 9 0 1 1 9 -3C9 6 5 9 0 11C-5 9 -9 6 -9 -3Z")+D("M-4 -5l3 1.4M4 -5l-3 1.4M-3 3Q0 1.6 3 3M0 -3V1",1)+D("M-6 9a7 9 0 1 0 12 0",2.6))+lv("face",glow(178,86,30,.6,"#e9f3c4")+G("translate(178 84) scale(1.35)",`<circle r="12" style="fill:#dfe9cf;stroke:${INK};stroke-width:1"/>`+E("qi",-4.4,-1,1.8,2.4)+E("qi",4.4,-1,1.8,2.4)+D("M-7.4 -5.6l5 1.4M7.4 -5.6l-5 1.4",1.1)+`<ellipse cx="0" cy="6.4" rx="2.4" ry="2.8" style="fill:#54636b;stroke:${INK};stroke-width:.6"/>`+W("#faf6ea","M-12.4 -4C-13 6 -9 13 0 14C9 13 13 6 12.4 -4L10 -4C10 5 6 11 0 11S-10 5 -10 -4Z")+D("M-6 -10q-4 -6 -2 -10M0 -11q1 -6 -2 -11M6 -10q5 -5 3 -10",1.2)+D("M-6 15a7 7 0 1 0 12 0",2.6)))
  +W(st,"M100 170H256V178H100Z")+snowCap(98,258,170,2.4,4)+snowy(178)
  +scrooge(286,178,1.12,{hair:["hat",BLK,"#7d2f2f"],flip:1,over:collar+buttons,mid:"",la:[-9,-15,-46,-11,-34],ra:[9,19,-54,30,-56],f:{look:3,sad:1}})+at(247,113,.26,S.key(),180)
  +D("M54 178V62M46 62H62",3)+W("#54584f","M42 60H66L62 34H46Z")+`<path d="M45 58H63L60 37H48Z" style="fill:${LIT};opacity:.75"/>`+glow(54,48,26,.3)+W("#54584f","M40 34L54 24L68 34Z")+snowCap(41,67,33,1.8,3)+flakes(10,12,340,160,46,3));
 Z["1.5"]=pc("1.5",wall("#6e7f86",146,60)+stripes(146,12)+floor(146)
  +W(br,"M262 26H322V150H262Z")+W(mix(br,80,"#fff"),"M268 32H316V146H268Z")+D("M274 40H310V84H274ZM274 94H310V138H274Z",1)+C("qg",273,92,2)
  +grate(16,70,84,82,1)+[24,36,48,60,72,84].map((x,i)=>W(i%2?"#cfe0e4":"#e9e2cd",`M${x} 72h11v11h-11Z`)+D(`M${x+3} 80q3 -6 6 0`,.7,"#5a7d92")).join("")+candle2(28,61,16)
  +chair(136,166,"#7d4a55")+G("translate(130 134)",limb("M4 4L24 6L25 28",6,WHT)+limb("M25 30h7",4.4,"#a4433f"))+night(130,166,.98,{feet:0,la:[-9,-15,-46,-6,-38],ra:[9,20,-60,31,-64],f:{sad:1,look:3},hem:-20})+W("#7d4a55","M112 122H160C164 122 164 132 160 132H156V152H114V132H112Z")+limb("M140 136L160 140L161 162",6,WHT)+limb("M161 164h7",4.4,"#a4433f")+D("M116 152V166M152 152V166",3.4)
  +glow(236,90,52,.34,"#dfeef2")+ghost(236,170,1.16,{flip:1,jaw:1}));
 Z["1.6"]=pc("1.6",nightSky(190,"#5f7683")+`<circle cx="60" cy="42" r="26" style="fill:#f6efd8;opacity:.22"/><circle cx="60" cy="42" r="13" style="fill:#e9e2cd;stroke:${INK};stroke-width:.7"/>`
  +[[0,44,140],[40,54,126],[90,40,146],[126,60,130],[182,46,142]].map(([x,w,t],i)=>W(mix("#54636b",80-i%2*14,"#7e919b"),`M${x} 190V${t}L${x+w/2} ${t-14}L${x+w} ${t}V190Z`)+W(SNOW,`M${x-3} ${t+2}L${x+w/2} ${t-18}L${x+w+3} ${t+2}L${x+w/2} ${t-11}Z`)+win(x+w/2-5,t+10,10,12,i===1)).join("")
  +lv("g1",ghost(66,122,.86))+lv("g2",G("translate(152 76) rotate(-14)",ghost(0,42,.72,{flip:1})))+lv("g3",G("translate(206 118) rotate(9)",ghost(0,30,.62))+box(196,150,1.5)+chain(200,142,206,128,3,0))+lv("g4",G("translate(116 58) rotate(8)",ghost(0,14,.5)))
  /* the wretched woman with an infant, on a door-step below */
  +W(st,"M66 178H132V190H66Z")+snowCap(64,134,178,2.2,4)+G("translate(98 181) scale(.56)",W("#6d675c","M-22 0C-20 -30 -12 -50 0 -54C12 -50 20 -30 22 0Z")+face(0,-54,11,{sad:1,look:2})+W("#5d5a52","M-14 -44C-17 -66 -8 -70 0 -70S17 -66 14 -44C12 -52 10 -60 0 -62C-10 -60 -12 -52 -14 -44Z")+W(WHT,"M-2 -14C-6 -24 6 -32 14 -26C20 -20 14 -10 8 -8Z")+face(11,-26,6,{shut:1}))
  /* the window, and Scrooge at it */
  +W("#3a4247","M272 22H352V160H272Z")+`<path d="M272 22H352V160H272Z" style="fill:${LIT};opacity:.3"/>`+glow(322,60,34,.3)
  +night(312,208,1.12,{flip:1,feet:0,f:{sad:1,look:3},la:[-9,-17,-48,-22,-40],ra:[9,20,-52,28,-58]})
  +W(mix(bk,62),"M250 0H360V190H250ZM276 26V146H350V26Z",";fill-rule:evenodd")+brickOn(250,268,2,190)+brickOn(268,360,158,190)+brickOn(268,360,2,16)+hatch("M250 0H258V190H250Z",.5)
  +W(cr,"M268 18H358V150H268ZM276 26V146H350V26Z",";fill-rule:evenodd")+D("M276 48H350M313 26V48",2)+W(cr,"M260 146H358V156H260Z")+snowCap(260,358,146.4,2.4,7));
 /* ================= STAVE 2 ================= */
 const bed=(x,y,w,h,c)=>W(br,`M${x-6} ${y+h}V${y}H${x+w+6}V${y+h}Z`)+W("#3a3f45",`M${x} ${y+8}H${x+w}V${y+h-30}H${x}Z`)+W(c,`M${x-9} ${y}H${x+w+9}V${y+12}Q${x+w} ${y+20} ${x+w-10} ${y+12}T${x+w-34} ${y+12}T${x+w-58} ${y+12}T${x+w-82} ${y+12}T${x+w-106} ${y+12}T${x-9} ${y+12}Z`);
 Z["2.1"]=pc("2.1",wall("#6e7f86",150,52)+stripes(150,12)+floor(150)
  +bed(24,22,168,140,"#9b3b3a")+`<path d="M24 34H192V130H24Z" style="fill:${LIT};opacity:.3"/>`
  +night(92,156,1.06,{feet:0,la:[-9,-19,-56,-26,-66],ra:[9,20,-54,28,-64],f:{sad:1,look:3}})+W("#faf6ea","M26 128C40 116 52 120 62 128Z")+W("#c9b48a","M24 126H192V160H24Z")+D("M24 134Q60 128 110 134T192 133M48 134V160M84 132V160M120 134V160M156 133V160",.6)+[[36,146],[66,148],[102,146],[138,148],[174,146]].map(([x,y],i)=>W(["#a4433f","#5c7f6b","#6f8fa0"][i%3],`M${x-7} ${y}L${x} ${y-7}L${x+7} ${y}L${x} ${y+7}Z`)).join("")
  +W("#9b3b3a","M14 22H40C44 60 40 100 34 162H14Z")+vl(18,34,24,160,5,.5)+W("#9b3b3a","M194 22H176C182 50 196 66 214 74L216 82C208 90 204 130 204 162H190C196 130 198 100 194 80C188 64 180 44 176 22Z")+D("M184 26C190 50 200 64 212 74M192 162C200 130 202 100 206 84",.7)
  +lvo("cur1",W("#9b3b3a","M14 22H110V162Q98 157 86 162T62 162T38 162T14 162Z")+vl(20,106,26,157,8,.45))+lvo("cur2",W("#9b3b3a","M108 22H204V162Q192 157 180 162T156 162T132 162T108 162Z")+vl(114,200,26,157,8,.45))
  +past(248,170,1.18,{flip:1,ra:[9,20,-62,33,-74],la:[-9,-18,-46,-12,-36]})+sprig(268,126,.6,200)+cap(276,136,14,1)
  +W("#ddcb9d","M302 60H342V104H302Z")+C("qp",322,82,15)+`<circle cx="322" cy="82" r="15" style="fill:none;stroke:${INK};stroke-width:1.4"/>`+D("M322 82V70M322 82L328 73",2)+at(322,54,.3,S.bells()));
 Z["2.2"]=pc("2.2",wall(st,146,76)+hl(0,360,8,140,22,.25,.25)+floor(146,"#a89169")
  +W(wd,"M112 18H236V104H112Z")+W("#cfe0e4","M118 24H230V98H118Z")+W(SNOW,"M118 98V84Q150 76 180 84T230 80V98Z")
  /* Ali Baba at the window, an axe in his belt, leading an ass laden with wood */
  +G("translate(218 100) scale(.66)",W("#8a7a68","M-2 -34C-6 -46 -28 -46 -34 -38L-44 -48L-46 -38C-54 -36 -58 -28 -58 -24L-48 -24L-38 -28L-36 0H-30L-28 -18H-10L-8 0H-2Z")+D("M-44 -48l-3 -9M-41 -46l1 -10",2.6)+W("#a5673b","M-32 -52H-6V-42H-32Z")+D("M-30 -47H-8M-26 -52v10M-18 -52v10",.8)+E("qi",-50,-32,1.3,1.8))
  +fig(150,101,.66,{kind:"gown",coat:"#a4433f",hair:["none"],feet:0,ra:[9,20,-50,32,-46],f:{grin:1},top:W("#f3edda","M-13 -3C-17 -13 -8 -19 0 -19S17 -13 13 -3Q0 -9 -13 -3Z")+D("M-12 -8Q0 -14 12 -7M-6 -17Q4 -12 13 -5",.8)+C("qg",0,-13,2.4),mid:W(bs,"M-12 -40H12V-34H-12Z")})
  +D("M174 24V98M118 60H230",3)+D("M174 24V98M118 60H230",1.4,wd)
  /* long forms and desks; one boy, reading; a feeble fire */
  +[[20,120],[72,120]].map(([x,y])=>W(wd,`M${x} ${y}H${x+40}V${y+5}H${x}Z`)+D(`M${x+5} ${y+5}V${y+22}M${x+35} ${y+5}V${y+22}`,2.4)).join("")+[[28,146],[92,150]].map(([x,y])=>W(wd,`M${x} ${y}H${x+52}V${y+5}H${x}Z`)+D(`M${x+6} ${y+5}V${y+24}M${x+46} ${y+5}V${y+24}`,2.6)).join("")
  +fig(214,164,.78,{coat:"#5c6f7a",hr:13,hair:["boy",HAIR],hem:-26,la:[-9,-13,-46,-3,-42],ra:[9,13,-46,4,-42],f:{shut:1},over:collar,legs:"#8a6646"})+W(wd,"M186 133H244V138H186Z")+D("M192 138V166M238 138V166",3)+G("translate(214 128)",W("#7d2f2f","M-15 5V-6Q-7 -10 0 -6Q7 -10 15 -6V5Q7 1 0 5Q-7 1 -15 5Z")+W("#f6eed8","M-13 3V-7Q-6 -10 0 -6.6Q6 -10 13 -7V3Q6 0 0 3.4Q-6 0 -13 3Z"))
  +grate(282,86,62,72,1)+watch("past",28,178,.8));
 Z["2.3"]=pc("2.3",wall(st,146,76)+hl(0,360,8,140,22,.25,.25)+floor(146,"#a89169")
  +opendoor(196,20,92,132,W(SNOW,"M196 152V112Q240 102 288 112V152Z")+G("translate(248 124)",W("#54564f","M-24 -8C-26 -26 -8 -32 6 -30L20 -30V-6H-24Z")+W("#aebcc0","M-12 -24H4V-14H-12Z")+`<circle cx="-14" cy="0" r="9" style="fill:none;stroke:${INK};stroke-width:2.4"/><circle cx="12" cy="0" r="11" style="fill:none;stroke:${INK};stroke-width:2.4"/>`+D("M-14 -9V9M-23 0H-5M12 -11V11M1 0H23",.9))+flakes(198,24,88,90,30,4))+W("#7f5e41","M294 14L326 24V172L294 154Z")+D("M300 34L320 40V84L300 80ZM300 96L320 100V148L300 140Z",.8)+C("qg",302,92,2)
  /* Fan, clapping her tiny hands, and the boy */
  +fig(168,170,.86,{coat:"#5c6f7a",hr:13,hair:["boy",HAIR],hem:-27,over:collar,legs:"#8a6646",la:[-9,-15,-46,-12,-34],ra:[9,20,-54,30,-52],f:{grin:1,look:3}})
  +fig(218,172,.74,{kind:"dress",coat:"#a4433f",hr:13.6,flip:1,hair:["bonnet","#d9bf7c",HAIR],f:{grin:1,look:3},ra:[8,20,-56,30,-54],la:[-8,-20,-62,-28,-76],over:W("#8f3431","M-11 -62Q0 -70 11 -62L17 -34Q0 -26 -17 -34Z")+W(GRN,"M0 -62L-8 -66V-57ZM0 -62L8 -66V-57Z")})
  /* the trunk, ready to be tied on the chaise */
  +W("#8a6646","M74 138H128V170H74Z")+W("#7f5e41","M72 130H130V140H72Z")+D("M88 130V170M114 130V170",2.4)+W(bs,"M97 137H105V145H97Z")+watch("past",26,176,.8));
 Z["2.4"]=ART.pcard[2];
 Z["2.5"]=pc("2.5",wall("#8d8396",148,46)+stripes(148,14)+floor(148)
  +glow(28,70,86,.26)
  +W(wd,"M134 20H226V94H134Z")+W("#5f7683","M140 26H220V88H140Z")+hl(141,219,28,60,4,.6,.15)+flakes(142,28,76,56,14,12)+D("M180 26V88M140 57H220",2.6)+D("M180 26V88M140 57H220",1.2,wd)+W("#7a5568","M128 14H146C144 40 140 66 130 98H124ZM232 14H214C216 40 220 66 230 98H236Z")
  /* a bench with a space between them, and in the space a gold coin, for the idol that has taken her place (the novella mentions no ring) */
  +W(wd,"M92 104H276V110H92ZM92 116H276V121H92Z")
  +fig(134,170,1,{kind:"dress",coat:"#4a4a52",feet:0,hair:["bun","#d9b25c"],la:[-8,-15,-46,-4,-38],ra:[8,15,-46,4,-37],f:{sad:1,look:-2},over:collar})
  +fig(238,170,1.02,{coat:"#5c4f45",legs:"#6d675c",hair:["boy","#4a3c30"],over:collar+buttons,la:[-9,-15,-46,-8,-36],ra:[9,16,-46,12,-34],f:{sad:1,look:3}})
  +W(wd,"M88 134H280V142H88Z")+D("M100 142V170M268 142V170M184 142V166",4)+W("#4a4a52","M112 134H156C160 146 162 158 162 170H106C106 158 108 146 112 134Z")+D("M122 142L118 168M134 140V168M146 142L150 168",.7)+limb("M232 136L222 142L221 164",6,"#6d675c")+limb("M244 136L252 144L253 164",6,"#6d675c")+limb("M221 166h-7",4.4,"#3d3a35")+limb("M253 166h7",4.4,"#3d3a35")
  +glow(186,128,14,.6)+E("qg",186,131,7,2.8)+E("qg",186,128,7,2.8)+E("qg",186,125,7,2.8)+P("pice","M126.6 93C128.4 96 128.2 98.4 126.6 98.4S124.8 96 126.6 93Z").replace('class="pice"',`style="fill:#a9cde0;stroke:${INK};stroke-width:.6"`)
  +G("translate(312 150)",W("#8a6646","M-24 -12H24V18H-24Z")+[[-14,-16],[0,-19],[13,-15],[-6,-22],[6,-24]].map(([x,y])=>E("qg",x,y,8,3.4)+E("qg",x,y-3,8,3.4)).join("")+D("M-24 0H24",1))+past(36,174,1.02,{ra:[9,17,-52,14,-40]}));
 const child=(x,y,s,c,h,o)=>fig(x,y,s,Object.assign({coat:c,hr:14,hair:["boy",h],hem:-28,legs:"#6d675c",f:{grin:1},over:collar},o));
 const girl=(x,y,s,c,h,o)=>fig(x,y,s,Object.assign({kind:"dress",coat:c,hr:14,hair:["long",h],f:{grin:1}},o));
 Z["2.6"]=pc("2.6",wall("#c08a6a",146,40)+stripes(146,9)+swag(20,150,16,12,7)+swag(150,280,16,12,7)+floor(146)+grate(76,66,74,86,2)+candle2(84,57,12)+candle2(142,57,12)
  +opendoor(296,28,48,122,W("#5f7683","M296 150V28H344V150Z")+flakes(298,30,44,110,16,8))
  /* Belle, a comely matron, and her daughter by the fire */
  +fig(174,166,.92,{kind:"dress",coat:"#7a5568",hair:["bun","#d9b25c"],f:{grin:1,look:2},over:collar,la:[-8,-15,-46,-6,-38],ra:[8,16,-48,24,-44]})
  +girl(204,174,.64,"#6f8fa0","#d9b25c",{ra:[8,18,-60,26,-74],f:{grin:1,look:3}})
  /* the father, laden with toys, and the children who fall on him */
  +fig(290,166,1.02,{coat:"#4e6f58",legs:"#5d5a52",flip:1,hair:["hat",BLK,"#7d2f2f"],la:[-9,-16,-48,-6,-44],ra:[9,20,-48,12,-40],over:collar,f:{grin:1}})
  +G("translate(280 116)",W("#d9b25c","M-15 -8H8V8H-15Z")+D("M-4 -8V8M-15 0H8",1.6,"#a4433f")+W("#6f8fa0","M-10 -20H10V-8H-10Z")+D("M0 -20V-8",1.6,"#f3edda")+W("#a4433f","M-4 -30A5 5 0 0 1 6 -30L8 -20H-6Z"))
  +child(234,174,.6,"#a4433f",HAIR,{ra:[9,20,-62,30,-78],la:[-9,-20,-60,-26,-74],step:3})+child(258,177,.54,"#d9b25c","#99724a",{ra:[9,19,-60,24,-76]})+girl(320,177,.56,"#5c7f6b",HAIR,{flip:1,ra:[8,18,-60,24,-76]})+child(122,178,.56,"#5c6f7a","#99724a",{ra:[9,18,-60,24,-76],f:{grin:1,look:3}})
  +watch("past",28,180,.8));
 /* ================= STAVE 3 ================= */
 Z["3.1"]=pc("3.1",wall(gn,150,56)+stripes(150,9)+swag(0,120,14,16,8)+swag(120,240,14,16,8)+swag(240,360,14,16,8)+floor(150)
  +glow(160,60,90,.3)
  /* a kind of throne, heaped up */
  +at(76,140,1.1,S.turkey())+at(118,158,.72,S.bowl())+at(250,146,1.05,S.pudding())+at(212,162,.66,S.oyster())
  +[[60,166,"#a4433f"],[72,168,"#c8803a"],[84,167,"#a4433f"],[48,164,"#8f9c4a"],[230,170,"#c8803a"],[242,171,"#a4433f"],[262,170,"#8f9c4a"],[274,169,"#c8803a"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="6.4" style="fill:${c};stroke:${INK};stroke-width:1"/>`+D(`M${x} ${y-6}q1 -3 3 -3`,.8)).join("")
  +D("M96 146q8 -7 16 0t16 0M206 146q8 -7 16 0t16 0",7.6)+D("M96 146q8 -7 16 0t16 0M206 146q8 -7 16 0t16 0",5.4,"#a5673b")
  +present(160,176,1.42,{ra:[14,29,-58,37,-73],la:[-14,-27,-48,-22,-33]})+torch(214,66,12,1.15)
  +at(38,122,.9,S.tree())
  /* Scrooge at the door */
  +opendoor(300,40,42,120,W("#3a3f45","M300 160V40H342V160Z"))+night(312,172,.92,{flip:1,la:[-9,-15,-48,-10,-38],ra:[9,18,-50,20,-62],f:{look:3}})+W("#7f5e41","M342 34H352V176H342Z"));
 Z["3.2"]=pc("3.2",`<rect width="360" height="190" style="fill:#c9d3d6"/>`+hl(0,360,4,60,4,.4,.1)+spire(196,132,mix(st,60,"#a9bac2"))
  +house(6,110,34,mix(bk,78),{pots:[16,88],rows:[46,76],cols:3,ww:15,lit:[1,5]}).replace(/214/g,"152")+W(SNOW,"M0 152H360V190H0Z")
  /* the fruiterer's, radiant */
  +W("#5c4637","M10 152V96H112V152Z")+W(cr,"M12 98H110V108H12Z")+`<text x="61" y="105.8" text-anchor="middle" style="font:700 7px Georgia,serif;letter-spacing:1px;fill:${INK}">FRUITERER</text>`+W(LIT,"M16 111H106V146H16Z")+[[24,138,"#a4433f"],[36,138,"#c8803a"],[48,138,"#a4433f"],[60,138,"#8f9c4a"],[72,138,"#c8803a"],[84,138,"#a4433f"],[96,138,"#8f9c4a"],[30,129,"#c8803a"],[42,129,"#8f9c4a"],[54,129,"#c8803a"],[66,129,"#a4433f"],[78,129,"#8f9c4a"],[90,129,"#c8803a"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5.2" style="fill:${c};stroke:${INK};stroke-width:.8"/>`).join("")+D("M26 111v7M44 111v9M80 111v8M98 111v7",.8)+[[26,121],[44,123],[80,122],[98,121]].map(([x,y])=>`<path d="M${x} ${y-4}q5 5 2 8h-4q-3 -3 2 -8Z" style="fill:#7d4a75;stroke:${INK};stroke-width:.7"/>`).join("")
  +house(234,120,40,mix(cr,86),{brick:0,pots:[246,330],rows:[52,82],cols:4,ww:14,lit:[2,4]}).replace(/214/g,"152")+W("#5c4637","M244 152V104H300V152Z")+W(cr,"M246 106H298V115H246Z")+`<text x="272" y="113" text-anchor="middle" style="font:700 6.6px Georgia,serif;letter-spacing:1px;fill:${INK}">BAKER</text>`+W("#e8a94a","M250 118H294V148H250Z")+glow(272,134,22,.4)+door(314,110,20,42,"#4e6f58",1)
  +snowCap(4,118,96,2.6,3)+snowCap(242,302,104,2.4,6)+snowy(152)
  /* a snowball, a shovel, a dinner on its way to the baker's */
  +fig(162,174,.72,{coat:"#8a6646",hair:["flat",BLK],la:[-9,-20,-58,-29,-68],ra:[9,18,-46,14,-34],mid:scarf("#6f8fa0"),f:{grin:1,look:-2},step:3,still:1})+`<circle cx="137" cy="116" r="3.6" style="fill:${SNOW};stroke:${INK};stroke-width:.8"/>`+""
  +fig(124,178,.68,{coat:"#5c6f7a",hair:["hat","#6d675c"],flip:1,la:[-9,-15,-46,-8,-36],ra:[9,18,-62,14,-74],f:{grin:1}})
  +fig(268,178,.84,{kind:"dress",coat:"#7a5568",hair:["bonnet","#8a6646","#99724a"],la:[-8,-15,-46,-3,-42],ra:[8,15,-46,6,-42],over:W("#8a5a70","M-11 -62Q0 -70 11 -62L15 -34Q0 -26 -15 -34Z"),f:{look:2}})+G("translate(270 142)",W(WHT,"M-15 -2Q0 6 15 -2L12 5H-12Z")+W("#a8805a","M-11 -2C-10 -11 10 -11 11 -2Z")+D("M-5 -11q-2 -4 0 -7M3 -11q-2 -4 0 -7",.9))
  /* the Spirit, sprinkling from his torch */
  +present(208,184,1.16,{ra:[14,27,-60,31,-76],la:[-14,-24,-48,-20,-34]})+torch(248,88,38,.8)+D("M274 80l3 4M280 90l4 3M270 92l2 5M278 102l3 4M288 82l4 2",1.6,"#d6a640")+flakes(10,10,340,140,24,6));
 Z["3.3"]=ART.pcard[3];
 Z["3.4"]=pc("3.4",nightSky(190,"#566d7a")+`<circle cx="306" cy="34" r="20" style="fill:#f6efd8;opacity:.2"/>`
  +D("M20 26q30 -12 60 0t60 -2M210 60q26 -10 50 0M96 58q20 -8 40 0",1,"#dfe9ea")
  +`<path d="M100 60L0 28V6L100 52Z" style="fill:${LIT};opacity:.5"/><path d="M112 60L360 26V-30L112 52Z" style="fill:${LIT};opacity:.42"/>`
  +`<path d="M0 118Q24 108 48 118T96 118T144 118T192 118T240 118T288 118T360 116V190H0Z" style="fill:#5c7f8c;stroke:${INK};stroke-width:1"/>`
  /* the lighthouse on its reef */
  +W("#54584f","M50 160L72 126L92 118L122 120L146 134L168 162Z")+hatch("M112 119L122 120L146 134L168 162H130Z",.6)
  +W(cr,"M90 122L96 66H118L124 122Z")+W(rd,"M92.4 100L94 86H120L121.6 100Z")+hatch("M112 66H118L124 122H114Z",.5)+W("#54584f","M91 62H123V67H91Z")+W(LIT,"M97 46H117V62H97Z")+D("M107 46V62M97 54H117",1)+W("#54584f","M94 46L107 34L120 46Z")+C("qk",107,33,2)+glow(107,54,18,.7)+W(LIT,"M101 104H113V118H101Z")
  +`<path d="M0 142Q20 130 40 142T80 142T120 144T160 142T200 142T240 142T280 142T320 142T360 142V190H0Z" style="fill:#7398a3;stroke:${INK};stroke-width:1"/>`+D("M58 144q6 -14 -2 -20M160 146q-4 -16 8 -20M52 134q-6 -4 -4 -10",2,SNOW)
  /* the ship */
  +lv("ship",G("translate(268 146) rotate(-5)",D("M-24 -8V-66M4 -8V-78M30 -8V-60",2.6)+[[-24,-62,18,24],[4,-72,22,30],[30,-56,16,22]].map(([x,y,w,h])=>W(WHT,`M${x-w/2} ${y}H${x+w/2}Q${x+w/2+5} ${y+h/2} ${x+w/2} ${y+h}H${x-w/2}Q${x-w/2+5} ${y+h/2} ${x-w/2} ${y}Z`)+D(`M${x-w/2+3} ${y+h/2}H${x+w/2+4}`,.6)).join("")+W("#7f5e41","M-46 -10H50L40 8H-34Z")+D("M-42 -4H46",1.4,"#e4d6ae")+[-26,-12,2,16,30].map(x=>`<circle cx="${x}" cy="1.4" r="2.2" style="fill:${LIT};stroke:${INK};stroke-width:.7"/>`).join("")+D("M50 -10L66 -20",2.2)+D("M-24 -66L4 -78L30 -60L64 -19",.7)+D("M-24 -66l-8 2l8 3",1.4,"#a4433f")))
  +`<path d="M0 160Q24 150 48 160T96 160T144 160T192 160T240 160T288 160T360 158V190H0Z" style="fill:#8fb0b8;stroke:${INK};stroke-width:1"/>`+D("M20 170q10 -5 20 0M90 174q12 -5 24 0M180 170q10 -5 20 0M250 176q12 -5 24 0M316 170q10 -5 20 0",1.1,SNOW)
  +lvo("ray",`<path d="M113 107L296 172L236 190L113 116Z" style="fill:#ffd98a;opacity:.55"/>`+D("M176 146q8 -4 16 0M206 160q10 -5 20 0M232 174q12 -5 24 0",1.6,"#fff6da")+glow(107,111,13,.8,"#f0a04a"))
  /* the Spirit and Scrooge, passing on above the sea */
  +seen(G("translate(196 74) rotate(26) scale(.62)",present(0,0,1.2,{ra:[14,28,-60,38,-70],feet:0})+night(-46,2,.9,{feet:0,ra:[9,20,-52,30,-50]}))));
 Z["3.5"]=pc("3.5",wall(rd,148,40)+stripes(148,9)+swag(0,120,14,14,7)+swag(120,240,14,14,7)+swag(240,360,14,14,7)+floor(148)
  +at(326,112,1.2,S.tree())
  +[[130,54],[294,54]].map(([x,y])=>glow(x,y-6,24,.4)+D(`M${x-10} ${y}H${x+10}M${x} ${y}v8`,2.4)+[-9,0,9].map(d=>W(WHT,`M${x+d-1.6} ${y}v-8h3.2v8Z`)+P("qg",`M${x+d} ${y-15}q3 5 0 7q-3 -2 0 -7Z`)).join("")).join("")
  /* Topper, blindfold, and the plump sister in the lace tucker, against the curtain */
  +fig(186,172,1.02,{coat:BLK,step:6,hair:["short","#4a3c30"],la:[-9,-22,-62,-36,-66],ra:[9,21,-66,35,-72],over:collar+buttons,f:{grin:1},top:W("#bb4540","M-12 -4Q0 -1 12 -4V3Q0 6 -12 3Z")+W("#bb4540","M11 -2L20 -8L19 -1L22 5L12 2Z")})
  +W("#7a5568","M236 10H262C266 80 262 120 270 160H232C238 120 238 80 236 10Z")+vl(242,260,12,150,6,.4)+fig(250,172,.98,{kind:"dress",w:13,coat:"#c98a8a",hair:["bun",HAIR],la:[-9,-19,-62,-14,-74],ra:[9,19,-60,24,-74],over:W("#faf6ea","M-10 -62Q0 -54 10 -62L12 -56Q0 -47 -12 -56Z"),f:{grin:1,look:-3}})
  /* Fred and his wife, laughing */
  +fred(94,168,.98,{mid:"",over:collar+buttons,la:[-9,-16,-46,-10,-36],ra:[9,20,-50,14,-40],f:{grin:1,shut:1}})+fig(131,170,.9,{kind:"dress",coat:"#6f8fa0",hair:["long","#b98a4c"],over:collar,f:{grin:1,look:2},la:[-8,-14,-46,-4,-40],ra:[8,16,-56,9,-68]})
  +fig(296,170,.9,{coat:"#7f5e41",hair:["short","#99724a"],over:collar+buttons,la:[-9,-19,-56,-9,-62],ra:[9,15,-46,10,-38],f:{grin:1,look:-2}})
  +watch("present",28,184,.74));
 const ragged=(x,y,s,g,o)=>G(`translate(${x} ${y}) scale(${s})`,limb("M-5 -20L-6 -4",4.4,"#e0cba6")+limb("M5 -20L6 -4",4.4,"#e0cba6")+W(g?"#8d8264":"#7a6f5c","M-9 -56C-6 -62 6 -62 9 -56L13 -16L8 -20L5 -13L0 -20L-5 -13L-8 -20L-13 -16Z")+D("M-6 -44l5 3M4 -34l5 -3",.9)+limb("M-8 -54L-15 -42L-9 -33",4,"#e0cba6")+limb("M8 -54L15 -42L9 -33",4,"#e0cba6")+face(0,-73,12.4,{skin:"#ecd9ae",sad:1})+D("M-7 -80l5 3M7 -80l-5 3",1.8)+(g?W("#5a4a3a","M-12 -68C-17 -90 17 -90 12 -68L16 -56L10 -58L9 -72Q0 -82 -9 -72L-10 -58L-16 -56Z"):W("#4a3c30","M-13 -72L-16 -80L-10 -80L-12 -89L-4 -85L0 -92L4 -85L12 -88L10 -80L16 -78L12 -72L6 -80L0 -78L-6 -80Z")));
 Z["3.6"]=pc("3.6",nightSky(190,"#4e636f")+snowy(156)+W("#42525b","M0 156V96H60V156ZM60 156V112H112V156ZM282 156V104H360V156Z")+snowCap(0,60,96,2.4,3)+snowCap(60,112,112,2.4,5)+snowCap(282,360,104,2.4,8)
  +spire(320,150,"#54636b")+`<circle cx="320" cy="84" r="9" style="fill:#f6eed8;stroke:${INK};stroke-width:1"/>`+D("M320 84V77M320 84L317.6 77.6",1.6)
  +glow(176,70,70,.24)
  /* the robe held open, and the two children under it */
  +G("translate(176 178) scale(1.72)",W("#4f7a5c","M-14 -61C-9 -68 9 -68 14 -61C22 -46 34 -24 44 -2Q0 6 -44 -2C-34 -24 -22 -46 -14 -61Z")+W("#2f4a3a","M-3 -50C-14 -34 -24 -18 -30 0Q0 4 30 0C24 -18 14 -34 3 -50Z")+D("M-3 -50C-14 -34 -24 -18 -30 0M3 -50C14 -34 24 -18 30 0",4.4)+D("M-3 -50C-14 -34 -24 -18 -30 0M3 -50C14 -34 24 -18 30 0",3,WHT)+D("M-24 -40L-34 -8M24 -40L34 -8",.7))
  +G("translate(176 178) scale(1.72)",limb("M-13 -58L-27 -42L-24 -24",6,"#4f7a5c")+limb("M13 -58L27 -42L24 -24",6,"#4f7a5c")+hand(-23,-21)+hand(23,-21)+G("translate(0 -78)",W("#8d887a","M-11 -8C-20 -6 -20 4 -16 8C-20 14 -14 20 -8 18H8C14 20 20 14 16 8C20 4 20 -6 11 -8Z")+face(0,0,12.6,{sad:1})+W("#a39d8c","M-10 3C-9 16 -4 20 0 20S9 16 10 3C8 8 5 8.6 3 7.4Q0 6 -3 7.4C-5 8.6 -8 8 -10 3Z")+W("#8d887a","M-12 -1C-14 -14 14 -14 12 -1C8 -6 4 -7 0 -7S-8 -6 -12 -1Z")+[-9,-3,4,10].map((X,i)=>sprig(X,-10-(i%3?2:0),.22,X*4)).join("")))
  +lv("kids",ragged(158,180,.72,0)+ragged(196,180,.72,1))+lvo("fl1",G("translate(176 178) scale(1.72)",W("#4f7a5c","M0 -51V3Q-16 3 -31 0C-24 -18 -14 -34 -3 -50Z")+D("M-8 -36C-12 -24 -16 -12 -18 0",.7)))+lvo("fl2",G("translate(176 178) scale(1.72)",W("#4f7a5c","M0 -51V3Q16 3 31 0C24 -18 14 -34 3 -50Z")+D("M8 -36C12 -24 16 -12 18 0M0 -51V3",.7)))
  +night(292,180,1.04,{flip:1,la:[-9,-19,-52,-22,-64],ra:[9,20,-60,22,-74],f:{sad:1,look:3}})+flakes(10,10,340,140,30,7));
 /* ================= STAVE 4 ================= */
 const mist=(y,o)=>`<path d="M0 ${y}Q40 ${y-12} 84 ${y}T170 ${y-2}T262 ${y}T360 ${y-4}V${y+30}Q300 ${y+18} 250 ${y+28}T130 ${y+26}T0 ${y+30}Z" style="fill:#e3e8e6;opacity:${o||.6}"/>`;
 Z["4.1"]=pc("4.1",nightSky(190,"#5b6c74")+[[0,60,92],[56,50,108],[262,54,100],[312,48,88]].map(([x,w,t],i)=>W(mix("#54636b",76,"#7e919b"),`M${x} 170V${t}L${x+w/2} ${t-16}L${x+w} ${t}V170Z`)+W(SNOW,`M${x-3} ${t+2}L${x+w/2} ${t-20}L${x+w+3} ${t+2}L${x+w/2} ${t-13}Z`)).join("")+snowy(162)+mist(104,.5)
  +lv("ph",phantom(160,180,1.14))+mist(150,.72)
  +G("translate(280 176)",W(WHT,"M-20 6C-22 -6 -16 -22 -6 -28C2 -31 12 -28 14 -18C16 -8 16 0 20 6Q0 10 -20 6Z")+W(PLUM,"M-20 6C-22 -6 -16 -22 -6 -28C-8 -16 -8 -4 -6 8ZM14 -18C16 -8 16 0 20 6L8 8C9 -4 9 -14 8 -26Z")+limb("M-6 -20L-16 -22L-22 -32",5,PLUM)+hand(-23,-34)+limb("M6 -18L-4 -14L-14 -24",5,PLUM)+hand(-16,-26)+G("translate(0 -38)",face(0,0,11.4,{sad:1,look:-3})+HAIRS.cap())));
 Z["4.2"]=pc("4.2",wall(st,150,64)+hl(0,360,8,146,14,.3,.3)+[20,104,256,340].map(x=>W("#e2d6b7",`M${x-9} 150V34H${x+9}V150Z`)+vl(x-5,x+6,38,146,4,.5)+W("#e2d6b7",`M${x-14} 34H${x+14}V26H${x-14}ZM${x-13} 150H${x+13}V158H${x-13}Z`)).join("")+W("#e2d6b7","M0 4H360V26H0Z")+`<text x="180" y="21" text-anchor="middle" style="font:700 7.4px Georgia,serif;letter-spacing:2.4px;fill:${INK}">THE EXCHANGE</text>`
  +C("qp",150,50,15)+`<circle cx="150" cy="50" r="15" style="fill:none;stroke:${INK};stroke-width:1.6"/>`+D("M150 50V40M150 50L157 54",1.8)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>C("qk",f(150+12.4*Math.sin(i*Math.PI/6)),f(50-12.4*Math.cos(i*Math.PI/6)),.9)).join("")
  +W("#cdbf9b","M0 150H360V190H0Z")+D("M0 164H360M40 150L20 190M110 150L96 190M180 150V190M250 150L264 190M320 150L340 190",.6)
  /* a knot of business men: a great fat man with a monstrous chin; one yawning; one with a red nose */
  +fig(172,176,1.04,{w:20,coat:"#5c4f45",hair:["hat",BLK,"#5c6f7a"],over:W("#e4b95c","M-8 -64H8L12 -31Q0 -28 -12 -31Z")+buttons+D("M-10 -44Q0 -38 10 -45",1.2,"#d6a640"),la:[-15,-26,-46,-18,-36],ra:[15,26,-46,18,-36],top:W(SKIN,"M-9 5C-12 14 12 14 9 5C5 10 -5 10 -9 5Z")})
  +fig(228,174,1,{coat:"#54564f",hair:["hat",BLK],over:collar+buttons,la:[-9,-15,-46,-8,-38],ra:[9,18,-60,8,-70],f:{shut:1,look:-2},top:E("qi",-1,5.4,2.6,3.6)})
  +fig(122,174,1,{coat:"#7f5e41",hair:["hat","#6d675c"],over:collar+buttons,ra:[9,18,-50,14,-40],f:{look:3},top:`<circle cx="3" cy="2.6" r="3" style="fill:#c8564a;stroke:${INK};stroke-width:.8"/>`})
  +fig(272,176,.98,{coat:"#4e6f58",hair:["short","#8d887a"],over:collar+buttons,la:[-9,-20,-52,-28,-48],f:{grin:1,look:-3}})+G("translate(238 132) scale(.8)",E("qg",0,0,6,5))
  +watch("future",40,184,.8));
 Z["4.3"]=pc("4.3",wall(br,150,62)+hl(0,360,6,146,9,.4,.4)+W("#5c4637","M0 0H360V18L300 30H60L0 18Z")+hl(0,360,4,16,4,.4,.4)+floor(150,"#8d7752")
  +glow(182,48,46,.5)+D("M182 26V38",1.4)+W("#54584f","M174 44L178 38H186L190 44Z")+W(LIT,"M175 44H189L186 58H178Z")+W("#54584f","M177 58H187V61H177Z")
  /* old iron, bones, bottles, rags */
  +shelf(18,64,70,1)+[[28,46],[40,44],[52,47],[64,44],[76,46]].map(([x,y],i)=>W(["#6e8f70","#8a5a3c","#5c7f8c","#9c9a90","#6e8f70"][i],`M${x-4} 63V${y+6}L${x-1.6} ${y+2}V${y-3}H${x+1.6}V${y+2}L${x+4} ${y+6}V63Z`)).join("")+at(38,92,.4,S.key(),30)+chain(60,84,92,88,7,6)
  /* Old Joe on his knees at the bundle, the bed-curtains, and the three who came to sell */
  +G("translate(150 172)",limb("M-6 0H12",7,"#5d5a52")+W("#6b5a3a","M-13 2C-16 -20 -10 -36 0 -38C10 -36 14 -20 12 2Z")+limb("M8 -30L20 -20L30 -8",5.4,"#6b5a3a")+hand(31,-7)+limb("M-8 -30L-2 -16L14 -8",5.4,"#6b5a3a")+hand(16,-8)+G("translate(2 -50)",face(0,0,11.4,{look:2,grin:1})+W("#d8d4c6","M-11 2C-14 -10 -6 -14 0 -13C8 -14 14 -8 11 2C9 -4 4 -6 0 -6S-9 -4 -11 2ZM-10 5C-8 16 8 16 10 5C6 10 -6 10 -10 5Z")+D("M8 5L17 8M17 8v-4",2.2)))
  +W("#9b3b3a","M176 176C172 162 188 156 198 162C210 154 230 158 232 176Z")+D("M186 164C190 170 190 172 188 176M202 162C204 168 204 172 202 176M218 162C216 168 218 172 220 176",.7)+[184,194,206,216].map(x=>`<circle cx="${x}" cy="159" r="2" style="fill:none;stroke:${INK};stroke-width:1.1"/>`).join("")
  +fig(246,170,.98,{kind:"dress",coat:"#6d675c",hair:["bonnet",BLK,"#8d887a"],la:[-8,-17,-50,-8,-42],ra:[8,17,-50,9,-42],over:W("#8a5a70","M-11 -62Q0 -70 11 -62L15 -36Q0 -28 -15 -36Z"),f:{grin:1,look:-3}})
  +fig(286,172,.92,{kind:"dress",coat:"#7a5568",hair:["mob","#99724a"],la:[-8,-16,-48,-8,-40],f:{look:-3}})+fig(324,172,1,{coat:"#3d3a35",hair:["hat","#3d3a35"],over:collar,la:[-9,-17,-48,-10,-38],f:{sad:1,look:-3}})
  +watch("future",70,186,.7));
 Z["4.4"]=pc("4.4",`<rect width="360" height="190" style="fill:#59666c"/>`+hl(0,360,4,150,4,.6,.3)+`<path d="M150 0H226L300 150H96Z" style="fill:#eef2ec;opacity:.55"/>`+W("#6a5a48","M0 150H360V190H0Z")+hl(0,360,156,188,7,.4,.4)
  /* the bare, uncurtained bed, and the sheet */
  +W(br,"M92 156V70H102V156ZM296 164V92H306V164Z")+W(br,"M96 128H302V142H96Z")+W("#e6e0cf","M98 122C98 108 116 104 134 112Z")+G("translate(404 0) scale(-1 1)",W("#f3f1e6","M102 130C104 112 118 104 132 106C146 98 160 112 176 110C210 104 240 108 262 112C272 102 284 104 290 114L304 128V150Q280 144 258 151T210 150T160 151T102 149Z")+D("M140 112C144 124 142 136 138 148M178 112C182 126 180 138 178 149M222 108C226 124 226 138 222 149M262 114C264 126 262 138 260 149M118 112C116 120 116 128 118 134",.7)+hatch("M262 112C272 102 284 104 290 114L304 128V150Q290 146 276 148C280 134 274 122 262 112Z",.45))
  +phantom(62,184,1.02)
  /* Scrooge, who cannot look */
  +night(326,182,1,{flip:1,la:[-9,-17,-54,-7,-68],ra:[9,18,-58,8,-71],f:{shut:1,sad:1}})
  +G("translate(224 176)",W("#8a7f70","M-10 0C-10 -8 4 -9 8 -2L11 0Z")+D("M-10 -1q-8 2 -12 -3",1.4)+C("qk",7,-3,.7)));
 Z["4.5"]=pc("4.5",wall("#a89a86",148,54)+hl(0,360,10,144,16,.25,.25)+floor(148)+W(wd,"M16 60H88V64H16Z")
  +W(wd,"M124 26H192V88H124Z")+W("#4a5a64","M129 31H187V83H129Z")+D("M158 31V83M129 57H187",2.4)+D("M158 31V83M129 57H187",1.1,wd)+at(222,54,.62,S.watch())
  +opendoor(286,32,54,120,W("#4a5a64","M286 152V32H340V152Z")+flakes(288,34,50,100,14,3))
  +table(96,128,64,40)+candle2(126,127,18)+W(WHT,"M138 127H156L153 123H141Z")
  +fig(196,170,1,{kind:"dress",coat:"#5c7f6b",hair:["bun","#99724a"],la:[-8,-3,-50,5,-62],ra:[8,14,-50,8,-63],over:W(WHT,"M-6 -42H6L9 -8Q0 -4 -9 -8Z"),f:{grin:0,look:3}})
  +fig(258,172,1.04,{coat:"#7f5e41",flip:1,hair:["short","#4a3c30"],over:collar+buttons,la:[-9,-16,-46,-11,-34],ra:[9,21,-52,34,-56],f:{look:3}})+G("translate(272 146) rotate(8)",W("#6d675c","M-7 -10H7L6 2H-6Z")+W("#6d675c","M-12 1H12V4H-12Z"))
  +girl(112,176,.6,"#a4433f","#99724a",{f:{look:3}})+child(136,178,.52,"#5c6f7a","#99724a",{f:{look:3}})+watch("future",50,186,.68));
 Z["4.6"]=pc("4.6",wall(gn,148,34)+vl(4,356,0,146,9,.3)+floor(148)+grate(22,60,90,92,2)+candle2(34,51,12)
  /* the vacant seat, and the crutch without an owner */
  +glow(146,132,26,.5)+W(wd,"M130 138H164V144H130Z")+D("M135 144L131 168M159 144L163 168M133 156H161",3)+D("M170 168L160 96",5)+D("M170 168L160 96",3,"#c19a64")+D("M150 98L170 94",6)+D("M150 98L170 94",3.8,"#c19a64")
  /* mother and daughters sewing in black; Peter with his book */
  +table(196,132,120,38)+candle2(256,131,20)+mrsc(218,166,.96,{coat:"#4a4a52",top:"",f:{sad:1,look:2},la:[-8,-15,-48,-2,-42],ra:[8,16,-48,6,-41]})+W("#33333a","M206 128C214 120 232 122 238 131L232 142H208Z")+W(wd,"M196 132H250V138H196Z")
  +fig(282,166,.9,{kind:"dress",coat:"#4a4a52",hair:["long",HAIR],f:{sad:1,look:-2},la:[-8,-15,-48,-4,-43],ra:[8,15,-48,4,-43]})+W(wd,"M262 132H316V138H262Z")
  +child(318,176,.74,"#5c6f7a",HAIR,{f:{shut:1},over:collar,la:[-9,-14,-48,-4,-42],ra:[9,14,-48,5,-42]})+G("translate(318 143) scale(.7)",W("#7d2f2f","M-14 5V-6Q-7 -10 0 -6Q7 -10 14 -6V5Q7 1 0 5Q-7 1 -14 5Z")+W("#f6eed8","M-12 3V-7Q-6 -10 0 -6.6Q6 -10 12 -7V3Q6 0 0 3.4Q-6 0 -12 3Z")));
 Z["4.7"]=ART.pcard[4];
 /* ================= STAVE 5 ================= */
 Z["5.1"]=ART.pcard[5];
 const sun=(x,y)=>glow(x,y,46,.45)+`<circle cx="${x}" cy="${y}" r="15" style="fill:${LIT};stroke:${INK};stroke-width:1"/>`+D(Array.from({length:14},(_,i)=>{const a=i*Math.PI/7;return `M${f(x+20*Math.cos(a))} ${f(y+20*Math.sin(a))}L${f(x+(i%2?28:34)*Math.cos(a))} ${f(y+(i%2?28:34)*Math.sin(a))}`}).join(""),1.3,"#d6a640");
 const DAYC=`<rect width="360" height="190" style="fill:#cfe0e4"/>`;
 const bird=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,W("#c99a6a","M-26 4C-30 -14 -10 -24 8 -20C24 -17 30 -4 26 8C20 20 -20 20 -26 4Z")+hatch("M8 -20C24 -17 30 -4 26 8C22 16 8 18 -2 17C14 10 18 -8 8 -20Z",.45)+D("M-14 -12Q-2 -18 10 -14M-18 -2Q-4 -10 10 -6",.9)+limb("M20 8L36 14",5,"#c99a6a")+limb("M16 13L32 22",5,"#c99a6a")+D("M36 14l6 0M36 14l4 5M32 22l6 1M32 22l3 5",1.6)+limb("M-23 -2L-33 4L-35 15",4,"#c98a7a")+C("qr",-31.4,20,2.4)+`<ellipse cx="-35.4" cy="18" rx="3.6" ry="4.2" style="fill:#c98a7a;stroke:${INK};stroke-width:1"/>`+W("#e4b95c","M-37.6 20.6L-39.6 26L-34.4 22Z")+C("qi",-36.6,17.6,.7)+sprig(-2,-20,.4,10));
 Z["5.2"]=pc("5.2",DAYC+sun(262,38)+W(mix(st,72),"M0 0H128V168H0Z")+brickOn(0,128,2,166)+W("#e2d6b7","M22 168V22H108V168H98V32H32V168Z")+snowCap(20,110,22,3,8)+W("var(--td-door)","M32 32H98V168H32Z")+vl(34,97,34,166,3,.3)+W("var(--td-door2)","M39 40H61V84H39ZM69 40H91V84H69ZM39 112H61V158H39ZM69 112H91V158H69Z")+at(65,94,.52,S.knocker())
  +[[214,50,112,bk,60],[262,46,100,st,84],[306,58,108,bk,74]].map(([x,w,t,c,m],i)=>W(mix(c,m),`M${x} 160V${t}L${x+w/2} ${t-18}L${x+w} ${t}V160Z`)+W(SNOW,`M${x-4} ${t+3}L${x+w/2} ${t-23}L${x+w+4} ${t+3}L${x+w/2} ${t-12}Z`)+win(x+w/2-16,t+12,12,15,i===1)+win(x+w/2+4,t+12,12,15,i!==1)).join("")+snowy(158)+W(st,"M14 166H118V174H14Z")+snowCap(12,120,166,2.4,5)
  +scrooge(122,176,1.06,{coat:"#54564f",la:[-9,-23,-62,-37,-70],ra:[9,20,-58,31,-64],f:{grin:1,look:3},mid:scarf("#bb4540")})
  /* the poulterer's man and the boy, and a Turkey twice the size of Tiny Tim */
  +fig(250,176,1.02,{coat:"#6f8fa0",flip:1,hair:["flat","#7f5e41"],over:W(WHT,"M-8 -58H8L11 -26H-11Z")+D("M-8 -50H8",.8),la:[-9,-12,-46,2,-44],ra:[9,20,-46,28,-44],f:{grin:1}})+child(184,178,.74,"#3f5b6b","#99724a",{hair:["flat","#6e8f70"],mid:scarf("#bb4540"),la:[-9,-19,-60,-24,-74],ra:[9,18,-60,22,-74],f:{grin:1,look:2}})+bird(248,136,1.1)+hand(236,150)+hand(261,150)
  +G("translate(324 172)",W("#3d3a35","M-30 -14V-46C-28 -56 12 -56 14 -46V-14Z")+W("#cfe0e4","M-18 -44H0V-28H-18Z")+`<circle cx="-14" cy="-4" r="14" style="fill:none;stroke:${INK};stroke-width:3"/>`+D("M-14 -18V10M-28 -4H0M-24 -14L-4 6M-4 -14L-24 6",1.1)+D("M14 -20H44",3)));
 Z["5.3"]=pc("5.3",DAYC+sun(48,40)+spire(136,140,mix(st,76))+G("translate(136 90)",`<g class="pc-bell">${at(0,2,.3,S.bells())}</g>`)
  +[[0,56,104,st,80],[56,50,96,bk,70],[166,58,104,cr,90],[222,62,92,bk,78],[284,76,102,st,84]].map(([x,w,t,c,m],i)=>W(mix(c,m),`M${x} 158V${t}L${x+w/2} ${t-18}L${x+w} ${t}V158Z`)+(c===bk?brickOn(x,x+w,t+3,157):"")+W(SNOW,`M${x-4} ${t+3}L${x+w/2} ${t-23}L${x+w+4} ${t+3}L${x+w/2} ${t-12}Z`)+win(x+w/2-17,t+12,12,16,i%2)+win(x+w/2+5,t+12,12,16,!(i%2))).join("")+door(188,128,16,30,"#4e6f58",1)+door(314,126,17,32,"#7d4a55",1)+snowy(156)
  /* the old gentleman, and Scrooge whispering a sum in his ear */
  +fig(196,178,1.08,{w:17,coat:BLK,hair:["hat",BLK,"#5c6f7a"],over:W("#e4b95c","M-7 -64H7L10 -31Q0 -28 -10 -31Z")+collar+buttons,la:[-13,-24,-50,-28,-64],ra:[13,24,-50,29,-62],f:{look:-2},top:E("qi",0,5.6,2.2,2.8)})
  +scrooge(154,178,1.08,{hair:["hat","#54564f","#a4433f"],hx:7,la:[-9,-16,-46,-11,-34],ra:[9,20,-56,27,-60],mid:scarf("#bb4540"),f:{grin:1,look:4}})
  +child(74,180,.66,"#a4433f",HAIR,{hair:["flat",BLK],ra:[9,18,-60,24,-74],f:{grin:1,look:3},mid:scarf("#6f8fa0")})+girl(102,180,.6,"#5c7f6b","#d9b25c",{hair:["bonnet","#a4433f","#d9b25c"]})+G("translate(38 176)",W("#8a7f70","M-14 -4C-14 -16 6 -16 10 -12L18 -18L20 -8L12 -4L11 6H7L6 -1H-7L-8 6H-12Z")+D("M-14 -8q-7 -2 -7 -8",2.4)+E("qi",14,-12,1,1.2))
  +fig(290,180,.94,{kind:"dress",coat:"#6f8fa0",hair:["bonnet","#7d4a55",HAIR],f:{grin:1,look:-2},over:W("#5a7d92","M-11 -62Q0 -70 11 -62L15 -36Q0 -28 -15 -36Z")}));
 Z["5.4"]=pc("5.4",wall(rd,148,38)+stripes(148,9)+swag(74,216,14,14,8)+swag(216,360,14,14,8)+floor(148)
  +W("#4a5a64","M20 24H76V156H20Z")+W("#5c4637","M14 156V16H82V156H74V26H22V156Z")+scrooge(58,172,1.08,{hair:["side"],f:{grin:1,look:3},mid:scarf("#bb4540"),la:[-9,-14,-46,-6,-38],ra:[9,14,-46,6,-39]})+G("translate(56 136)",W("#54564f","M-8 -11H8L7 2H-7Z")+W("#54564f","M-13 1H13V4H-13Z"))+W("#7f5e41","M22 26L46 34V170L22 156Z")+D("M27 44L41 49V92L27 90ZM27 102L41 105V148L27 141Z",.8)+C("qg",42,100,2)
  +fred(130,170,1.06,{mid:"",over:collar+buttons,la:[-9,-22,-64,-33,-80],ra:[9,20,-68,27,-86],step:4,f:{grin:1,look:-3}})
  +fig(212,164,.92,{kind:"dress",coat:"#6f8fa0",hair:["long","#b98a4c"],over:collar,f:{grin:1,look:-3},ra:[8,15,-48,4,-42]})+fig(256,162,.94,{coat:BLK,hair:["short","#4a3c30"],over:collar+buttons,f:{grin:1,look:-3},la:[-9,-19,-60,-22,-74]})+fig(302,164,.92,{kind:"dress",w:13,coat:"#c98a8a",hair:["bun",HAIR],over:W("#faf6ea","M-10 -62Q0 -54 10 -62L12 -56Q0 -47 -12 -56Z"),f:{grin:1,look:-3}})
  +W("#faf6ea","M180 132H346V160Q334 166 322 160T298 160T274 160T250 160T226 160T202 160T180 160Z")+D("M180 138H346",.7)+at(222,125,.8,S.turkey())+at(286,124,.72,S.pudding())+candle2(256,131,18)+D("M190 160V176M336 160V176",3.4));
 Z["5.5"]=pc("5.5",wall(st,142,74)+vl(0,360,0,142,22,.4)+D("M0 104H360",1)+floor(142)
  +W(wd,"M24 22H96V84H24Z")+W("#cfe0e4","M30 28H90V78H30Z")+W(SNOW,"M30 78V70Q46 64 60 69T90 67V78Z")+D("M60 28V78M30 53H90",2.6)+D("M60 28V78M30 53H90",1.2,wd)
  /* eighteen minutes and a half behind his time */
  +C("qp",180,44,20)+`<circle cx="180" cy="44" r="20" style="fill:none;stroke:${INK};stroke-width:2.4"/>`+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>C("qk",f(180+16*Math.sin(i*Math.PI/6)),f(44-16*Math.cos(i*Math.PI/6)),i%3?.8:1.5)).join("")+D(`M180 44L${f(180+9*Math.sin((9+18.5/60)*Math.PI/6))} ${f(44-9*Math.cos((9+18.5/60)*Math.PI/6))}`,2.8)+D(`M180 44L${f(180+14*Math.sin(18.5*Math.PI/30))} ${f(44-14*Math.cos(18.5*Math.PI/30))}`,1.8)
  /* the fires made up, and another coal-scuttle */
  +grate(254,66,86,86,2)+at(232,160,.62,S.coal())+D("M292 58c-6 -8 6 -12 0 -20",1.4,"rgba(251,249,242,.9)")
  +W(br,"M16 112H78V120H16Z")+W(br,"M22 120H72V166H22Z")+D("M22 140H72",1)+candle2(30,111,14)+D("M92 166L96 130H112L116 166M94 148H114",2.8)+W(wd,"M90 124H118V130H90Z")
  +lv("dig",scrooge(140,170,1.08,{step:7,la:[-9,-22,-64,-28,-80],ra:[9,22,-54,36,-52],f:{grin:1,look:3},mid:""}))
  +lv("bob",bob(208,172,1.06,{flip:1,step:5,la:[-9,-21,-60,-27,-74],ra:[9,18,-46,24,-38],f:{look:3},top:E("qi",1,5.8,2,2.6)})+D("M234 98L246 74",3.4)+D("M234 98L246 74",1.8,"#d9b25c"))+lv("poke",D("M186 108l5 -4M186 114l6 0M187 120l5 3",1.3,"#a3242c")));
 Z["5.6"]=pc("5.6",DAYC+sun(306,34)+[[0,62,96,bk,72],[62,52,108,st,86],[246,54,106,cr,90],[300,62,92,bk,78]].map(([x,w,t,c,m],i)=>W(mix(c,m),`M${x} 156V${t}L${x+w/2} ${t-18}L${x+w} ${t}V156Z`)+(c===bk?brickOn(x,x+w,t+3,155):"")+W(SNOW,`M${x-4} ${t+3}L${x+w/2} ${t-23}L${x+w+4} ${t+3}L${x+w/2} ${t-12}Z`)+win(x+w/2-17,t+12,12,16,1)+win(x+w/2+5,t+12,12,16,i%2)).join("")+door(20,124,17,32,"#4e6f58",1)+door(328,124,17,32,"#7d4a55",1)+snowy(154)
  +D("M10 60Q90 86 180 74T350 60",1)+[34,70,106,142,218,254,290,326].map((x,i)=>sprig(x,[67,73,77,78,75,73,69,65][i],.4,(i%2?14:-14))).join("")
  +bob(108,178,1,{hair:["hat","#5c4637"],ra:[9,20,-62,26,-76],f:{grin:1,look:3}})+mrsc(72,178,.94,{coat:"#6f8fa0",f:{grin:1,look:3}})
  +scrooge(182,180,1.16,{hair:["hat","#54564f","#a4433f"],mid:scarf("#bb4540"),la:[-9,-17,-46,-12,-34],ra:[9,20,-50,24,-56],f:{grin:1}})
  /* Tiny Tim, who did NOT die, on Scrooge's shoulder */
  +G("translate(203 125) scale(.62)",limb("M-4 -28L-6 -4",5.4,"#5d5a52")+limb("M5 -28L8 -4",5.4,"#5d5a52")+W("#8a6646","M-9 -61C-6 -68 6 -68 9 -61L11 -26H-11Z")+limb("M-8 -58L-20 -68L-25 -84",5.4,"#8a6646")+hand(-26,-87)+limb("M8 -58L20 -66L26 -82",5.4,"#8a6646")+hand(27,-85)+scarf("#bb4540")+G("translate(0 -80)",face(0,0,14,{grin:1})+HAIRS.flat(BLK)))
  +fred(268,178,1,{flip:1,ra:[9,20,-64,25,-80],f:{grin:1,look:2}})+girl(234,182,.62,"#a4433f","#d9b25c",{f:{grin:1,look:-3},la:[-8,-18,-60,-23,-76]})+child(302,182,.62,"#5c6f7a",HAIR,{f:{grin:1,look:-3}}));
 /* ================= BOB'S FIRE, 480 by 220 =================
    The one coal of Stave 1, and what becomes of it. ART.hearth(o): o.n coals alight out of o.tot; o.tree, the inside of the tree of
    scraps; o.goose, o.pudding, o.loaves on the table; o.bob "cold" or "warm"; o.tim true to put him by the fire. Used on the title page
    (a coal for each seal) and in Fifteen shillings a week (the coal that Bob can pay for). */
 const lump=(x,y,k,lit)=>G(`translate(${f(x)} ${f(y)}) rotate(${(k*47)%60-30})`,W(lit?["#d9642c","#c94a26","#e2813a"][k%3]:"#3a3631","M-6.6 1L-4.4 -4.8L2 -5.6L6.4 -1.6L5 4L-2.4 5.2Z")+(lit?`<path d="M-3 -1L1 -3.4L3.6 0L0 2.4Z" style="fill:#f6cd6c;stroke:none"/>`:""));
 ART.hearth=o=>{o=o||{};const tot=o.tot||16,n=Math.max(0,Math.min(tot,o.n||0)),r=n/tot,warm=r>.3,cx=172,by=172;
  const SLOT=[];[[7,0],[5,1],[4,2]].forEach(([c,row])=>{for(let i=0;i<c;i++)SLOT.push([cx+((i%2?1:-1)*Math.ceil(i/2)+(c%2?0:.5))*12.4,by-9-row*8.4])});
  const lit=n?Math.max(1,Math.round(SLOT.length*r)):0;
  const fl=(x,h,w,c)=>`<path class="hf" d="M${x} ${by-14-h}C${x+w*.9} ${by-14-h*.5} ${x+w} ${by-14-h*.2} ${x+w*.7} ${by-12}H${x-w*.7}C${x-w} ${by-14-h*.2} ${x-w*.5} ${by-14-h*.45} ${x} ${by-14-h}Z" style="fill:${c}"/>`;
  const F=lit>1?[[-26,.62,10],[-10,.95,13],[9,1.1,13],[26,.68,10]].map(([dx,k,w])=>fl(cx+dx,14+64*r*k,w*(.55+.5*r),"#e2813a")).join("")+[[-17,.6,7],[1,.8,9],[18,.6,7]].map(([dx,k,w])=>fl(cx+dx,10+52*r*k,w*(.6+.5*r),"#f6cd6c")).join(""):"";
  const stone=st,mant=78,b=[];
  b.push(`<rect width="480" height="220" style="fill:${mix(st,warm?64:58,warm?"#e8c98f":"#a9b6bb")}"/>`+hl(0,480,8,176,12,.2,.3)+W("#8d7752","M0 176H480V220H0Z")+hl(0,480,184,216,9,.6,.3)
   +`<circle class="an-gl" cx="${cx}" cy="150" r="${f(36+150*r)}" style="fill:${LIT};opacity:${f(.16+.26*r)}"/>`);
  /* the chimney-breast, the mantelpiece and what stands on it as the fire grows */
  b.push(W(stone,`M${cx-84} 176V${mant}H${cx+84}V176Z`)+hl(cx-83,cx+83,mant+12,172,12,.2,.35)+W("#e2d6b7",`M${cx-96} ${mant-9}H${cx+96}V${mant+2}H${cx-96}Z`)+W("#2f2c28",`M${cx-52} 176V112Q${cx} 86 ${cx+52} 112V176Z`)
   +W("#b9ad95",`M${cx-62} 182H${cx+62}V176H${cx-62}Z`)+D(`M${cx-46} ${by}H${cx+46}M${cx-46} ${by-9}V${by+3}M${cx+46} ${by-9}V${by+3}`,2.4,"#8a857b"));
  b.push(`<defs><clipPath id="hf-c"><path d="M${cx-51} 176V113Q${cx} 88 ${cx+51} 113V176Z"/></clipPath></defs><g clip-path="url(#hf-c)">${F}</g>`+SLOT.slice(0,lit).map(([x,y],i)=>lump(x,y,i,true)).join("")+(lit===0?lump(cx,by-9,1,false):"")+D(`M${cx-46} ${by-8}H${cx+46}M${[-32,-16,0,16,32].map(d=>`${cx+d} ${by-12}V${by}`).join("M")}`,1.6,"#6d675c"));
  b.push(((r>=.2&&!o.plain)||o.swag?swag(cx-94,cx+94,mant-4,5,8):"")+(r>=.3?candle2(cx-70,mant-9,14)+candle2(cx+70,mant-9,14):W("#f3edda",`M${cx+66} ${mant-9}V${mant-15}H${cx+73}V${mant-9}Z`))+(r>=.5&&!o.plain?at(cx-34,mant-22,.44,S.wreath()):"")+(r>=.7&&!o.plain?at(cx+32,mant-22,.42,S.bells()):"")+W("#6d4a34",`M${cx-13} ${mant-9}V${mant-13}H${cx-10}V${mant-25}A10 10 0 0 1 ${cx+10} ${mant-25}V${mant-13}H${cx+13}V${mant-9}Z`)+C("qp",cx,mant-25,7)+`<circle cx="${cx}" cy="${mant-25}" r="7" style="fill:none;stroke:${INK};stroke-width:.8"/>`+D(`M${cx} ${mant-25}V${mant-30}M${cx} ${mant-25}H${cx+3.4}`,1));
  /* the coal-scuttle: empty until the fire is well up */
  b.push(G("translate(262 196)",W("#6d675c","M-13 -16H13L9 0H-9Z")+D("M-11 -16Q0 -32 11 -16",1.8)+(r>=.45?[0,1,2,3].map(i=>lump(-8+i*5.4,-17-(i%2)*3,i,false)).join(""):"")));
  b.push(bob(56,205,1.16,warm?{ra:[9,24,-46,35,-52],f:{grin:1,look:3}}:{ra:[6,14,-42,3,-50],la:[-6,-14,-42,-3,-49],f:{sad:1,look:3}}));
  if(o.tim!==false&&r>=.25)b.push(`<g data-egg="tim">${tim(100,208,1.12,{f:{grin:1,look:-2}})}</g>`);
  if(o.table||r>=.6){b.push(table(280,158,74,42));const g=o.table||{pudding:1,goose:r>=.85};if(g.goose)b.push(at(318,143,.56,S.turkey()));else if(g.pudding)b.push(at(318,143,.5,S.pudding()));
   for(let i=0;i<Math.min(7,g.loaves||0);i++)b.push(W("#c08a4c",`M${286+(i%4)*17} ${158-(i>3?10:0)}v-6q0 -6 7 -6t7 6v6Z`)+D(`M${290+(i%4)*17} ${149-(i>3?10:0)}l2 3M${294+(i%4)*17} ${148-(i>3?10:0)}l2 3`,.7))}
  if(o.tree)b.push(`<g transform="translate(352 46) scale(1.2)">${o.tree}</g>`);
  return `<svg viewBox="0 0 480 220" class="st st-plate st-title st-pc hearth" aria-hidden="true" focusable="false" style="overflow:hidden">${b.join("")}<path d="M1 1H479V219H1Z" style="fill:none;stroke:${INK};stroke-width:2"/></svg>`};
 /* ================= THE GAMES' SCENES =================
    ART.window(o), 360 by 250: a window in a brick wall on a snowy night, for Who said it?. The blind is down and lit from behind while the
    question waits; o.who (a character's id) raises it on the speaker. ART.ladder(n,from,lit), 300 by 330: the lamplighter of Stave III on a
    ladder of four rungs, n sentences up, for Climb the ladder; o lit, the lamp is alight and the street with it. */
 const halo=id=>`<defs><radialGradient id="${id}"><stop offset="0" stop-color="#ffe7a3"/><stop offset=".45" stop-color="#ffe0a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffe0a0" stop-opacity="0"/></radialGradient></defs>`;
 ART.window=o=>{o=o||{};const b=[],x=104,y=24,w=152,h=178,who=o.who&&ART.bust?ART.bust(o.who):"";
  b.push(`<rect width="360" height="250" style="fill:#5c6a72"/>`+W("#8d5e4c","M0 0H360V222H0Z",";stroke:none")+brickOn(0,360,2,220)+`<rect width="360" height="222" style="fill:#2c3a44;opacity:.42"/>`);
  b.push(`${halo("wn-g")}<circle class="an-gl" cx="180" cy="112" r="190" style="fill:url(#wn-g);opacity:.5"/>`);
  /* the room behind the glass */
  b.push(`<defs><clipPath id="wn-c"><path d="M${x} ${y}H${x+w}V${y+h}H${x}Z"/></clipPath></defs><g clip-path="url(#wn-c)">`+W("#f0d49a",`M${x} ${y}H${x+w}V${y+h}H${x}Z`)+vl(x,x+w,y,y+h,13,.28)
   +(who?`<g transform="translate(${x+3} ${y+8}) scale(1.22)">${who}</g>`:"")
   +`<g class="wn-blind${who?" up":""}">`+W("#f3e3b8",`M${x} ${y-2}H${x+w}V${y+h-14}H${x}Z`)+hl(x+4,x+w-4,y+14,y+h-20,17,.3,.35)+W("#d9c08a",`M${x} ${y+h-20}H${x+w}V${y+h-12}H${x}Z`)+D(`M${x+w/2} ${y+h-12}v11`,1)+C("qr",x+w/2,y+h+1,2.8)+"</g></g>");
  /* the frame, its glazing bars only while the sash is shut */
  b.push(D(`M${x} ${y}H${x+w}V${y+h}H${x}Z`,7)+D(`M${x} ${y}H${x+w}V${y+h}H${x}Z`,4.6,"#f1ead6")+(who?"":D(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,4.4)+D(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,2.4,"#f1ead6")));
  b.push(W("#d8ccb0",`M${x-14} ${y-20}H${x+w+14}V${y-5}H${x-14}Z`)+snowCap(x-16,x+w+16,y-20,6,3)+W("#d8ccb0",`M${x-16} ${y+h+4}H${x+w+16}V${y+h+15}H${x-16}Z`)+snowCap(x-18,x+w+18,y+h+4,7,5));
  b.push(at(48,132,.92,S.wreath())+at(312,132,.92,S.wreath()));
  /* somebody is speaking behind the blind */
  if(!who)b.push(`<g class="wn-say">${D("M274 50q7 9 0 18M284 43q12 16 0 32M294 36q17 23 0 46",2.6,"#f3e3b8")}</g>`);
  b.push(`<path d="M0 226Q60 214 120 222T250 220T360 224V250H0Z" style="fill:${SNOW};stroke:${INK};stroke-width:1"/>`+flakes(0,0,96,214,16,7)+flakes(266,0,94,214,16,21));
  return `<svg viewBox="0 0 360 250" class="st st-plate st-title st-pc gt-win" aria-hidden="true" focusable="false" style="overflow:hidden">${b.join("")}<path d="M1 1H359V249H1Z" style="fill:none;stroke:${INK};stroke-width:2"/></svg>`};
 ART.ladder=(n,from,lit)=>{const b=[],up=k=>k*37,LX=150,by=304;
  b.push(`<rect width="300" height="330" style="fill:${lit?"#66798a":"#55646f"}"/>`+hl(0,300,6,250,4,.7,.12));
  if(lit)b.push(`${halo("ld-g")}<circle class="an-gl" cx="196" cy="78" r="190" style="fill:url(#ld-g);opacity:.8"/>`);
  /* a row of houses across the way */
  b.push([[-6,150,74],[66,122,60],[214,136,58],[262,112,60]].map(([X,H,w],i)=>W(["#7a6a62","#6a6f72","#74665c","#6b6a66"][i],`M${X} 286V${286-H}L${X+w/2} ${286-H-26}L${X+w} ${286-H}V286Z`)+snowCap(X+4,X+w-4,286-H-3,4,i+2)
   +[0,1].map(r=>[0,1].map(c=>`<rect x="${X+12+c*(w-36)}" y="${286-H+18+r*38}" width="13" height="19" style="fill:${lit?LIT:"#3c4850"};stroke:${INK};stroke-width:1"/>`).join("")).join("")).join(""));
  b.push(`<path d="M0 286Q80 274 160 283T300 280V330H0Z" style="fill:${SNOW};stroke:${INK};stroke-width:1"/>`);
  /* the lamp-post, with a bar for the ladder to lean on */
  b.push(W("#3d4a44","M192 300V104H200V300Z")+W("#3d4a44","M184 306V296H208V306Z")+D("M172 112H220",4)+W(lit?"#ffe7a3":"#98a3a3","M182 98L176 58H216L210 98Z")+D("M196 58V98",1)+W("#3d4a44","M172 58L196 38L220 58Z")+C("qk",196,35,3)+(lit?at(196,84,.5,S.flame()):""));
  /* the ladder: four rungs to climb, and feet in the snow */
  const lad=[`M${LX-14} ${by}L${LX+16} 96`,`M${LX+14} ${by}L${LX+44} 96`];b.push(D(lad.join(""),6)+D(lad.join(""),3.6,"#b98d57"));
  for(let k=1;k<=5;k++){const y=by-up(k)+4,dx=30*(by-y)/(by-96);b.push(D(`M${f(LX-14+dx)} ${y}h28`,5)+D(`M${f(LX-14+dx)} ${y}h28`,2.8,k<=n?"#e4b95c":"#b98d57"))}
  const pos=k=>[LX+30*(up(k))/(by-96),by-up(k)+2],p=pos(n),q=pos(from==null?n:from);
  b.push(`<g class="ld-man" style="--dx:${f(q[0]-p[0])}px;--dy:${f(q[1]-p[1])}px">`+fig(f(p[0]),f(p[1]),.98,{coat:"#5b6f86",hair:["hat","#4a4a45","#bb4540"],mid:scarf("#bb4540")+tails("#bb4540"),la:[-9,-15,-62,-4,-74],ra:n>=4||lit?[9,20,-74,24,-94]:[9,16,-62,14,-78],f:{grin:lit?1:0,look:2}})+"</g>");
  b.push(flakes(0,0,300,280,26,13));
  return `<svg viewBox="0 0 300 330" class="st st-plate st-title st-pc gt-lad" aria-hidden="true" focusable="false" style="overflow:hidden">${b.join("")}<path d="M1 1H299V329H1Z" style="fill:none;stroke:${INK};stroke-width:2"/></svg>`};
 /* The belfry of #soon: a bell for each job, gold once it has rung, over a church clock whose hand is turned by the timer (--turn).
    n bells, k of them rung; o.at the job in hand (its bell is outlined in red), o.now the bell that has just rung and swings. */
 ART.belfry=(n,k,o)=>{o=o||{};const b=[],w=Math.min(40,176/n),x0=150-w*n/2,all=k>=n;
  b.push(`<rect width="300" height="380" style="fill:${all?"#5f7683":"#4d5f6c"}"/>`+hl(0,300,6,300,4,.7,.12)+`<circle cx="48" cy="52" r="17" style="fill:#e9e2cd;stroke:${INK};stroke-width:.7"/>`);
  b.push([[-10,96,70],[232,104,80]].map(([X,H,wd2],i)=>W(["#74665c","#6a6f72"][i],`M${X} 346V${346-H}L${X+wd2/2} ${346-H-24}L${X+wd2} ${346-H}V346Z`)+snowCap(X+4,X+wd2-4,346-H-3,4,i+2)+[0,1].map(c=>`<rect x="${X+16+c*26}" y="${346-H+22}" width="13" height="19" style="fill:${all||c?LIT:"#3c4850"};stroke:${INK};stroke-width:1"/>`).join("")).join(""));
  b.push(W("#8b8776","M46 346V116H254V346Z")+brickOn(48,252,120,342)+W("#6d6a5d","M36 120L150 22L264 120Z")+snowCap(40,150,118,2,5)+D("M150 24V4M143 10H157",3)+W("#a7a28e","M38 116H262V126H38ZM42 206H258V214H42Z")+snowCap(40,260,116.500,3,7));
  for(let i=0;i<n;i++){const X=x0+w*i+w/2,r=w*.4,rung=i<k&&(!o.set||o.set.includes(i)),h=r*.95;
   b.push(`<path d="M${f(X-r)} 200V${f(152)}A${f(r)} ${f(r)} 0 0 1 ${f(X+r)} 152V200Z" style="fill:${rung?"#e8c877":"#2d3438"};stroke:${i===o.at?"#c9403f":INK};stroke-width:${i===o.at?3.4:1.4}"/>`);
   b.push(`<g class="sn-bell${i===o.now?" ring":""}" style="transform-origin:${f(X)}px 148px">`+D(`M${f(X)} 146V${f(157)}`,1.6)+W(rung?"#d9a63a":"#8a7a52",`M${f(X-h*.42)} 160C${f(X-h*.42)} 153 ${f(X+h*.42)} 153 ${f(X+h*.42)} 160L${f(X+h*.62)} 180L${f(X+h*.86)} 187H${f(X-h*.86)}L${f(X-h*.62)} 180Z`)+C("qk",f(X),190,2.6)+`</g>`)}
  b.push(`<circle cx="150" cy="268" r="42" style="fill:${all?"#fbe9b0":"#f1e8cc"};stroke:${INK};stroke-width:3"/><circle cx="150" cy="268" r="34" style="fill:none;stroke:${INK};stroke-width:.7"/>`+Array.from({length:12},(_,i)=>`<path d="M150 230V${i%3?235:239}" transform="rotate(${i*30} 150 268)" style="stroke:${INK};stroke-width:${i%3?1.4:2.6}"/>`).join("")+D("M150 268V244",3.4)+`<path class="sn-hand" d="M150 274V235" style="stroke:#a3242c;stroke-width:2.600;transform-origin:150px 268px"/>`+C("qk",150,268,3.4));
  b.push(W("#4e3d30","M136 346V326A14 14 0 0 1 164 326V346Z")+`<path d="M0 346Q80 336 160 344T300 341V380H0Z" style="fill:${SNOW};stroke:${INK};stroke-width:1"/>`);
  b.push(scrooge(218,372,.78,{hair:["hat",BLK,"#7d2f2f"],over:collar+buttons,la:all?[-9,-20,-60,-30,-76]:k?[-9,-15,-46,-11,-34]:[-9,-17,-62,-12,-82],ra:all?[9,20,-60,30,-76]:k?[9,15,-46,11,-34]:[9,17,-62,12,-82],f:all?{grin:1,look:-2}:k?{look:-2}:{sad:1,look:-2}}));
  b.push(flakes(6,8,288,320,34,11));
  return `<svg viewBox="0 0 300 380" class="st st-plate st-title st-pc" aria-hidden="true" focusable="false" style="overflow:hidden">${b.join("")}<path d="M1 1H299V379H1Z" style="fill:none;stroke:${INK};stroke-width:2"/></svg>`};
 /* the people and places of this file, handed on to 52-friezes.js */
 Object.assign(ART.kit,{wall,stripes,opendoor,nightSky,shelf,chair,bed,snowy,hand,box,fig,scrooge,night,bob,fred,mrsc,tim,past,present,torch,phantom,ghost,spire,glow,flakes,ragged,child,girl,collar,buttons,scarf,table,grate,sun});
 /* Scrooge at his desk on Boxing Day, writing his letter (#letter). A part of the picture for each stave marked as read (.dk1 to .dk5,
    c28-recap.css): the knocker, Fezziwig's fiddle, the pudding, the bed-curtains put back up, and Bob beside a proper fire. */
 const dk=(n,b)=>`<g class="dk dk${n}">${b}</g>`;
 ART.desk=pc("desk",wall("#7f9a86",150,58)+stripes(150,11)+floor(150)
  +W(wd,"M96 24H190V104H96Z")+W("#a9bac2","M102 30H184V98H102Z")+`<path d="M102 98V84q20 -9 41 -3t41 -5V98Z" style="fill:${SNOW}"/>`+flakes(104,32,78,50,16,7)+D("M143 30V98M102 64H184",2.6)+D("M143 30V98M102 64H184",1.2,wd)
  +dk(4,D("M82 20H204",3.4)+D("M82 20H204",1.6,bs)+W("#9b3b3a","M84 20H112C114 52 108 84 98 112H82Z")+W("#9b3b3a","M202 20H174C172 52 178 84 188 112H204Z")+vl(88,104,24,108,5,.5)+vl(182,200,24,108,5,.5)+[88,98,108,178,188,198].map(x=>`<circle cx="${x}" cy="20" r="2.6" style="fill:none;stroke:${INK};stroke-width:1"/>`).join(""))
  +dk(1,G("translate(50 66) scale(1.2)",W("#6b4a33","M-17 -22H17V26H-17Z")+`<circle r="11" style="fill:#d9c48a;stroke:${INK};stroke-width:1"/>`+D("M-6 -2q2 -2 4 0M2 -2q2 -2 4 0M-4 4q4 3 8 0",1.1)+W("#e9dcae","M-11.4 -4C-12 6 -8 12 0 13C8 12 12 6 11.4 -4L9.2 -4C9.2 5 5.6 10 0 10S-9.2 5 -9.2 -4Z")+D("M-6 13a7 7 0 1 0 12 0",2.4)))
  +dk(2,G("translate(230 56) rotate(24)",W("#a5673b","M0 -9C8 -12 13 -5 9 1C7 4 8 6 11 9C16 18 8 26 0 26S-16 18 -11 9C-8 6 -7 4 -9 1C-13 -5 -8 -12 0 -9Z")+W("#3d3a35","M-1.8 -34H1.8V8H-1.8Z")+D("M-5 -30h10M-5 -26h10",1.4)+D("M-1 -30V20M1 -30V20",.4,"#f3edda")+D("M-5 6q-2 4 0 8M5 6q2 4 0 8",1)+W("#3d3a35","M-4 19H4V22H-4Z"))+D("M212 26L250 88",1.6,"#6b4a33"))
  +scrooge(138,162,1.12,{la:[-9,-18,-50,-4,-44],ra:[9,20,-50,26,-38],still:1,f:{grin:1,look:2}})
  +W(br,"M66 122H212V130H66Z")+W(br,"M72 130H206V168H72Z")+D("M116 130V168M162 130V168M94 147h2M138 147h2M184 147h2",1)
  +W("#f8efd6","M128 121L166 118L172 122L134 125Z")+D("M136 121.600l24 -1.900M139 123.300l22 -1.700",.6)+W(SNOW,"M167 120C172 106 180 100 186 99C184 108 176 116 169 121Z")+D("M167 121L184 101",.8)+W("#3d3a35","M150 121V114H158V121Z")
  +candle2(86,122,17)+dk(3,at(196,111,.52,S.pudding()))
  +grate(268,72,70,78,0)+dk(5,glow(303,128,38,.4,"#e8a94a")+`<g class="mv-fl">${at(303,132,.72,S.flame())}</g>`+bob(252,168,1,{la:[-9,-16,-46,-12,-36],ra:[9,19,-52,30,-56],f:{grin:1,look:3}})+W("#5d5a52","M288 156H338L332 174H294Z")+[[298,155],[306,152],[314,154],[322,151],[330,155]].map(([x,y])=>W("#2f2c28",`M${x-6} ${y+3}L${x-3} ${y-4}L${x+4} ${y-3}L${x+6} ${y+3}Z`)).join("")));
})();
