/* CARRY IT ON (features/carry.js): ART.carry(l, at), a street of five lamps at dusk, one for each sentence of the argument. l: how well each is lit, 0, .5 or 1;
   at: the lamp the lamplighter stands under. The light on the snow runs from one lamp to the next only where the two are joined. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {W,D,C,at,G,fig,hl,f,S,INK,mix}=ART.kit,XS=[70,195,320,445,570],SNOW="#f3f3ec",SK="#5f7180",IR="#3d4a44";
 const house=(x,w,h,c,k)=>{let b=W(c,`M${x} 150V${150-h}L${x+w/2} ${150-h-22}L${x+w} ${150-h}V150Z`)+W(SNOW,`M${x-3} ${150-h+1}L${x+w/2} ${150-h-25}L${x+w+3} ${150-h+1}L${x+w} ${150-h+3}L${x+w/2} ${150-h-18}L${x} ${150-h+3}Z`);
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)b+=`<rect x="${f(x+w*(.16+i*.27))}" y="${150-h+14+j*24}" width="${f(w*.15)}" height="14" style="fill:${(i*2+j+k)%4===0?"#f0cf85":"#33424d"};stroke:${INK};stroke-width:.8"/>`;return b};
 const lamp=(x,v,i)=>(v?`<circle class="an-gl" cx="${x}" cy="66" r="${v===1?46:26}" style="fill:#f6cd6c;opacity:${v===1?.34:.2}"/>`:"")+W(IR,`M${x-2.500} 160V84H${x+2.500}V160Z`)+W(IR,`M${x-8} 164V158H${x+8}V164Z`)+D(`M${x-11} 90H${x+11}`,2.400)
  +W(v===1?"#ffe7a3":v?"#d9c48c":"#8b999c",`M${x-8} 80L${x-12} 54H${x+12}L${x+8} 80Z`)+(v?`<g class="mv-fl">${at(x,69,v===1?.3:.2,S.flame())}</g>`:"")+W(IR,`M${x-15} 54L${x} 41L${x+15} 54Z`)+C("qk",x,39,2.200)
  +W("#fbf6e6",`M${x-9} 103H${x+9}V118H${x-9}Z`)+`<text x="${x}" y="114.500" text-anchor="middle" class="cy-n">${i===4?"End":i===0?"1":i+1}</text>`;
 const man=x=>fig(x,170,.98,{coat:"#5b6f86",hair:["hat","#4a4a45","#bb4540"],la:[-9,-18,-46,-14,-32],ra:[9,16,-60,10,-78],f:{grin:1,look:-2},under:D("M-27 0L-15 -84M-15 0L-3 -84",3.600,"#b98d57")+D([12,28,44,60,74].map(y=>`M${f(-27+12*y/84)} ${-y}h12`).join(""),2.200,"#b98d57")});
 ART.carry=(l,a)=>{const b=[`<rect width="640" height="190" style="fill:${SK}"/>`+hl(0,640,6,140,4,.7,.12)];
  [[-14,92,84],[82,70,62],[156,104,92],[264,76,70],[344,92,88],[440,78,60],[522,66,82],[590,80,66]].forEach(([x,w,h],i)=>b.push(house(x,w,h,["#74655c","#66717a","#7a6a62","#6c6a66"][i%4],i)));
  b.push(W(SNOW,"M0 146Q90 140 180 146T360 144T540 147T640 144V190H0Z"));
  /* the light on the snow */
  for(let i=0;i<4;i++)if(l[i]&&l[i+1]===1)b.push(`<path class="cy-j" d="M${XS[i]} 163Q${XS[i]+62} 172 ${XS[i+1]} 163" pathLength="1" style="fill:none;stroke:#f0b845;stroke-width:7;stroke-linecap:round;opacity:.75"/>`);
  XS.forEach((x,i)=>{if(l[i])b.push(`<ellipse cx="${x}" cy="163" rx="${l[i]===1?40:24}" ry="7" style="fill:#f6cd6c;opacity:${l[i]===1?.62:.35}"/>`)});
  XS.forEach((x,i)=>b.push(lamp(x,l[i]||0,i)));
  if(a!=null)b.push(`<g class="cy-m">${man(XS[a]+36)}</g>`);
  for(let i=0;i<46;i++){const x=(i*137.5)%640,y=(i*71.3)%136;b.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${1+(i%3)*.4}" style="fill:#fff;opacity:.75"/>`)}
  return `<svg viewBox="0 26 640 160" class="st st-plate st-title cy-st" aria-hidden="true" focusable="false" style="overflow:hidden">${b.join("")}<path d="M1 27H639V185H1Z" style="fill:none;stroke:${INK};stroke-width:2"/></svg>`};
 /* the tool’s own small picture: two lamps and the light between them */
 const one=x=>W(IR,`M${x-1.600} 56V26H${x+1.600}V56Z`)+W("#ffe7a3",`M${x-5} 26L${x-7.500} 11H${x+7.500}L${x+5} 26Z`)+W(IR,`M${x-9.500} 11L${x} 3L${x+9.500} 11Z`)+W("#e2813a",`M${x} 14Q${x+4} 20 ${x} 23Q${x-4} 20 ${x} 14Z`);
 if(ART.kit.emb&&ART.write){ART.write.carry=ART.kit.emb(`<path d="M16 55Q32 61 48 55" style="fill:none;stroke:#e4b04a;stroke-width:5;stroke-linecap:round"/>`+one(16)+one(48),"em-w-carry");if(ART.page)ART.page["write.carry"]=ART.write.carry}
})();
