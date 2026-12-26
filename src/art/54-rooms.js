/* TWO ROOMS: ART.rooms.<theme>, a doll's house cut away for each theme page: the same idea in two rooms from different staves. 25 Dec 2026.
   Built from the people and furniture of the lantern slides (48-lantern.js). The words under it are ROOMS in content/rooms.js. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.scrooge)return;
 const {W,D,C,E,G,at,f,S,hatch,limb,mix,hl,vl,sprig,face,swag,floor,candle2,brickOn,snowCap,wall,stripes,opendoor,nightSky,shelf,chair,bed,snowy,hand,box,fig,scrooge,night,bob,fred,mrsc,tim,past,ghost,glow,flakes,ragged,child,girl,collar,buttons,scarf,table,grate,sun,INK,SNOW,LIT}=ART.kit;
 const wd="var(--wa-wood)",br="var(--wa-brown)",gn="var(--wa-green)",rd="var(--wa-red)",st="var(--wa-stone)",cr="var(--wa-cream)",BLK="#4a4a45",HAIR="#6f4a33",WHT="#f3edda",GRN="#4f7a5c";
 const pane=(x,y,w,h,o)=>W(wd,`M${x-6} ${y-6}H${x+w+6}V${y+h+6}H${x-6}Z`)+W(o&&o.day?"#bcd3da":"#5f7683",`M${x} ${y}H${x+w}V${y+h}H${x}Z`)+(o&&o.in||"")+D(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,2.6)+D(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,1.2,wd);
 const desk=(x,y,w)=>W(br,`M${x} ${y}H${x+w}V${y+8}H${x}Z`)+W(br,`M${x+6} ${y+8}H${x+w-6}V${y+50}H${x+6}Z`)+D(`M${f(x+w/3)} ${y+8}V${y+50}M${f(x+w*2/3)} ${y+8}V${y+50}`,1);
 const book=(x,y)=>W("#f6eed8",`M${x-28} ${y}L${x} ${y-3}L${x+28} ${y}V${y+4}L${x} ${y+1}L${x-28} ${y+4}Z`)+D(`M${x-22} ${y}l16 -1.600M${x+6} ${y-1.400}l14 1.400`,.7);
 const bag=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,W("#a08c5a","M-12 0C-18 -14 -8 -20 -5 -24H5C8 -20 18 -14 12 0Z")+W("#a08c5a","M-8 -31L-5 -24H5L8 -31Q0 -27 -8 -31Z")+D("M-6 -24H6",1.6)+C("qg",0,-10,4));
 const coins=(x,y,n)=>Array.from({length:n},(_,i)=>E("qg",x,y-i*3.200,7,2.400)).join("");
 const lone=(x,y,s,o)=>fig(x,y,s,Object.assign({coat:"#5c6f7a",hr:13,hair:["boy",HAIR],hem:-27,over:collar,legs:"#8a6646",f:{sad:1}},o));
 const fan=(x,y,s,o)=>fig(x,y,s,Object.assign({kind:"dress",coat:"#a4433f",hr:13.6,hair:["bonnet","#d9bf7c",HAIR],f:{grin:1},over:W("#8f3431","M-11 -62Q0 -70 11 -62L17 -34Q0 -26 -17 -34Z")},o));
 const lady=(x,y,s,c,h,o)=>fig(x,y,s,Object.assign({kind:"dress",coat:c,hair:["bun",h],over:collar,f:{grin:1}},o));
 const fezz=(x,y,s,o)=>fig(x,y,s,Object.assign({w:18,coat:"#8a5a3a",legs:WHT,hair:["short","#f3edda"],over:W("#e4b95c","M-7 -64H7L10 -31Q0 -28 -10 -31Z")+collar+buttons,f:{grin:1}},o));
 const crack=(x,y)=>D(`M${x} ${y}l6 10l-5 8l8 12l-3 9`,1);
 const R=ART.rooms={};
 const house=(k,a,b)=>{const room=(n,x,body)=>`<defs><clipPath id="rm-${k}${n}"><path d="M${x} 52H${x+340}V236H${x}Z"/></clipPath></defs><g clip-path="url(#rm-${k}${n})"><g transform="translate(${x-8} 50)">${body}</g></g>`+D(`M${x} 52H${x+340}V236H${x}Z`,2.6);
  R[k]=`<svg viewBox="0 0 720 262" class="st st-plate st-title st-pc" aria-hidden="true" focusable="false" style="overflow:hidden"><rect width="720" height="262" style="fill:#9fb3bb"/>${hl(0,720,4,60,4,.4,.12)}`
   +W("#9a6a55","M0 262V46H720V262Z")+brickOn(0,720,50,250)+W("#6d6a5d","M-8 48L44 8H676L728 48Z")+W("#9a6a55","M96 22V-6H128V22ZM592 22V-6H624V22Z")+snowCap(36,684,10,3.4,5)+snowCap(-6,726,48,3,9)
   +room("a",12,a)+room("b",368,b)+`<path d="M0 262V246Q90 236 180 243T360 241T540 243T720 240V262Z" style="fill:${SNOW};stroke:${INK};stroke-width:1"/><path d="M1 1H719V261H1Z" style="fill:none;stroke:${INK};stroke-width:2"/></svg>`};

 house("R",wall(st,146,70)+vl(0,360,0,146,22,.4)+floor(146)+shelf(28,44,96,11)+shelf(28,72,96,10)+grate(276,78,64,72,1)
   +scrooge(166,162,1.06,{la:[-9,-17,-52,-4,-46],ra:[9,18,-50,8,-44],f:{sad:1}})+desk(96,118,150)+book(158,116)+candle2(110,117,17)+bag(226,118,.62)+bag(210,118,.5)+coins(190,116,4),
  wall("#6f7a78",146,60)+vl(0,360,0,146,30,.3)+floor(146,"#a89169")+crack(60,20)+crack(300,40)+pane(216,24,60,66,{in:flakes(216,24,60,66,22,8)})+D("M222 30l14 14l-6 8l14 10",1.400,"#dfe9ea")+grate(30,84,60,66,0)
   +ragged(150,176,1.24)+ragged(196,178,1.12,1)+D("M250 172q14 -5 30 0M286 178q8 -3 18 0",1.6));
 house("P",wall("#c9ad83",146,62)+vl(0,360,0,146,12,.3)+floor(146)+grate(20,84,62,66,1)+candle2(34,75,12)+swag(110,230,14,8,6)+pane(250,26,54,56,{in:flakes(250,26,54,56,16,3)})
   +bob(130,160,.98,{f:{grin:1},la:[-9,-20,-58,-28,-74]})+mrsc(238,160,.96,{f:{grin:1},la:[-8,-18,-52,-20,-46]})+child(164,158,.62,"#a4433f",HAIR)+girl(205,158,.62,"#6f8fa0","#99724a")+child(272,166,.6,"#5c7f6b","#99724a")+tim(104,170,.92)+W(wd,"M112 130H258V137H112Z")+W(WHT,"M110 128H260L262 146Q224 142 186 146T108 146Z")+at(186,122,.42,S.pudding()),
  wall("#6e7f86",146,58)+stripes(146,13)+floor(146)+W(wd,"M30 14H86V86H30Z")+W("#5d5a52","M36 20H80V80H36Z")+D("M44 74q6 -30 14 -30t14 30",1)+grate(254,72,78,78,1)+D("M100 150V52H150V150M106 58H144V96H106ZM106 104H144V144H106Z",1.6)
   +chair(200,168,"#7d4a55")+night(196,164,.98,{feet:0,hem:-20,la:[-9,-15,-46,-6,-38],ra:[9,20,-50,30,-46],f:{sad:1,look:3}})+W("#7d4a55","M174 124H222V152H176Z")+limb("M202 136L222 140L223 160",6,WHT)+D("M178 152V166M218 152V166",3.4)+E("qg",228,112,8,3)+chair(48,170,"#6d675c")+chair(96,174,"#6d675c",1));
 house("G",wall("#8d8396",146,46)+stripes(146,14)+floor(146)+pane(146,22,62,62,{in:flakes(146,22,62,62,16,12)})+shelf(250,56,84,9)
   +lady(122,170,1.04,"#4a4a52","#d9b25c",{flip:1,f:{sad:1,look:-2},ra:[8,16,-48,10,-34],la:[-8,-20,-52,-32,-56]})
   +fig(232,170,1.04,{coat:"#5c4f45",legs:"#6d675c",hair:["boy","#4a3c30"],over:collar+buttons,f:{sad:1,look:2},ra:[9,18,-48,26,-38]})+desk(262,122,76)+coins(284,120,4)+coins(302,120,7)+coins(320,120,5),
  wall(st,146,58)+vl(0,360,0,146,22,.4)+floor(146)+shelf(24,56,84,9)+pane(146,22,62,62,{in:hl(146,208,24,84,3,.8,.15)})
   +[[40,170,1.7],[70,172,1.500],[52,150,1.300],[322,172,1.600],[296,174,1.300],[312,152,1.200]].map(a=>box(a[0],a[1],a[2])).join("")
   +scrooge(182,162,1.08,{la:[-9,-20,-52,-26,-44],ra:[9,20,-52,26,-44],f:{sad:1}})+desk(106,120,156)+[128,144,160,204,220,236].map((x,i)=>coins(x,118,[9,12,7,8,13,10][i])).join("")+bag(250,119,.7)+candle2(114,119,8));
 house("K",wall("#c08a6a",146,42)+stripes(146,10)+swag(0,120,14,14,7)+swag(120,240,14,14,7)+swag(240,360,14,14,7)+floor(146)+candle2(40,78,12)+W(wd,"M22 78H58V84H22Z")+candle2(320,78,12)+W(wd,"M302 78H338V84H302Z")
   +fig(56,164,.9,{coat:"#5d5a52",hair:["short","#8d887a"],over:collar,ra:[9,19,-62,28,-68],la:[-9,-14,-50,0,-60],f:{grin:1}})+G("translate(64 104) rotate(60) scale(.6)",W("#a5673b","M0 -9C8 -12 13 -5 9 1C7 4 8 6 11 9C16 18 8 26 0 26S-16 18 -11 9C-8 6 -7 4 -9 1C-13 -5 -8 -12 0 -9Z")+D("M0 -34V20",2.4))+D("M50 92L96 112",1.600,"#6b4a33")
   +fezz(154,166,1.06,{step:7,ra:[13,26,-58,37,-66],la:[-13,-25,-60,-33,-76]})+lady(222,168,1,"#7a5568","#8d887a",{ra:[8,20,-60,28,-76],la:[-8,-22,-56,-30,-64]})+child(284,172,.76,"#6f8fa0",HAIR,{ra:[9,20,-62,30,-78],step:4})+girl(322,172,.72,"#a4433f","#d9b25c",{la:[-8,-18,-60,-26,-74]}),
  wall(st,146,66)+vl(0,360,0,146,22,.4)+floor(146)+shelf(28,52,90,10)+swag(130,250,16,10,6)+grate(268,70,76,80,2)
   +bob(188,168,1.04,{f:{grin:1},ra:[9,20,-50,30,-46],la:[-9,-20,-60,-28,-74]})+scrooge(112,168,1.06,{f:{grin:1,look:3},ra:[9,22,-54,38,-52]})+G("translate(238 152)",W("#5d5a52","M-22 -10H22L16 14H-16Z")+D("M-16 -10Q0 -34 16 -10",2.4)+[[-12,-11],[-3,-14],[6,-13],[14,-11]].map(([x,y])=>W("#2f2c28",`M${x-6} ${y+3}L${x-3} ${y-4}L${x+4} ${y-3}L${x+6} ${y+3}Z`)).join(""))+desk(20,126,60)+book(50,124));
 house("I",wall(st,146,76)+hl(0,360,8,140,22,.25,.25)+floor(146,"#a89169")+pane(150,20,92,70,{in:W(SNOW,"M150 90V78Q190 70 242 80V90Z")+flakes(150,20,92,60,24,6)})+[[24,120],[270,120]].map(([x,y])=>W(wd,`M${x} ${y}H${x+54}V${y+5}H${x}Z`)+D(`M${x+6} ${y+5}V${y+24}M${x+48} ${y+5}V${y+24}`,2.6)).join("")+[[30,148],[266,150]].map(([x,y])=>W(wd,`M${x} ${y}H${x+58}V${y+5}H${x}Z`)+D(`M${x+6} ${y+5}V${y+22}M${x+52} ${y+5}V${y+22}`,2.6)).join("")
   +lone(196,166,.9,{la:[-9,-13,-46,-3,-42],ra:[9,13,-46,4,-42]})+W(wd,"M166 132H228V137H166Z")+D("M172 137V168M222 137V168",3)+G("translate(196 127)",W("#7d2f2f","M-15 5V-6Q-7 -10 0 -6Q7 -10 15 -6V5Q7 1 0 5Q-7 1 -15 5Z")),
  wall(rd,146,38)+stripes(146,9)+swag(0,120,14,14,7)+swag(120,240,14,14,7)+swag(240,360,14,14,7)+floor(146)+grate(22,72,72,78,2)+glow(196,70,80,.3)
   +fred(150,166,1,{ra:[9,20,-58,30,-66],la:[-9,-18,-46,-12,-36]})+scrooge(196,168,1.04,{f:{grin:1},la:[-9,-19,-58,-28,-66],ra:[9,19,-60,28,-74]})+lady(246,168,.96,"#6f8fa0","#d9b25c",{la:[-8,-18,-58,-24,-68]})+fig(294,168,1,{w:13,coat:"#54564f",hair:["boy","#4a3c30"],over:collar+buttons,f:{grin:1},ra:[10,21,-60,30,-76]})+girl(328,172,.84,"#7a5568","#99724a")+candle2(34,63,13)+candle2(80,63,13));
 house("T",wall("#59686f",146,62)+stripes(146,13)+floor(146)+bed(30,24,150,136,"#5d5a63")+W("#e4e0d2","M34 128C52 108 74 116 96 112S150 110 176 126V146H34Z")+D("M60 118Q96 126 150 118M84 114q4 14 0 30",.8)+W("#8c8a80","M28 142H182V158H28Z")
   +pane(262,26,54,56,{in:hl(262,316,30,80,3.400,.8,.15)})+night(226,170,1.04,{la:[-9,-18,-60,-10,-76],ra:[9,17,-60,8,-76],f:{sad:1}})+glow(110,90,70,.14,"#dfe9ea"),
  wall("#8fa28f",146,48)+stripes(146,13)+floor(146)+W("#9b3b3a","M20 18H60C62 60 56 104 48 148H20Z")+vl(26,54,20,146,6,.5)+D("M16 18H78",3)+pane(210,18,100,84,{day:1,in:sun(282,42)+W(SNOW,"M210 102V88Q250 80 310 90V102Z")})+glow(250,80,90,.34)
   +night(150,164,1.1,{step:6,la:[-9,-20,-62,-31,-80],ra:[9,20,-62,31,-80],f:{grin:1}})+at(226,40,.44,S.bells())+D("M96 92l-10 -6M92 110l-12 0M208 96l10 -8",1.4));
 house("C",wall("#7d857c",146,58)+hl(0,360,10,140,16,.3,.2)+floor(146,"#a89169")+pane(38,26,76,60,{in:`<path d="M38 66Q50 58 62 66T88 66T114 64V86H38Z" style="fill:#5c7f8c;stroke:${INK};stroke-width:.8"/>`+D("M46 74q6 -4 12 0M78 76q8 -4 14 0",1,SNOW)})+glow(206,62,44,.5)+W("#54584f","M190 40H222V48H190Z")+W(LIT,"M194 48H218V74H194Z")+W("#54584f","M190 74H222V80H190Z")+D("M206 40V20",1.6)
   +fig(166,166,1,{w:14,coat:"#4a5a66",hair:["flat",BLK],mid:scarf("#a4433f"),f:{grin:1},ra:[10,22,-54,32,-64]})+fig(250,166,1,{w:14,flip:1,coat:"#6d5a48",hair:["short","#b9b3a3"],over:collar,f:{grin:1},ra:[10,22,-54,32,-64]})+W("#8c8a80","M192 90H202V104H192ZM214 90H224V104H214Z")+W(wd,"M150 134H268V141H150Z")+D("M160 141V168M258 141V168",3.400)+W("#8c8a80","M202 116H218V134H202Z"),
  wall("#c9ad83",146,62)+vl(0,360,0,146,12,.3)+floor(146)+swag(20,190,12,10,8)+swag(190,350,12,10,8)+grate(24,80,68,70,2)
   +bob(150,162,1,{f:{grin:1},ra:[9,20,-62,30,-80]})+mrsc(262,162,.98,{f:{grin:1},la:[-8,-18,-62,-26,-78]})+tim(118,170,.96,{f:{grin:1}})+child(184,160,.66,"#a4433f",HAIR,{ra:[9,18,-62,24,-80]})+girl(222,160,.66,"#6f8fa0","#99724a",{la:[-8,-18,-62,-24,-80]})+child(300,170,.62,"#5c7f6b","#99724a")+W(WHT,"M130 130H286L290 150Q248 146 208 150T126 150Z")+at(208,124,.5,S.pudding())+candle2(160,130,12)+candle2(256,130,12));
 house("F",wall(st,146,76)+hl(0,360,8,140,22,.25,.25)+floor(146,"#a89169")+opendoor(40,24,72,126,W(SNOW,"M40 152V116Q80 106 112 116V152Z")+flakes(42,28,68,86,26,4))+[[250,118],[256,146]].map(([x,y])=>W(wd,`M${x} ${y}H${x+72}V${y+5}H${x}Z`)+D(`M${x+6} ${y+5}V${y+24}M${x+66} ${y+5}V${y+24}`,2.6)).join("")
   +lone(196,170,.96,{f:{grin:1,look:2},la:[-9,-20,-54,-31,-50]})+fan(152,172,.84,{f:{grin:1,look:3},ra:[8,20,-60,31,-68],la:[-8,-19,-60,-25,-76]}),
  wall("#c9ad83",146,62)+vl(0,360,0,146,12,.3)+floor(146)+opendoor(28,26,66,124,W(SNOW,"M28 152V120Q62 110 94 118V152Z")+flakes(30,30,62,84,22,14))+grate(274,82,64,68,2)
   +G("translate(4 -4)",tim(146,120,1.02,{f:{grin:1},ra:[9,18,-62,26,-76]}))+bob(136,170,1.06,{f:{grin:1},la:[-9,-19,-58,-15,-74]})+mrsc(206,170,.98,{f:{grin:1,look:-2},la:[-8,-19,-54,-28,-58]})+girl(244,172,.74,"#6f8fa0","#99724a",{la:[-8,-18,-62,-24,-78]}));
})();
