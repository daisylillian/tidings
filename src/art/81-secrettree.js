/* TOPPER'S TREE (features/secrettree.js): Fred's parlour, a Christmas tree with a place for each secret, and Topper at the foot of it with the blindfold on. ART.secretTree(all): all lights the star. 600 by 600.
   The ornaments are buttons laid over the drawing; ART.treeSpots gives their middles, in the same units. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {NS,f,W,D,G,fig,INK,LIT}=ART.kit,GR="#2f6147",GD="#234a37";
 const tier=(y,h,w,c)=>W(c,`M300 ${y}C${f(300+w*.22)} ${f(y+h*.45)} ${f(300+w*.62)} ${f(y+h*.75)} ${300+w} ${y+h}Q${f(300+w*.8)} ${y+h+16} ${f(300+w*.62)} ${y+h+2}Q${f(300+w*.46)} ${y+h+22} ${f(300+w*.28)} ${y+h+6}Q${f(300+w*.14)} ${y+h+24} 300 ${y+h+8}Q${f(300-w*.14)} ${y+h+24} ${f(300-w*.28)} ${y+h+6}Q${f(300-w*.46)} ${y+h+22} ${f(300-w*.62)} ${y+h+2}Q${f(300-w*.8)} ${y+h+16} ${300-w} ${y+h}C${f(300-w*.62)} ${f(y+h*.75)} ${f(300-w*.22)} ${f(y+h*.45)} 300 ${y}Z`);
 /* thirty places, in seven rows */
 ART.treeSpots=[[2,148,52],[3,199,56],[4,252,58],[5,312,60],[5,370,74],[5,430,88],[6,492,76]].flatMap(([n,y,gap])=>Array.from({length:n},(_,i)=>[300+(i-(n-1)/2)*gap,y-Math.abs(i-(n-1)/2)*4]));
 ART.secretTree=all=>`<svg ${NS} viewBox="0 0 600 600" class="st st-plate st-title tts" aria-hidden="true" focusable="false"><rect width="600" height="600" style="fill:#7c3f3c"/>
  ${Array.from({length:11},(_,i)=>`<path d="M${i*60} 0V516" style="stroke:#6c3431;stroke-width:14"/>`).join("")}<rect y="506" width="600" height="14" style="fill:#5a3418;stroke:${INK};stroke-width:1.500"/><rect y="520" width="600" height="80" style="fill:#a8743f"/>${D("M0 546H600M0 574H600M120 520V546M330 546V574M480 520V546M200 574V600",1.200,"#7d5329")}
  ${W("#22344a","M30 90H130V260H30Z")}${D("M80 90V260M30 175H130",5,"#d8c7a0")}<rect x="30" y="90" width="100" height="170" style="fill:none;stroke:#d8c7a0;stroke-width:8"/>${[[50,120],[104,140],[60,200],[110,230],[94,106]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.400" style="fill:#f4f2ea"/>`).join("")}
  <path d="M0 12Q75 54 150 12Q225 54 300 12Q375 54 450 12Q525 54 600 12" style="fill:none;stroke:${GR};stroke-width:11;stroke-linecap:round"/>${[75,225,375,525].map(x=>`<circle cx="${x}" cy="33" r="6" style="fill:#c0303a;stroke:${INK};stroke-width:1.200"/>`).join("")}
  <g class="tts-g" style="fill:${LIT};opacity:.5">${[290,250,205,160].map(r=>`<ellipse cx="300" cy="300" rx="${r}" ry="${r+10}" style="opacity:.09"/>`).join("")}</g>
  ${W("#6b4526","M280 516H320V560H280Z")}${W("#a3242c","M250 552H350L340 590H260Z")}${D("M252 562H348",3,"#e0b04f")}
  ${tier(300,214,238,GD)}${tier(196,196,196,GR)}${tier(116,160,146,GD)}${tier(66,116,94,GR)}
  <path d="M232 178Q300 212 372 176M190 268Q300 322 412 264M150 384Q300 446 452 378M112 502Q300 560 490 500" style="fill:none;stroke:#e0b04f;stroke-width:2.400;stroke-dasharray:1 7;stroke-linecap:round"/>
  <g class="tts-s${all?" on":""}">${all?`<circle cx="300" cy="62" r="46" style="fill:#ffe9a8;opacity:.5"/>`:""}<path d="M300 30L309 53L334 55L315 71L321 95L300 82L279 95L285 71L266 55L291 53Z" style="fill:${all?"#ffd75e":"#b99a55"};stroke:${INK};stroke-width:2"/></g>
  ${G("translate(554 592) scale(1.62)",fig(0,0,1,{coat:"#54564f",hair:["short","#4a3c30"],la:[-9,-20,-48,-33,-42],ra:[9,18,-48,12,-38],f:{grin:1},over:W("#faf6ea","M-6.6 -64L0 -58L6.6 -64L4 -68H-4Z")+D("M2.4 -52v.1M2.4 -45v.1M2.4 -38v.1",1.8),top:W("#bb4540","M-12 -4Q0 -1 12 -4V3Q0 6 -12 3Z")+W("#bb4540","M11 -2L20 -8L19 -1L22 5L12 2Z")}))}</svg>`;
})();
