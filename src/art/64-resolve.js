/* NEW YEAR RESOLUTIONS (features/resolve.js): ART.resolve({who, keep}), a chimneypiece a minute before midnight.
   The resolution stands on the shelf while the question waits. who: a character's id, seen in the glass over the shelf.
   keep "yes": it is pinned to the wall with holly. keep "no": it is in the fire. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.pc||!ART.kit.wall)return;
 const {W,D,C,at,G,wall,stripes,glow,swag,S,INK,candle2,mix}=ART.kit,PAPER="#fbf6e6";
 const slip=(x,y,r,s,c)=>`<g class="rs-slip ${c||""}">`+G(`translate(${x} ${y}) rotate(${r}) scale(${s})`,W(PAPER,"M-15 -20H15V20H-15Z")+D("M-10 -13H8M-10 -7H10M-10 -1H6M-10 5H9M-10 11H1",.9,"#7a7264")+D("M3 14q3 -5 6 -1t4 -2",1,"#a3242c"))+"</g>";
 ART.resolve=o=>{o=o||{};const no=o.keep==="no",yes=o.keep==="yes",who=o.who&&ART.bust?ART.bust(o.who):"",b=[];
  b.push(wall("var(--wa-green)",190,46)+stripes(190,11));
  /* the glass over the shelf */
  b.push(`<ellipse cx="180" cy="55" rx="40" ry="47" style="fill:#7a5a2c;stroke:${INK};stroke-width:1.4"/><ellipse cx="180" cy="55" rx="34" ry="41" style="fill:${who?"#f0dfb4":"#b9c6c8"};stroke:${INK};stroke-width:.9"/><defs><clipPath id="rs-g"><ellipse cx="180" cy="55" rx="33.500" ry="40.500"/></clipPath></defs>`
   +`<g clip-path="url(#rs-g)">${who?`<g class="rs-who" transform="translate(133 8) scale(.78)">${who}</g>`:D("M160 70L192 30M172 82L206 40M158 50L172 32",3,"rgba(255,255,255,.55)")}</g>`);
  /* the chimneypiece */
  b.push(W("var(--wa-stone)","M112 190V116H248V190Z")+W("#e2d6b7","M102 105H258V117H102Z")+W("#2f2c28","M138 190V146Q180 128 222 146V190Z")
   +glow(180,172,no?52:34,no?.5:.34,"#e8a94a")+`<g class="mv-fl">${at(180,no?164:170,no?.96:.62,S.flame())}${no?at(160,172,.5,S.flame())+at(201,172,.5,S.flame()):""}</g>`+D("M144 184H216M144 178H216",2,"#8c8a80"));
  b.push(swag(104,256,104,6,9)+candle2(116,105,16)+candle2(244,105,16));
  /* a clock at a minute to twelve */
  b.push(W("#6d4a34","M214 105V101H217V88A10 10 0 0 1 237 88V101H240V105Z")+C("qp",227,88,7)+D("M227 88V83M227 88L226 82.500",1)+`<circle cx="227" cy="88" r="7" style="fill:none;stroke:${INK};stroke-width:.8"/>`);
  b.push(yes?slip(300,74,3,1.25,"kept")+at(300,48,.5,S.sprig?S.sprig():S.holly?S.holly():S.wreath()):no?slip(180,160,-14,.72,"burnt")+`<g class="mv-fl">${at(172,176,.42,S.flame())}${at(190,177,.38,S.flame())}</g>`:slip(140,86,-5,.86,"wait"));
  /* the old year going out of the window */
  b.push(W("#f1ead6","M34 26H86V104H34Z")+W("#33434f","M38 30H82V100H38Z")+C("qp",70,46,6)+[[46,42],[54,60],[72,72],[48,82],[64,90],[60,38],[76,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.500" style="fill:#fff"/>`).join("")+D("M60 30V100M38 65H82",2,"#f1ead6")+W("#d8ccb0","M30 104H90V110H30Z"));
  return ART.kit.pc("rs",b.join(""))};
 /* Bob on his way, for the revision planner */
 if(ART.kit.bob)ART.walker=ART.kit.bob(0,0,1,{la:[-7,-13,-46,-15,-32],ra:[7,14,-46,11,-32],f:{grin:1,look:4}});
})();
