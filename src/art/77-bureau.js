/* MY NOTEBOOK: a pupil's desk that fills as they work. ART.bureau({acts:[true…], kept, written, terms, seals, letter, bird}): books for the staves read, slips in the pigeonholes for the lines
   kept, pages for what has been written, labels for terms, wax seals on a ribbon, Scrooge's letter. What is still to come is a dotted outline. 760 by 250. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {NS,f,G,W,D,INK,SNOW,LIT,flakes}=ART.kit;
 const WD="#7a4d2e",WL="#94623c",WB="#4c2f1d",PA="#f8f0da",GD="#d3aa52",RD="#a3242c";
 const ghost=d=>`<path d="${d}" style="fill:rgba(255,248,226,.07);stroke:#e9dcc0;stroke-width:1.3;stroke-dasharray:4 4;opacity:.75"/>`;
 const NUM=["I","II","III","IV","V"],COL=["#2f6147","#7d2b33","#3f5670","#8a6a34","#5d4468"],HT=[74,82,70,86,78];
 ART.bureau=o=>{o=o||{};const A=o.acts||[],rack={x:262,y:72,w:248,h:112},cw=rack.w/4,ch=rack.h/2;
  const book=(i)=>{const x=74+i*30,h=HT[i],y=196-h;return A[i]?`<g>${W(COL[i],`M${x} ${y}H${x+27}V196H${x}Z`)}<path d="M${x+3} ${y+9}H${x+24}M${x+3} ${y+13}H${x+24}M${x+3} 184H${x+24}" style="stroke:${GD};stroke-width:1.500;fill:none"/><text x="${x+13.500}" y="${y+h/2+6}" text-anchor="middle" style="font:700 14px var(--f-poster);fill:#f3dfa8">${NUM[i]}</text></g>`
    :ghost(`M${x} ${y}H${x+27}V196H${x}Z`)+`<text x="${x+13.500}" y="${y+h/2+6}" text-anchor="middle" style="font:700 14px var(--f-poster);fill:#e9dcc0;opacity:.7">${NUM[i]}</text>`};
  const hole=i=>{const x=rack.x+(i%4)*cw+7,y=rack.y+Math.floor(i/4)*ch+7,w=cw-14,h=ch-12,n=Math.max(0,Math.min(3,Math.ceil(((o.kept||0)-i)/8)));
    return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" style="fill:#2f1d12;stroke:${INK};stroke-width:1.200"/>`+Array.from({length:n},(_,k)=>G(`translate(${f(x+8+k*10)} ${f(y+h)}) rotate(${[-5,4,-2][k]+(i%3-1)*2})`,W(PA,`M0 0V-36L22 -40V0Z`)+D("M4 -29L18 -31M4 -22L18 -24",1,"#7b6a4a"))).join("")};
  const pages=Math.min(9,o.written||0),px=540;
  const stack=pages?Array.from({length:pages},(_,i)=>G(`translate(${px+(i*7)%5-2} ${194-i*4}) `,W(PA,"M0 0L8 -5H88L82 0Z"))).join("")+D(`M${px+20} ${192-pages*4}h42M${px+26} ${189.500-pages*4+1}h38`,1,"#7b6a4a"):ghost(`M${px} 196L${px+9} 186H${px+90}L${px+83} 196Z`);
  const labels=Array.from({length:5},(_,i)=>{const x=282+i*52,on=i<Math.min(5,o.terms||0);return D(`M${x} 26V34`,1.200,"#d8c69a")+(on?W("#e3cf9b",`M${x-9} 34H${x+9}L${x+9} 51H${x-9}Z`)+D(`M${x-5} 41H${x+5}M${x-5} 46H${x+3}`,.9,"#6b5a3a"):ghost(`M${x-9} 34H${x+9}V51H${x-9}Z`))}).join("");
  const seals=Array.from({length:8},(_,i)=>{const x=678+(i%2?13:-13),y=42+i*17,on=(o.seals||0)>i*2,two=(o.seals||0)>i*2+1;return on?`<g><path d="M${x-9} ${y}C${x-10} ${y-8} ${x-3} ${y-11} ${x+2} ${y-9}C${x+10} ${y-9} ${x+11} ${y} ${x+8} ${y+5}C${x+6} ${y+11} ${x-3} ${y+10} ${x-6} ${y+7}Z" style="fill:${two?RD:"#c0494f"};stroke:${INK};stroke-width:1.300"/><circle cx="${x}" cy="${y}" r="4.600" style="fill:none;stroke:#f0b7a8;stroke-width:1.200"/></g>`:`<circle cx="${x}" cy="${y}" r="8" style="fill:rgba(255,248,226,.07);stroke:#e9dcc0;stroke-width:1.200;stroke-dasharray:3 3;opacity:.7"/>`}).join("");
  const env=o.letter?G("translate(240 194) rotate(-7)",W(PA,"M-26 -34H24V0H-26Z")+D("M-26 -34L-1 -14L24 -34",1.200)+`<circle cx="-1" cy="-14" r="5" style="fill:${RD};stroke:${INK};stroke-width:1"/>`):"";
  return `<svg ${NS} viewBox="-110 6 980 222" preserveAspectRatio="xMidYMax slice" class="st st-plate st-title bu" aria-hidden="true" focusable="false">
   <rect x="-112" width="984" height="250" style="fill:#3b4d46"/>${Array.from({length:25},(_,i)=>`<path d="M${i*40-110} 0V200" style="stroke:#45594f;stroke-width:9;fill:none"/>`).join("")}
   <g>${W("#1d2c40","M86 14H216V98H86Z")}${`<circle cx="186" cy="38" r="11" style="fill:#f3ead0"/>`}${W("#2d3b4c","M86 98V80L104 66L122 78L140 62L162 80L178 70L216 84V98Z")}${W(SNOW,"M88 80L104 66L122 78L140 62L162 80L178 70L214 83L178 75L162 85L140 67L122 83L104 71Z")}<g class="bu-s">${flakes(88,4,126,88,22,7)}</g>${D("M151 14V98M86 54H216",4,WD)}<path d="M84 12H218V100H84Z" style="fill:none;stroke:${WD};stroke-width:6"/>${W(SNOW,"M80 98Q120 90 150 96T222 98V104H80Z")}
    ${o.bird?G("translate(120 92)",W("#6d5338","M-13 0C-13 -12 -2 -17 7 -14C14 -13 16 -6 12 -1C8 5 -8 6 -13 0Z")+W("#c8452c","M4 -13C14 -14 17 -5 11 0C5 2 1 -6 4 -13Z")+W(GD,"M14 -9L20 -7L14 -5Z")+`<circle cx="9" cy="-9.500" r="1.400" style="fill:${INK}"/>`+W("#5b4430","M-12 -2L-24 -7L-20 1Z")+D("M-2 3V7M4 3V7",1.300)):""}</g>
   ${D("M250 26H520",3,GD)}${labels}
   ${W(WL,`M${rack.x-8} ${rack.y-8}H${rack.x+rack.w+8}V196H${rack.x-8}Z`)}${Array.from({length:8},(_,i)=>hole(i)).join("")}${W(WD,`M${rack.x-14} ${rack.y-14}H${rack.x+rack.w+14}V${rack.y-6}H${rack.x-14}Z`)}
   ${[0,1,2,3,4].map(book).join("")}${env}${stack}
   ${pages?G(`translate(${px+58} ${186-pages*4})`,`<path d="M0 0C14 -22 26 -38 46 -52C40 -30 24 -12 4 2Z" style="fill:#fbf6e6;stroke:${INK};stroke-width:1.300"/>`+D("M-3 5L40 -46",1.200)):""}
   ${W("#26303a","M524 196V186Q524 180 530 180H536V174H518V180Q512 180 512 186V196Z")}
   ${D("M678 14V182",3,RD)}${W(RD,"M668 182H688L684 196L678 188L672 196Z")}${seals}
   <g>${W(GD,"M20 196V190H54V196Z")}${W("#f5edd8","M31 190V142H43V190Z")}${W("#f5edd8","M31 150Q27 156 31 160Z")}<circle class="an-gl" cx="37" cy="130" r="34" style="fill:${LIT};opacity:.28"/><path class="an-fl" d="M37 116C44 126 44 136 37 141C30 136 30 126 37 116Z" style="fill:#ffd76a;stroke:${INK};stroke-width:1.100"/></g>
   ${W(WB,"M-86 40H-30V118H-86Z")}${W("#efe3c4","M-79 47H-37V111H-79Z")}${W("#2b2420","M-70 111C-70 98 -64 95 -60 93C-67 86 -66 72 -56 70C-46 70 -44 80 -47 84L-42 90L-47 92C-47 97 -50 97 -52 97C-46 100 -45 104 -45 111Z")}${D("M-58 40L-58 28",1.200)}
   ${W(WD,"M772 44H852V54H772Z")}${D("M792 54V62M832 54V62",5,WB)}${W("#23282c","M776 84L779 62H805L808 84Z")}${W("#23282c","M766 84Q792 78 818 84Q792 92 766 84Z")}${W("#f4eedf","M824 60H840L843 150H834V60H831V166H821Z")}${D("M822 154H831M834 140H843",1.600,RD)}
   ${W(WD,"M-114 196H874V212H-114Z")}${W(WB,"M-114 212H874V254H-114Z")}${[-20,180,380,580,780].map(x=>`<path d="M${x-84} 220H${x+84}V254H${x-84}Z" style="fill:${WD};stroke:${INK};stroke-width:1.200"/><circle cx="${x}" cy="237" r="5" style="fill:${GD};stroke:${INK};stroke-width:1.200"/>`).join("")}</svg>`};
})();
