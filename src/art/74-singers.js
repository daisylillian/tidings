/* FIND YOUR PLACE: five carol singers in the snow (760 by 214), one for each part of the subject. ART.singers([0 to 2, or -1 for not asked yet] × 5, now):
   a lantern is dark, burns low or burns bright, and a singer whose lantern is bright sings. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {NS,f,G,W,D,fig,INK,SNOW,LIT,C}=ART.kit;
 const scarf=c=>W(c,"M-9.400 -67Q0 -61 9.400 -67L10 -61.400Q0 -55 -10 -61.400Z")+W(c,"M3 -62L9 -44L3.600 -42.400L-2 -60Z");
 const book=W("#7a2b30","M-10 -50L0 -46.500L10 -50V-37L0 -33.500L-10 -37Z")+W("#fbf6e6","M-8.500 -51.500L0 -48.500L8.500 -51.500V-39L0 -36L-8.500 -39Z")+D("M0 -48.500V-36M-6.500 -47.500L-2 -46M-6.500 -44.500L-2 -43M2 -46L6.500 -47.500M2 -43L6.500 -44.500",.7);
 const hold={la:[-9,-15,-50,-7,-41],ra:[9,15,-50,21,-52]};
 const who=[
  g=>({coat:"#3f5563",hair:["hat","#2a2d2f","#7a2b30"],over:scarf("#c9a24a"),f:g}),
  g=>({kind:"dress",coat:"#7a2b30",hair:["bonnet","#e3d3ae","#4a3324"],over:scarf("#f1e8d2"),f:g}),
  g=>({coat:"#4f7a5c",hr:13,hair:["flat","#4a3f36"],over:scarf("#bb4540"),f:g}),
  g=>({kind:"dress",coat:"#6f8fa0",hair:["mob","#8a5a34"],over:scarf("#7a2b30"),f:g}),
  g=>({coat:"#6b5138",hair:["hat","#4b3a2c","#c9a24a"],over:scarf("#4f7a5c"),f:g})];
 const X=[84,232,380,528,676],S=[1.240,1.200,1.060,1.200,1.260];
 const house=(x,w,h,c,k)=>W(c,`M${x} 172V${172-h}L${x+w/2} ${148-h}L${x+w} ${172-h}V172Z`)+W("#dfe6ea",`M${x-4} ${173-h}L${x+w/2} ${145-h}L${x+w+4} ${173-h}L${x+w} ${176-h}L${x+w/2} ${152-h}L${x} ${176-h}Z`)+Array.from({length:k},(_,i)=>{const wx=x+10+i*(w-20)/k,on=(x+i)%3;return `<rect x="${f(wx)}" y="${190-h}" width="13" height="17" style="fill:${on?"#e9bd62":"#22303f"};stroke:${INK};stroke-width:.8"/>`}).join("");
 const lantern=(x,y,v)=>(v>0?`<circle class="an-gl" cx="${x}" cy="${y}" r="${v===2?46:22}" style="fill:${LIT};opacity:${v===2?.42:.26}"/>`:"")+D(`M${x-16} ${y+62}L${x-3} ${y-22}M${x-3} ${y-22}Q${x+1} ${y-26} ${x} ${y-15}`,3,"#6b4a2c")
  +W("#33413a",`M${x-9} ${y-9}L${x} ${y-16}L${x+9} ${y-9}Z`)+W(v===2?"#fbe08d":v===1?"#d9a748":"#4b565c",`M${x-8} ${y-9}H${x+8}L${x+6} ${y+11}H${x-6}Z`)+(v>0?`<path class="an-fl" d="M${x} ${y+9}C${x-4} ${y+5} ${x-2} ${y+1} ${x} ${y-(v===2?6:1)}C${x+2} ${y+1} ${x+4} ${y+5} ${x} ${y+9}Z" style="fill:#e8862c"/>`:"")+W("#33413a",`M${x-8} ${y+11}H${x+8}V${y+14}H${x-8}Z`)+D(`M${x} ${y-9}V${y+11}`,.7);
 const note=(x,y)=>D(`M${x} ${y}V${y-13}L${x+7} ${y-10}`,1.500,"#f4e3b0")+`<ellipse cx="${x-2.600}" cy="${y+.6}" rx="3.400" ry="2.500" style="fill:#f4e3b0"/>`;
 ART.singers=(v,now)=>`<svg ${NS} viewBox="0 0 760 214" class="st st-plate st-title fp-pic" aria-hidden="true" focusable="false"><rect width="760" height="214" style="fill:#2b3c4f"/>`
  +Array.from({length:46},(_,i)=>`<circle cx="${(i*137+31)%760}" cy="${(i*71+9)%150}" r="${1+i%3*.5}" style="fill:#fff;opacity:.75"/>`).join("")
  +`<g style="opacity:.62">${house(4,74,70,"#54606b",3)}${house(82,60,92,"#5d5550",2)}${house(150,86,62,"#4c5a66",3)}${house(262,62,86,"#5a5663",2)}${house(330,92,66,"#54606b",3)}${house(436,60,94,"#5d5550",2)}${house(504,84,64,"#4c5a66",3)}${house(604,62,88,"#5a5663",2)}${house(674,82,68,"#54606b",3)}</g>`
  +W(SNOW,"M-4 178Q90 162 200 172T420 168T640 172T764 168V218H-4Z")
  +X.map((x,i)=>{const s=v[i],sing=s===2;return `<g class="fp-s" data-v="${s}"${i===now?' data-now=""':""}>${i===now?`<ellipse cx="${x}" cy="202" rx="46" ry="7" style="fill:#c9a24a;opacity:.55"/>`:""}${lantern(x+44,62,s)}${fig(x,200,S[i],Object.assign(who[i](sing?{grin:1}:s===0?{shut:1}:{}),hold,{mid:book}))}${sing?note(x-42,70)+note(x-30,46):""}</g>`}).join("")+`</svg>`;
})();
