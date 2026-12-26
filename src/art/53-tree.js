/* EIGHT FOR THE TREE
   · ART.xtree(on, lit, star)  a candlelit tree: on = eight booleans (a bauble hung or an empty hook), lit = ten numbers (0 unlit, 1 half,
     2 burning), star = every candle burning. Baubles take their numbers from the list beside the tree. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {D,W,hatch}=ART.kit,INK=ART.kit.INK;
 /* four skirts of branches, widest at the foot; each ends in points that carry the candles */
 const TIERS=[[62,150,52,5],[112,212,82,6],[170,280,112,7],[232,350,142,8]];
 const skirt=([y0,y1,r,n])=>{let d=`M150 ${y0}C${150+r*.32} ${y0+(y1-y0)*.5} ${150+r*.7} ${y1-20} ${150+r} ${y1-4}`;const s=2*r/n;for(let i=0;i<n;i++){const x=150+r-s*i;d+=`Q${x-s*.5} ${y1+15} ${x-s} ${y1-4}`}return d+`C${150-r*.7} ${y1-20} ${150-r*.32} ${y0+(y1-y0)*.5} 150 ${y0}Z`};
 const BAUBLES=[[150,122],[112,178],[186,182],[84,246],[150,250],[216,248],[106,318],[196,320]];
 const CANDLES=[[104,146],[196,146],[76,208],[150,206],[224,208],[50,274],[118,276],[182,276],[250,274],[150,344]];
 const PAINT=["var(--wa-red)","#d9b45a","#5f7f9b","var(--wa-red)","#d9b45a","var(--wa-red)","#5f7f9b","#d9b45a"];
 const candle=([x,y],l,i)=>`<g class="xt-c${l>1?" lit":l?" half":""}">${l>1?`<circle cx="${x}" cy="${y-24}" r="17" style="fill:#f7d778;opacity:.34"/>`:""}<path d="M${x-8} ${y}Q${x} ${y+5} ${x+8} ${y}" style="fill:none;stroke:${INK};stroke-width:1.6"/><rect x="${x-3.2}" y="${y-17}" width="6.4" height="18" style="fill:#fbf6e6;stroke:${INK};stroke-width:1"/>${l?`<path class="xt-f" style="fill:#f0b545;stroke:${INK};stroke-width:.8;--i:${i}" d="${l>1?`M${x} ${y-35}C${x+5} ${y-28} ${x+5} ${y-20} ${x} ${y-19}C${x-5} ${y-20} ${x-5} ${y-28} ${x} ${y-35}Z`:`M${x} ${y-26}C${x+2.6} ${y-23} ${x+2.4} ${y-19} ${x} ${y-18.500}C${x-2.4} ${y-19} ${x-2.6} ${y-23} ${x} ${y-26}Z`}"/>`:`<path d="M${x} ${y-17}V${y-20}" style="stroke:${INK};stroke-width:1.2"/>`}</g>`;
 const bauble=([x,y],on,i)=>on?`<g class="xt-b"><path d="M${x} ${y-18}V${y-12}" style="stroke:${INK};stroke-width:1.2"/><circle cx="${x}" cy="${y}" r="12.500" style="fill:${PAINT[i]};stroke:${INK};stroke-width:1.4"/><path d="M${x-7} ${y-4}Q${x-5} ${y-8} ${x-1} ${y-9}" style="fill:none;stroke:#fff;stroke-width:1.6;opacity:.75"/><text x="${x}" y="${y+5}" text-anchor="middle" style="font:600 13px var(--f-body);fill:${PAINT[i]==="#d9b45a"?INK:"#fffaf0"}">${i+1}</text></g>`
  :`<path d="M${x} ${y-18}V${y-9}C${x} ${y-3} ${x+6} ${y-3} ${x+6} ${y-8}" style="fill:none;stroke:#f3e7c4;stroke-width:1.6;opacity:.8"/>`;
 ART.xtree=(on,lit,star)=>`<svg class="st xtree" viewBox="0 0 300 424" role="img" aria-label="A tree with ${on.filter(Boolean).length} of 8 lines hung on it, and ${lit.filter(x=>x>1).length} of 10 candles burning">`
  +W("#8a6a48","M138 340H162V384H138Z")
  +[...TIERS].reverse().map((t,i)=>W(["#2f5f45","#346a4c","#3a7453","#40805b"][i],skirt(t))+hatch(`M150 ${t[0]}C${150+t[2]*.32} ${t[0]+(t[1]-t[0])*.5} ${150+t[2]*.7} ${t[1]-20} ${150+t[2]} ${t[1]-4}L150 ${t[1]-4}Z`,.35)).join("")
  +`<g class="xt-s${star?" lit":""}">${star?'<circle cx="150" cy="46" r="34" style="fill:#f7d778;opacity:.35"/>':""}<path d="M150 20L157 39L177 40L161 52L167 72L150 60L133 72L139 52L123 40L143 39Z" style="fill:${star?"#f0b545":"#efe4c6"};stroke:${INK};stroke-width:1.5;stroke-linejoin:round"/></g>`
  +CANDLES.map((c,i)=>candle(c,lit[i],i)).join("")+BAUBLES.map((b,i)=>bauble(b,on[i],i)).join("")
  +W("var(--wa-red)","M112 376H188L180 414H120Z")+D("M110 376H190",3)+D("M116 392H184",1.1)
  +"</svg>";
})();
