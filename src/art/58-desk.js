/* THE READING DESK: ART.readdesk, a reader at an open crimson desk, as Dickens had one made, in front of an audience. He acts each way of saying a line: every pose is drawn,
   and c42-desk.css shows the one named by [data-say] on the wrapper. ART.deskman[way] is the pose alone, for the end page. Same theatre as the slides (48-lantern.js). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.scrooge)return;
 const {W,D,C,E,G,f,hatch,hl,vl,fig,glow,INK,LIT}=ART.kit;
 const wd="var(--wa-wood)",rd="var(--wa-red)",bs="var(--wa-brass)",HAIR="#6b4a34";
 /* a moustache and a chin tuft, as he wore them by then; a big mouth pushes the beard down */
 const beard=big=>G(`translate(0 ${big?3.500:0})`,W(HAIR,"M-5.600 11C-5.600 17 -3 22.500 0 23.500C3 22.500 5.600 17 5.600 11Q0 13.500 -5.600 11Z")+D("M-2 15l.6 5M2 15l-.6 5",.6));
 const tash=W(HAIR,"M0 4.400C-3 2.600 -7.400 4.400 -8.800 8C-5.600 7 -2 7.800 0 6.400C2 7.800 5.600 7 8.800 8C7.400 4.400 3 2.600 0 4.400Z");
 const RED="#6b2320",mouth={shut:D("M-2.600 9.400h5.200",1.3),big:`<ellipse cx="0" cy="11" rx="4" ry="4.600" style="fill:${RED};stroke:${INK};stroke-width:.8"/><ellipse cx="0" cy="13.400" rx="2.200" ry="1.600" style="fill:#c95a4c"/>`,o:`<ellipse cx="0" cy="9.800" rx="1.800" ry="2" style="fill:${RED};stroke:${INK};stroke-width:.7"/>`,smile:`<path d="M-4.600 7.800h9.200q-.8 5 -4.600 5t-4.600 -5z" style="fill:${RED};stroke:${INK};stroke-width:.7"/>`,down:D("M-3 10.600q3 -3 6 0",1.4),grit:`<path d="M-4.200 7.600h8.400v3.200h-8.400z" style="fill:#fdfbf4;stroke:${INK};stroke-width:.8"/>`+D("M-1.400 7.600v3.200M1.400 7.600v3.200",.6),side:D("M-3 8.800q3.600 2.800 6 -.4",1.3)};
 const brow={none:"",cross:D("M-7 -5.600L-1.800 -3.400M7 -5.600L1.800 -3.400",1.6),worry:D("M-7 -3.200L-2.200 -5.800M7 -3.200L2.200 -5.800",1.4),up:D("M-6.600 -6.400q2.200 -1.800 4.400 0M6.600 -6.400q-2.200 -1.800 -4.400 0",1.3)};
 /* one man, eleven ways of standing: arms, head, brows and mouth do the acting */
 const man=(o)=>fig(0,0,1.5,{coat:"#3f4a55",hair:["short",HAIR],over:W("#f3edda","M-5 -65H5L7 -40Q0 -37 -7 -40Z")+W(rd,"M-6 -64L0 -61L6 -64V-58L0 -60.600L-6 -58Z")+D("M-4 -46Q0 -43 5 -47",1,"#c99a3c")+C("qr",9,-54,2),legs:"#5d5a52",still:1,hx:o.hx||0,hy:o.hy||-79,f:{shut:o.shut,look:o.look||0,sad:1},la:o.la,ra:o.ra,top:beard(o.m==="big")+mouth[o.m]+tash+brow[o.b||"none"]+(o.top||""),mid:o.mid||""});
 const tear=`<path d="M-5.600 2q-1.800 3 0 4.200q1.800 -1.200 0 -4.200z" style="fill:#cfe3ea;stroke:${INK};stroke-width:.5"/>`;
 const P={
  growl:man({b:"cross",m:"grit",hy:-75,la:[-9,-20,-50,-13,-38],ra:[9,20,-50,13,-38]}),
  falter:man({b:"worry",m:"o",look:-1,hx:-2,la:[-9,-18,-46,-5,-52],ra:[9,18,-48,12,-34]}),
  cry:man({b:"worry",m:"big",la:[-9,-24,-66,-28,-86],ra:[9,24,-66,28,-86]}),
  glee:man({b:"up",m:"smile",hy:-82,la:[-9,-26,-60,-38,-74],ra:[9,26,-60,38,-74]}),
  mild:man({b:"none",m:"side",la:[-9,-17,-48,-3,-50],ra:[9,20,-46,32,-46]}),
  broken:man({b:"worry",m:"down",shut:1,hy:-74,hx:-1,top:tear,la:[-9,-19,-50,-12,-34],ra:[9,19,-58,9,-70]}),
  temper:man({b:"cross",m:"big",la:[-9,-21,-50,-12,-36],ra:[9,25,-60,36,-78]}),
  beg:man({b:"worry",m:"down",hy:-76,la:[-9,-17,-48,-2,-56],ra:[9,17,-48,2,-56]}),
  whisper:man({b:"up",m:"side",look:2,hx:3,hy:-76,la:[-9,-19,-48,-10,-36],ra:[9,24,-58,13,-70]}),
  feign:man({b:"cross",m:"smile",hy:-77,la:[-9,-20,-50,-13,-38],ra:[9,20,-50,13,-38]}),
  flat:man({b:"none",m:"shut",la:[-9,-14,-47,-12,-32],ra:[9,14,-47,12,-32]}),
  none:man({b:"none",m:"side",la:[-9,-19,-46,-9,-40],ra:[9,19,-46,9,-40]})};
 /* the sound of it, drawn in the air on both sides of his head */
 const both=p=>p+`<g transform="scale(-1 1)">${p}</g>`,L=(d,w,c)=>D(d,w,c||"#fbe7b0");
 const air={growl:both(L("M34 -112l7 5l-4 6l9 5l-4 6l9 5",2.2)),falter:both(L("M32 -110h6M44 -106h4M54 -100h2",2)),cry:both(L("M34 -122l22 -14M38 -108h28M34 -94l22 12",3)),glee:both(L("M36 -128q6 -9 12 0t12 0M44 -106q6 -9 12 0t12 0",2.2)),mild:both(L("M34 -108q8 -6 16 0",1.6)),broken:both(L("M32 -108l9 4M46 -98l5 7M56 -84l2 8",2)),temper:both(L("M34 -124l18 -16l-2 12l16 -6M36 -104l28 -2",3,"#f2a08a")),beg:both(L("M34 -92q8 4 14 -2M40 -78q9 4 17 -3",1.8)),whisper:both(L("M32 -112q4 5 0 10M39 -115q6 8 0 16",1.3)),feign:both(L("M34 -112l7 5l-4 6l9 5",2)+L("M50 -92q6 -8 12 0",2)),flat:both(L("M34 -106h22",1.6)),none:""};
 ART.deskman={};Object.keys(P).forEach(k=>{ART.deskman[k]=`<svg viewBox="-62 -146 124 150" class="st st-plate" aria-hidden="true" focusable="false">${air[k]}${P[k]}</svg>`});
 const pose=Object.keys(P).map(k=>`<g class="dk-p" data-p="${k}"><g class="dk-air">${air[k]}</g><g class="dk-man">${P[k]}</g></g>`).join("");
 const lamp=x=>glow(x,38,24,.4)+D(`M${x} 14V26`,2.4,bs)+W("#f8eccb",`M${x-9} 28H${x+9}L${x+6} 46H${x-6}Z`)+D(`M${x-10} 28H${x+10}`,2.4,bs);
 const tass=(x0,x1,y,n)=>{let o="";for(let i=0;i<n;i++){const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n;o+=D(`M${f(a)} ${y}Q${f((a+b)/2)} ${y+13} ${f(b)} ${y}`,2,bs)+D(`M${f((a+b)/2)} ${y+6}v7`,2.600,bs)}return o};
 /* the audience, from behind: hats, bonnets and bare heads, in the dark */
 const row=(y,s,o)=>`<g style="opacity:${o}">`+[...Array(15)].map((_,i)=>{const x=i*42+(y>262?0:20),k=(i*7+(y>262?3:0))%5;return G(`translate(${x} ${y}) scale(${s})`,`<path style="fill:#1d1813" d="M-19 34C-19 14 -12 9 0 9S19 14 19 34Z"/><circle style="fill:#1d1813" r="11" cy="-2"/>`+(k===0?`<path style="fill:#1d1813" d="M-8.500 -10V-29Q0 -31 8.500 -29V-10Q14 -11 15 -8Q0 -3 -15 -8Q-14 -11 -8.500 -10Z"/>`:k===1?`<path style="fill:#1d1813" d="M-15 8C-19 -12 -10 -20 0 -20S19 -12 15 8Z"/>`:k===2?`<circle style="fill:#1d1813" r="6" cy="-15"/>`:""))}).join("")+"</g>";
 ART.readdesk=`<svg viewBox="0 0 560 300" class="st st-plate st-pc" aria-hidden="true" focusable="false">`
  +W("#7d2f30","M0 0H560V198H0Z")+[...Array(19)].map((_,i)=>hatch(`M${i*30+4} 0H${i*30+16}Q${i*30+12} 110 ${i*30+16} 214H${i*30+4}Z`,.34)).join("")+`<ellipse cx="280" cy="122" rx="172" ry="112" style="fill:${LIT};opacity:.2"/>`
  +W(wd,"M0 196H560V264H0Z")+[212,232,250].map(y=>D(`M0 ${y}H560`,.7)).join("")+lamp(92)+lamp(468)
  +`<g transform="translate(280 238) scale(1.36) translate(-280 -238)"><g transform="translate(280 230)">${pose}</g>`
  /* the desk: open at the sides and front, so the whole man could be seen */
  +W(rd,"M196 158H364V170H196Z")+tass(198,362,170,7)+W(rd,"M200 170H212V232H200ZM348 170H360V232H348Z")+hatch("M352 158H364V170H360V232H354Z",.45)+W(rd,"M192 230H368V238H192Z")
  +W(rd,"M206 136H244V158H206Z")+D("M206 141H244",1.6,bs)+hatch("M234 142H244V158H234Z",.45)
  +W("#f6eed8","M296 150L318 154L340 150V157L318 160L296 157Z")+D("M318 154V160",.8)+W("#cfe3ea","M349 146H358L357 158H350Z")
  +"</g>"+`<path d="M0 262H560V300H0Z" style="fill:#2a211a"/>`+row(272,1,.72)+row(292,1.3,1)+`</svg>`;
})();
