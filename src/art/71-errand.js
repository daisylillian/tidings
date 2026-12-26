/* HOMEWORK TO SET: the boy from Christmas morning, “off like a shot” down the street with a note in his hand (360 by 150) */
(()=>{
 if(typeof ART==="undefined"||!ART.street||!ART.kit.child)return;
 const {NS,f,G,W,D,limb,hand,face,SNOW,INK,snowCap,flakes}=ART.kit;
 /* the far side of the street, plain and pale, so that the boy stands out */
 const far=(x,w,y,c)=>W(c,`M${x} 118V${y}H${x+w}V118Z`)+W("#8a97a0",`M${x-3} ${y}L${x+w/2} ${y-17}L${x+w+3} ${y}Z`)+W(SNOW,`M${x-3} ${y}L${x+w/2} ${y-17}L${x+w+3} ${y}L${x+w-5} ${y}L${x+w/2} ${y-11}L${x+5} ${y}Z`)+[0,1].map(r=>[0,1,2].map(k=>`<rect x="${f(x+w*(.16+k*.27))}" y="${y+9+r*22}" width="${f(w*.14)}" height="13" style="fill:#f6dc94;stroke:${INK};stroke-width:.7"/>`).join("")).join("");
 const boy=G("translate(214 132)",
  /* the far leg behind, bent from the push; the near leg reaching */
  limb("M-4 -28L-17 -16L-31 -19",6.4,"#5d5a52")+limb("M-31 -20L-35 -26",5,"#3d3a35")+limb("M-6 -52L-19 -44L-29 -52",5.6,"#5b7b8d")+hand(-30,-53)
  +W("#6f8fa0","M-13 -26C-14 -40 -9 -55 0 -58C9 -58 14 -50 13 -40L11 -25Q0 -20 -13 -26Z")+D("M2 -57L0 -23",.8)+`<circle cx="4" cy="-46" r="1.400" style="fill:#dfb965;stroke:${INK};stroke-width:.6"/><circle cx="3.4" cy="-36" r="1.400" style="fill:#dfb965;stroke:${INK};stroke-width:.6"/>`
  +limb("M5 -28L20 -20L25 -4",6.800,"#6d675c")+limb("M25 -3L32 -4",5,"#3d3a35")
  +limb("M7 -53L21 -50L34 -60",5.8,"#6f8fa0")+W("#fffaf0","M35 -76L53 -71L49 -56L31 -61Z")+D("M37 -71L49 -67.600M36 -67L48 -63.600M35 -63L43 -60.800",.7,"#8a4a3a")+hand(35,-61)
  +W("#fffaf0","M-8 -58L2 -51L11 -57L8 -63H-5Z")+W("#c23b3b","M2 -53L-5 -57V-49ZM2 -53L9 -57V-49Z")
  +G("translate(5 -75)",face(0,0,14,{grin:1,look:3})+W("#6f4a33","M-13.600 1C-16 -4 -15 -9 -12 -11L-9 -5L-11 3Z")+W("#7d4a55","M-15 -6C-17 -19 -4 -23 4 -20C13 -18 16 -11 15 -5Q0 -11 -15 -6Z")+W("#3d3a35","M10 -7Q19 -8 23 -3Q15 -3 9 -4Z")+`<circle cx="0" cy="-21" r="2" style="fill:#dfb965;stroke:${INK};stroke-width:.7"/>`));
 ART.errand=()=>`<svg ${NS} viewBox="0 0 360 150" class="st st-plate st-title" aria-hidden="true" focusable="false"><rect width="360" height="150" style="fill:#c9d8de"/><circle cx="318" cy="30" r="13" style="fill:#f4dd92"/>${far(-14,66,58,"#b9a894")}${far(58,54,48,"#a9b3a6")}${far(118,62,60,"#b8998c")}${far(186,58,50,"#a8a7a0")}${far(250,60,60,"#b9a894")}${far(316,58,52,"#a9b3a6")}
  ${W(SNOW,"M-2 116Q90 110 180 116T362 113V152H-2Z")}${D("M20 134h40M96 141h30M262 137h52",.8,"#9db0ba")}
  ${[[64,136],[92,131],[121,136],[150,131]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="2.200" style="fill:#b6c6ce"/>`).join("")}
  <g class="an-run">${boy}</g><ellipse cx="216" cy="135" rx="30" ry="3" style="fill:#a9bbc4;opacity:.7"/>${flakes(0,0,360,110,26,4)}</svg>`;
})();
