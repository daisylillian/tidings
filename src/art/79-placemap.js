/* THE PLACES: a made-up map of everywhere Scrooge is taken, from the school in the hills to the ship at sea. ART.placemap(places): each place is a small drawing with a number, and the
   road between them is drawn as far as the walk has got, and each place visited keeps a warm or a cold patch round it (features/places.js sets data-on and the classes). 1200 by 420. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {NS,f,G,W,D,fig,INK,SNOW,LIT,flakes}=ART.kit;
 const WL="#f7d98a",DK="#26333f",BR="#7d5a4a",ST="#6d747d",SL="#4d5863",WO="#7a5537";
 const win=(x,y,w,h,on)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${on?WL:DK};stroke:${INK};stroke-width:.9"/>`+D(`M${x+w/2} ${y}v${h}`,.6);
 const roof=(x,y,w,h,c)=>W(c||SL,`M${x-3} ${y}L${x+w/2} ${y-h}L${x+w+3} ${y}Z`)+W(SNOW,`M${x-5} ${y+1}L${x+w/2} ${y-h-3}L${x+w+5} ${y+1}L${x+w-2} ${y+2}L${x+w/2} ${y-h+7}L${x+2} ${y+2}Z`);
 const house=(w,h,c,rh,o)=>{o=o||{};return W(c,`M${-w/2} 0V${-h}H${w/2}V0Z`)+roof(-w/2,-h,w,rh,o.r)+(o.ch?W(c,`M${w/4} ${-h-rh*.4}V${-h-rh-6}h8V${-h-rh*.3}Z`):"")};
 const smoke=(x,y)=>`<path d="M${x} ${y}q-7 -8 0 -15t2 -14" style="fill:none;stroke:#e9edf0;stroke-width:3;stroke-linecap:round;opacity:.7"/>`;
 const P={
  office:()=>house(46,40,"#6b6460",14)+win(-17,-33,10,12,0)+win(-3,-33,10,12,0)+win(9,-33,8,12,1)+W("#1f2a30","M-20 -19H20V-12H-20Z")+W(DK,"M-5 0V-11H6V0Z"),
  rooms:()=>W("#4f5159","M-36 0V-76H36V0Z")+roof(-36,-76,72,18,"#3a4149")+[-28,-10,8,22].flatMap(x=>[-66,-46,-26].map(y=>win(x,y,8,12,0))).join("")+W("#1d2226","M-8 0V-15Q0 -21 8 -15V0Z")+`<circle cx="0" cy="-10" r="1.800" style="fill:#c9a24a"/>`,
  school:()=>house(64,30,"#8a5648",13)+[-24,-8,8,20].map((x,i)=>win(x,-23,8,11,i===2)).join("")+W("#8a5648","M-7 -42V-53H7V-42Z")+W(SL,"M-9 -53L0 -62L9 -53Z")+D("M0 -62V-70M-5 -68H6",1.200),
  warehouse:()=>W("#8f5c42","M-34 0V-46H34V0Z")+W(SL,"M-38 -46H38L32 -56H-32Z")+W(SNOW,"M-34 -55Q0 -62 34 -55L38 -47Q0 -52 -38 -47Z")+[-28,-14,0,14].map(x=>win(x,-39,11,14,1)).join("")+W(WL,"M-12 0V-18H12V0Z")+D("M0 0V-18",1)+`<circle class="an-gl" cx="0" cy="-20" r="34" style="fill:${LIT};opacity:.2"/>`,
  belle:()=>house(40,28,"#9a7d5c",15,{ch:1})+smoke(14,-52)+win(-14,-22,10,11,1)+win(4,-22,10,11,1)+W("#2f6147","M-5 0V-9H5V0Z"),
  streets:()=>[-44,-14,16].map((x,i)=>W(["#7a6a58","#6b5a66","#5a6a60"][i],`M${x} 0V${-40-i*4}H${x+30}V0Z`)+W(SNOW,`M${x-2} ${-39-i*4}Q${x+15} ${-46-i*4} ${x+32} ${-39-i*4}V${-36-i*4}H${x-2}Z`)+win(x+4,-33,9,9,1)+win(x+17,-33,9,9,1)+W(WL,`M${x+3} -4V-15H${x+27}V-4Z`)+W(["#a3242c","#c9a24a","#2f6147"][i],`M${x} -15H${x+30}L${x+27} -21H${x+3}Z`)+[8,15,22].map(a=>`<circle cx="${x+a}" cy="-6" r="2.400" style="fill:${["#d9822b","#a3242c","#d9a748"][i]};stroke:${INK};stroke-width:.6"/>`).join("")).join(""),
  cratchits:()=>house(36,26,"#7f6654",13,{ch:1})+smoke(12,-48)+win(-13,-20,9,10,1)+win(4,-20,9,10,1)+W("#5b3418","M-4 0V-10H5V0Z"),
  moor:()=>W("#5f6467","M-46 2L-38 -14L-26 -10L-20 2Z")+W("#6d7275","M24 2L30 -20L42 -16L50 2Z")+W("#84786a","M-15 2V-13H15V2Z")+W("#5e4d38","M-19 -12L0 -25L19 -12Z")+W(SNOW,"M-19 -13L0 -27L19 -13L13 -14L0 -22L-13 -14Z")+win(-5,-9,8,7,1),
  lighthouse:()=>W("#5a5f66","M-32 8Q-24 -8 -10 -4Q0 -12 14 -4Q28 -6 34 8Z")+W("#efe6d2","M-10 -4L-6 -56H6L10 -4Z")+W("#a3242c","M-9 -18L-8 -32H8L9 -18Z")+W(WL,"M-6 -56V-66H6V-56Z")+W(SL,"M-9 -66L0 -75L9 -66Z")+`<path class="pm-beam" d="M6 -62L92 -88V-40Z" style="fill:${LIT};opacity:.35"/>`,
  ship:()=>W("#5b3f2b","M-34 -4H34Q30 12 18 12H-22Q-32 8 -34 -4Z")+D("M-14 -4V-54M10 -4V-60M34 -6L50 -18",2)+W("#e4dcc8","M-26 -14Q-14 -20 -3 -14V-46Q-14 -50 -24 -44Z")+W("#e4dcc8","M0 -14Q11 -20 24 -14L21 -52Q10 -57 1 -50Z")+win(-20,-1,5,5,1)+win(-6,-1,5,5,1)+win(8,-1,5,5,1),
  fred:()=>house(48,34,"#a08a68",16,{ch:1})+smoke(16,-60)+[-19,-5,9].map(x=>win(x,-28,10,12,1)).join("")+W("#a3242c","M-5 0V-12H6V0Z")+`<circle cx="0.500" cy="-14" r="3.400" style="fill:none;stroke:#2f6147;stroke-width:2.200"/>`,
  joe:()=>W("#57504a","M-30 0V-22H28V0Z")+W("#3c3935","M-36 -20L22 -32L34 -18Z")+W(SNOW,"M-34 -21L21 -34L30 -26L20 -28Z")+W("#1b1f22","M-20 0V-14H-4V0Z")+D("M6 -4h14M6 -9h14",1.200,"#a08a68")+win(8,-17,8,6,1),
  bed:()=>"",morning:()=>"",
  churchyard:()=>W(ST,"M-14 0V-34H14V0Z")+W(ST,"M14 0V-24H50V0Z")+W(SNOW,"M13 -24H52L46 -29H14Z")+W(SL,"M-17 -34L0 -72L17 -34Z")+W(DK,"M-4 0V-12Q0 -18 4 -12V0Z")+win(22,-17,6,10,0)+win(35,-17,6,10,0)+[[-44,6],[-30,10],[-52,14],[-36,20]].map(([x,y])=>W("#a8adb0",`M${x-4} ${y}V${y-9}Q${x} ${y-14} ${x+4} ${y-9}V${y}Z`)).join("")};
 const tree=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,D("M0 0V-14M0 -8L-6 -16M0 -10L7 -18M0 -14L-3 -24M0 -14L4 -24",1.600,"#4a3b30"));
 ART.placemap=L=>{const pin=(p,i)=>`<g class="pm-p" data-act="plcGo" data-i="${i}" transform="translate(${p.x} ${p.y})"><ellipse class="pm-g" cy="${p.id==="bed"||p.id==="morning"?0:-18}" rx="${p.id==="bed"||p.id==="morning"?24:62}" ry="${p.id==="bed"||p.id==="morning"?24:52}" style="fill:${p.w===1?"#6f8796":"#f3b53c"}"/><g>${P[p.id]?P[p.id]():""}</g><g transform="translate(0 ${p.id==="bed"||p.id==="morning"?0:16})"><circle class="pm-c" r="11"/><text y="4.500" text-anchor="middle" style="font:700 12.500px var(--f-poster)">${i+1}</text></g></g>`;
  /* the road from each place to the next, bent a little so that no two lie on top of each other */
  const road=L.slice(1).map((b,i)=>{const a=L[i],ax=a.x,ay=a.y+(a.id==="bed"||a.id==="morning"?0:16),bx=b.x,by=b.y+(b.id==="bed"||b.id==="morning"?0:16),mx=(ax+bx)/2,my=(ay+by)/2,k=(i%2?1:-1)*.16;return `<path class="pm-r" pathLength="1" data-i="${i+1}" d="M${ax} ${ay}Q${f(mx+(by-ay)*k)} ${f(my-(bx-ax)*k)} ${bx} ${by}"/>`}).join("");
  return `<svg ${NS} viewBox="0 0 1200 420" class="st st-plate st-title pm" aria-hidden="true" focusable="false"><rect width="1200" height="420" style="fill:#8fa3ad"/>
   <path d="M0 40Q120 10 240 44T520 30T780 40T930 30Q960 90 940 150T962 270T920 420H0Z" style="fill:#e8ebe6;stroke:${INK};stroke-width:1.600"/>
   ${[[1000,190],[1070,170],[1150,150],[990,330],[1060,360],[1150,350],[1030,30],[1140,60]].map(([x,y])=>`<path d="M${x} ${y}q8 -7 16 0t16 0t16 0" style="fill:none;stroke:#dfe8ea;stroke-width:2.200;stroke-linecap:round"/>`).join("")}
   <path d="M0 262Q120 280 190 262T360 300C430 338 480 330 540 328S650 350 720 372S860 392 938 388" style="fill:none;stroke:${INK};stroke-width:23"/><path d="M0 262Q120 280 190 262T360 300C430 338 480 330 540 328S650 350 720 372S860 392 938 388" style="fill:none;stroke:#8fa3ad;stroke-width:20"/><path d="M930 30Q960 90 940 150T962 270T920 420" style="fill:none;stroke:#fbfdfb;stroke-width:9;transform:translateX(9px)"/>
   ${W("#d6ddd9","M20 70Q60 34 104 60T180 74Q110 88 20 84Z")}${W("#d2dad6","M740 60Q790 22 842 54T924 74Q850 92 740 80Z")}
   ${[[30,118,1],[150,104,.9],[176,120,.8],[24,186,1.1],[52,212,.9],[610,60,.9],[700,80,1],[742,132,.8],[884,176,1],[868,212,.9],[830,260,1.100],[60,370,1],[250,384,1],[330,392,.8],[420,398,1]].map(a=>tree(...a)).join("")}
   ${[[300,190],[372,176],[400,250],[520,196],[430,214],[548,302],[604,268],[350,336],[400,352],[470,360],[300,344],[660,320],[250,300]].map(([x,y],i)=>G(`translate(${x} ${y}) scale(.62)`,house(34+i%3*8,24+i%4*8,["#8c8a86","#9a8f85","#858d92"][i%3],11)+win(-10,-18,7,9,i%3===0)+win(4,-18,7,9,i%4===1))).join("")}
   <g style="fill:none;stroke-linecap:round">${road}</g>${L.map(pin).join("")}
   <text x="738" y="172" text-anchor="middle" style="font:italic 15px var(--f-poster);fill:#4a4f52">Camden Town</text><text x="572" y="232" text-anchor="middle" style="font:italic 17px var(--f-poster);fill:#4a4f52">The City</text><text x="1080" y="396" text-anchor="middle" style="font:italic 17px var(--f-poster);fill:#33454e">The sea</text>
   <g class="pm-w">${`<circle cx="9" cy="-30" r="15" style="fill:${LIT};opacity:.55"/>`+fig(0,0,.44,{coat:"#efe9da",hair:["cap","#efe9da","#d8d2c4"],hr:15,f:{}})}</g><g class="pm-f">${flakes(0,0,1200,410,90,23)}</g></svg>`};
})();
