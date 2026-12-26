/* THE TWELVE STROKES: the ancient tower of a church, and the gruff old bell that peeps slily down at Scrooge out of a Gothic window in the wall (Stave 1).
   ART.belltower(lit, {mood, a, b}): lit is how many of the twelve lamps round the clock are burning; mood is ask, right, wrong or end; the hand turns from hour a to hour b. 360 by 440;
   on a phone only the top 300 shows (c73-strokes.css). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {NS,f,G,W,D,INK,SNOW,LIT,SKIN}=ART.kit;
 const S1="#7b8088",S2="#666c76",S3="#8d929a",BR="#b98b3a",BD="#8a6426";
 const eye=(x,y,m)=>m==="wrong"?D(`M${x-6} ${y+2}Q${x} ${y-4} ${x+6} ${y+2}`,2.2):`<ellipse cx="${x}" cy="${y}" rx="6.500" ry="${m==="end"||m==="right"?7:5}" style="fill:#fffaf0;stroke:${INK};stroke-width:1.300"/><circle cx="${x+(m==="ask"?3:0)}" cy="${y+(m==="ask"?2:0)}" r="2.700" style="fill:${INK}"/>`;
 const bell=m=>`<g class="bl-b"><g>${D("M180 38V52",5,"#4b3a22")}${W("#4b3a22","M150 38H210V46H150Z")}
  <circle class="bl-cl" cx="180" cy="125" r="7" style="fill:#4b3a22;stroke:${INK};stroke-width:1.400"/>
  ${W(BR,"M180 50C200 50 206 64 208 84C210 102 216 110 224 118H136C144 110 150 102 152 84C154 64 160 50 180 50Z")}${W(BD,"M132 116H228V124H132Z")}${D("M154 78Q180 84 206 78",1.400,BD)}
  <path d="M164 60Q160 74 160 92" style="stroke:#e6c67d;stroke-width:3;fill:none;stroke-linecap:round"/>
  ${eye(170,90,m)}${eye(192,90,m)}${m==="ask"?D("M162 82Q169 79 177 84M185 84Q193 79 200 82",2):m==="wrong"?D("M162 84L176 80M186 80L200 84",2):D("M162 80Q170 75 177 80M185 80Q193 75 200 80",2)}
  ${m==="wrong"?D("M173 109Q181 103 190 109",2.2):m==="ask"?D("M171 105Q183 111 193 102",2.2):`<path d="M170 101Q181 116 193 101Z" style="fill:#5a2418;stroke:${INK};stroke-width:1.500"/>`}</g></g>`;
 ART.belltower=(lit,o)=>{o=o||{};const m=o.mood||"ask",cx=180,cy=214,R=66;
  const lamps=Array.from({length:12},(_,i)=>{const t=(i+1)*Math.PI/6,x=cx+Math.sin(t)*R*.96,y=cy-Math.cos(t)*R*.96,on=i<lit;return `<g class="bl-l${on?" on":""}${on&&i===lit-1&&m!=="ask"?" new":""}">${on?`<circle class="bl-g" cx="${f(x)}" cy="${f(y)}" r="15" style="fill:${LIT}"/>`:""}<circle cx="${f(x)}" cy="${f(y)}" r="6" style="fill:${on?"#ffe08a":"#3b444e"};stroke:${INK};stroke-width:1.400"/></g>`}).join("");
  const nums=["XII","III","VI","IX"].map((n,i)=>{const t=i*Math.PI/2;return `<text x="${f(cx+Math.sin(t)*42)}" y="${f(cy-Math.cos(t)*42+5)}" text-anchor="middle" style="font:700 14px var(--f-poster);fill:${INK}">${n}</text>`}).join("");
  const stones=[[112,166],[232,160],[106,282],[238,290],[118,330],[222,346],[150,306],[196,318],[100,388],[244,398]].map(([x,y])=>D(`M${x} ${y}h18v9h-18z`,1,"#4f5560")).join("");
  const roof=(x,y,w,h,c)=>W(c,`M${x} 444V${y+h}L${x+w/2} ${y}L${x+w} ${y+h}V444Z`)+W(SNOW,`M${x-6} ${y+h+4}L${x+w/2} ${y-5}L${x+w+6} ${y+h+4}L${x+w-3} ${y+h+8}L${x+w/2} ${y+7}L${x+3} ${y+h+8}Z`);
  const scr=m==="end"||m==="right"?`<path d="M291 401Q296 407 302 401" style="stroke:${INK};stroke-width:1.600;fill:none"/>`:`<path d="M292 404Q297 400 301 404" style="stroke:${INK};stroke-width:1.600;fill:none"/>`;
  return `<svg ${NS} viewBox="0 0 360 440" preserveAspectRatio="xMidYMin slice" class="st st-plate st-title bl" data-m="${m}" role="img" aria-label="${esc(`A church tower at night. The bell peeps out of its window, and ${lit} of the twelve lamps round the clock ${lit===1?"is":"are"} lit.`)}">
   <defs><linearGradient id="bl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a3d"/><stop offset="1" stop-color="#5b6b7b"/></linearGradient></defs><rect width="360" height="440" fill="url(#bl-sky)"/>
   ${[[30,40],[70,96],[316,60],[338,128],[22,170],[298,24],[60,22],[330,206]].map(([x,y],i)=>`<circle class="bl-s" cx="${x}" cy="${y}" r="${i%3?1.4:2}" style="fill:#f2e8cf"/>`).join("")}
   ${roof(-20,322,92,46,"#4c5561")}
   ${W(S2,"M84 150H276V444H84Z")}${W(S1,"M96 26H264V444H96Z")}${W(S3,"M88 142H272V152H88Z")}${W(S3,"M88 20H272V32H88Z")}
   ${[88,134,180,226].map(x=>W(S1,`M${x} 20V6H${x+34}V20Z`)+W(SNOW,`M${x-2} 7Q${x+17} -3 ${x+36} 7V10H${x-2}Z`)).join("")}${stones}
   ${W("#14202c","M124 140V84C124 52 150 36 180 30C210 36 236 52 236 84V140Z")}<path d="M124 140V84C124 52 150 36 180 30C210 36 236 52 236 84V140" style="fill:none;stroke:${S3};stroke-width:5"/>${m!=="ask"&&m!=="wrong"?`<g class="bl-r">${[1,2,3].map(i=>`<circle cx="180" cy="90" r="${50+i*22}" style="fill:none;stroke:#f6e6b0;stroke-width:2"/>`).join("")}</g>`:""}${bell(m)}${W(SNOW,"M116 138Q180 128 244 138V146H116Z")}
   <circle cx="${cx}" cy="${cy}" r="${R+9}" style="fill:${S2};stroke:${INK};stroke-width:2"/><circle cx="${cx}" cy="${cy}" r="54" style="fill:#f3ead2;stroke:${INK};stroke-width:1.600"/>${nums}${lamps}
   <g style="transform:translate(${cx}px,${cy}px)">${D("M0 0V-33",2.600)}<g class="bl-h" style="--a:${(o.a||0)*30}deg;--b:${(o.b||0)*30}deg">${W("#7d2029","M-3.500 5L-5 -16L0 -25L5 -16L3.500 5Z")}</g><circle r="4.500" style="fill:${BR};stroke:${INK};stroke-width:1.300"/></g>
   ${W("#1f2a35","M170 356V334Q180 322 190 334V356Z")}
   ${roof(250,336,128,44,"#6a5147")}<g>${W(m==="end"?"#f6d98a":"#a9905a","M274 384H322V424H274Z")}
    <g class="bl-sc">${W("#e8e2d2","M282 424C282 412 288 409 297 409S312 412 312 424Z")}<circle cx="297" cy="399" r="10" style="fill:${SKIN||"#f0cfa8"};stroke:${INK};stroke-width:1.400"/><circle cx="293.500" cy="398" r="1.400" style="fill:${INK}"/><circle cx="300.500" cy="398" r="1.400" style="fill:${INK}"/>${scr}${W("#efe9da","M286 395Q288 385 297 385Q307 386 308 395Q297 390 286 395Z")}${W("#efe9da","M304 387Q316 388 318 398L314 399Q310 393 302 391Z")}<circle cx="316" cy="401" r="3" style="fill:#fff;stroke:${INK};stroke-width:1"/></g>
    ${D("M274 384H322V424H274ZM298 384V390M274 424H322",2.4)}${W(SNOW,"M268 422H328V429H268Z")}</g>
   ${W(SNOW,"M-4 430Q90 420 180 430T364 428V444H-4Z")}
   <g class="bl-f"><path d="M-60 300Q0 282 70 298T210 296T360 300T440 296V322Q340 334 220 320T-60 326Z" style="fill:#cfd6da;opacity:${m==="end"?.08:.3}"/></g></svg>`};
})();
