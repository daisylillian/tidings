/* FRIEZES: one long drawing across the top of each stave page (ART.frieze[1] to [5]), 1240 by 230, 25 Dec 2026.
   Each runs left to right through its stave in order, with the figures, houses and furniture of the lantern slides (48-lantern.js),
   so a pupil can find the moments in it. A few things move (fz- classes, c25-moments.css), and all of it is still under calmer motion. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {C,E,at,f,S,sprig,hl,vl,W,brickOn,snowCap,INK,SNOW,LIT,G,mix,D,hatch,limb,win,door,house,shop,swag,floor,candle2,tree,stone,bareTree,
  fig,scrooge,night,bob,fred,mrsc,tim,past,present,torch,phantom,ghost,spire,glow,flakes,ragged,child,girl,collar,buttons,scarf,table,grate,sun}=ART.kit;
 const st="var(--wa-stone)",bk="var(--wa-brick)",cr="var(--wa-cream)",br="var(--wa-brown)",wd="var(--wa-wood)",rd="var(--wa-red)",BLK="#4a4a45",HAIR="#6f4a33",WHT="#f3edda",PLUM="#7a5568";
 const Wd=1240,H=230;
 const sky=(a,b,id)=>`<defs><linearGradient id="fz-g${id}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${Wd}" height="${H}" style="fill:url(#fz-g${id})"/>`+hl(0,Wd,6,150,4.4,.5,.12);
 const ground=(c,y)=>`<path d="M0 ${y||206}Q155 ${(y||206)-7} 310 ${y||206}T620 ${(y||206)-2}T930 ${y||206}T1240 ${(y||206)-3}V230H0Z" style="fill:${c||SNOW};stroke:${INK};stroke-width:1"/>`+D("M40 217q50 -5 100 0M300 221q60 -5 120 0M560 216q50 -4 90 0M800 221q60 -5 120 0M1040 216q50 -4 100 0",.6);
 const sign=(x,y,w,t,s)=>W("#46524c",`M${x} ${y}H${x+w}V${y+13}H${x}Z`)+`<text x="${x+w/2}" y="${y+9.6}" text-anchor="middle" style="font:700 ${s||8}px Georgia,serif;letter-spacing:.8px;fill:#f3efe2">${t}</text>`;
 const post=(x,y)=>glow(x,(y||206)-76,24,.4)+D(`M${x} ${y||206}V${(y||206)-66}M${x-7} ${(y||206)-62}H${x+7}`,2.8)+W(LIT,`M${x-7} ${(y||206)-84}H${x+7}L${x+5} ${(y||206)-68}H${x-5}Z`)+W("#54584f",`M${x-9} ${(y||206)-84}L${x} ${(y||206)-93}L${x+9} ${(y||206)-84}Z`)+snowCap(x-9,x+9,(y||206)-84.6,1.6,x);
 const roofs=(l,c)=>l.map(([x,w,t],i)=>W(mix(c||"#54636b",82-i%3*9,"#8fa1aa"),`M${x} 210V${t}L${x+w/2} ${t-15}L${x+w} ${t}V210Z`)+W(SNOW,`M${x-3} ${t+2}L${x+w/2} ${t-19}L${x+w+3} ${t+2}L${x+w/2} ${t-12}Z`)+(i%2?win(x+w/2-5,t+12,10,12,1):"")).join("");
 const big=(x,y,s,b)=>G(`translate(${x} ${y}) scale(${s})`,b);
 /* a room with its front taken off, as in a toy theatre */
 const room=(x,y,w,h,c,inside)=>W("#5c4637",`M${x-6} ${y+h}V${y-6}L${x+w/2} ${y-30}L${x+w+6} ${y-6}V${y+h}Z`)+W(mix(c,60),`M${x} ${y}H${x+w}V${y+h}H${x}Z`)+vl(x+8,x+w-4,y,y+h,14,.3)+W("#a89169",`M${x} ${y+h-12}H${x+w}V${y+h}H${x}Z`)+glow(x+w/2,y+h*.46,h*.44,.2)+inside+W(SNOW,`M${x-10} ${y-3}L${x+w/2} ${y-34}L${x+w+10} ${y-3}L${x+w/2} ${y-26}Z`);
 const frame=(k,b,label)=>`<svg class="st st-plate st-title fz fz-${k}" viewBox="0 0 ${Wd} ${H}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${label}">${b}</svg>`;
 const Z=ART.frieze={};
 /* where each moment stands in its drawing: [moment, how far along, in hundredths] */
 ART.friezeAt={1:[[1,16],[2,26],[3,31],[4,71.3],[5,80.6],[6,90.5]],2:[[1,6.8],[2,40.5],[3,48.9],[4,65.5],[5,91.2]],3:[[2,16],[1,34.6],[3,55.6],[4,85.4]],4:[[2,10.2],[3,35],[4,53.2],[7,88.5]],5:[[1,8.5],[2,17],[3,32.8],[4,61],[5,80.6],[6,89.5]]};

 /* Stave 1: the street in the fog, the office, the walk home, the knocker, the phantoms */
 Z[1]=frame(1,sky("#9aa9ae","#566a76",1)+`<circle cx="1150" cy="40" r="26" style="fill:#f6efd8;opacity:.25"/><circle cx="1150" cy="40" r="13" style="fill:#efe8d2;stroke:${INK};stroke-width:.8"/>`
  +roofs([[-10,70,120],[330,60,128],[384,70,112],[700,60,130],[980,60,140],[1040,54,126],[1096,70,142],[1166,80,130]])
  +big(300,206,1.5,spire(0,0,mix(st,64,"#7e919b")))
  +house(60,74,96,mix(bk,70,"#7e919b"),{pots:[70],rows:[112,146],cols:2,ww:15,lit:[1,2],base:door(68,176,15,36,"#4f7a5c")})
  +house(140,120,84,mix(st,82,"#7e919b"),{brick:0,pots:[152,232],rows:[102],cols:4,ww:14,lit:[],base:W(LIT,"M150 154H212V204H150Z")+D("M181 154V204M150 179H212",1.6)+sign(146,134,108,"SCROOGE AND MARLEY",7.4)+door(226,164,20,46,"#5c4637")})
  +big(182,205,.5,bob(0,0,1,{feet:0,f:{sad:1}}))+candle2(200,188,10)
  +house(450,86,104,mix(cr,72,"#7e919b"),{brick:0,pots:[460],rows:[118,148],cols:3,ww:14,lit:[0,4],base:shop(460,180,60,32)})
  +house(536,80,90,mix(bk,64,"#7e919b"),{pots:[590],rows:[106,138],cols:2,ww:16,lit:[3],base:door(560,176,16,36,"#7d4a55",1)})
  +house(820,130,58,mix(st,58,"#5f7683"),{brick:0,pots:[834,920],rows:[80,118],cols:3,ww:16,lit:[]})
  +ground("#e9ebe6")+W("#33473c","M866 150H902V210H866Z")+D("M884 152V209",.7)+glow(884,172,20,.7,"#e9f3c4")+`<circle cx="884" cy="172" r="6.4" style="fill:#dfe9cf;stroke:${INK};stroke-width:.9"/>`+E("qi",881.6,171,1,1.3)+E("qi",886.4,171,1,1.3)+D("M882 175.4q2 1.4 4 0",.8)+W(st,"M858 208H910V214H858Z")
  +post(286)+post(430)+post(660)+post(800)
  +fred(322,214,.68,{step:4,flip:1})+fig(366,215,.66,{w:16,coat:BLK,hair:["hat",BLK,"#7d2f2f"],over:collar+buttons,f:{grin:0}})+fig(394,214,.64,{w:15,coat:"#7f5e41",hair:["hat","#6d675c"],over:collar+buttons})
  +child(486,218,.44,"#a4433f",HAIR,{})+girl(506,219,.42,"#6f8fa0","#d9b25c",{})
  +scrooge(728,216,.78,{hair:["hat",BLK,"#7d2f2f"],step:5,f:{sad:1,look:3}})
  +`<g class="fz-dr">${ghost(1000,120,.74)}</g><g class="fz-dr d2">${big(1066,74,1,G("rotate(-10)",ghost(0,20,.56,{flip:1})))}</g><g class="fz-dr d3">${ghost(1118,136,.6)}</g><g class="fz-dr">${ghost(1190,112,.5,{flip:1})}</g>`
  +`<path class="fz-fog" d="M-60 170Q60 150 200 168T480 164T760 170T1040 166T1310 170V200Q1100 186 900 198T500 196T160 198T-60 200Z" style="fill:#eef0ea;opacity:.5"/>`+flakes(0,6,1240,200,60,3),
  "Stave 1 in one drawing: Scrooge and Marley’s office in the fog, Scrooge walking home, Marley’s face in the knocker, and phantoms in the air.");

 /* Stave 2: the school, the ball, the parting, from daylight to evening */
 Z[2]=frame(2,sky("#dfe6e2","#6d7488",2)+big(250,196,1.2,spire(0,0,mix(st,70)))+roofs([[176,50,164],[272,56,160]],"#8a7f72")
  +ground()+bareTree(140,206,1.35)+bareTree(336,206,1.1)+bareTree(1010,208,1.5)
  +past(62,216,.92,{ra:[9,20,-60,32,-70]})+night(104,218,.84,{f:{grin:0,look:3},la:[-9,-15,-46,-4,-42]})
  +child(196,216,.5,"#a4433f",HAIR,{step:4,ra:[9,20,-62,28,-76]})+child(226,218,.48,"#5c6f7a","#99724a",{step:4})
  +house(400,170,92,mix(bk,82),{pots:[414,540],rows:[],cols:1,ww:1,lit:[],base:[[414,112],[452,112],[504,112],[540,112]].map(([x,y])=>win(x,y,16,24,0)).join("")+[[414,160],[540,160]].map(([x,y])=>win(x,y,16,24,0)).join("")+door(446,166,20,46,"#5c4637")+W(LIT,"M482 156H520V196H482Z")+D("M501 156V196",1.4)})
  +W(st,"M474 88V70H496V88Z")+W(BLK,"M470 70L485 56L500 70Z")+D("M485 56V46M478 48H492",1.3)+at(485,79,.2,S.bells())
  +big(498,197,.44,fig(0,0,1,{coat:"#5c6f7a",hr:13,hair:["boy",HAIR],over:collar,f:{shut:1}}))+W("#7d2f2f","M490 176H506V182H490Z")
  +fig(606,216,.6,{kind:"dress",coat:"#a4433f",hr:13.6,flip:1,hair:["bonnet","#d9bf7c",HAIR],f:{grin:1},ra:[8,20,-60,28,-74],la:[-8,-20,-60,-28,-74]})
  +room(668,84,290,126,"var(--wa-red)",swag(672,740,90,8,6)+swag(740,812,90,8,6)+swag(812,884,90,8,6)+swag(884,954,90,8,6)+sign(766,66,94,"FEZZIWIG")
   +W(wd,"M676 174H712V200H676Z")+fig(694,176,.6,{coat:"#4e6f58",hair:["side"],feet:0,ra:[9,18,-58,6,-62],la:[-9,-18,-56,-2,-60],f:{grin:1}})+D("M683 139l26 -5M690 143l12 -16",1.8,"#8a4a2c")
   +`<g class="fz-hop">${fig(772,206,.8,{w:17,coat:PLUM,hair:["side"],over:W(WHT,"M-7 -64H7L10 -31Q0 -28 -10 -31Z")+buttons,la:[-13,-26,-56,-34,-68],ra:[13,26,-56,36,-60],f:{grin:1},step:4})}${fig(826,206,.8,{kind:"dress",w:14,coat:"#c98a5a",hair:["mob",HAIR],la:[-11,-24,-56,-32,-60],ra:[11,24,-60,30,-74],f:{grin:1}})}</g>`
   +fig(876,206,.66,{coat:"#5c6f7a",hair:["short",HAIR],over:collar,la:[-9,-20,-58,-28,-66],ra:[9,20,-56,28,-58],f:{grin:1},step:4})+fig(912,206,.64,{kind:"dress",coat:"#6f8fa0",hair:["long","#d9b25c"],la:[-8,-18,-56,-26,-58],ra:[8,18,-60,24,-72],f:{grin:1}})+candle2(942,197,14))
  +W(wd,"M1066 178H1194V184H1066Z")+D("M1076 184V212M1184 184V212M1130 184V210",3)
  +fig(1090,212,.8,{kind:"dress",coat:"#4a4a52",hair:["bun","#d9b25c"],over:collar,f:{sad:1,look:-2}})+fig(1172,212,.84,{coat:"#5c4f45",hair:["boy","#4a3c30"],over:collar+buttons,f:{sad:1,look:3}})
  +glow(1131,170,14,.6)+`<circle cx="1131" cy="172" r="4.6" style="fill:none;stroke:${INK};stroke-width:3.4"/><circle cx="1131" cy="172" r="4.6" style="fill:none;stroke:#e4b95c;stroke-width:2"/>`+flakes(960,10,270,180,26,8),
  "Stave 2 in one drawing: the Ghost of Christmas Past shows Scrooge the boy left at school, Fan, Fezziwig’s ball, and Belle parting from him with a gold ring between them.");

 /* Stave 3: the shops, the Spirit, the Cratchits' room, the lighthouse and the ship */
 Z[3]=frame(3,sky("#cddadd","#4e6673",3)+roofs([[-20,60,120],[300,70,130],[372,60,140]],"#8a8f8c")
  +house(30,120,84,mix(bk,82),{pots:[40,126],rows:[100],cols:4,ww:14,lit:[1,2],base:sign(40,128,100,"FRUITERER")+shop(42,152,60,58)+door(116,166,20,46,"#4f7a5c",1)})
  +[[54,190,"#a4433f"],[66,190,"#c8803a"],[78,190,"#a4433f"],[90,190,"#8f9c4a"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" style="fill:${c};stroke:${INK};stroke-width:.9"/>`).join("")
  +house(170,120,96,mix(cr,86),{brick:0,pots:[182,270],rows:[110],cols:4,ww:14,lit:[0,3],base:sign(180,136,100,"BAKER")+shop(214,160,66,50)+door(182,166,20,46,"#7d4a55",1)})
  +ground()
  +fig(150,216,.6,{coat:"#8a6646",hair:["flat",BLK],mid:scarf("#6f8fa0"),ra:[9,20,-56,30,-68],step:4,f:{grin:1}})
  +fig(320,217,.66,{kind:"dress",coat:PLUM,hair:["bonnet","#8a6646","#99724a"],la:[-8,-15,-46,-3,-42],ra:[8,15,-46,6,-42],flip:1})+big(318,190,.7,W(WHT,"M-15 -2Q0 6 15 -2L12 5H-12Z")+W("#a8805a","M-11 -2C-10 -11 10 -11 11 -2Z"))
  +present(430,220,1.5,{ra:[14,28,-60,34,-76],la:[-14,-26,-48,-22,-34]})+torch(485,92,26,1.2)+D("M508 96l4 6M516 108l4 4M504 112l3 6M520 94l4 3",1.8,"#d6a640")+night(384,219,.82,{f:{look:3}})
  +room(570,88,240,122,"#7d9a86",swag(574,650,94,8,6)+swag(650,730,94,8,6)+swag(730,806,94,8,6)+grate(578,142,52,56,1)
   +mrsc(664,206,.76,{la:[-8,-16,-48,-6,-44],ra:[8,18,-52,26,-50]})+bob(782,206,.78,{flip:1,ra:[9,18,-52,26,-50],f:{grin:1}})+tim(742,206,.84,{f:{grin:1}})
   +W(WHT,"M676 176H766V184Q720 192 676 184Z")+D("M682 184V206M760 184V206",3)+at(702,170,.5,S.pudding())+at(736,172,.5,S.turkey()))
  +W(mix("#54636b",70,"#8fa1aa"),"M836 214Q870 176 916 190T1000 214Z")+W("#6d5f50","M866 196V178L880 168L894 178V196Z")+W(LIT,"M876 184H884V196H876Z")+glow(880,186,16,.5)
  +`<path d="M930 190Q954 182 978 190T1026 190T1074 190T1122 190T1170 190T1240 188V230H930Z" style="fill:#5c7f8c;stroke:${INK};stroke-width:1"/>`
  +G("translate(930 82) scale(.86)",`<path class="fz-beam" d="M108 52L-60 20V-14L108 44Z" style="fill:${LIT};opacity:.45"/><path class="fz-beam" d="M108 52L330 18V-26L108 44Z" style="fill:${LIT};opacity:.45"/>`
   +W("#54584f","M50 160L72 126L92 118L122 120L146 134L168 162Z")+W(cr,"M90 122L96 66H118L124 122Z")+W(rd,"M92.4 100L94 86H120L121.6 100Z")+hatch("M112 66H118L124 122H114Z",.5)+W("#54584f","M91 62H123V67H91Z")+W(LIT,"M97 46H117V62H97Z")+D("M107 46V62M97 54H117",1)+W("#54584f","M94 46L107 34L120 46Z")+W(LIT,"M101 104H113V118H101Z"))
  +`<g class="fz-ship">${G("translate(1156 204)",D("M-24 -8V-66M4 -8V-78M30 -8V-60",2.6)+[[-24,-62,18,24],[4,-72,22,30],[30,-56,16,22]].map(([x,y,w,h])=>W(WHT,`M${x-w/2} ${y}H${x+w/2}Q${x+w/2+5} ${y+h/2} ${x+w/2} ${y+h}H${x-w/2}Q${x-w/2+5} ${y+h/2} ${x-w/2} ${y}Z`)).join("")+W("#7f5e41","M-46 -10H50L40 8H-34Z")+D("M-42 -4H46",1.4,"#e4d6ae")+[-26,-12,2,16,30].map(x=>`<circle cx="${x}" cy="1.4" r="2.2" style="fill:${LIT};stroke:${INK};stroke-width:.7"/>`).join("")+D("M50 -10L66 -20",2.2))}</g>`
  +`<path d="M930 210Q954 200 978 210T1026 210T1074 212T1122 210T1170 210T1240 208V230H930Z" style="fill:#8fb0b8;stroke:${INK};stroke-width:1"/>`+D("M960 220q10 -5 20 0M1030 222q12 -5 24 0M1110 220q10 -5 20 0M1184 222q12 -5 24 0",1.1,SNOW)+flakes(0,6,900,190,44,5),
  "Stave 3 in one drawing: shops on Christmas morning, the Ghost of Christmas Present with his torch, the Cratchits at dinner, then a miners’ hut, a lighthouse and a ship at sea.");

 /* Stave 4: the City, the shop, the bed, the churchyard */
 Z[4]=frame(4,sky("#6f7f86","#39474f",4)
  +[30,98,166,234].map(x=>W("#cfc6ab",`M${x-9} 206V74H${x+9}V206Z`)+vl(x-5,x+6,78,204,4,.5)+W("#cfc6ab",`M${x-14} 74H${x+14}V66H${x-14}Z`)).join("")+W("#cfc6ab","M4 66H260V46H4Z")+W("#bdb497","M0 46L132 18L264 46Z")+D("M18 45L132 22L246 45",1)
  +roofs([[290,56,128],[560,60,120],[624,56,136]])+big(866,206,1.5,spire(0,0,"#54636b"))+ground("#cfd6d5")
  +fig(66,216,.8,{w:20,coat:"#5c4f45",hair:["hat",BLK,"#5c6f7a"],over:W("#e4b95c","M-8 -64H8L12 -31Q0 -28 -12 -31Z")+buttons,la:[-15,-26,-46,-18,-36],ra:[15,26,-46,18,-36]})
  +fig(126,216,.78,{coat:"#54564f",hair:["hat",BLK],over:collar+buttons})+fig(176,217,.76,{coat:"#7f5e41",hair:["hat","#6d675c"],over:collar+buttons,flip:1})
  +room(336,104,196,106,"#8a7a5c",[348,372,396].map((x,i)=>W(["#7d4a55","#5c6f7a","#8a6646"][i],`M${x} 106q8 16 2 38h14q-6 -20 2 -38Z`)).join("")+D("M340 106H470",1.4)+big(366,196,.8,W("#8c8a80","M-16 6V-8Q0 -14 16 -8V6Z")+D("M-10 -10v14M0 -12v14M10 -10v14",.8))
   +fig(426,206,.74,{coat:"#6d5f50",hair:["side"],la:[-9,-19,-50,-28,-46],ra:[9,18,-50,26,-46],f:{grin:1}})+fig(478,206,.72,{kind:"dress",coat:"#5d5a52",hair:["bonnet","#8a6646","#99724a"],flip:1,ra:[8,18,-50,26,-48],f:{grin:1}})+W("#9b3b3a","M440 172q12 8 24 0l4 18q-16 6 -32 0Z")+candle2(514,197,12))
  +W(br,"M596 150H604V212H596ZM716 164H724V212H716Z")+W("#e9e6da","M604 196V182C616 174 622 166 634 170C646 176 662 172 676 176C694 178 706 174 716 182V196Z")+D("M612 188q18 -8 34 -2M660 184q20 -4 44 4",.7)+W("#8d897c","M602 194H718V204H602Z")+glow(660,150,40,.14,"#dfeef2")
  +bareTree(764,208,1.4)+tree(1216,206)
  +D(Array.from({length:16},(_,i)=>`M${800+i*9} 206V170l0 -4`).join("")+"M796 176H940M796 200H940",1.6)
  +stone(960,204,1.1)+stone(996,200,.9)+stone(1194,202,1)
  +phantom(1040,216,.98)+night(1106,220,.8,{f:{sad:1,look:3},la:[-9,-18,-56,-6,-64],ra:[9,17,-56,6,-64]})
  +stone(1156,210,1.9,D("M-6 -14H6M-6 -10H6M-4 -6H4",.8))
  +`<path class="fz-fog" d="M700 176Q780 158 880 174T1060 172T1310 176V204Q1160 192 1020 202T700 204Z" style="fill:#dfe5e3;opacity:.42"/>`+flakes(560,6,680,190,30,9),
  "Stave 4 in one drawing: businessmen at the Exchange, Old Joe’s shop, a covered shape on a bare bed, and the Phantom pointing Scrooge to a grave.");

 /* Stave 5: the window, the turkey, the streets, Fred's door, the office, Tim */
 Z[5]=frame(5,sky("#cfe4ea","#dcebe8",5)+sun(1040,46)+roofs([[-20,56,140],[296,60,132],[660,60,132],[1120,70,140]],"#9a8f80")+big(330,206,1.45,spire(0,0,mix(st,78)))+`<g class="fz-bell">${at(330,152,.4,S.bells())}</g>`
  +house(40,130,60,mix(st,82),{brick:0,pots:[52,142],rows:[128],cols:3,ww:16,lit:[],base:door(96,166,20,46,"#33473c")})
  +W(LIT,"M86 74H124V112H86Z")+`<svg x="86" y="70" width="38" height="40" viewBox="86 70 38 40">${big(105,124,.5,night(0,0,1,{feet:0,f:{grin:1},la:[-9,-20,-62,-30,-74],ra:[9,20,-62,30,-74]}))}</svg>`+W(cr,"M80 108H130V114H80Z")+snowCap(80,130,108,1.8,4)
  +house(450,104,86,mix(bk,82),{pots:[460,536],rows:[106,138],cols:3,ww:15,lit:[1,3],base:shop(462,176,52,34)+door(524,170,18,42,"#4f7a5c",1)})
  +house(700,110,80,mix(cr,88),{brick:0,pots:[712,788],rows:[100,132],cols:3,ww:15,lit:[0,2,4],base:W(LIT,"M742 164H770V210H742Z")+D("M742 210V164H770V210",1.6)+W("#4f7a5c","M770 164L784 168V214L770 210Z")})
  +house(876,122,84,mix(st,88),{brick:0,pots:[888,972],rows:[102],cols:4,ww:14,lit:[1,2],base:W(LIT,"M886 156H942V204H886Z")+D("M914 156V204M886 180H942",1.6)+sign(882,136,110,"SCROOGE AND MARLEY",7.4)+door(958,166,20,46,"#5c4637")})
  +ground()
  +child(196,216,.56,"#8a6646",HAIR,{step:4,ra:[9,20,-54,30,-52],la:[-9,-18,-50,8,-46]})+at(228,196,.62,S.turkey())
  +fig(384,216,.7,{w:16,coat:BLK,hair:["hat",BLK,"#7d2f2f"],over:collar+buttons,la:[-12,-24,-56,-32,-66],f:{grin:1}})+scrooge(428,216,.78,{hair:["hat",BLK,"#7d2f2f"],flip:1,ra:[9,20,-54,30,-56],f:{grin:1}})
  +girl(566,218,.5,"#6f8fa0","#d9b25c",{ra:[8,18,-60,26,-74]})+child(592,218,.5,"#a4433f",HAIR,{la:[-9,-20,-60,-26,-74]})+fig(630,216,.66,{kind:"dress",coat:PLUM,hair:["bonnet","#8a6646","#99724a"],f:{grin:1}})
  +fred(756,209,.52,{f:{grin:1},la:[-9,-20,-60,-28,-72],ra:[9,20,-60,28,-72]})
  +bob(1002,216,.74,{step:6,f:{grin:0,look:-2}})+big(846,210,.9,W("#54584f","M-12 -4C-14 -20 14 -20 12 -4L8 4H-8Z")+D("M-12 -10Q0 -34 12 -10",1.6)+[[-6,-14],[0,-17],[6,-14]].map(([x,y])=>C("qk",x,y,3.4)).join(""))
  +scrooge(1092,217,.86,{f:{grin:1},ra:[9,17,-44,24,-34],la:[-9,-20,-58,-28,-70]})+tim(1124,218,.9,{f:{grin:1}})+mrsc(1172,217,.76,{f:{grin:1}})+girl(1206,218,.6,"#a4433f",HAIR,{f:{grin:1}}),
  "Stave 5 in one drawing: Scrooge at his window, the boy with the prize turkey, the charity collector, Fred’s open door, Bob running late, and Scrooge with Tiny Tim.");
})();
