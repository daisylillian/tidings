/* THE CARELESS PAINTER: ART.wrong["stave.part"] is the one thing painted wrong, laid over that lantern slide (48-lantern.js) in the same 360 by 190 box, so that lifting
   it off puts the slide right. ART.painter[mood] is the man who did it: proud, or sheepish. Played in features/painter.js. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig||!ART.slide)return;
 const {W,D,C,E,P,G,S,f,at,fig,night,girl,child,scarf,collar,buttons,hatch,sprig,limb,hand,glow,INK,SKIN,SNOW}=ART.kit;
 const HAIR="#6f4a33",BLK="#4a4a45",WHT="#fdfbf4",RED="#a8323a",GOLD="#e4b95c";
 const lay=b=>`<svg viewBox="0 0 360 190" class="st pnt-lay" aria-hidden="true" focusable="false">${b}</svg>`;
 const Z=ART.wrong={};
 /* 1.1 a blaze in the clerk's grate */
 Z["1.1"]=lay(glow(307,118,58,.4,"#e8a94a")+at(296,137,.62,S.flame())+at(319,137,.62,S.flame())+at(307,134,1.02,S.flame())+[286,295,304,313,322,330].map((x,i)=>E("qk",x,146-(i%2)*3,5.4,3.8)).join("")+[291,308,325].map(x=>`<circle cx="${x}" cy="145" r="1.6" style="fill:#f0893a"/>`).join(""));
 /* 1.3 Scrooge hands over a bag of money */
 const sack=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,W("#b98d56","M-6 -10C-16 -2 -18 16 -10 20H10C18 16 16 -2 6 -10Z")+W("#b98d56","M-8 -17L-5 -10H5L8 -17Q0 -13 -8 -17Z")+hatch("M4 -8C14 0 15 14 9 20H2Z",.5)+D("M-6.4 -10H6.4",2.2,RED)+`<text x="0" y="12" text-anchor="middle" style="font:700 15px Georgia,serif;fill:${INK}">£</text>`);
 Z["1.3"]=lay(sack(242,114,1)+[[222,140],[230,146],[256,143]].map(([x,y])=>E("qg",x,y,4.4,2.6)).join("")+D("M249 98l-5 4",2));
 /* 1.5 the chain is hung with presents */
 const gift=(x,y,s,c,r)=>G(`translate(${x} ${y}) rotate(${r||0}) scale(${s})`,W(c,"M-10 -8H10V9H-10Z")+D("M0 -8V9M-10 0H10",3,"#f6eed8")+D("M0 -8q-9 -8 -8 0M0 -8q9 -8 8 0",1.8,"#f6eed8")+D("M0 -8q-9 -8 -8 0M0 -8q9 -8 8 0",.5));
 Z["1.5"]=lay(gift(188,167,1.15,"#bb4540",-4)+gift(228,152,.95,"#4f7a5c",5)+gift(263,143,1,"#5c7f9a",-6)+[[205,158,"#e4b95c"],[214,146,"#bb4540"],[246,147,"#e4b95c"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" style="fill:${c};stroke:${INK};stroke-width:.8"/>`+D(`M${x-2} ${y-2.600}a3 3 0 0 1 3 -1`,.8,"#fff")).join(""));
 /* 2.2 the boy has two friends with him */
 Z["2.2"]=lay(child(108,177,.84,"#a4433f",HAIR,{la:[-9,-20,-52,-26,-66],ra:[9,20,-58,30,-70]})+child(158,177,.84,"#4e6f58","#b98a4a",{la:[-9,-20,-58,-30,-70],ra:[9,20,-50,26,-62]})+C("qr",133,106,6)+D("M129 104q4 -3 8 0",.8));
 /* 2.5 Belle is dressed as a bride */
 Z["2.5"]=lay(fig(134,170,1.03,{kind:"dress",coat:WHT,feet:0,hair:["bun","#d9b25c"],behind:W("#f4f6f6","M-13 -10C-20 4 -22 40 -24 66H24C22 40 20 4 13 -10C8 -22 -8 -22 -13 -10Z",";opacity:.92"),la:[-8,-17,-46,-4,-41],ra:[8,17,-46,4,-41],f:{grin:1,look:2},over:collar,top:[-8,-3,3,8].map((x,i)=>`<circle cx="${x}" cy="${-11-(i%3?2:0)}" r="2.600" style="fill:${i%2?"#e8a7ad":"#fdfbf4"};stroke:${INK};stroke-width:.6"/>`).join("")})
  +G("translate(134 129)",[-6,0,6,-3,4].map((x,i)=>`<circle cx="${x}" cy="${i<3?-3:-8}" r="4" style="fill:${["#e8a7ad","#fdfbf4","#bb4540","#fdfbf4","#e8a7ad"][i]};stroke:${INK};stroke-width:.7"/>`).join("")+D("M-2 2L-4 12M2 2L4 12",1.4,"#4f7a5c")));
 /* 3.3 Scrooge has a place at the table */
 Z["3.3"]=lay(night(70,181,1.04,{la:[-9,-19,-50,-12,-38],ra:[9,22,-60,30,-74],f:{grin:1,look:3}})+W("#a3242c","M97 93L106 93L104 104H99Z")+D("M96 90L98.500 104H104.500L107 90M101.500 104V111M97.500 111H105.500",1.1));
 /* 3.6 two plump, well-dressed children */
 Z["3.6"]=lay(W("#2f4a3a","M132 182C136 156 144 138 156 126H196C208 138 216 156 220 182Z",";stroke:none")+child(157,181,.86,"#3f5f86","#b98a4a",{w:14,la:[-11,-20,-48,-14,-36],ra:[11,20,-48,14,-36],f:{grin:1},over:collar+buttons})+girl(196,181,.82,"#e8b7bd","#d9b25c",{f:{grin:1},over:collar,top:W(RED,"M0 -15l-8 -5v10zM0 -15l8 -5v10z")+C("qr",0,-15,1.8)}));
 /* 4.1 the Phantom says good evening */
 Z["4.1"]=lay(W("#fbf6e4","M196 18H322Q330 18 330 26V50Q330 58 322 58H214L172 72L196 54Q190 54 190 48V26Q190 18 196 18Z")+`<text x="260" y="43" text-anchor="middle" style="font:italic 700 16px Georgia,serif;fill:${INK}">Good evening!</text>`);
 /* 4.2 the business men are in tears */
 const tears=[-6,6].map(x=>W("#8fc3dc",`M${x-1.600} 1C${x-3.600} 7 ${x-3} 16 ${x} 17C${x+3} 16 ${x+3.600} 7 ${x+1.600} 1Z`)).join(""),hanky=(x,y,r)=>G(`translate(${x} ${y}) rotate(${r||0})`,W(WHT,"M-7 -6L8 -7L6 9L1 5L-5 10Z")+D("M-4 -3L3 4M4 -4L-3 5",.5));
 const men=[[172,176,1.04,{w:20,coat:"#5c4f45",hair:["hat",BLK,"#5c6f7a"],over:W(GOLD,"M-8 -64H8L12 -31Q0 -28 -12 -31Z")+buttons,la:[-15,-26,-46,-18,-36],ra:[15,28,-58,14,-70]}],[228,174,1,{coat:"#54564f",hair:["hat",BLK],over:collar+buttons,la:[-9,-15,-46,-8,-38],ra:[9,18,-60,8,-70]}],[122,174,1,{coat:"#7f5e41",hair:["hat","#6d675c"],over:collar+buttons,la:[-9,-20,-58,-9,-70],ra:[9,18,-50,14,-40]}],[272,176,.98,{coat:"#4e6f58",hair:["short","#8d887a"],over:collar+buttons,la:[-9,-19,-50,-14,-38]}]];
 Z["4.2"]=lay(men.map(([x,y,s,o])=>fig(x,y,s,Object.assign(o,{still:1,f:{sad:1,shut:1},top:tears}))).join("")+hanky(187,104,8)+hanky(237,103,-6)+hanky(113,103,10)+[[122,175],[172,177],[228,175],[272,176]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="2.600" style="fill:#8fc3dc;opacity:.75"/>`).join(""));
 /* 4.6 Tiny Tim is in his seat */
 Z["4.6"]=lay(fig(146,172,.64,{coat:"#8a6646",hr:14,hy:-80,hair:["flat",BLK],mid:scarf("#bb4540"),legs:"#5d5a52",la:[-9,-22,-60,-28,-84],ra:[9,20,-48,12,-36],f:{grin:1}}));
 /* 4.7 fresh flowers on the grave */
 const bunch=(x,y,s,cs)=>G(`translate(${x} ${y}) scale(${s})`,D("M-7 0L-12 -17M-3 0L-5 -22M1 0L2 -25M5 0L9 -21M8 0L15 -15",1.6,"#4f7a5c")+cs.map((c,i)=>{const [X,Y]=[[-12,-18],[-5,-24],[2,-27],[9,-23],[15,-17]][i];return [0,1,2,3,4].map(k=>`<circle cx="${f(X+3.4*Math.cos(k*1.257))}" cy="${f(Y+3.4*Math.sin(k*1.257))}" r="2.700" style="fill:${c};stroke:${INK};stroke-width:.5"/>`).join("")+C("qg",X,Y,1.9)}).join("")+W("#dfe6ea","M-10 -3H10L7 13H-7Z")+D("M-9 3H9",.8));
 Z["4.7"]=lay(bunch(236,170,.7,["#d9525a","#f6e3a0","#e8a7ad","#fdfbf4","#d9525a"])+bunch(296,170,.7,["#e8a7ad","#d9525a","#fdfbf4","#f6e3a0","#7f9fd0"])+G("translate(265 96)",Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2;return sprig(15*Math.cos(a),15*Math.sin(a),.34,a*57+90)}).join("")+W(RED,"M0 15l-10 -5v11zM0 15l10 -5v11zM-1 16l-6 13l5 -2l3 -10zM1 16l6 13l-5 -2l-3 -10z")));
 /* 5.1 a thick fog over Christmas morning */
 const bank=(y,o)=>`<path d="M112 ${y}Q140 ${y-14} 170 ${y-3}T232 ${y-5}T296 ${y-4}T352 ${y-6}V${y+34}Q318 ${y+24} 284 ${y+34}T214 ${y+31}T112 ${y+34}Z" style="fill:#c9c6b4;opacity:${o};stroke:#8f8d7e;stroke-width:.7"/>`;
 Z["5.1"]=lay(`<path d="M112 10H351V180H112Z" style="fill:#b9b7a8;opacity:.62"/>`+bank(34,.72)+bank(66,.82)+bank(98,.86)+bank(130,.88));
 /* 5.2 the turkey is labelled */
 Z["5.2"]=lay(G("translate(208 146) rotate(-5)",D("M20 -10L26 -24",1.2)+W("#f6e3b0","M-42 -11H30L40 0L30 11H-42Z")+C("qi",31,0,2)+`<text x="-6" y="-1.400" text-anchor="middle" style="font:700 6.600px Georgia,serif;fill:${INK}">WITH LOVE FROM</text><text x="-6" y="7.600" text-anchor="middle" style="font:700 6.600px Georgia,serif;fill:${INK}">E. SCROOGE</text>`));
 /* 5.5 nine o'clock exactly */
 Z["5.5"]=lay(C("qp",180,44,20)+`<circle cx="180" cy="44" r="20" style="fill:none;stroke:${INK};stroke-width:2.400"/>`+Array.from({length:12},(_,i)=>C("qk",f(180+16*Math.sin(i*Math.PI/6)),f(44-16*Math.cos(i*Math.PI/6)),i%3?.8:1.5)).join("")+D("M180 44H170",2.8)+D("M180 44V29.500",1.8));
 /* the painter: a smock, a soft cap, a palette and a loaded brush */
 const man=(o)=>`<svg viewBox="-52 -118 104 122" class="st pnt-man" aria-hidden="true" focusable="false">${fig(0,0,1.04,{w:14,hem:-22,coat:"#8fa3ad",hair:["short",HAIR],legs:"#5d5a52",still:1,f:o.f||{grin:0},over:D("M-9 -50H9M-9 -46H9",.6)+W(RED,"M0 -60l-8 -5v10zM0 -60l8 -5v10z")+C("qg",-5,-34,2.4)+`<circle cx="6" cy="-30" r="3" style="fill:#bb4540"/><circle cx="1" cy="-26" r="2" style="fill:#5c7f9a"/>`,la:o.la,ra:o.ra,hx:o.hx||0,top:W("#5b3a4a","M-14 -5C-18 -18 8 -24 17 -13C18 -8 10 -5 -14 -5Z")+(o.top||"")})}${o.b}</svg>`;
 const pal=(x,y)=>G(`translate(${x} ${y})`,W("#c19a64","M-14 0C-14 -10 12 -12 15 -2C16 6 6 5 4 8C0 12 -14 10 -14 0Z")+[[-8,-3,"#bb4540"],[-1,-6,"#4f7a5c"],[7,-5,"#5c7f9a"],[-8,4,"#e4b95c"]].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="2.800" style="fill:${c}"/>`).join("")),brush=(x,y,r)=>G(`translate(${x} ${y}) rotate(${r})`,D("M0 0V-22",2.6)+D("M0 0V-22",1.4,"#c19a64")+W("#bb4540","M-3 -22Q-4 -29 0 -34Q4 -29 3 -22Z"));
 ART.painter={proud:man({la:[-11,-24,-50,-30,-42],ra:[11,24,-60,30,-76],b:pal(-31,-40)+brush(31,-78,12)}),sorry:man({hx:-2,la:[-11,-24,-46,-28,-34],ra:[11,23,-62,8,-76],f:{sad:1},top:D("M-7.500 -4L-2.500 -6M7.500 -4L2.500 -6",1.3)+W("#8fc3dc","M12 -4q-3 5 0 6.400q3 -1.400 0 -6.400z"),b:pal(-29,-30)+brush(12,-80,38)})};
})();
