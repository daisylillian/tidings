/* FRED'S PARTY, the furniture of its games (features/party.js): ART.blindfold is the red cloth over a slide in Blind man's buff, ART.askhow the three
   small signs in How, When and Where, ART.forfeit(n) Fred with the hat and n slips still in it, and a hand reaching in. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig||!ART.kit.wall)return;
 const {W,D,C,G,at,fig,fred,swag,floor,wall,stripes,glow,buttons,collar,hand,hatch,f,S,INK,SKIN}=ART.kit,RED="#a8323a",DK="#7d2028",WHT="#fbf6e6";
 /* a folded kerchief, 360 by 190 and a hem that hangs unevenly: deep folds, a pale stripe woven near the edge */
 ART.blindfold=`<svg viewBox="0 0 360 200" preserveAspectRatio="none" class="st" focusable="false"><defs><pattern id="bf-wv" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1.500H6M1.500 0V6" style="stroke:#5f1016;stroke-width:.7;opacity:.34"/></pattern></defs>`
  +`<path d="M0 0H360V182Q318 194 270 186T180 190T86 187T0 181Z" style="fill:${RED};stroke:${INK};stroke-width:1.400"/><path d="M0 0H360V182Q318 194 270 186T180 190T86 187T0 181Z" style="fill:url(#bf-wv)"/>`
  +`<path d="M0 168Q86 175 180 177T270 173T360 169V174Q318 182 270 178T180 182T86 179T0 173Z" style="fill:#f0dcb0;opacity:.8"/>`
  +["M0 34Q90 52 190 40T360 56V64Q280 50 190 50T0 44Z","M0 78Q110 96 210 82T360 98V108Q270 92 200 94T0 90Z","M0 122Q80 138 180 128T360 140V149Q270 136 180 139T0 133Z"].map(d=>`<path d="${d}" style="fill:${DK};opacity:.62"/>`).join("")
  +["M0 30Q90 47 190 36T360 51","M0 74Q110 91 210 78T360 93","M0 118Q80 133 180 124T360 135"].map(d=>`<path d="${d}" style="fill:none;stroke:#d4777a;stroke-width:1.500;opacity:.8"/>`).join("")+`</svg>`;
 const sign=b=>`<svg viewBox="0 0 24 24" class="hw-i" aria-hidden="true" focusable="false">${b}</svg>`;
 ART.askhow=[
  sign(`<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12L16 14.500"/>`),
  sign(`<path d="M4 21V10L12 3.500L20 10V21ZM9.500 21V14H14.500V21"/>`),
  sign(`<path d="M4 20L6 14L16.500 3.500L20.500 7.500L10 18ZM14 6L18 10"/>`)];
 const hatUp=n=>{const k=Math.min(9,n),o=[];for(let i=0;i<k;i++){const t=k===1?0:i/(k-1)*2-1,x=t*15,h=17+((i*7)%5)*2.200;o.push(G(`translate(${f(x)} -31) rotate(${f(t*24+(i%2?5:-4))})`,`<g class="ff-p" style="--i:${i}">`+W(i%3===1?"#f3e6c4":WHT,`M-4.500 4V${-h}L4.500 ${-h+1.500}V4Z`)+D(`M-2.500 ${-h+5}H2.500M-2.500 ${-h+8.500}H2`,.7)+"</g>"))}
  return W("#2b2925","M-24 -30Q0 -38 24 -30Q0 -23 -24 -30Z")+o.join("")+W("#4a4a45","M-17 -28.500Q0 -23 17 -28.500L14 0Q0 4 -14 0Z")+W(RED,"M-16.300 -24Q0 -18.500 16.300 -24L15.600 -17Q0 -11.500 -15.600 -17Z")+`<path d="M-24 -30Q0 -22 24 -30Q21 -23 0 -21.500T-24 -30Z" style="fill:#4a4a45;stroke:${INK};stroke-width:1.100"/>`};
 ART.forfeit=n=>ART.kit.pc("ff",wall("var(--wa-red)",148,40)+stripes(148,9)+swag(0,120,14,14,7)+swag(120,240,14,14,7)+swag(240,360,14,14,7)+floor(148)
  +[[52,62],[308,62]].map(([x,y])=>glow(x,y-6,24,.4)+D(`M${x-10} ${y}H${x+10}M${x} ${y}v8`,2.400)+[-9,0,9].map(d=>W(WHT,`M${x+d-1.600} ${y}v-8h3.200v8Z`)+at(x+d,y-9,.36,S.flame())).join("")).join("")
  +fig(52,172,.98,{kind:"dress",w:13,coat:"#c98a8a",hair:["bun","#6f4a33"],still:1,la:[-9,-19,-50,-12,-40],ra:[9,19,-52,8,-66],over:W("#faf6ea","M-10 -62Q0 -54 10 -62L12 -56Q0 -47 -12 -56Z"),f:{grin:1,look:3}})
  +fig(98,170,.92,{kind:"dress",coat:"#6f8fa0",hair:["long","#b98a4c"],still:1,over:collar,f:{grin:1,shut:1},la:[-8,-14,-46,-4,-40],ra:[8,14,-46,4,-40]})
  +fig(318,172,1,{coat:"#4a4a45",hair:["short","#4a3c30"],still:1,over:collar+buttons,f:{grin:1,look:-3},la:[-9,-19,-50,-12,-40],ra:[9,18,-46,12,-36]})
  +fred(182,176,1.180,{still:1,la:[-9,-20,-48,-15,-33],ra:[9,20,-48,15,-33],f:{grin:1}})
  +G("translate(182 158) scale(1.250)",hatUp(n))+hand(160,136)+hand(204,136)
  /* the next player's hand, coming in from the side */
  +`<g class="ff-hand">${G("translate(262 178) rotate(-52)",W("#7f5e41","M-9 30L-8 -22H8L9 30Z")+hatch("M3 -22H8L9 30H4Z",.45)+W("#fbf6e6","M-9.500 -29H9.500V-20H-9.500Z")+W(SKIN,"M-7 -29C-9 -36 -9 -42 -8 -47C-7 -50 -4 -50 -4 -46L-3.500 -40L-3 -53C-2.600 -56 .6 -56 .8 -53L1 -41L3 -52C3.600 -55 6.600 -54 6.400 -51L5.400 -39L8.600 -46C10 -48.500 12.600 -47 11.800 -44.500C10.600 -40 9 -34 7 -29Z")+D("M-4 -38V-34M1 -39V-34",.7))}</g>`);
 /* a stitched house and tree for the end of the alphabet sampler: every X is one square of an 18 by 9 grid */
 const X=(rows,c)=>rows.map((r,y)=>[...r].map((k,x)=>c[k]?`<path d="M${x*4+.6} ${y*4+.6}l2.800 2.800m0 -2.800l-2.800 2.800" style="stroke:${c[k]}"/>`:"").join("")).join("");
 ART.stitch=`<svg viewBox="0 0 72 36" class="al-x" aria-hidden="true" focusable="false">${X(["....r.........g...","...rrr.......ggg..","..rrrrr......ggg..",".rrrrrrr....ggggg.","..bbbbb.....ggggg.","..bybyb....ggggggg","..bbbbb.......w...","..bbrbb.......w...","gggggggggggggggggg"],{r:"#a3242c",b:"#38506b",g:"#2f5a44",y:"#c08a2a",w:"#6b4a34"})}</svg>`;
})();
