/* EXAM ROOM PICTURES
   · ART.examclock  a candle clock: one hour and forty-five minutes of candle, marked off for the two halves of Paper 1
   · ART.coins(n)   n marks as a short pile of coins, in rows of six */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {C,E,R,D,W,hatch}=ART.kit,INK=ART.kit.INK;
 const T=(x,y,t,s,a)=>`<text x="${x}" y="${y}" style="font:${s||"500 13px"} var(--f-body);fill:${INK};text-anchor:${a||"start"}">${t}</text>`;
 /* 2.2 units a minute: 105 minutes of wax from y 48 to y 279 */
 const Y=m=>48+m*2.2,BX=62,BW=44;
 const band=(a,b,c)=>`<rect x="${BX}" y="${Y(a)}" width="${BW}" height="${(b-a)*2.2}" style="fill:${c}"/>`;
 const tick=(m,l)=>D(`M${BX-7} ${Y(m)}H${BX}`,1.1)+(l?T(BX-11,Y(m)+4.4,l,"400 12px","end"):"");
 ART.examclock=`<svg class="st xclock" viewBox="0 0 300 320" role="img" aria-label="A candle marked in minutes: 50 for Shakespeare, then 7 to plan, 40 to write and 3 to check on A Christmas Carol, with 5 to spare">`
  +`<g class="flick"><path d="M84 6C93 18 97 26 94 35C92 42 76 42 74 35C71 26 78 18 84 6Z" style="fill:#f0b545;stroke:${INK};stroke-width:1.2"/><path d="M84 20C88 27 89 31 87 35C86 38 82 38 81 35C79 31 80 27 84 20Z" style="fill:#fbf1c8"/></g>`+D("M84 47V36",1.6)
  +band(0,50,"#f3edda")+band(50,57,"#d9b45a")+band(57,97,"var(--wa-red)")+band(97,100,"#d9b45a")+band(100,105,"#f3edda")
  +`<rect x="${BX}" y="48" width="${BW}" height="231" style="fill:none;stroke:${INK};stroke-width:1.5"/>`+hatch(`M${BX+BW-11} 48H${BX+BW}V279H${BX+BW-11}Z`,.5)
  +W("#fbf6e6","M60 50C62 43 106 43 108 50C108 60 103 58 103 66C103 72 98 72 98 65C98 58 92 60 92 55C90 52 72 53 70 57C70 68 63 68 63 60Z")
  +[50,57,97,100].map(m=>D(`M${BX} ${Y(m)}H${BX+BW}`,1.1)).join("")
  +tick(0,"0")+tick(25)+tick(50,"50")+tick(75)+tick(100,"100")
  +W("var(--wa-brass,#d9b45a)","M34 288Q36 279 54 279H114Q132 279 134 288Q130 300 84 300Q38 300 34 288Z")+D("M44 289Q84 296 124 289",.9)+D("M134 287C146 281 150 292 141 296C136 298 131 296 130 293",3)
  +D("M112 50H120V156H112",1)+T(128,100,"Shakespeare","500 15px")+T(128,118,"about 50 minutes","400 12.5px")
  +D("M112 160H120V266H112",1)+T(128,170,"A Christmas Carol","500 15px")+T(128,188,"7 to read and plan","400 12.5px")+T(128,218,"40 to write","400 12.5px")+T(128,257,"3 to check","400 12.5px")+T(134,277,"5 to spare","400 12.5px")
  +"</svg>";
 ART.coins=n=>`<svg class="st coins" viewBox="0 0 ${6*15+2} ${Math.ceil(n/6)*15+2}" aria-hidden="true" focusable="false">${Array.from({length:n},(_,i)=>{const x=8.5+(i%6)*15,y=8.5+Math.floor(i/6)*15;return `<circle cx="${x}" cy="${y}" r="6.4" style="fill:#e0b850;stroke:${INK};stroke-width:1.1"/><path d="M${x-3.4} ${y-1.6}A3.8 3.8 0 0 1 ${x+2} ${y-3.4}" style="fill:none;stroke:#fbf1c8;stroke-width:1.3"/>`}).join("")}</svg>`;
})();
