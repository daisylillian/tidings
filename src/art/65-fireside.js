/* BY THE FIRESIDE (features/fireside.js): ART.fireside({n, tot, swap, said}), two high-backed chairs by a grate. The one asking holds the book; a coal is
   laid for each idea that is said, and the fire grows. swap: the pupil has the book instead. The cat sits up when nothing has been said, and sleeps when
   the fire is high. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig||!ART.kit.wall)return;
 const {W,D,C,G,at,fig,swag,floor,wall,stripes,glow,buttons,collar,hand,f,S,INK,candle2,mix}=ART.kit;
 /* a wing chair, face on: the back behind the sitter, the seat, arms and front over the knees */
 const back=(x,y,c)=>G(`translate(${x} ${y})`,W(c,"M-27 -24V-82Q-27 -96 -14 -97Q0 -103 14 -97Q27 -96 27 -82V-24Z")+D("M-20 -30V-80Q-19 -89 -10 -90Q0 -94 10 -90Q19 -89 20 -80V-30",.8)+[[-9,-78],[9,-78],[0,-66]].map(([a,b])=>C("qk",a,b,1.1)).join(""));
 const front=(x,y,c,leg,ft)=>G(`translate(${x} ${y})`,W(c,"M-21 -34H21V-9H-21Z")+D("M-20 -22H20",.8)+W(leg,"M-12 -27H-1.500V-4H-10ZM1.500 -27H12L10 -4H1.500Z")+W(ft,"M-14 -5H-2V0H-16ZM2 -5H14L16 0H2Z")
  +W(c,"M-33 -40Q-33 -47 -27 -47Q-20 -47 -20 -40V-4H-33ZM33 -40Q33 -47 27 -47Q20 -47 20 -40V-4H33Z")+W("#4b3523","M-32 -4H-27L-28 2H-31ZM32 -4H27L28 2H31Z"));
 const book=(x,y,r)=>G(`translate(${x} ${y}) rotate(${r||0})`,W("#3f6b4e","M-13 -9Q-6 -12 0 -9Q6 -12 13 -9V7Q6 4 0 7Q-6 4 -13 7Z")+W("#fbf6e6","M-11 -10.500Q-5 -13 0 -10.500V4Q-5 2 -11 4.500ZM11 -10.500Q5 -13 0 -10.500V4Q5 2 11 4.500Z")+D("M-8.500 -7H-3M-8.500 -4H-3M3 -7H8.500M3 -4H8.500",.7,"#7a7264"));
 /* what is said, as a small paper balloon: a question mark, or lines */
 const says=(x,y,q,l)=>`<g class="fs-say">`+G(`translate(${x} ${y})`,W("#fbf6e6",`M-17 -13Q0 -17 17 -13Q20 0 17 9Q8 12 ${l?10:-3} 11L${l?16:-16} 21L${l?3:-9} 10Q-10 12 -17 9Q-20 0 -17 -13Z`)+(q?D("M-4.500 -5Q-4 -10 .5 -10Q5.500 -9.500 5 -5.500Q4.500 -2.500 .3 -1V2",2.2,"#a3242c")+D("M.3 6v.1",2.8,"#a3242c"):D("M-11 -7H11M-11 -2H9M-11 3H4",1.200,"#5d5a52")))+"</g>";
 const cat=(x,y,sleep)=>G(`translate(${x} ${y})`,sleep?W("#5b5148","M-19 0Q-22 -13 -6 -14Q14 -16 18 -5Q20 0 14 1Z")+W("#5b5148","M-20 -2Q-27 -4 -26 -11L-24 -15L-20 -12L-15 -13L-13 -16L-11 -10Q-10 -1 -20 -2Z")+D("M-23 -7q1.500 1.500 3 0M-17 -7q1.500 1.500 3 0",.9,"#f2e7cd")+D("M14 1Q2 5 -8 1",2.600,"#5b5148")
  :W("#5b5148","M-9 0Q-12 -16 -5 -22H5Q12 -16 9 0Z")+W("#5b5148","M-9 -24L-9 -36L-4 -31H4L9 -36V-24Q6 -17 0 -17Q-6 -17 -9 -24Z")+C("qp",-3.600,-26,1.800)+C("qp",3.600,-26,1.800)+D("M-3.600 -27v2M3.600 -27v2",1)+D("M-1.500 -22L0 -21L1.500 -22M-4 -2V-9M4 -2V-9",.9,"#f2e7cd")+D("M9 -2Q19 -3 17 -13",3,"#5b5148"));
 ART.fireside=o=>{o=o||{};const tot=o.tot||20,n=Math.max(0,Math.min(tot,o.n||0)),r=n/tot,cx=180,by=150,b=[];
  b.push(wall("var(--wa-green)",138,46)+stripes(138,12)+floor(138));
  b.push(W("#a8453f","M58 178Q180 140 302 178Z")+D("M72 175Q180 146 288 175",.9,"#f0dcb0"));
  /* the chimneypiece, its grate, and a coal for each idea */
  b.push(W("var(--wa-stone)","M122 146V66H238V146Z")+W("#e2d6b7","M113 56H247V67H113Z")+W("#2f2c28","M144 146V92Q180 74 216 92V146Z")+W("#cfc3a4","M134 152H226V146H134Z"));
  b.push(`<circle class="an-gl" cx="${cx}" cy="128" r="${f(26+84*r)}" style="fill:#e8a94a;opacity:${f(.14+.26*r)}"/>`);
  const fl=(x,k)=>at(x,by-12-22*k,k,S.flame());
  if(n)b.push(`<g class="mv-fl">${[[-20,.55],[20,.6],[-8,.95],[9,.85]].slice(0,n<3?1:n<6?3:4).map(([dx,k])=>fl(cx+dx,(.34+.62*r)*k)).join("")}</g>`);
  const lit=n?Math.max(1,Math.round(15*r)):0,slot=[];[[7,0],[5,1],[3,2]].forEach(([c,row])=>{for(let i=0;i<c;i++)slot.push([cx+(i%2?1:-1)*Math.ceil(i/2)*8.600,by-10-row*6])});
  b.push(slot.map(([x,y],i)=>i<Math.max(5,lit)?G(`translate(${f(x)} ${f(y)}) rotate(${(i*47)%60-30})`,W(i<lit?["#d9642c","#c94a26","#e2813a"][i%3]:"#4a453f","M-4.800 1L-3 -3.600L1.500 -4L4.700 -1L3.600 3L-1.700 3.800Z")):"").join("")+D("M150 142H210M153 136V147M165 136V147M180 136V147M195 136V147M207 136V147",1.600,"#8a857b"));
  /* the shelf fills as the talk goes on */
  b.push(candle2(124,56,13)+candle2(236,56,13)+W("#6d4a34","M167 56V52H170V40A10 10 0 0 1 190 40V52H193V56Z")+C("qp",180,40,7)+D("M180 40V35M180 40H184",1)+(r>=.4?swag(114,246,64,5,8):"")+(r>=.7?at(150,44,.36,S.bells())+at(210,44,.36,S.wreath()):""));
  const grown=o.swap?{x:262,l:-1}:{x:98,l:1},young=o.swap?{x:98,l:1}:{x:262,l:-1};
  const sit=(p,big,read)=>{const c=big?"#7d3b3f":"#3f5f6d",s=big?1.050:.9,look=3*p.l,hy=big?-14:-15;return back(p.x,173,c)+G(`translate(${p.x} ${173+hy})`,big?fig(0,0,s,{coat:"#b58a4a",kind:"coat",hem:-26,legs:"#4a4a45",hair:["bun","#8f8a80"],still:1,over:W("#faf6ea","M-6 -64L0 -57L6 -64L4 -68H-4Z")+buttons,f:{grin:1,look},la:[-9,-17,-46,read?-9:-20,-30],ra:[9,17,-46,read?9:20,-30]})
   :fig(0,0,s,{coat:"#4a5a7a",hr:13,hem:-26,legs:"#4a4a45",hair:["boy","#5a3b26"],still:1,over:collar+W("#a3242c","M-2.500 -60H2.500L3.500 -42L0 -38L-3.500 -42Z"),f:{grin:1,look},la:[-9,-17,-46,read?-9:-20,-30],ra:[9,17,-46,read?9:20,-30]}))
   +front(p.x,173,c,big?"#54564f":"#5d5a52","#2f2c28")+(read?book(p.x,135,0):"")};
  b.push(sit(grown,true,!o.swap)+sit(young,false,!!o.swap));
  b.push(cat(180,172,r>=.6));
  if(!o.quiet){const right=!!o.said!==!!o.swap,x=right?226:134;b.push(G(`translate(${x} 78)`,right?says(0,0,!o.said,1):says(0,0,!o.said,0)))}
  return ART.kit.pc("fs",b.join(""))};
})();
