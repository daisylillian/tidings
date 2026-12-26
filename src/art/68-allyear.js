/* ALL THE YEAR (features/allyear.js): Scrooge keeping his promise, one scene for each month of 1844. ART.year[1..12], 360 by 190, made with the
   lantern's figures (48-lantern.js). The scenes are made up; what they borrow from the novella is in src/content/allyear.js.
   Only January, February and December have snow: the lantern's own houses are snow-capped, so the streets here have roofs of their own. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.pc||!ART.kit.scrooge)return;
 const {W,D,C,E,G,at,f,S,sprig,hl,vl,brickOn,snowCap,INK,SKIN,SNOW,LIT,mix,hatch,limb,win,wall,stripes,floor,candle2,opendoor,nightSky,shelf,snowy,hand,fig,scrooge,bob,fred,mrsc,tim,glow,flakes,ragged,child,girl,collar,buttons,scarf,table,grate,sun}=ART.kit;
 const pc=(k,b)=>ART.kit.pc("y"+k,b),st="var(--wa-stone)",br="var(--wa-brown)",wd="var(--wa-wood)",cr="var(--wa-cream)",bs="var(--wa-brass)",bk="var(--wa-brick)";
 const RED="#a4433f",SCARF="#bb4540",BLUE="#6f8fa0",GRN="#4f7a5c",HAIR="#6f4a33",BLK="#4a4a45",WHT="#f3edda",PAPER="#fbf6e6";
 const sky=(c,y)=>`<rect width="360" height="${y||190}" style="fill:${c}"/>`;
 const ground=(y,c)=>W(c,`M0 ${y}H360V190H0Z`)+D([12,60,118,172,230,284,336].map((x,i)=>`M${x} ${y+9+i%3*8}h${14+i%2*8}`).join(""),.6);
 /* a row of houses with slate roofs: [x, width, top, colour, share of colour, door colour or 0] */
 const terr=(l,y)=>l.map(([x,w,t,c,m,d],i)=>W(mix(c,m),`M${x} ${y}V${t}H${x+w}V${y}Z`)+(c===bk?brickOn(x,x+w,t+3,y-1):"")+W("#7d8790",`M${x-4} ${t+3}L${x+w/2} ${t-20}L${x+w+4} ${t+3}Z`)+D(`M${x+4} ${t-3}H${x+w-4}M${x+w*.27} ${t-9}H${x+w*.73}`,.5)+win(x+w/2-17,t+11,12,16,0).replace(SNOW,cr)+win(x+w/2+5,t+11,12,16,0).replace(SNOW,cr)+(d?W(d,`M${x+w/2-8} ${y}V${y-29}H${x+w/2+8}V${y}Z`)+C("qg",x+w/2+4,y-14,1.2):"")).join("");
 const leafy=(x,y,s,c,c2,bl)=>G(`translate(${x} ${y}) scale(${s})`,W("#7d6248","M-4 0C-2 -20 -3 -34 -4 -48H5C4 -32 4 -16 6 0Z")+W(c,"M-6 -40C-30 -36 -40 -58 -26 -68C-34 -88 -8 -100 2 -90C18 -102 40 -84 30 -68C42 -56 30 -36 8 -40Z")+W(c2,"M-2 -52C-16 -50 -20 -62 -12 -68C-14 -78 2 -84 8 -76C20 -78 22 -64 16 -60C18 -52 6 -48 -2 -52Z",";stroke:none")+(bl?[[-24,-60],[-14,-80],[2,-86],[18,-82],[27,-68],[20,-50],[4,-48],[-12,-50],[4,-66],[-6,-68]].map(([X,Y])=>`<circle cx="${X}" cy="${Y}" r="3" style="fill:${bl};stroke:${INK};stroke-width:.5"/>`).join(""):""));
 const bird=(x,y,s)=>D(`M${x-6*s} ${y-3*s}Q${x-3*s} ${y-6*s} ${x} ${y}Q${x+3*s} ${y-6*s} ${x+6*s} ${y-3*s}`,1.2);
 const cloud=(x,y,s,c)=>G(`translate(${x} ${y}) scale(${s})`,W(c||"#fbf9f2","M-26 6C-36 4 -34 -8 -23 -7C-22 -18 -5 -20 -1 -11C6 -19 20 -14 19 -5C30 -7 34 5 24 6Z"));
 /* a hat in the hand */
 const hatIn=(x,y,r,c)=>G(`translate(${x} ${y}) rotate(${r||0})`,W(c||"#54564f","M-8 -12H8L7 2H-7Z")+W(c||"#54564f","M-13 1H13V4H-13Z"));
 /* the office: grey boards, a tall desk */
 const office=()=>wall(st,142,72)+vl(0,360,0,142,22,.35)+D("M0 104H360",1)+floor(142);
 const win3=(x,y,w,h,out)=>W(wd,`M${x-6} ${y-6}H${x+w+6}V${y+h+6}H${x-6}Z`)+W("#cfe0e4",`M${x} ${y}H${x+w}V${y+h}H${x}Z`)+(out||"")+D(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,2.6)+D(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,1.2,wd);
 const words=(x,y,s,t,c)=>`<text x="${x}" y="${y}" style="font:${s}px var(--f-text,Georgia),serif;fill:${c};stroke:none" text-anchor="middle">${t}</text>`;
 const clock=(x,y,r,h,m)=>C("qp",x,y,r)+`<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${INK};stroke-width:1.8"/>`+D([0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`M${f(x+r*.78*Math.sin(i*Math.PI/6))} ${f(y-r*.78*Math.cos(i*Math.PI/6))}l0 .1`).join(""),1.6)+D(`M${x} ${y}L${f(x+r*.46*Math.sin((h+m/60)*Math.PI/6))} ${f(y-r*.46*Math.cos((h+m/60)*Math.PI/6))}`,2.4)+D(`M${x} ${y}L${f(x+r*.7*Math.sin(m*Math.PI/30))} ${f(y-r*.7*Math.cos(m*Math.PI/30))}`,1.5);
 const Z=ART.year={};

 /* January: two fires, and neither of them one coal */
 Z[1]=pc(1,office()+win3(146,24,68,60,`<path d="M146 84V72q18 -8 34 -3t34 -3V84Z" style="fill:${SNOW}"/>`+flakes(148,26,64,46,20,4))
  +grate(22,64,88,88,2)+grate(252,64,88,88,2)+candle2(44,55,12)+W("#5c4637","M270 55V34Q286 22 302 34V55Z")+clock(286,41,9,9,0)
  +bob(120,172,1.06,{flip:1,la:[-9,-20,-58,-29,-66],ra:[9,20,-56,30,-62],f:{grin:1,look:3}})
  +scrooge(216,172,1.1,{la:[-9,-4,-44,12,-36],ra:[9,22,-46,31,-39],f:{grin:1,look:3}})+at(247,133,.66,S.coal(),12)
  +[[268,132],[262,140],[273,142]].map(([x,y])=>W("#2f2c28",`M${x-4} ${y+3}L${x-3} ${y-3}L${x+2} ${y-4}L${x+4} ${y+1}L${x+1} ${y+4}Z`)).join("")+W("#2f2c28","M150 164l4 -6l7 0l3 6ZM162 166l3 -5l6 1l1 4Z"));

 /* February: the slide on Cornhill */
 Z[2]=pc(2,sky("#cfe0e4")+cloud(300,30,.8)+terr([[0,58,64,bk,72,0],[58,56,54,st,86,"#4e6f58"],[262,50,58,cr,90,0],[312,52,64,bk,78,"#7d4a55"]],142)
  +W(mix(st,72),"M114 142V70H262V142Z")+W(mix(st,60),"M108 72L188 34L268 72Z")+vl(126,256,76,142,18,1.6)+D("M122 66L188 42L254 66",.8)+snowCap(106,270,71,3,9)+[[0,58,64],[58,56,54],[262,50,58],[312,52,64]].map(([x,w,t])=>W(SNOW,`M${x-4} ${t+3}L${x+w/2} ${t-23}L${x+w+4} ${t+3}L${x+w/2} ${t-11}Z`)).join("")
  +snowy(142)+`<path d="M30 172Q180 150 344 166L346 176Q180 162 34 182Z" style="fill:#b7d3dc;stroke:${INK};stroke-width:.9"/>`+D("M70 172Q130 164 190 163M210 166Q270 164 322 170M110 172Q150 167 176 167",.8,"#fbf9f2")
  +child(40,164,.72,RED,"#99724a",{hair:["flat",BLK],mid:scarf(BLUE),la:[-9,-18,-60,-23,-76],ra:[9,18,-60,24,-74],f:{grin:1,look:4}})+child(76,160,.66,"#5c7f6b",HAIR,{hair:["flat","#7d5a45"],mid:scarf(SCARF),ra:[9,18,-60,24,-74],f:{grin:1,look:4}})
  +`<g transform="rotate(-11 196 168)">`+scrooge(196,166,1.12,{step:7,la:[-9,-24,-68,-38,-78],ra:[9,24,-68,38,-80],f:{grin:1,look:2},mid:scarf(SCARF)+W(SCARF,"M-6 -64C-18 -62 -26 -70 -40 -62L-38 -55C-26 -62 -18 -54 -4 -57Z")})+"</g>"
  +G("translate(139 66) rotate(-34)",W("#54564f","M-9 -13H9L8 2H-8Z")+W(RED,"M-8.600 -3H8.600L8 2H-8Z")+W("#54564f","M-14 1H14V4.600H-14Z"))+D("M152 92q-8 2 -14 0M150 108q-12 3 -20 0M156 128q-12 3 -20 1",1.2)
  +bob(292,164,.98,{flip:1,hair:["hat","#5c4637"],la:[-9,-20,-58,-28,-70],ra:[9,20,-58,28,-70],f:{grin:1,look:3}})+child(328,168,.62,BLUE,HAIR,{hair:["flat",RED],la:[-9,-18,-60,-23,-74],f:{grin:1,look:-4}})+flakes(12,12,336,120,34,8));

 /* March: the doctor calls */
 Z[3]=pc(3,wall("#c9ad83",146,64)+vl(0,360,0,146,12,.3)+floor(146)+win3(28,28,72,58,cloud(52,44,.5)+cloud(84,52,.4)+W("#a9c08c","M28 86V76Q60 68 100 78V86Z"))
  /* daffodils in a jug, on the sill */
  +G("translate(112 92)",W(BLUE,"M-8 0C-11 -12 -8 -16 -6 -18H6C8 -16 11 -12 8 0Z")+D("M-3 -18L-8 -34M0 -18L1 -40M3 -18L10 -32",1.6,"#5c7f4b")+[[-8,-36],[1,-42],[10,-34]].map(([x,y])=>[0,60,120,180,240,300].map(a=>`<ellipse cx="${x}" cy="${y-4.4}" rx="2.300" ry="4" transform="rotate(${a} ${x} ${y})" style="fill:#f0cf4e;stroke:${INK};stroke-width:.6"/>`).join("")+`<circle cx="${x}" cy="${y}" r="2.400" style="fill:#d98a2b;stroke:${INK};stroke-width:.7"/>`).join(""))+W(wd,"M20 92H126V97H20Z")
  +grate(262,66,80,86,2)+shelf(150,42,88,9)
  /* Tim on the table, listened to; his crutch against the leg */
  +table(118,124,88,42)+G("translate(158 126) scale(.7)",limb("M-5 -8L-6 14",6,"#5d5a52")+limb("M6 -8L8 14",6,"#5d5a52")+W("#8a6646","M-10 -42C-7 -49 7 -49 10 -42L12 -4H-12Z")+limb("M-9 -40L-16 -24L-10 -10",5.4,"#8a6646")+limb("M9 -40L17 -24L12 -10",5.4,"#8a6646")+scarf(SCARF).replace("M-9.4 -67Q0 -61 9.4 -67L10 -61.4Q0 -55 -10 -61.4Z","M-9.4 -48Q0 -42 9.4 -48L10 -42Q0 -36 -10 -42Z")+G("translate(0 -61)",ART.kit.face(0,0,13.6,{grin:1,look:3})+W(HAIR,"M-13 1C-16 -20 16 -20 13 1C11 -6 7 -6 3 -9C-1 -5 -8 -6 -13 1Z")))
  +D("M112 170L116 122M109 121L123 122",4.4)+D("M112 170L116 122M109 121L123 122",2.6,"#c19a64")
  +fig(218,172,1.08,{w:13,flip:1,coat:"#3f5b6b",hair:["short","#8d887a"],over:collar+buttons,ra:[10,24,-56,37,-54],la:[-10,-18,-46,-13,-34],f:{look:3},top:`<circle cx="4" cy="-1" r="3.400" style="fill:none;stroke:${INK};stroke-width:.9"/><circle cx="-4" cy="-1" r="3.400" style="fill:none;stroke:${INK};stroke-width:.9"/>`})
  +W(br,"M172 108l-8 -4l-1.600 3.600l8 4Z")+W(BLK,"M236 172V156H262V172ZM243 156q6 -9 12 0h-3q-3 -4 -6 0Z")
  +mrsc(76,172,1.04,{la:[-9,-15,-50,-3,-46],ra:[9,15,-50,3,-46],f:{look:4}})+scrooge(300,174,1.08,{flip:1,la:[-9,-15,-46,-6,-38],ra:[9,15,-46,6,-38],f:{look:4}})+hatIn(300,137,0));

 /* April: a ragged school, and the two children again */
 Z[4]=pc(4,wall("#b9b08f",146,60)+hl(0,360,10,142,22,.22,.25)+floor(146)
  +win3(26,24,58,56,[34,42,50,58,66,74].map((x,i)=>D(`M${x+4} ${28+i%3*6}l-4 16M${x+2} ${52+i%2*6}l-4 14`,.9,"#7f9aa6")).join(""))
  +W("#5c4637","M118 14H262V84H118Z")+W("#3d4a44","M123 19H257V79H123Z")+words(190,44,20,"A a  B b  C c","#f3edda")+words(196,68,14,"cat · coat · coal","#e9e2cd")+W(WHT,"M150 84h14v3h-14Z")
  +shelf(282,60,62,7)+candle2(300,36,10)+W(wd,"M286 36H314V40H286Z")
  +fig(100,166,1.06,{kind:"dress",coat:"#5c6f7a",hair:["bun","#8d887a"],over:W(WHT,"M-8 -64L0 -54L8 -64L6 -67H-6Z"),ra:[9,22,-62,33,-76],f:{grin:1,look:3}})+D("M136 86L147 72",2,"#c19a64")
  /* on the form: a scowling boy, a girl, and somebody much too large for it */
  +W(wd,"M150 146H340V152H150Z")+D("M158 152V170M332 152V170M246 152V170",3)
  +ragged(184,166,.98,0)+ragged(224,166,.94,1)+scrooge(290,172,1.12,{flip:1,la:[-9,-17,-48,-9,-38],ra:[9,17,-48,9,-38],f:{grin:1,look:3}})
  +[[184,132],[224,133]].map(([x,y],i)=>G(`translate(${x} ${y}) rotate(${i?5:-5})`,W("#a5673b","M-13 -9H13V9H-13Z")+W("#3d4a44","M-10.500 -6.500H10.500V6.500H-10.500Z")+D(i?"M-6 3V-3H-2Q1 -1 -2 0H-6M-2 0Q2 2 -2 3H-6M4 3l2 -6l2 6":"M-7 4L-4 -4L-1 4M-6 1H-2M3 4V-4M3 -4Q8 -3 3 0Q9 2 3 4",1.1,"#f3edda"))).join("")
  +G("translate(290 134)",W(PAPER,"M-15 -7Q-7 -10 0 -7T15 -7V7Q7 4 0 7T-15 7Z")+D("M0 -7V7M-12 -3h8M-12 0h8M4 -3h8M4 0h8",.8)));

 /* May: the window open */
 Z[5]=pc(5,sky("#cfe4ea")+sun(312,36)+cloud(262,60,.7)+cloud(338,82,.5)+bird(230,32,1)+bird(248,42,.8)+bird(216,48,.7)+terr([[232,50,96,cr,90,"#4e6f58"],[282,46,88,bk,74,0],[328,40,98,st,84,0]],156)+ground(156,"#d8cfae")
  +leafy(236,172,.98,"#7fa06a","#9cba84","#fbeef0")
  /* Scrooge's old house, washed by the light */
  +W(mix(bk,76),"M0 0H190V170H0Z")+brickOn(0,190,3,168)+W(cr,"M40 20H150V112H40Z")+W("#5c4a44","M48 28H142V104H48Z")+glow(96,64,44,.45)
  +`<defs><clipPath id="ay-w"><path d="M10 10H190V104H10Z"/></clipPath></defs><g clip-path="url(#ay-w)">`+scrooge(95,150,1.32,{feet:0,over:W(WHT,"M-8 -65C-4 -68 4 -68 8 -65L9 -36H-9Z")+D("M0 -64V-38",.8),coat:"#8a7f70",la:[-9,-24,-64,-36,-76],ra:[9,24,-64,36,-76],f:{grin:1,look:3},hair:["side"]})+"</g>"
  +W(cr,"M32 104H158V114H32Z")
  /* two sashes pushed back */
  +W(cr,"M40 24L20 34V110L40 106Z")+W("#cfe4ea","M36 32L24 38V68L36 65ZM36 70L24 73V103L36 100Z")+W(cr,"M150 24L170 34V110L150 106Z")+W("#cfe4ea","M154 32L166 38V68L154 65ZM154 70L166 73V103L154 100Z")
  +[56,76,96,116,136].map((x,i)=>D(`M${x} 104v-9`,1.4,"#5c7f4b")+C(i%2?"qr":"qg",x,93,4.4)).join("")+W("#a5673b","M46 104H146L142 112H50Z")
  +child(276,176,.92,"#3f5b6b","#99724a",{hair:["flat","#6e8f70"],flip:1,la:[-9,-19,-60,-25,-76],ra:[9,18,-46,14,-34],f:{grin:1,look:4}})+girl(320,178,.76,RED,"#d9b25c",{hair:["bonnet",cr,"#d9b25c"],la:[-9,-18,-46,-24,-38],f:{grin:1,look:-3}})+D("M296 146a10 10 0 1 0 .1 0",2));

 /* June: out at half past twelve, by law */
 Z[6]=pc(6,sky("#dbe3da")+sun(40,38)+W("#a5673b","M296 60L300 -4H318L322 60Z")+brickOn(299,319,2,58)+cloud(270,16,.8,"#a9a79c")+cloud(222,26,.6,"#bab8ac")
  +W(mix(bk,80),"M120 158V50H352V158Z")+brickOn(120,352,54,157)+W("#7d8790","M112 52L150 32L188 52L226 32L264 52L302 32L340 52L360 42V58H112Z")
  +[132,158,252,278,304,330].map(x=>win(x,66,16,22,0).replace(SNOW,cr)+win(x,102,16,22,0).replace(SNOW,cr)).join("")
  +W(cr,"M186 158V62H240V158Z")+clock(213,82,16,12,30)+W("#3a3f45","M192 158V122Q213 100 234 122V158Z")+ground(156,"#cdbf98")
  +child(196,166,.6,BLUE,HAIR,{hair:["boy",HAIR],step:3,la:[-9,-18,-60,-23,-74],f:{grin:1}})+girl(230,172,.66,RED,"#8a5a3a",{ra:[8,18,-60,23,-74],f:{grin:1,look:3}})
  +child(268,176,.78,"#5c7f6b","#99724a",{hair:["flat","#7d5a45"],step:5,la:[-9,-18,-60,-24,-74],ra:[9,18,-60,24,-76],f:{grin:1,look:3}})+girl(318,178,.76,"#c9b48a","#4a3c30",{la:[-8,-18,-46,-22,-36],f:{grin:1,look:-2}})
  +scrooge(76,176,1.16,{hair:["hat","#54564f",RED],la:[-9,-20,-56,-14,-62],ra:[9,20,-56,14,-62],f:{grin:1,look:4}})+G("translate(76 108)",W(PAPER,"M-24 -14L0 -10L24 -14V16L0 20L-24 16Z")+D("M0 -10V20M-20 -8l16 2.600M-20 -2l16 2.600M-20 4l16 2.600M-20 10l16 2.600M4 -5.400l16 -2.600M4 .6l16 -2.600M4 6.600l16 -2.600M4 12.600l16 -2.600",.9))+hand(53,114)+hand(99,114));

 /* July: the whole day, and a train to the sea */
 Z[7]=pc(7,sky("#d3e7ee")+sun(300,34)+cloud(70,30,.8)+cloud(140,20,.5)+bird(200,34,1)+bird(222,26,.8)
  +W("#7fa9b8","M0 74H360V122H0Z")+D("M10 84q8 -4 16 0t16 0M90 92q8 -4 16 0t16 0M190 84q8 -4 16 0t16 0M280 96q8 -4 16 0t16 0M40 104q8 -4 16 0t16 0M230 108q8 -4 16 0t16 0",1,"#fbf9f2")
  +G("translate(246 76)",W("#6b4a34","M-16 0H18L12 9H-10Z")+D("M0 0V-34",1.6)+W(PAPER,"M2 -32L18 -4H2ZM-2 -28L-13 -4H-2Z"))
  +W("#e9d9a8","M0 118Q90 108 180 118T360 116V190H0Z")+D("M0 118Q90 108 180 118T360 116",2.4,"#fbf9f2")+D("M20 140h8M70 180h10M190 184h8M330 150h8M250 142h7M140 132h6",.8)
  /* a bathing machine */
  +G("translate(46 134)",W("#a4433f","M-28 -46L0 -62L28 -46Z")+W(cr,"M-24 -46H24V-6H-24Z")+vl(-20,23,-46,-6,8,.9,.6)+W("#5a7d92","M-8 -36H8V-6H-8Z")+[-17,17].map(x=>`<circle cx="${x}" cy="0" r="9" style="fill:${wd};stroke:${INK};stroke-width:1.1"/>`+D(`M${x-9} 0h18M${x} -9v18`,.9)).join(""))
  /* a sandcastle, with the crutch for its flagpole */
  +W("#d8bf84","M176 180L180 156H188V150H194V156H202V150H208V156H216V150H222V156H230L236 180Z")+D("M184 168h44M196 180v-8a6 6 0 0 1 12 0v8",.9)+D("M206 150V100M199 101H213",4)+D("M206 150V100M199 101H213",2.2,"#c19a64")+W(SCARF,"M207 106L232 111L207 119Z")
  +G("translate(158 180) scale(.7)",limb("M-5 -22L-16 -8L-6 -2",6,SKIN)+limb("M5 -22L18 -10L26 -2",6,SKIN)+W(WHT,"M-9 -56C-6 -62 6 -62 9 -56L11 -18H-11Z")+D("M-6 -58L-7 -20M6 -58L7 -20",2,"#8a6646")+limb("M-9 -53L-17 -40L-12 -28",5.4,WHT)+limb("M9 -53L22 -42L32 -34",5.4,WHT)+hand(34,-33)+G("translate(0 -74)",ART.kit.face(0,0,13.600,{grin:1,look:4})+W("#d9b25c","M-10 -5C-9 -18 9 -18 10 -5ZM-19 -4Q0 -9 19 -4Q0 -1 -19 -4Z")))
  +bob(110,176,1.04,{legs:SKIN,foot:SKIN,hair:["short",HAIR],coat:WHT,la:[-9,-18,-46,-13,-34],ra:[9,20,-56,30,-60],mid:D("M-6 -62L-8 -32M6 -62L8 -32",2.2,"#8a6646"),f:{grin:1,look:4}})
  +mrsc(266,176,1.02,{f:{grin:1,look:-3},hair:["bonnet",cr,HAIR],top:""})+scrooge(316,178,1.14,{legs:SKIN,foot:SKIN,hair:["hat","#54564f",RED],la:[-9,-19,-48,-25,-40],ra:[9,18,-46,14,-34],f:{grin:1,look:-3}})+G("translate(286 141) rotate(8)",W(BLUE,"M-7 -6H7L5 8H-5Z")+D("M-6.600 -6q6.600 -10 13.200 0",1.2)));

 /* August: oysters */
 Z[8]=pc(8,nightSky(190,"#7f8fa0")+terr([[0,56,50,st,60,0],[56,60,40,bk,56,"#4e6f58"],[250,56,44,cr,66,0],[306,58,52,bk,58,"#7d4a55"]],150).replace(/#8296a0/g,"#dba94e")+ground(150,"#a89c86")
  +W("#4a4f5c","M112 128V40H252V128Z")+glow(182,70,56,.4)+W("#5c4637","M112 128V52H118V128ZM246 128V52H252V128Z")+[0,1,2,3,4,5,6].map(i=>W(i%2?PAPER:RED,`M${106+i*22} 36H${128+i*22}V56Q${117+i*22} 64 ${106+i*22} 56Z`)).join("")
  +D("M182 60V68",1.4)+W(LIT,"M176 70H188L186 84H178Z")+W("#54584f","M174 70L182 63L190 70Z")
  /* the man at the stall, with his knife; the board and the shells */
  +fig(182,150,1,{w:13,coat:"#5a7d92",hair:["flat",BLK],over:W(WHT,"M-9 -56H9L11 -26H-11Z"),la:[-10,-18,-48,-9,-42],ra:[10,20,-48,12,-42],f:{grin:1}})
  +W(wd,"M100 118H264V126H100Z")+W(br,"M106 126H258V160H106Z")+vl(118,256,128,159,14,.6)+[116,132,148,216,232,248].map((x,i)=>G(`translate(${x} ${115-i%2})`,W("#8f948f","M-7 2C-8 -4 4 -7 8 -1C8 4 -4 5 -7 2Z")+E("qp",0,-.6,3.600,1.700))).join("")
  +scrooge(84,174,1.12,{hair:["hat","#54564f",RED],la:[-9,-17,-46,-12,-34],ra:[9,19,-58,12,-70],f:{look:4,o:1}})+G("translate(100 95) rotate(-24)",W("#8f948f","M-6 2C-7 -4 4 -6 7 -1C7 4 -4 4 -6 2Z")+E("qp",0,-.6,3,1.500))
  +fred(290,174,1.1,{flip:1,ra:[9,20,-56,31,-60],f:{grin:1,look:3}})+fig(328,176,1,{kind:"dress",coat:"#b8737a",hair:["bun","#a0673f"],over:W(PAPER,"M-9 -63Q0 -50 9 -63L11 -57Q0 -44 -11 -57Z"),f:{grin:1,look:-4}})
  /* the grotto: shells, a candle, and a hopeful owner */
  +W("#b8ad95","M12 178C10 146 52 146 50 178Z")+W("#2f2c28","M24 178C23 162 39 162 38 178Z")+glow(31,170,15,.55)+D("M31 178V171",2.6,PAPER)+C("qg",31,168,2)+[[14,168],[18,158],[26,153],[35,153],[44,159],[48,169]].map(([x,y])=>`<path d="M${x-4} ${y+3}Q${x} ${y-6} ${x+4} ${y+3}Z" style="fill:${PAPER};stroke:${INK};stroke-width:.7"/>`).join("")
  +child(54,182,.58,"#8a7a5a",HAIR,{hair:["boy","#99724a"],ra:[9,18,-52,27,-56],f:{grin:1,look:4}}));

 /* September: Peter, a man of business */
 Z[9]=pc(9,office()+win3(28,24,74,62,W("#d9c48e","M28 86V70Q60 60 102 74V86Z")+D("M52 80V52M52 62l-10 -8M52 58l9 -8",2)+[[42,50],[50,44],[60,46],[64,54],[46,58],[78,66],[88,78],[70,80]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3.600" style="fill:${i%2?"#c8772e":"#b5502f"};stroke:${INK};stroke-width:.5"/>`).join(""))
  +shelf(244,40,100,12)+shelf(244,68,100,11)+D("M132 40V30M126 40h12",1.6)+W(BLK,"M118 40H146L142 34H122Z")+W("#5c4637","M116 40H148V44H116Z")
  +fig(178,156,1,{coat:"#5c6f7a",hr:12.500,hair:["boy",HAIR],f:{grin:1,look:2},mid:W("#faf6ea","M-12 -60L-16 -78L-5 -70L0 -58L5 -70L16 -78L12 -60L0 -52Z")+D("M-12 -60L-5 -70M12 -60L5 -70",.8)+W(RED,"M-6 -58L0 -55L6 -58L5 -52L0 -54L-5 -52Z"),la:[-9,-18,-50,-8,-46],ra:[9,18,-50,10,-50]})
  +W(br,"M138 112H222V120H138Z")+W(br,"M146 120H214V172H146Z")+D("M146 142H214M180 120V172M162 131h3M196 131h3",1)+W("#f6eed8","M160 111L180 106L200 111V115L180 110L160 115Z")+D("M166 109l10 -2.600M184 107l10 2.600",.7)+D("M187 105L199 88",1.4)+W(PAPER,"M197 91L204 76L206 82Z")+candle2(150,111,12)+W("#2f2c28","M208 111V104H217V111Z")
  +bob(88,174,1.1,{la:[-9,-15,-50,-4,-52],ra:[9,15,-50,4,-52],f:{grin:1,look:4}})
  +scrooge(272,174,1.14,{flip:1,la:[-9,-18,-46,-13,-34],ra:[9,20,-54,31,-56],f:{grin:1,look:3}})+[[238,112],[236,108],[240,107]].map(([x,y])=>C("qg",x,y,3)).join(""));

 /* October: an honest expression */
 Z[10]=pc(10,sky("#8d8f96")+`<circle cx="318" cy="38" r="24" style="fill:#f6efd8;opacity:.25"/><circle cx="318" cy="38" r="14" style="fill:#f0e4bd;stroke:${INK};stroke-width:.7"/>`+terr([[262,48,92,st,50,0],[308,54,84,bk,50,0]],160).replace(/#8296a0/g,"#dba94e")+ground(160,"#9a9080")
  +W(mix(st,68,"#7e919b"),"M0 0H250V164H0Z")+brickOn(0,250,2,162)+W("#e2d6b7","M74 166V14H198V166H186V26H86V166Z")+W("var(--td-door)","M86 26H186V166H86Z")+vl(90,184,28,164,3,.3)+W("var(--td-door2)","M95 36H128V88H95ZM144 36H177V88H144ZM95 114H128V156H95ZM144 114H177V156H144Z")
  +glow(136,82,34,.5)+G("translate(136 80) scale(1.5)",`<path d="M-7 8a7 9 0 1 0 14 0" style="fill:none;stroke:${INK};stroke-width:4.200"/><path d="M-7 8a7 9 0 1 0 14 0" style="fill:none;stroke:#d9a83c;stroke-width:2.400"/><circle r="11.500" style="fill:#e8bd4f;stroke:${INK};stroke-width:1"/>`+E("qi",-4,-1.600,1.300,1.900)+E("qi",4,-1.600,1.300,1.900)+D("M-4.600 4Q0 8 4.600 4",1.2)+D("M-7 -6l4.400 -.6M7 -6l-4.400 -.6",1)+W("#f4d98a","M-11.500 -3C-13 5 -9 11 0 12C9 11 13 5 11.500 -3L9 -3C9 4 6 9 0 9S-9 4 -9 -3Z")+D("M-7 -8L-10 -14M0 -13V-18M7 -8L10 -14",1.100,"#fff3c4"))
  +W(st,"M64 166H208V175H64Z")
  /* Scrooge on a box, with a cloth */
  +W(wd,"M194 175V152H234V175Z")+D("M194 160H234M194 168H234",.8)+scrooge(214,152,1.06,{flip:1,la:[-9,-17,-46,-13,-34],ra:[9,24,-64,42,-68],f:{grin:1,look:4}})+W(PAPER,"M172 74L162 78L160 90L166 87L170 92L176 84Z")
  /* a turnip lantern on the step */
  +G("translate(46 170)",glow(0,-12,26,.5)+W("#e9dcc0","M-15 -12C-15 -26 15 -26 15 -12C15 0 6 4 0 9C-6 4 -15 0 -15 -12Z")+W("#b98a9a","M-15 -14C-15 -26 15 -26 15 -14Q0 -19 -15 -14Z")+W(LIT,"M-9 -13L-3 -13L-6 -8ZM3 -13L9 -13L6 -8ZM-8 -4Q0 2 8 -4L4 -3L2 0L0 -3L-3 0L-4 -3Z")+D("M-3 -24q-2 -8 -8 -9M2 -24q3 -8 8 -7",2,"#5c7f4b"))
  +child(292,180,.86,"#7d5a45",HAIR,{flip:1,hair:["flat",BLK],mid:scarf(BLUE),f:{grin:1,look:4},ra:[9,17,-44,12,-34]})+`<g style="opacity:.45">${hl(0,360,166,186,5,.9,.5)}</g>`);

 /* November: the collectors come back */
 Z[11]=pc(11,office()+opendoor(24,28,62,120,`<path d="M24 148V28H86V148Z" style="fill:#c9c6b4"/>`+hl(26,84,40,140,9,.9,.4)+D("M66 148V70M58 70H74",2.4)+glow(66,60,18,.6)+W(LIT,"M60 68L58 54H74L72 68Z"))+W("#4e6f58","M86 28L106 38V162L86 148Z")+D("M90 60L102 64V94L90 90ZM90 104L102 108V142L90 136Z",.8)+C("qg",100,102,2)
  +grate(276,68,72,84,2)+candle2(296,59,13)
  /* the two portly gentlemen, hats off, one with the book open */
  +fig(108,174,1.12,{w:17,coat:BLK,hair:["short","#b9b3a3"],over:W("#e4b95c","M-7 -64H7L10 -31Q0 -28 -10 -31Z")+collar+buttons,la:[-13,-22,-46,-17,-33],ra:[13,24,-54,33,-62],f:{o:1,look:3},top:`<circle cx="-4" cy="-1.200" r="3.400" style="fill:none;stroke:${INK};stroke-width:.9"/><circle cx="4" cy="-1.200" r="3.400" style="fill:none;stroke:${INK};stroke-width:.9"/>`})
  +fig(160,172,1.04,{w:16,coat:"#7f5e41",hair:["short","#8d887a"],over:W(WHT,"M-6 -64H6L8 -31Q0 -28 -8 -31Z")+collar+buttons,la:[-12,-19,-48,-9,-42],ra:[12,20,-48,10,-42],f:{grin:1,look:3}})+G("translate(160 126)",W(PAPER,"M-15 -7Q-7 -10 0 -7T15 -7V7Q7 4 0 7T-15 7Z")+D("M0 -7V7M-12 -3h8M-12 0h8M4 -3h8",.8))
  +scrooge(238,174,1.18,{flip:1,la:[-9,-17,-46,-12,-34],ra:[9,20,-54,31,-60],f:{grin:1,look:3}})
  +G("translate(196 112)",W("#c9a66a","M-13 10C-17 0 -8 -8 -4 -10L-7 -17H7L4 -10C8 -8 17 0 13 10Q0 16 -13 10Z")+D("M-5 -10H5",2,RED)+words(0,7,12,"£","#4a3c30")));

 /* December: the boy at the keyhole */
 Z[12]=pc(12,nightSky(190,"#5f7683")+W(mix(st,62,"#7e919b"),"M0 0H250V172H0Z")+brickOn(0,250,2,170)+terr([[262,46,84,bk,56,0],[308,52,76,st,56,0]],160).replace(/#8296a0/g,"#e8b95a")+[[262,46,84],[308,52,76]].map(([x,w,t])=>W(SNOW,`M${x-4} ${t+3}L${x+w/2} ${t-23}L${x+w+4} ${t+3}L${x+w/2} ${t-11}Z`)).join("")
  +W("#e2d6b7","M48 172V12H190V172H178V24H60V172Z")+snowCap(46,192,12,3,8)+`<path d="M60 24H178V172H60Z" style="fill:${LIT}"/>`+D("M60 128H178",.8)+glow(118,84,64,.6)
  +W("var(--td-door)","M60 24L34 38V178L60 172Z")+D("M39 48L55 40V92L39 98ZM39 110L55 104V160L39 166Z",.8)+swagD()
  +scrooge(112,172,1.3,{la:[-9,-17,-48,-9,-42],ra:[9,21,-54,33,-58],f:{grin:1,look:3},mid:scarf(SCARF)})
  +W(st,"M36 172H204V180H36Z")+snowCap(34,206,172,2.4,5)+snowy(180)+W(SNOW,"M200 172Q280 156 360 164V184H200Z",";stroke:none")+D("M206 172Q280 157 360 165",.6)
  +C("qg",160,97,4)
  +child(206,178,1,"#7a6f5c",HAIR,{flip:1,hair:["flat",BLK],mid:scarf(SCARF),la:[-9,-15,-46,-10,-36],ra:[9,20,-56,32,-60],f:{o:1,look:4}})
  +girl(248,180,.88,"#5c7f6b","#d9b25c",{hair:["bonnet",RED,"#d9b25c"],flip:1,la:[-8,-14,-48,-3,-44],ra:[8,14,-48,3,-44],f:{o:1,look:4}})+G("translate(248 140)",W(PAPER,"M-9 -6L0 -4L9 -6V5L0 7L-9 5Z")+D("M0 -4V7",.8))
  +child(288,180,.8,RED,"#99724a",{hair:["flat","#6e8f70"],flip:1,mid:scarf(BLUE),f:{o:1,look:4},ra:[9,18,-60,20,-80]})+D("M270 150V108",2.200)+W(LIT,"M264 92H276L274 106H266Z")+W("#54584f","M262 92L270 84L278 92Z")+glow(270,98,24,.6)+flakes(196,12,154,150,34,6));
 function swagD(){return D("M60 34Q119 58 178 34",3.400,GRN)+[72,90,119,148,166].map((x,i)=>sprig(x,[40,44,47,44,40][i],.34,(i-2)*16)).join("")}
 /* the roof of the house, by the season of the month that is open: snow, a nest, swifts or falling leaves */
 ART.yearRoof=m=>{const w=m===12||m<=2,sp=m>=3&&m<=5,su=m>=6&&m<=8,sl="#66717a";
  const leaf=(x,y,c)=>`<path d="M${x} ${y}q5 -6 9 0q-5 5 -9 0" style="fill:${c};stroke:${INK};stroke-width:.6"/>`;
  return `<svg class="st" viewBox="0 0 400 96" aria-hidden="true" focusable="false">`+
   `<g class="ay-sm"><circle cx="312" cy="14" r="6" style="fill:#cfcdc2;opacity:.8"/></g><g class="ay-sm b"><circle cx="312" cy="14" r="5" style="fill:#cfcdc2;opacity:.8"/></g>`+
   W("#a5673b","M296 66V26H328V72Z")+brickOn(297,327,29,66)+W("#c98a5a","M292 26V20H332V26Z")+W("#8a4a34","M300 20V12H309V20ZM315 20V12H324V20Z")+
   W(sl,"M4 94L70 28H330L396 94Z")+[42,56,70,84].map((y,i)=>D(`M${f(70-(y-28))} ${y}H${f(330+(y-28))}`,.8)+D([...Array(13)].map((_,j)=>{const x=60+j*24+(i%2)*12;return x>76-(y-28)&&x<324+(y-28)-6?`M${x} ${y-(i?14:12)}V${y}`:""}).join(""),.6)).join("")+
   W("#f3e6c4","M176 84V54L200 38L224 54V84Z")+W("#f4cf80","M187 82V60Q200 50 213 60V82Z")+D("M200 55V82M187 68H213",1.4)+
   (w?W(SNOW,"M66 34Q70 22 84 25Q120 20 150 25T220 23T290 25T326 24Q334 26 336 34Q320 30 300 35T250 33T190 35T130 32T90 35Q76 32 66 34Z")+W(SNOW,"M172 56L200 34L228 56L222 57L200 42L178 57Z")+W(SNOW,"M290 20Q311 12 334 20L332 23H292Z")+W(SNOW,"M0 94Q60 84 120 91T240 90T340 90T400 94Z"):"")+
   (sp?D("M128 28q10 7 22 0M126 26q12 8 26 0M130 30h18",2,"#7d5a45")+bird(142,14,1.1)+C("qp",136,24,2.6)+C("qp",142,23.4,2.6):"")+
   (su?bird(110,16,1.2)+bird(134,9,1)+bird(92,8,.8)+bird(236,14,1):"")+
   (!w&&!sp&&!su?leaf(90,14,"#c8772e")+leaf(130,22,"#b5502f")+leaf(236,12,"#d9a83c")+leaf(264,25,"#b5502f")+leaf(48,66,"#c8772e")+leaf(150,70,"#d9a83c")+leaf(270,62,"#c8772e"):"")+`</svg>`};
})();
