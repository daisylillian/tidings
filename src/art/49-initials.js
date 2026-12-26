/* ENGRAVED INITIALS, one ground for each stave (25 Dec 2026). A letter opens each stave, as a printer of 1843 would have set it:
   cream on a cut ground, with something from the stave worked in round it. ART.initial(n,letter) gives the SVG, 100 by 100.
   Drawn at the opening of each stave in the reader (its own first letter: M, W, A, T, Y) and at the head of each stave page. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.pc)return;
 const {at,S,sprig,D,W,C,f,INK,SNOW,LIT,G,hatch,hl,bareTree}=ART.kit;
 const rays=(x,y,r,R,n,c)=>D(Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return `M${f(x+Math.cos(a)*r)} ${f(y+Math.sin(a)*r)}L${f(x+Math.cos(a)*R)} ${f(y+Math.sin(a)*R)}`}).join(""),1,c);
 /* a chain laid along a line of points, link by link */
 const chain=P=>P.map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-6" y="${i%2?-1.6:-3.6}" width="12" height="${i%2?3.2:7.2}" rx="${i%2?1.6:3.6}" style="fill:${i%2?"#d9d2bf":"none"};stroke:${i%2?INK:"#d9d2bf"};stroke-width:${i%2?.6:2}"/></g>`).join("");
 const vine=(d,L,c)=>D(d,1.4,c)+L.map(([x,y,a,s])=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s||1})">${W(c,"M0 0C3 -5 9 -5 12 0C9 5 3 5 0 0Z")}</g>`).join("");
 const BG={
 /* Marley: the chain, the key, the ledgers */
 1:()=>`<rect width="100" height="100" style="fill:#33474f"/>`+hl(0,100,3,98,3.4,.5,.2)+chain([[12,14,0],[21,14,0],[30,15,8],[39,17,8],[80,86,0],[71,86,0],[62,85,6],[53,83,6],[88,79,90],[88,70,90],[88,61,90],[12,23,90],[12,32,90],[12,41,90]])+at(84,18,.5,S.purse())+at(15,76,.52,S.key(),-20)+at(16,56,.4,S.ledger()),
 /* the first Spirit: light from a candle, evergreen for memory */
 2:()=>`<rect width="100" height="100" style="fill:#b58a45"/>`+rays(50,46,30,78,36,"#f6e3b0")+vine("M8 92C6 60 14 40 8 8",[[9,78,-30],[9,66,200],[11,54,-30],[11,42,205],[10,30,-30],[8,18,200]],"#3f5e44")+vine("M92 92C94 60 86 40 92 8",[[91,78,210],[91,66,-20],[89,54,210],[89,42,-25],[90,30,210],[92,18,-20]],"#3f5e44")+at(50,10,.42,S.candle()),
 /* the second: holly, fruit, the torch */
 3:()=>`<rect width="100" height="100" style="fill:#2f5a44"/>`+hl(0,100,3,98,3.4,.45,.15)+[[14,12,.62,0],[50,8,.5,180],[86,12,.62,0],[12,50,.5,90],[88,50,.5,-90],[14,90,.62,0],[86,90,.62,0]].map(([x,y,s,r])=>sprig(x,y,s,r)).join("")+at(14,71,.4,S.pudding())+at(87,70,.42,S.torch()),
 /* the last: a stone, bare branches, snow */
 4:()=>`<rect width="100" height="100" style="fill:#4a525c"/>`+hl(0,100,3,98,3,.6,.2)+W(SNOW,"M0 84Q30 74 58 82T100 80V100H0Z")+D("M92 84V30M92 52L80 38M92 44L99 30M92 62L84 54M80 38L78 28M80 38L72 36",2.2,"#22262b")+D("M8 84V24M8 44L18 30M8 56L20 46M18 30L17 20M18 30L27 26",2.2,"#22262b")+at(18,76,.46,S.grave())+[[26,12],[40,22],[60,10],[72,20],[34,64],[66,58],[50,14],[88,14]].map(([x,y])=>C("qsn",x,y,1.4)).join(""),
 /* Christmas morning: the sun, the bells, a robin */
 5:()=>`<rect width="100" height="100" style="fill:#a9c6d2"/>`+`<circle cx="50" cy="50" r="30" style="fill:${LIT}"/>`+rays(50,50,34,72,28,"#c4872c")+at(15,17,.5,S.bells())+at(86,18,.42,S.robin())+sprig(14,88,.6)+sprig(86,88,.6)};
 const G5={1:"#a4433f",2:"#1f4d3a",3:"#a3242c",4:"#1b2620",5:"#a3242c"};
 ART.initial=(n,l)=>BG[n]?`<svg viewBox="0 0 100 100" class="st ini-svg" style="overflow:hidden" aria-hidden="true" focusable="false">${BG[n]()}<text x="50" y="76" text-anchor="middle" class="ini-t" style="stroke:${G5[n]}">${l}</text><text x="50" y="76" text-anchor="middle" class="ini-t2">${l}</text><path d="M1.5 1.5H98.5V98.5H1.5Z" style="fill:none;stroke:${INK};stroke-width:3"/><path d="M5 5H95V95H5Z" style="fill:none;stroke:#f3ead6;stroke-width:1"/></svg>`:"";
})();
