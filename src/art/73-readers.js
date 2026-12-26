/* WHAT READERS HAVE SAID: five readers of the book at one long table (760 by 236). ART.readers(which, done): the one who is speaking (0 to 4) sits
   up in the lamplight, and a candle burns before each reader the pupil has answered. Drawn from what they were known for, not from any one picture. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit.shelf)return;
 const {NS,f,G,W,D,P,E,C,limb,face,hand,SKIN,SNOW,INK,LIT,snowCap,wall,stripes,shelf,glow}=ART.kit;
 const coat=(c,w,o)=>W(c,`M${-w} 62C${-w-1} 34 ${-w+4} 20 -9 15H9C${w-4} 20 ${w+1} 34 ${w} 62Z`)+(o||"");
 const shirt=W("#fffaf0","M-8 15L0 34L8 15Z");
 const paper=(x,y,r)=>G(`translate(${x} ${y}) rotate(${r})`,W("#fbf6e6","M-17 -11L0 -8L17 -11V12L0 15L-17 12Z")+D("M0 -8V15M-14 -5.500L-3 -3.500M-14 -1.500L-3 .5M-14 2.500L-3 4.500M3 -3.500L14 -5.500M3 .5L14 -1.500M3 4.500L14 2.500",.7,"#8a7f6a"));
 const M=[
  /* Thackeray: a big man with a shock of curls, small round spectacles, a high collar */
  ()=>W("#4a3a2c","M-21 -4C-29 -20 -16 -37 -2 -34C14 -39 28 -22 21 -4C22 6 17 10 15 6H-15C-18 10 -22 6 -21 -4Z")+coat("#3f5563",30,shirt)+W("#23282c","M-9 15Q0 21 9 15L8 23Q0 27 -8 23Z")+face(0,0,18,{look:1})+W("#4a3a2c","M-18 -5C-16 -20 -6 -22 0 -17C8 -23 17 -17 18 -5C12 -10 8 -13 2 -13C-6 -12 -12 -11 -18 -5Z")
   +`<g style="fill:none;stroke:${INK};stroke-width:1.300"><circle cx="-5.5" cy="-1.600" r="5"/><circle cx="7.500" cy="-1.600" r="5"/><path d="M-.5 -2h3M-10.500 -2L-17 -4M12.500 -2L17.500 -4"/></g>`+D("M-9.500 -9Q-6 -11.500 -2.500 -9.500M11.500 -9Q8 -11.500 4.500 -9.500",1.900,"#4a3a2c"),
  /* the reviewer who did not sign: a tall hat, two eyes and a newspaper */
  ()=>coat("#5b4a3a",28,shirt)+face(0,0,17,{})+W("#6b5138","M-17 2C-20 -4 -18 -10 -15 -12L-13 2ZM17 2C20 -4 18 -10 15 -12L13 2Z")+W("#23282c","M-15 -11L-13.500 -42H13.500L15 -11Z")+W("#7a2b30","M-14.700 -17L-14.400 -22H14.400L14.700 -17Z")+W("#23282c","M-23 -10Q0 -17 23 -10Q0 -5 -23 -10Z")
   +W("#fbf6e6","M-31 5L0 9L31 5V52L0 56L-31 52Z")+D("M0 9V56M-27 21L-4 24M-27 27L-4 30M-27 33L-4 36M-27 39L-4 42M-27 45L-4 48M4 24L27 21M4 30L27 27M4 36L27 33M4 42L27 39M4 48L27 45",.8,"#8a7f6a")+W("#3d3a35","M-26 10.500L-5 13.500V18.500L-26 15.500ZM5 13.500L26 10.500V15.500L5 18.500Z")+hand(-31,31)+hand(31,31),
  /* Ruskin: sandy hair brushed across, side-whiskers, the blue neckcloth he always wore */
  ()=>coat("#6b5a44",27,shirt)+W("#4c86b8","M-11 15Q0 22 11 15L10 25Q4 24 3 26L7 44L0 48L-7 44L-3 26Q-4 24 -10 25Z")+D("M0 26V46",.8)+face(0,0,17,{look:-1,sad:1})+W("#b98a4e","M-17 -2C-20 -18 -8 -26 4 -23C15 -22 20 -12 17 -1C15 -8 12 -12 6 -14C-2 -9 -10 -9 -14 -10Z")+W("#b98a4e","M-17 -4C-23 8 -19 19 -8 19C-11 12 -12 5 -13 -2ZM17 -4C23 8 19 19 8 19C11 12 12 5 13 -2Z")+D("M-10.500 -7Q-7 -10.500 -3.500 -8M10.500 -7Q7 -10.500 3.500 -8",2,"#8f6534"),
  /* Chesterton: enormous, a cloak, pince-nez on a ribbon, a moustache, hair going everywhere */
  ()=>W("#2f3b3a","M-43 64C-44 34 -30 20 -10 14H10C30 20 44 34 43 64Z")+W("#7d4a55","M-15 18L0 26L15 18L18 64H-18Z")+D("M0 27V62",.8)+C("",0,38,1.500)+W("#dfb965","M-11 17Q0 24 11 17L9 21Q0 27 -9 21Z")+W("#8a6a44","M-21 2C-31 -12 -20 -32 -4 -29C6 -38 28 -26 22 -8C25 -2 23 4 20 4Z")+face(0,0,20,{})+W("#8a6a44","M-19 -7C-16 -22 -2 -24 6 -20C14 -21 19 -14 19 -6C12 -13 2 -12 -4 -14C-8 -10 -14 -8 -19 -7Z")
   +`<g style="fill:none;stroke:${INK};stroke-width:1.200"><ellipse cx="-6.800" cy="-2" rx="4.600" ry="4"/><ellipse cx="6.800" cy="-2" rx="4.600" ry="4"/><path d="M-2.200 -3q2.200 -2 4.400 0M11.400 -2Q24 6 17 30"/></g>`+W("#8a6a44","M0 6C-5 3 -13 6 -15 12C-8 13 -3 12 0 9C3 12 8 13 15 12C13 6 5 3 0 6Z"),
  /* Wilson: a round face, hair going back, a brown suit and tie, 1940 */
  ()=>coat("#7a5c40",28)+W("#fffaf0","M-9 15L0 38L9 15Z")+W("#7a2b30","M-3.500 19H3.500L2.500 23L5 40L0 45L-5 40L-2.500 23Z")+W("#6b5138","M-9 15L-16 26L-3 44L-1 37ZM9 15L16 26L3 44L1 37Z")+face(0,0,18,{look:1})+W("#6f4a33","M-18 -3C-21 -16 -12 -23 -1 -23C12 -24 21 -15 18 -3C17 -10 15 -14 11 -16C3 -19 -7 -19 -13 -14C-16 -11 -17 -8 -18 -3Z")+D("M-9 -8.500q3.500 -2.500 6 -.5M3 -9q3.500 -2 6 .5",1.200)
 ];
 const X=[84,232,380,532,684],yr=["1844","1844","1870","1900s","1940"];
 const lamp=x=>D(`M${x} 0V24`,1.400)+W("#3f6b4e",`M${x-20} 38L${x-9} 24H${x+9}L${x+20} 38Z`)+W(LIT,`M${x-18} 38H${x+18}Q${x} 46 ${x-18} 38Z`);
 ART.readers=(on,done)=>{done=done||[];
  const back=`<rect width="760" height="236" style="fill:#74503f"/>`+D(Array.from({length:19},(_,i)=>`M${i*42+2} 0V150`).join(""),.8,"#5d3d30")+W("#5b3b2a","M0 146H760V152H0Z")
   +[[14,"a"],[162,"b"],[462,"c"],[614,"d"]].map(([x],i)=>shelf(x,58,132,15)+shelf(x,92,132,13)).join("")
   +G("translate(330 14)",W("#e9dec4","M-4 -4H104V88H-4Z")+`<rect width="100" height="84" style="fill:#2c3f52"/>`+W(SNOW,"M0 66Q30 58 60 64T100 62V84H0Z")+[[14,14],[36,30],[70,18],[86,40],[22,48],[58,46]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.700" style="fill:#fff"/>`).join("")+D("M50 0V84M0 42H100",3.400,"#e9dec4")+D("M50 0V84M0 42H100",.7));
  const people=X.map((x,i)=>`<g class="cr-p${i===on?" on":""}" style="--i:${i}">${i===on?[[92,.12],[78,.13],[62,.15]].map(([r,o])=>`<circle cx="${x}" cy="94" r="${r}" style="fill:${LIT};opacity:${o}"/>`).join(""):""}<g transform="translate(${x} ${i===on?84:96}) scale(${i===on?1.420:1.280})">${M[i]()}</g></g>`).join("");
  const table=W("#8a5a34","M-4 166H764V182H-4Z")+W("#6d4425","M-4 182H764V240H-4Z")+D("M0 171H760",.8,"#b07b4c")+D("M0 196H760",.8,"#54331b");
  const things=X.map((x,i)=>{const lit=done.includes(i);return W("#dfb965",`M${x-24} 190H${x+24}V210H${x-24}Z`)+`<text x="${x}" y="205" text-anchor="middle" style="font:600 14px var(--f-poster);fill:#3a2417">${yr[i]}</text>`
   +(i===1?"":paper(x-(i===3?2:4),165,i%2?-3:3))+G(`translate(${x+44} 166)`,W("#b8892f","M-9 0H9Q8 4 0 4T-9 0Z")+W("#fffaf0","M-3.500 0V-17H3.500V0Z")+(lit?`<circle class="an-gl" cx="0" cy="-24" r="17" style="fill:${LIT};opacity:.5"/><path class="an-fl" d="M0 -17C-5 -21 -2 -27 0 -31C2 -27 5 -21 0 -17Z" style="fill:#f2a93b;stroke:${INK};stroke-width:.8"/>`:D("M0 -17V-20",1)))}).join("");
  return `<svg ${NS} viewBox="0 0 760 236" class="st st-plate st-title cr-table" aria-hidden="true" focusable="false">${back}${lamp(156)}${lamp(604)}${people}${table}${things}</svg>`};
 ART.reader=i=>M[i]?`<svg ${NS} viewBox="-46 -46 92 100" class="st st-plate st-title" aria-hidden="true" focusable="false">${M[i]()}</svg>`:"";
})();
