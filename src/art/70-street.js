/* A WINDOW FOR EVERY LINE (Quotes): a street at night, one house for each stave and a window for each line in the bank.
   ART.street[n](cells), n "1" to "5", cells [{s:0 dark | 1 lit once | 2 lit for good, m:false when a filter leaves the line out}];
   ART.street.p(cells) is the lamp in front, for the preface. Every drawing is 190 high; the houses stand on y=178. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.wall)return;
 const {NS,f,G,W,D,mix,snowCap,brickOn,hl,hatch,LIT,SNOW}=ART.kit,Y=178,NIGHT="#26343f";
 const dusk=(c,p)=>mix(c,p||62,NIGHT),svg=(w,b)=>`<svg ${NS} viewBox="0 0 ${w} 190" class="st st-plate st-title" aria-hidden="true" focusable="false">${b}</svg>`;
 const pane=(c,x,y,w,h)=>`<g class="stw stw-${c.s}${c.m===false?" out":c.m?" in":""}">${c.s?`<rect class="stw-g" x="${f(x-4)}" y="${f(y-4)}" width="${f(w+8)}" height="${f(h+8)}" rx="4"/>`:""}<path class="stw-p" d="M${f(x)} ${f(y)}H${f(x+w)}V${f(y+h)}H${f(x)}Z"/><path class="stw-b" d="M${f(x+w/2)} ${f(y)}V${f(y+h)}M${f(x)} ${f(y+h/2)}H${f(x+w)}"/>${W(SNOW,`M${f(x-1.5)} ${f(y+h)}h${f(w+3)}v2.200h${f(-w-3)}z`)}</g>`;
 /* windows from the ground up would hide behind the door, so they fill from the top row, and the door stands in the last row's gap */
 const grid=(cells,x,w,y,cols,ww,wh,gy,skip)=>{let i=0,o="";for(let r=0;i<cells.length&&r<9;r++)for(let c=0;c<cols&&i<cells.length;c++){if((skip||[]).includes(r*cols+c))continue;const g=(w-cols*ww)/(cols+1);o+=pane(cells[i++],x+g+c*(ww+g),y+r*(wh+gy),ww,wh)}return o};
 const doorway=(x,y,w,c,ex)=>W(dusk("var(--wa-cream)",70),`M${x-3} ${Y}V${y-3}H${x+w+3}V${Y}Z`)+W(c,`M${x} ${Y}V${y}H${x+w}V${Y}Z`)+D(`M${x+4} ${y+5}H${x+w-4}V${y+15}H${x+4}ZM${x+4} ${y+20}H${x+w-4}V${Y-4}H${x+4}Z`,.7)+`<circle cx="${x+w-3.4}" cy="${y+19}" r="1.300" style="fill:${LIT}"/>`+(ex||"");
 const pot=(x,y)=>W(dusk("var(--wa-brick)",60),`M${x} ${y+16}V${y}H${x+15}V${y+16}Z`)+snowCap(x-1,x+16,y,1.8,x)+D(`M${x+7} ${y-4}c-5-6 5-9 1-15s4-8 1-13`,1.500,"rgba(230,236,240,.5)");
 const body=(x,w,y,c,br)=>W(dusk(c),`M${x} ${Y}V${y}H${x+w}V${Y}Z`)+(br?brickOn(x,x+w,y+3,Y-2):hl(x+1,x+w-1,y+7,Y-3,8,.35,.25))+hatch(`M${x+w-8} ${y}H${x+w}V${Y}H${x+w-8}Z`,.5);
 const roof=(d,c)=>W(dusk(c||"#6a7580",70),d),ground=w=>W("#dfe7ea",`M-2 ${Y-2}Q${w*.3} ${Y-5} ${w*.55} ${Y-2}T${w+2} ${Y-3}V192H-2Z`)+D(`M${w*.1} ${Y+6}h${w*.22}M${w*.6} ${Y+8}h${w*.2}`,.6,"#9db0ba");
 const sign=(x,y,w,t)=>W("#3b2b20",`M${x} ${y}h${w}v12h${-w}z`)+`<text x="${x+w/2}" y="${y+9.2}" text-anchor="middle" style="font:600 8.500px var(--f-poster,serif);letter-spacing:.6px;fill:#e9cf8c">${t}</text>`;
 const ring=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.6" style="fill:none;stroke:#4f7a5c;stroke-width:3"/><circle cx="${x}" cy="${y+4.8}" r="1.900" style="fill:#c23b3b"/>`;
 const H={
  /* Stave 1: Scrooge and Marley, narrow and tall, the old name still over the door */
  1:c=>body(28,124,34,"#8d8a80")+W(dusk("var(--wa-stone)"),"M24 28H156V35H24Z")+snowCap(24,156,28,2.6,3)+pot(40,10)+pot(118,8)+grid(c,28,124,43,4,17,20,6.4,[12,13])+sign(30,122,58,"SCROOGE &amp;")+doorway(44,140,20,"#2f3a3a"),
  /* Stave 2: Fezziwig's warehouse, a wide gable with a hoist */
  2:c=>body(8,154,62,"#a4754f",1)+roof("M2 64L85 12L168 64Z","#7a5a45")+W(SNOW,"M2 64L85 12L168 64L160 64L85 19L10 64Z")+W(dusk("var(--wa-cream)",60),"M77 32H93V50H77Z")+D("M85 32V50M77 41H93",.8)+D("M85 26V20H100V30",1.600)+grid(c,8,154,70,6,16,20,6,[14,15])+doorway(66,132,36,"#54402f",D(`M84 132V${Y}`,1)),
  /* Stave 3: two small houses leaning together in Camden Town, both chimneys smoking */
  3:c=>body(6,80,58,"#b08a6a",1)+body(86,78,46,"#93a08b")+roof("M2 60L46 30L90 60Z")+W(SNOW,"M2 60L46 30L90 60L82 60L46 36L10 60Z")+roof("M82 48L125 18L168 48Z")+W(SNOW,"M82 48L125 18L168 48L160 48L125 24L90 48Z")+pot(14,26)+pot(146,12)+grid(c.slice(0,9),6,80,66,3,16,19,6,[])+grid(c.slice(9),86,78,54,3,16,19,6,[10])+doorway(34,144,18,"#4f7a5c",ring(43,151))+doorway(116,144,18,"#7d4a55",ring(125,151)),
  /* Stave 4: a house nobody has mended, beside the church */
  4:c=>W(dusk("#7f8a8c",55),"M128 178V70L144 10L160 70V178Z")+D("M144 10V2M140 5H148",1.300)+W("#1b262e","M139 84a5 7 0 0 1 10 0v14h-10z")+W(SNOW,"M144 10L128 70L132 68L144 24L156 68L160 70Z")+body(12,112,52,"#7c7468")+roof("M6 54L20 24L112 30L130 54Z","#56504a")+W(SNOW,"M20 24L112 30L108 34L22 28Z")+D("M44 30l6 9-5 5M88 33l-4 10 6 6",1.100)+grid(c,12,112,60,4,16,19,5.6,[12,13])+doorway(30,140,20,"#3d3a36",D("M32 146L48 160M48 146L32 160",.9))+D("M96 178v-9M101 178v-12M106 178v-9M93 171h16",1.200,"#9aa5a8"),
  /* Stave 5: Fred's house, a wreath on the door */
  5:c=>body(22,128,48,"#b3564f",1)+W(dusk("var(--wa-cream)",72),"M16 40H156V49H16Z")+snowCap(16,156,40,3,9)+pot(32,20)+pot(126,20)+grid(c,22,128,58,4,18,23,8,[9,10])+doorway(75,136,23,"#365643",ring(86.5,147))+W(dusk("var(--wa-cream)",72),"M66 133L86.500 120L107 133Z")+D("M22 54q16 12 32 0t32 0 32 0 32 0",2.400,"#4f7a5c")
 };
 ART.street={p:c=>svg(56,ground(56)+`<g class="stw stw-${c[0]?c[0].s:0}${c[0]&&c[0].m===false?" out":c[0]&&c[0].m?" in":""}">${c[0]&&c[0].s?`<circle class="stw-g" cx="28" cy="74" r="26"/>`:""}${W("#2b353b","M25.500 178V92H30.500V178Z")+W("#2b353b","M20 178Q28 168 36 178Z")+D("M20 100H36",2.200,"#2b353b")}<path class="stw-p" d="M19 60H37L33 88H23Z"/>${W("#2b353b","M17 60L28 48L39 60Z")+W(SNOW,"M20 57L28 48L36 57Q28 53 20 57Z")+D("M28 60V88",.8)}</g>`)};
 for(const n in H)ART.street[n]=c=>svg(170,ground(170)+H[n](c)+W("#f4f8f9",`M-2 ${Y+4}Q40 ${Y-3} 84 ${Y+3}T172 ${Y+1}V192H-2Z`));
})();
