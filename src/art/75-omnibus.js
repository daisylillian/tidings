/* LISTEN AND ANSWER: a horse omnibus on its way through London, ten lamps from the City to Camden Town. ART.omnibus() is the omnibus, which stays put (760 by 250);
   ART.busStreet() is the street behind it, 2760 long, which slides one lamp to the left for each question (c72-listen.css). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {NS,f,G,W,D,C,face,INK,SNOW,LIT,hand}=ART.kit;
 const GR="#2f6147",GD="#c9a24a",RD="#8c2430",IR="#33413a";
 const wheel=(x,y,r)=>`<g transform="translate(${x} ${y})"><g class="om-w"><circle r="${r}" style="fill:none;stroke:${INK};stroke-width:5"/><circle r="${r}" style="fill:none;stroke:${RD};stroke-width:3"/>${Array.from({length:8},(_,i)=>`<path d="M0 0L${f(Math.cos(i*Math.PI/4)*r)} ${f(Math.sin(i*Math.PI/4)*r)}" style="stroke:${RD};stroke-width:2.200"/>`).join("")}<circle r="${f(r*.2)}" style="fill:${GD};stroke:${INK};stroke-width:1"/></g></g>`;
 const pass=[(x,y)=>G(`translate(${x} ${y})`,W("#3f5563","M-12 26C-12 12 -6 10 0 10S12 12 12 26Z")+face(0,0,9.500,{})+W("#2a2d2f","M-8 -6L-7 -20H7L8 -6Z")+W("#2a2d2f","M-12 -6Q0 -10 12 -6Q0 -2 -12 -6Z")),
  (x,y)=>G(`translate(${x} ${y})`,W("#7a2b30","M-12 26C-12 12 -6 10 0 10S12 12 12 26Z")+face(0,0,9.500,{grin:1})+W("#e3d3ae","M-11 6C-15 -8 -8 -15 0 -15S15 -8 11 6C9 0 8 -5 0 -7C-8 -5 -9 0 -11 6Z")),
  (x,y)=>G(`translate(${x} ${y+4})`,W("#4f7a5c","M-10 22C-10 11 -5 9 0 9S10 11 10 22Z")+face(0,0,8.500,{grin:1})+W("#4a3f36","M-9 -3C-10 -12 -4 -13 0 -13S10 -12 9 -3Q0 -7 -9 -3Z")),
  (x,y)=>G(`translate(${x} ${y})`,W("#6b5138","M-12 26C-12 12 -6 10 0 10S12 12 12 26Z")+face(0,0,9.500,{shut:1})+W("#e8e2d2","M-10 -1C-12 -13 12 -13 10 -1C6 -7 -6 -7 -10 -1Z"))];
 const horse=(x,y,s,c,m)=>G(`translate(${x} ${y}) scale(${s})`,
  D("M-38 -52Q-50 -46 -47 -22",7)+D("M-38 -52Q-50 -46 -47 -22",5,m)
  +["M-27 -40L-30 -20L-27 -3","M22 -42L27 -22L23 -3"].map(d=>D(d,8.400)+D(d,6.400,m)).join("")
  +W(c,"M-40 -44C-43 -62 -24 -66 -4 -61C10 -59 20 -62 26 -74L33 -91C36 -98 44 -100 49 -95L66 -81C70 -77 68 -71 62 -71C57 -71 53 -73 49 -74C46 -62 43 -50 35 -43C20 -35 -22 -34 -40 -44Z")
  +["M-33 -42L-37 -22L-34 -3","M30 -44L31 -22L34 -3"].map(d=>D(d,8.800)+D(d,6.800,c)).join("")
  +D("M-38 -2.500h8M30 -2.500h8M-31 -2.500h8M19 -2.500h8",5.500)
  +W(m,"M42 -97C34 -100 28 -90 25 -78C22 -70 16 -64 8 -61C17 -60 25 -63 31 -72C35 -80 37 -88 42 -97Z")+W(c,"M40 -96L40 -106L47 -97Z")
  +`<circle cx="51" cy="-86" r="1.900" style="fill:${INK}"/><circle cx="63" cy="-76" r="1.200" style="fill:${INK}"/>`
  +D("M58 -88L54 -73M54 -73L43 -93",2,RD)+D("M24 -76Q36 -66 40 -52",7)+D("M24 -76Q36 -66 40 -52",4.600,RD)+D("M36 -58L-40 -52",2.200,RD)
  +C("",34,-48,2.600));
 ART.omnibus=()=>`<svg ${NS} viewBox="0 -14 760 264" class="st st-plate st-title om-bus" aria-hidden="true" focusable="false"><ellipse cx="300" cy="226" rx="250" ry="8" style="fill:#26323b;opacity:.28"/><g class="om-bob">`
  +horse(478,226,1.060,"#8a5f3c","#4a3324")+D("M352 176L470 172",3.400,"#5b3418")
  +W(GR,"M112 92H342Q352 92 352 102V186Q352 192 344 192H112Q102 192 102 186V102Q102 92 112 92Z")+W("#e9dec4","M102 150H352V164H102Z")+`<text x="227" y="161" text-anchor="middle" style="font:600 13px var(--f-poster);letter-spacing:.12em;fill:${INK}">CAMDEN TOWN</text>`
  +W("#23483a","M96 84H358Q362 84 361 89L359 94H95L93 89Q92 84 96 84Z")+D("M100 88.500H354",1.400,GD)
  +[126,180,234,288].map((x,i)=>`<rect x="${x-14}" y="102" width="44" height="42" rx="5" style="fill:#f3dfa8;stroke:${INK};stroke-width:1.600"/><g style="clip-path:inset(0)">${pass[i](x+8,121)}</g>`+D(`M${x-14} 144H${x+30}`,2.400,GD)).join("")
  +D("M112 178H344",1.600,GD)+W("#5b3418","M344 112H376L380 128H344Z")+W("#5b3418","M372 128L388 172H380L366 128Z")
  +G("translate(362 112)",W("#4a3f36","M-15 4C-16 -22 -9 -34 0 -34S16 -22 15 4Z")+D("M8 -24L26 -13",7.600)+D("M8 -24L26 -13",5.600,"#4a3f36")+hand(28,-12)+face(0,-43,11,{grin:1})+W("#23282c","M-9 -50L-8 -72H8L9 -50Z")+W("#23282c","M-15 -49Q0 -55 15 -49Q0 -44 -15 -49Z")+W(RD,"M-10 -34Q0 -28 10 -34L10 -28Q0 -22 -10 -28Z"))
  +D("M390 100Q450 116 520 142",1.300,"#5b3418")+D("M390 99L424 56M424 56Q440 60 446 74",1.300)
  +D("M102 196H352",5)+D("M102 196H352",2.600,"#5b3418")+`<g>${W(LIT,"M344 98H352V108H344Z")}</g>`
  +`</g>${wheel(152,202,24)}${wheel(320,207,19)}</svg>`;
 const cols=["#6c5a55","#5b6872","#7a6a58","#5a6a60","#6a5b6e"];
 const block=(x,i)=>{const w=92+(i*37)%46,h=96+(i*53)%58,c=cols[i%5],n=Math.floor(w/30);return W(c,`M${x} 214V${214-h}H${x+w}V214Z`)+W(SNOW,`M${x-3} ${214-h}H${x+w+3}V${220-h}Q${x+w/2} ${225-h} ${x-3} ${220-h}Z`)+W(c,`M${x+12} ${214-h}V${192-h}H${x+28}V${214-h}Z`)+W(SNOW,`M${x+10} ${193-h}Q${x+20} ${186-h} ${x+30} ${193-h}Z`)
  +Array.from({length:n*2},(_,k)=>{const a=x+10+(k%n)*30,b=228-h+Math.floor(k/n)*34;return `<rect x="${a}" y="${b}" width="15" height="21" style="fill:${(k*7+i*3)%4?"#efc970":"#2c3a46"};stroke:${INK};stroke-width:.9"/>`+D(`M${a+7.500} ${b}V${b+21}M${a} ${b+10}H${a+15}`,.6)}).join("")
  +(i%3===1?W("#2c3a46",`M${x+w/2-9} 214V190Q${x+w/2} 180 ${x+w/2+9} 190V214Z`)+C("qr",x+w/2,196,3.600):"")};
 ART.busStreet=()=>{let x=0,s="",i=0;while(x<2760){s+=block(x,i);x+=92+(i*37)%46+(i%4===3?34:2);i++}
  const lamps=Array.from({length:10},(_,k)=>{const a=610+k*200;return `<g class="om-l" data-n="${k}"><circle class="om-gl" cx="${a}" cy="78" r="40" style="fill:${LIT}"/>`+W(IR,`M${a-2.500} 222V94H${a+2.500}V222Z`)+W(IR,`M${a-8} 226V218H${a+8}V226Z`)+`<path class="om-gs" d="M${a-9} 92L${a-13} 66H${a+13}L${a+9} 92Z" style="stroke:${INK};stroke-width:1.400"/>`+W(IR,`M${a-15} 66L${a} 53L${a+15} 66Z`)+`</g>`}).join("");
  return `<svg ${NS} viewBox="0 0 2760 250" class="st st-plate st-title om-st" aria-hidden="true" focusable="false"><g style="opacity:.8">${s}</g>${W(SNOW,"M-4 212H2764V254H-4Z")}<path d="M0 238H2760" style="stroke:#c9d2d8;stroke-width:2;stroke-dasharray:60 26;fill:none"/>${lamps}</svg>`};
})();
