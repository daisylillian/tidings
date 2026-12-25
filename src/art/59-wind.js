/* AGAINST THE WIND: ART.rooftops, London roofs at night with a weathercock. Everything the wind moves is in its own group (smoke, snow, the scarf, the cat's tail, the cock),
   drawn as the wind blows from the left; c45-wind.css swings the groups round when the wrapper has data-turn. A weathercock points into the wind. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {W,D,C,E,G,f,hatch,fig,glow,rnd,INK}=ART.kit,SN="#f4f1e6",bs="#d3a64a";
 const box=(c,x,y,w,h)=>W(c,`M${x} ${y}h${w}v${h}h${-w}Z`);
 /* a roof seen from the front: tiles, a cap of snow along the ridge and the gutter */
 const roof=(x,y,w,h,c)=>W(c,`M${x} ${y+h}L${x+16} ${y}H${x+w-16}L${x+w} ${y+h}Z`)+[1,2,3].map(i=>D(`M${f(x+16-16*i/4)} ${f(y+h*i/4)}H${f(x+w-16+16*i/4)}`,.7)).join("")
  +W(SN,`M${x+12} ${y+7}L${x+16} ${y-3}H${x+w-16}L${x+w-12} ${y+7}q-8 5 -16 0t-18 2t-20 -1t-16 1t-18 -1q-8 4 -${Math.max(4,f(w-116))} 0Z`);
 const win=(x,y,lit)=>(lit?glow(x+9,y+12,24,.3):"")+box(lit?"#f7d98c":"#2c3946",x,y,18,24)+D(`M${x+9} ${y}v24M${x} ${y+12}h18`,1.1)+W(SN,`M${x-3} ${y+24}h24v3h-24Z`);
 /* a stack of pots, with its smoke in a group that turns about the pot */
 const smoke=(x,y,s)=>`<g class="wd-t wd-sm" style="transform-origin:${x}px ${y}px"><g class="wd-puff">`+[[10,-9,7],[24,-15,10],[43,-20,13],[66,-22,15]].map(([a,b,r],i)=>`<circle cx="${f(x+a*s)}" cy="${f(y+b*s)}" r="${f(r*s)}" style="fill:#d8dcd6;opacity:${.62-i*.13}"/>`).join("")+`</g></g>`;
 const stack=(x,y,s)=>smoke(x+8,y-12,s)+box("#8a4f3d",x-6,y,28,38)+D(`M${x-6} ${y+12}h28M${x-6} ${y+25}h28M${x+4} ${y}v12M${x+12} ${y+12}v13`,.7)+box("#b5694c",x-2,y-12,8,12)+box("#b5694c",x+10,y-12,8,12)+W(SN,`M${x-8} ${y+3}V${y-2}H${x+24}V${y+3}q-8 3 -16 0t-16 0Z`);
 const r=rnd(11),snow=[...Array(46)].map(()=>{const x=r()*640,y=r()*250,k=.6+r()*.8;return `M${f(x)} ${f(y)}l${f(9*k)} ${f(3.4*k)}`}).join("");
 const cock=`<g class="wd-t wd-cock" style="transform-origin:320px 60px">`
  +W(bs,"M262 62H372V66H262Z")+W(bs,"M262 54L244 64L262 74Z")+W(bs,"M372 52H392L384 64L392 76H372Z")
  /* the bird faces the wind: comb, beak, breast, wing and a full tail */
  +W("#2f3a36","M288 26C288 18 294 13 301 15C308 17 309 24 310 31C318 38 330 38 340 31C340 14 354 4 372 8C364 11 361 15 361 19C368 17 374 20 377 26C370 25 365 28 363 32C368 33 371 37 371 42C364 38 358 41 354 45C346 55 335 58 326 58L325 62H315L314 57C300 54 291 44 291 32Z")
  +W("#c23b36","M290 17C287 11 291 8 294 11C295 6 300 6 301 10C304 7 308 9 306 14L302 16Z")+W("#c23b36","M290 29C286 31 286 37 290 38C293 36 293 32 292 29Z")+W(bs,"M288 22L278 26L289 29Z")+C("qp",296,22,2)
  +`<path d="M312 40C322 44 332 43 342 37C340 48 330 52 320 50C315 48 313 45 312 40Z" style="fill:#53625b;stroke:${INK};stroke-width:1.2"/>`+D("M348 28C352 20 358 14 366 11M352 33C357 28 363 24 370 24",1.1,"#8fa096")+"</g>";
 /* a chimney sweep on the next roof, with his brush; only his scarf minds which way the wind is */
 const sweep=fig(548,133,.82,{coat:"#4a4640",hair:["short","#3a2c22"],top:W("#2f3331","M-11 -7H11L9 -18H-9Z")+W("#2f3331","M-15 -5H15V-8H-15Z"),mid:D("M19 -34L25 -106",2.4,"#9a6b3c")+W("#26241f","M12 -108L17 -122L25 -112L31 -124L35 -110L42 -114L36 -102H16Z"),ra:[9,20,-52,21,-60],f:{grin:1},still:1})
  +W("#bb4540","M540 79Q548 84 556 79L557 85Q548 90 539 85Z")+`<g class="wd-t" style="transform-origin:548px 84px"><g class="wd-flap" style="transform-origin:553px 84px">`+W("#bb4540","M553 80C566 74 574 84 590 77L592 85C577 93 567 82 554 89Z")+"</g></g>";
 const cat=`<g class="wd-t" style="transform-origin:210px 100px">`+D("M216 116C230 118 228 104 238 104",5,INK)+D("M216 116C230 118 228 104 238 104",3.4,"#2d2a26")+"</g>"+W("#2d2a26","M200 118C198 104 203 98 210 98S222 104 220 118Z")+W("#2d2a26","M202 97L201 85L206 89H214L219 85L218 97Q210 103 202 97Z")+C("qk",206.500,94,1.3)+C("qk",213.500,94,1.3)+`<circle cx="206.500" cy="94" r="1.300" style="fill:#f4d58a"/><circle cx="213.500" cy="94" r="1.300" style="fill:#f4d58a"/>`;
 ART.rooftops=`<svg viewBox="0 0 640 250" class="st st-plate wd-svg" aria-hidden="true" focusable="false"><rect width="640" height="250" style="fill:#34495a"/><rect width="640" height="120" style="fill:#24384a;opacity:.55"/>`
  +glow(92,44,40,.35)+`<circle cx="92" cy="44" r="19" style="fill:#f6ecc9"/>`
  /* the City behind: a dome, spires and chimneys, without outlines */
  +`<path style="fill:#22333f" d="M0 250V150H36V134H62V150H100V126L112 92L124 126V150H168V140H196V128H232V146H272V150H372V140H398V126C398 104 410 94 424 90V80H430V90C446 94 456 104 456 126V140H486V150H602V130L610 104L618 130V148H640V250Z"/>`
  +stack(52,120,.9)+stack(430,132,.8)
  +box("#5b4a42",0,176,170,74)+roof(-10,146,184,36,"#4d5a63")+win(34,196,1)+win(74,196,0)+win(114,196,1)
  +stack(140,96,1)+box("#6d5647",150,152,130,98)+roof(142,118,146,38,"#58453e")+win(172,172,1)+win(232,172,1)+cat
  +box("#7a5b48",372,164,120,86)+roof(364,134,136,34,"#4d5a63")+win(396,186,0)+win(444,186,1)
  +box("#5d4b43",486,166,170,84)+roof(478,130,180,40,"#58453e")+win(516,188,1)+win(572,188,1)+stack(604,104,.9)+sweep
  /* the cupola, and the vane on top */
  +box("#8d8a7c",286,176,68,74)+W("#a5a293","M296 176V146H344V176Z")+[304,316,328].map(x=>W("#2c3946",`M${x} 176V158q4 -8 8 0V176Z`)).join("")+W("#5f7f78","M290 146C290 122 306 112 320 108C334 112 350 122 350 146Z")+hatch("M330 113C342 119 350 130 350 146H338C338 132 335 121 330 113Z",.4)+W(SN,"M292 138C296 122 308 113 320 109C332 113 344 122 348 138Q338 128 330 132T312 129T292 138Z")+W(SN,"M282 180V174H358V180q-10 5 -19 0t-19 0t-19 0t-19 0Z")+D("M320 108V64",4,INK)+D("M320 108V64",2.2,bs)+C("qg",320,100,5)
  +D("M298 86H342",3.4,INK)+D("M298 86H342",1.8,bs)+`<text class="wd-l" x="291" y="91" text-anchor="middle">W</text><text class="wd-l" x="349" y="91" text-anchor="middle">E</text>`+cock
  +`<g class="wd-t wd-snow" style="transform-origin:320px 125px"><path class="wd-fl" d="${snow}" style="fill:none;stroke:#fbfaf4;stroke-width:2;stroke-linecap:round;opacity:.85"/><path class="wd-fl b" d="${snow}" transform="translate(-640 0)" style="fill:none;stroke:#fbfaf4;stroke-width:2;stroke-linecap:round;opacity:.85"/></g></svg>`;
})();
