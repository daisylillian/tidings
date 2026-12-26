/* A METHOD AT WORK: ART.method, twelve small scenes in which a line of the novella does what its method is named for: the list piles up,
   the shell shuts, the three candles go out one by one (features/methods.js, on the Glossary page). 25 Dec 2026. 540 by 270.
   act(kind, delay, body) is the only thing that moves (c37-methods.css). What is drawn here is where everything ends up, so with calmer
   motion the picture is simply the finished one. Same theatre as the lantern slides (48-lantern.js). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.scrooge)return;
 const {W,D,C,E,G,P,f,hatch,limb,face,wall,stripes,floor,table,box,fig,scrooge,night,fred,mrsc,tim,present,ghost,ragged,glow,flakes,collar,buttons,grate,bed,candle2,INK,SKIN,SNOW,LIT}=ART.kit;
 const st="var(--wa-stone)",br="var(--wa-brown)",wd="var(--wa-wood)",rd="var(--wa-red)",bs="var(--wa-brass)",WHT="#f3edda",HAIR="#6f4a33",CREAM="#f6eed8",RED="#8c1f27",BLK="#2a2420";
 const act=(k,d,b)=>`<g class="mw-a mw-${k}" style="--d:${d}s">${b}</g>`;
 const room=(c,o)=>G("scale(1.5)",wall(c,140,60)+stripes(140,14)+floor(140,o||"#8d6b4c"));
 /* words: tx() bare, tag() on a slip of paper; a part in [square brackets] is red */
 const tx=(s,x,y,z,o)=>{o=o||{};return `<text class="mw-t" x="${x}" y="${y}" text-anchor="${o.a||"middle"}" style="font-size:${z}px;fill:${o.c||BLK}">${String(s).replace(/\[([^\]]+)\]/g,`<tspan style="fill:${o.r||RED}">$1</tspan>`)}</text>`};
 const wide=(s,z)=>s.replace(/[[\]]/g,"").length*z*.5+18;
 const tag=(s,x,y,z,o)=>{o=o||{};const w=o.w||wide(s,z),h=z*1.45;return G(o.t?`rotate(${o.t} ${x} ${y})`:"",W(o.bg||CREAM,`M${f(x-w/2)} ${f(y-h/2)}H${f(x+w/2)}V${f(y+h/2)}H${f(x-w/2)}Z`)+tx(s,x,f(y+z*.33),z,o))};
 const bub=(l,x,y,w,z,tl)=>{const h=l.length*z*1.22+14;return W(CREAM,`M${x+10} ${y}H${x+w-10}Q${x+w} ${y} ${x+w} ${y+10}V${f(y+h-10)}Q${x+w} ${f(y+h)} ${x+w-10} ${f(y+h)}H${tl+16}L${tl-4} ${f(y+h+20)}L${tl} ${f(y+h)}H${x+10}Q${x} ${f(y+h)} ${x} ${f(y+h-10)}V${y+10}Q${x} ${y} ${x+10} ${y}Z`)+l.map((s,i)=>tx(s,x+w/2,f(y+z*1.06+4+i*z*1.22),z)).join("")};
 const pic=b=>`<svg viewBox="0 0 540 270" class="st st-plate st-pc mw-svg" aria-hidden="true" focusable="false">${b}</svg>`;
 const flame=(x,y,k)=>P("qg",`M${x} ${y-20*k}C${x+7*k} ${y-11*k} ${x+8*k} ${y-6*k} ${x+6*k} ${y-3*k}A6 6 0 0 1 ${x-6*k} ${y-3*k}C${x-8*k} ${y-6*k} ${x-6*k} ${y-12*k} ${x} ${y-20*k}Z`);

 const listing=room("#7f8f8a")
  +scrooge(92,246,1.7,{la:[-9,-17,-44,-3,-36],ra:[9,17,-44,3,-36]})+G("translate(92 188) scale(1.7)",box(0,0,1.2))
  +[["squeezing,",330,236],["wrenching,",346,209],["grasping,",326,182],["scraping,",344,155],["clutching,",324,128],["covetous,",342,101]].map(([s,x,y],i)=>act("drop",.3+i*.55,tag(s,x,y,20,{w:170}))).join("")
  +act("drop",3.9,tag("old sinner!",334,68,25,{w:190,bg:RED,c:"#fff8ea"}));

 const shellLow=W("#8f9a96","M-78 0C-74 44 -40 62 0 62S74 44 78 0Q40 14 0 14T-78 0Z")+D("M-60 14Q-40 44 -14 56M-36 14Q-22 40 -6 58M60 14Q40 44 14 56M36 14Q22 40 6 58",1.1)+W("#e9e2cf","M-74 1Q-40 -10 0 -10T74 1Q40 14 0 14T-74 1Z");
 const shellTop=W("#a5afaa","M-80 0C-78 -44 -42 -66 0 -66S78 -44 80 0Q68 10 56 3Q44 12 32 5Q18 14 0 7Q-18 14 -32 5Q-44 12 -56 3Q-68 10 -80 0Z")+D("M-62 -6Q-44 -40 -14 -58M-36 0Q-24 -34 -6 -60M62 -6Q44 -40 14 -58M36 0Q24 -34 6 -60M0 2V-60M-72 -16q6 -4 9 2M-50 -42q6 -2 8 4M72 -16q-6 -4 -9 2M50 -42q-6 -2 -8 4",1.1)+hatch("M20 -64C60 -56 78 -34 80 0Q60 6 44 8C48 -20 40 -44 20 -64Z",.45);
 const simile=G("scale(1.5)",wall("#6f8a93",150,60)+W("#c9b184","M0 150Q60 140 130 150T260 148T360 152V190H0Z"))+D("M40 40q14 -8 28 0t28 0M400 34q14 -8 28 0t28 0M210 60q12 -7 24 0t24 0",1.4,"#dfe9ea")
  +scrooge(104,250,1.75,{la:[-9,-17,-46,2,-44],ra:[9,17,-44,-3,-39]})
  +act("in",.7,tx("[as]",232,150,34,{r:"#fff3dc"}))
  +act("right",1.2,G("translate(396 184)",shellLow+G("translate(0 -12)",face(0,0,19,{sad:1})+W("#cfccc0","M-19 1C-24 -10 -20 -18 -13 -17C-15 -9 -15 -4 -15 4ZM19 1C24 -10 20 -18 13 -17C15 -9 15 -4 15 4Z"))+`<g class="mw-a mw-lid" style="--d:2.6s">${G("translate(0 -36)",shellTop)}</g>`))
  +act("in",3.7,tag("solitary",300,34,27,{w:150}));

 const link=(x,y,r)=>G(`translate(${x} ${y}) rotate(${r||0})`,`<ellipse rx="15" ry="8.500" style="fill:none;stroke:${INK};stroke-width:7"/><ellipse rx="15" ry="8.500" style="fill:none;stroke:#a7a59a;stroke-width:4.400"/>`);
 const metaphor=room("#5f6d70","#6f5844")
  +ghost(92,248,1.75)+act("in",.3,link(118,186,18)+link(140,197,30)+link(160,212,38))
  +[["cash-boxes",230,218,-2],["keys",336,224,2],["padlocks",438,220,-2]].map(([s,x,y,t],i)=>act("drop",.8+i*.6,link(f(x-wide(s,18)/2-9),y+3,8)+tag(s,x,y,18,{t}))).join("")
  +act("in",3.4,bub(["I wear the chain","I [forged] in life"],196,34,252,29,214));

 const coin=`<circle cx="0" cy="0" r="66" style="fill:#e4b95c;stroke:${INK};stroke-width:1.6"/><circle cx="0" cy="0" r="57" style="fill:none;stroke:${INK};stroke-width:1;stroke-dasharray:3 4"/>`+E("qi",-19,-9,5,7)+E("qi",19,-9,5,7)+D("M-32 -29L-11 -20M32 -29L11 -20",4)+D("M-26 20Q0 40 26 20",4)+W(rd,"M-40 -58L-46 -96L-22 -76L0 -104L22 -76L46 -96L40 -58Q0 -72 -40 -58Z")+C("qg",-46,-97,5)+C("qg",0,-105,5)+C("qg",46,-97,5);
 const personification=room("#8a7f86")
  +G("translate(20 30)",W("#5f7683","M0 0H74V92H0Z")+flakes(2,2,70,86,16,9)+D("M37 0V92M0 46H74",3)+D("M0 0H74V92H0Z",3))
  +fig(120,248,1.62,{kind:"dress",coat:"#4b4a52",hair:["long","#b98a4a"],f:{sad:1,look:-2},over:collar,la:[-9,-15,-46,-4,-36],ra:[9,15,-46,4,-36]})
  +act("right",.5,G("translate(400 142)",coin))
  +fig(276,248,1.62,{coat:"#6d5a46",hair:["boy",HAIR],over:collar+buttons,f:{sad:1,look:2}})
  +act("grab",1.7,limb("M352 168Q300 214 256 178",13,"#e4b95c")+limb("M446 188Q380 250 262 208",13,"#e4b95c")+C("qg",254,177,10)+C("qg",260,207,10))
  +act("pop",2.7,tag("Gain",400,238,30,{bg:RED,c:"#fff8ea",w:96}));

 const cand=(x,i)=>W(WHT,`M${x-9} 176V108H${x+9}V176Z`)+D(`M${x-4} 116v18M${x+4} 112v10`,1,"#b9ad8e")+D(`M${x} 108V101`,1.6)+W(bs,`M${x-24} 176H${x+24}L${x+17} 184H${x-17}Z`)
  +act("out",1.2+i*1.3,`<circle cx="${x}" cy="90" r="42" style="fill:${LIT};opacity:.35"/>`+flame(x,103,1.35))+act("in",1.5+i*1.3,D(`M${x} 99q-7 -9 0 -18t0 -20`,1.6,"#d8d3c4"));
 const tricolon=room("#5b6167","#5b4a3c")
  +G("translate(0 6)",W(br,"M28 100H50V244H28ZM490 100H512V244H490Z")+W("#d9d5c6","M50 184Q150 160 270 166T490 184V232H50Z")+hatch("M330 168Q430 172 490 184V232H410C400 206 372 180 330 168Z",.4)+D("M50 214Q270 190 490 214",1)+W("#ece7d6","M58 186Q70 150 116 156Q136 166 134 186Q96 196 58 186Z"))
  +act("dim",1.2,`<rect width="540" height="270" style="fill:#14171a;opacity:.42"/>`)
  +[["[un]watched",130],["[un]wept",276],["[un]cared for",420]].map(([s,x],i)=>cand(x,i)+act("in",1+i*1.3,tag(s,x,222,23,{w:s.length*12-4}))).join("");

 const cute=["decrease the","[surplus population]"];
 const repetition=G("scale(1.5)",wall("#a89a78",140,60)+floor(140,"#8d6b4c"))+W("#87997f","M272 0H540V210H272Z")+D("M271 0V270",3)
  +scrooge(76,252,1.36,{ra:[9,19,-52,28,-58]})+tag("Stave 1",48,24,17)+tag("Stave 3",492,24,17)
  +present(478,254,1.22)+night(330,252,1.14,{la:[-9,-15,-52,-4,-66],ra:[9,15,-52,4,-66]})
  +act("in",.4,bub(cute,34,40,222,21,112))+act("copy",2,bub(cute,284,40,222,21,452));

 const boat=W("#e9e2cf","M-46 -10C-60 -26 -38 -30 -30 -16H36C52 -26 64 -20 58 -12C46 12 30 22 4 22S-36 14 -46 -10Z")+W("#8a5a35","M-28 -15H36Q4 -4 -28 -15Z")+W("#e9e2cf","M-16 22H24L30 32H-22Z")+D("M-46 -10C-66 -6 -58 14 -38 10",3)+D("M-6 -30q-7 -9 0 -17t0 -16M12 -30q-7 -9 0 -17t0 -16",1.6,"#fbf6e6");
 const grv=W(st,"M-34 34V-20A34 34 0 0 1 34 -20V34Z")+hatch("M12 -52Q34 -44 34 -20V34H16Z",.5)+D("M-16 -18H16M-20 -6H20M-14 6H14",1.6)+W(SNOW,"M-35 -22Q-30 -55 0 -55T35 -22Q22 -42 0 -42T-35 -22Z")+W(SNOW,"M-52 36Q-26 22 0 30T52 36Z");
 const pun=room("#6b6f78","#6f5844")
  +night(66,248,1.6,{ra:[9,19,-52,30,-58],f:{grin:1}})+ghost(478,248,1.6)
  +act("pop",.5,G("translate(190 156) scale(1.2)",boat)+tag("grav[y]",192,222,33,{w:112}))
  +act("pop",2,G("translate(346 146) scale(1.15)",grv)+tag("grav[e]",346,222,33,{w:112}))
  +act("in",3.4,D("M252 226Q270 240 288 226",2.4,"#fff3dc")+tag("one letter apart",270,40,22));

 const gent=(x,s,o)=>fig(x,248,s,Object.assign({coat:"#5d4a3b",hair:["side"],w:13,over:collar+buttons},o));
 const question=room("#8f8468")
  +W(wd,"M20 196H170V206H20Z")+W(br,"M28 206H42V262H28ZM148 206H162V262H148Z")+scrooge(96,250,1.7,{ra:[9,19,-54,30,-62],la:[-9,-17,-46,-10,-36]})+W(wd,"M20 196H170V206H20Z")
  +gent(388,1.5,{f:{sad:1},la:[-9,-17,-46,-6,-34]})+gent(470,1.42,{coat:"#4f6470",hair:["short","#8a7a64"],f:{sad:1}})
  +act("in",.4,bub(["Are there no prisons[?]"],52,22,274,25,140))
  +act("in",1.8,`<rect x="352" y="62" width="150" height="44" rx="11" style="fill:none;stroke:#fff3dc;stroke-width:2.200;stroke-dasharray:7 6"/>`+D("M420 106L410 122L434 106",2.2,"#fff3dc"))
  +act("wait",2.2,C("qp",402,84,5)+C("qp",427,84,5)+C("qp",452,84,5));

 const antithesis=room("#a08e6c")
  +fig(270,256,1.62,{coat:"#a4433f",w:15,hair:["side"],over:W(WHT,"M-6 -64H6L8 -34H-8Z")+buttons,la:[-11,-22,-62,-16,-84],ra:[11,22,-62,16,-84],f:{grin:1}})
  +`<g class="mw-a mw-tip" style="--d:.5s">${D("M106 92H434",9)+D("M106 92H434",6,"#d6b566")+C("qg",270,92,9)
   +G("translate(106 92)",D("M0 0L-52 62M0 0L52 62",1.6)+W(bs,"M-62 62H62Q50 84 0 84T-62 62Z")+fig(-20,62,.62,{coat:"#6f8fa0",hr:14,hair:["boy",HAIR],f:{grin:1},la:[-9,-19,-60,-26,-74],ra:[9,19,-60,26,-74]})+fig(22,62,.62,{kind:"dress",coat:"#bb4540",hr:14,hair:["long","#8a5a35"],f:{grin:1},la:[-9,-19,-60,-26,-74],ra:[9,19,-60,26,-74]}))
   +G("translate(434 92)",D("M0 0L-52 62M0 0L52 62",1.6)+W(bs,"M-62 62H62Q50 84 0 84T-62 62Z")+fig(0,62,.62,{coat:"#77736a",hr:14,hair:["short","#4a3c30"],f:{sad:1}}))}</g>`
  +act("in",1,tag("happy",106,222,29,{w:104}))+act("in",1.8,tag("[un]happy",434,222,29,{w:128}))+act("in",1.4,tag("or",270,30,24,{w:50}));

 const irony=room("#a4906a")
  +mrsc(110,250,1.75,{la:[-9,-19,-48,-12,-36],ra:[9,20,-54,32,-62],f:{sad:1}})
  +W("#efe8d6","M212 196H524V208Q490 218 456 208T388 208T320 208T252 208L212 206Z")+W(br,"M228 212H242V264H228ZM494 212H508V264H494Z")
  +E("qk",368,192,84,9)+act("in",2.6,tx("nothing",368,180,28,{c:"#fff3dc"}))
  +act("lift",1.7,W("#b9bcb8","M296 190C296 136 330 116 368 116S440 136 440 190Z")+hatch("M392 120C424 130 440 152 440 190H404C408 160 404 138 392 120Z",.5)+C("qg",368,109,8)+D("M312 176C314 150 326 136 342 130",3,"#f3f3ec"))
  +act("in",.3,bub(["The [Founder of the Feast]","indeed!"],14,12,278,21,150));

 const symbol=room("#8d8163","#80603f")
  +G("translate(300 62) scale(1.36)",grate(0,0,112,96,2))+swagless()
  +act("fade",1,G("translate(0 4)",tim(196,246,2.05,{ra:[9,14,-46,12,-36],mid:W("#bb4540","M-9.4 -67Q0 -61 9.4 -67L10 -61.4Q0 -55 -10 -61.4Z")})))
  +G("translate(252 250) rotate(9)",D("M0 0V-112M-17 -114H17",10)+D("M0 0V-112M-17 -114H17",6.6,"#c19a64")+D("M-9 -62H9",7)+D("M-9 -62H9",4.4,"#c19a64"))
  +act("in",2.4,tag("a crutch",120,44,27))+act("in",3,tag("[without an owner]",146,84,24,{w:210}));
 function swagless(){return W("#b98a55","M52 210H120V218H52Z")+W(br,"M60 218H68V256H60ZM104 218H112V256H104Z")}

 const hearth=(x,d,b,l,w)=>G(`translate(${x} 74)`,W(st,"M0 0H140V130H0Z")+hatch("M124 0H140V130H124Z",.5)+W("#e2d6b7","M-8 -12H148V3H-8Z")+W("#2f2c28","M20 26H120V130H20Z"))+act("in",d,G(`translate(${x} 74)`,b))+G(`translate(${x} 74)`,D("M26 122H114M26 113H114",2.6,"#8c8a80"))+act("in",d+.3,tag(l,x+70,236,w||19))+tag("Stave "+[1,3,5][[24,200,376].indexOf(x)],x+70,38,18);
 const motif=room("#9a8a68")
  +hearth(24,.4,`<circle cx="70" cy="106" r="16" style="fill:#e8a94a;opacity:.4"/>`+W("#c8552f","M60 110L64 100L76 99L81 110Z"),"like one coal")
  +hearth(200,1.6,`<circle cx="70" cy="80" r="62" style="fill:#e8a94a;opacity:.38"/>`+flame(50,112,2.6)+flame(90,112,2.6)+flame(70,114,3.9)+G("",W(rd,"M70 62C84 82 88 94 82 106Q70 116 58 106C52 94 58 80 70 62Z")),"a mighty blaze",18)
  +hearth(376,2.8,`<circle cx="60" cy="96" r="38" style="fill:#e8a94a;opacity:.4"/>`+flame(48,112,1.9)+flame(72,112,2.3)+W("#54564f","M94 100L124 92L132 128H98Z")+D("M96 96Q108 74 126 90",3)+C("qk",104,96,5)+C("qk",114,92,6),"another coal-scuttle",16);

 ART.method={listing:pic(listing),simile:pic(simile),metaphor:pic(metaphor),personification:pic(personification),tricolon:pic(tricolon),repetition:pic(repetition),pun:pic(pun),"rhetorical-question":pic(question),antithesis:pic(antithesis),irony:pic(irony),symbol:pic(symbol),motif:pic(motif)};
})();
