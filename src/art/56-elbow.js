/* AT YOUR ELBOW: ART.elbow, a reader by the fire with the story playing on a toy stage across the room, and the narrator, who walks between them
   (games.elbow, features/elbow.js). 25 Dec 2026. He is drawn once, at the origin; c36-elbow.css moves him by [data-spot] on the wrapper:
   far (by the stage, faint), head (on the stage, beside Scrooge, whose thought lights up), near (at the arm of the reader's chair).
   Same theatre as the lantern slides (48-lantern.js). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.scrooge)return;
 const {W,D,C,E,G,at,f,S,hatch,limb,hl,vl,swag,candle2,wall,floor,shelf,box,fig,scrooge,glow,flakes,collar,grate,INK,SNOW,LIT}=ART.kit;
 const wd="var(--wa-wood)",rd="var(--wa-red)",bs="var(--wa-brass)",WHT="#f3edda",HAIR="#6f4a33";
 /* the toy stage: posts, a pelmet, tied curtains, a boarded floor, Scrooge at his desk */
 const stage=W("#7e919b","M22 58H232V206H22Z")+hl(22,232,64,200,4,.6,.16)+W(wd,"M14 200H240V218H14Z")+hl(14,240,204,216,4,.5,.4)
  +scrooge(108,200,1.02,{f:{sad:1},la:[-9,-17,-50,-6,-46],ra:[9,17,-50,6,-46]})+W("var(--wa-brown)","M64 158H152V164H64Z")+W("var(--wa-brown)","M70 164H146V200H70Z")+D("M96 164V200M120 164V200",1)+W("#f6eed8","M92 157L108 154L124 157V160L108 158L92 160Z")+candle2(142,158,13)
  +W(rd,"M22 58H52C50 98 46 122 34 140C40 160 38 184 36 200H22ZM232 58H202C204 98 208 122 220 140C214 160 216 184 218 200H232Z")+hatch("M40 58H52C50 98 46 122 34 140L30 138C38 118 40 90 40 58ZM202 58H212C212 92 216 118 224 138L220 140C208 122 204 98 202 58Z",.5)+D("M28 140H38M216 140H226",3,bs)
  +W(rd,"M14 40H240V62Q226 76 212 62T184 62T156 62T127 62T99 62T71 62T43 62T14 62Z")+D("M14 60Q29 74 43 60T71 60T99 60T127 60T156 60T184 60T212 60T240 60",2,bs)
  +W(bs,"M8 32H246V42H8Z")+W(wd,"M8 42H22V206H8ZM232 42H246V206H232Z")+W(wd,"M4 218H250V246H4Z")+D("M20 232H234",1,bs);
 /* Scrooge's thought, lit only when the narrator is in there with him */
 const thought=`<g class="elb-th">`+C("qp",124,104,2.4)+C("qp",130,97,3.4)+W("#f6f0dc","M138 92C124 92 124 74 138 74C138 62 158 60 164 68C174 60 194 66 190 76C202 80 198 94 186 92C180 100 160 100 156 94C150 98 142 98 138 92Z")+D("M150 86v-7q8 -8 16 0v7M147 87h22M158 74v-3M174 84l6 -8M174 76l6 8",1.3,"#8a3a34")+"</g>";
 /* the reader: a wing chair, a blanket, a book open on the knee */
 const reader=G("translate(470 236)",W("#4e6f58","M-46 -118C-52 -138 52 -138 46 -118L44 -46H-44Z")+hatch("M24 -130C42 -130 48 -126 46 -118L44 -46H30C36 -72 36 -104 24 -130Z",.45)+D("M-20 -112v.1M0 -116v.1M20 -112v.1M-22 -90v.1M22 -90v.1",2.6,bs)+D("M-34 0V12M34 0V12",5))
  +fig(470,240,1.12,{coat:"#6f8fa0",hr:12,hair:["boy",HAIR],over:collar,feet:0,legs:"#5d5a52",la:[-9,-19,-46,-8,-36],ra:[9,19,-46,8,-36],f:{look:-1}})
  +G("translate(470 236)",W("#a4433f","M-32 -36C-16 -42 16 -42 32 -36L36 2Q0 10 -36 2Z")+D("M-30 -24H31M-32 -12H33M-14 -39L-16 5M12 -39L14 5",1.2,"#e4b95c")+W("#f6eed8","M-22 -42L0 -36L22 -42V-54Q10 -58 0 -51Q-10 -58 -22 -54Z")+D("M0 -51V-37M-17 -51q7 -2 12 1M-17 -47q7 -2 12 1M5 -50q6 -3 12 -1M5 -46q6 -3 12 -1",.8)
   +W("#4e6f58","M-54 -58H-40C-34 -58 -34 -48 -40 -48V6H-56V-48C-62 -48 -62 -58 -54 -58ZM54 -58H40C34 -58 34 -48 40 -48V6H56V-48C62 -48 62 -58 54 -58Z")+hatch("M48 -58H54C62 -58 62 -48 56 -48V6H48Z",.45));
 /* the narrator: a plum coat, a spotted neckcloth, a quill behind his ear and ink on his cuffs */
 const him=fig(0,0,1.14,{coat:"#7a5568",hair:["short","#4a3c30"],over:W("#e4b95c","M-6 -63H6L8 -32Q0 -29 -8 -32Z")+D("M0 -56v.1M0 -48v.1M0 -40v.1",1.8),mid:W("#f3edda","M-8 -66Q0 -60 8 -66L10 -58L0 -62L-10 -58Z"),legs:"#c9b48a",f:{grin:1},la:[-9,-19,-52,-11,-44],ra:[9,20,-56,30,-62],
   top:G("translate(9 -6) rotate(24)",W("#fdfbf4","M-2 6C-6 -8 -4 -24 5 -32C8 -20 7 -6 2 6Z")+D("M0 12L3 -26",1)+D("M-3 -8l3 -2M-3 -14l4 -2M5 -12l-3 -2",.6))});
 ART.elbow=`<svg viewBox="0 0 560 270" class="st st-plate st-pc" aria-hidden="true" focusable="false">`
  +G("translate(0 0) scale(1.56 1.4)",wall("#b9976f",166,60)+vl(0,360,0,166,14,.28)+floor(166,"#8d6b4c"))
  +G("translate(268 0)",W(wd,"M14 34H92V124H14Z")+W("#5f7683","M21 41H85V117H21Z")+flakes(22,42,62,74,18,7)+D("M53 41V117M21 79H85",3)+D("M53 41V117M21 79H85",1.4,wd)+W("#9b3b3a","M4 28H102V38H4Z"))
  +G("translate(388 16) scale(1.2)",shelf(0,24,120,13))+swag(250,392,20,16,8)
  +stage+thought+W("#a89169","M280 250Q400 236 548 250L556 262Q410 272 272 262Z")+reader
  +G("translate(532 236)",D("M0 -60V4M-10 6H10",3.4)+glow(0,-74,26,.4)+candle2(0,-60,13))
  +`<g class="elb-spots">${[["far",286,246],["head",186,210],["near",392,252]].map(([k,x,y])=>`<g class="elb-sp elb-sp-${k}"><ellipse cx="${x}" cy="${y}" rx="17" ry="5"/></g>`).join("")}</g>`
  +`<g class="elb-him" data-egg="narrator">${him}</g></svg>`;
})();
