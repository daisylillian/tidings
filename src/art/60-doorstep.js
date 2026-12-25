/* THE DOORSTEP: what each stave leaves at the door on the title page (features/return.js). ART.doorstep[n] is laid over ART.cover.home, in the same 300 by 420 box, once n staves
   are marked as read: a chain, the light from under the cap, a feast, a shadow, and Christmas morning. The hero keeps the engraving underneath as it was drawn. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {W,D,C,E,G,at,f,S,sprig,glow,fig,rnd,INK}=ART.kit,SN="#fbf9f2",bs="var(--wa-brass)";
 const box=b=>`<svg viewBox="0 0 300 420" class="st st-plate ds" aria-hidden="true" focusable="false">${b}</svg>`;
 const id="ds-lit",halo=(x,y,r,o)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:url(#${id});opacity:${o}"/>`;
 const defs=`<defs><radialGradient id="${id}"><stop offset="0" stop-color="#ffe9a3"/><stop offset=".45" stop-color="#ffe08a" stop-opacity=".55"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>`;
 /* a wreath, hung where the knocker is, so that the ring shows through it */
 const wreath=(x,y,r,big)=>[...Array(18)].map((_,i)=>{const a=i/18*Math.PI*2;return `<g transform="translate(${f(x+r*Math.cos(a))} ${f(y+r*Math.sin(a))}) rotate(${f(a*180/Math.PI+(i%2?60:120))})"><path d="M0 -7Q4 -4 3 0Q4 4 0 7Q-4 4 -3 0Q-4 -4 0 -7Z" style="fill:${i%3?"#3f6b52":"#55825f"};stroke:${INK};stroke-width:.7"/></g>`}).join("")
  +[0,1,2,3,4,5].map(i=>{const a=i/6*Math.PI*2+.3;return `<circle cx="${f(x+r*Math.cos(a))}" cy="${f(y+r*Math.sin(a))}" r="2" style="fill:#b3262d;stroke:${INK};stroke-width:.4"/>`}).join("")
  +(big?W("#b3262d",`M${x} ${y+r}L${x-13} ${y+r-6}Q${x-16} ${y+r+2} ${x-13} ${y+r+7}ZM${x} ${y+r}L${x+13} ${y+r-6}Q${x+16} ${y+r+2} ${x+13} ${y+r+7}ZM${x-1} ${y+r+2}L${x-8} ${y+r+19}L${x-3} ${y+r+17}L${x+1} ${y+r+4}ZM${x+1} ${y+r+2}L${x+8} ${y+r+19}L${x+3} ${y+r+17}L${x-1} ${y+r+4}Z`):"");
 /* a chain laid along a path, link by link */
 const chain=pts=>pts.map(([x,y,r],i)=>`<g transform="translate(${x} ${y}) rotate(${r})">${i%2?`<path d="M-6 0H6" style="stroke:${INK};stroke-width:4.4;stroke-linecap:round"/><path d="M-6 0H6" style="stroke:#8d948f;stroke-width:2.4;stroke-linecap:round"/>`:`<ellipse rx="8.600" ry="4.400" style="fill:none;stroke:${INK};stroke-width:3.4"/><ellipse rx="8.600" ry="4.400" style="fill:none;stroke:#8d948f;stroke-width:1.7"/>`}</g>`).join("");
 const steps=(list)=>list.map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="5" transform="rotate(${r} ${x} ${y})" style="fill:#b9c3c4;opacity:.9"/>`).join("");
 const garland=()=>{let o="";for(let i=0;i<=26;i++){const x=48+i*7.850,y=100+Math.sin((i%9)/9*Math.PI)*9;o+=`<g transform="translate(${f(x)} ${f(y)}) rotate(${i%2?70:110})"><path d="M0 -6Q3.600 -3 3 0Q3.600 3 0 6Q-3.600 3 -3 0Q-3.600 -3 0 -6Z" style="fill:${i%2?"#3f6b52":"#55825f"};stroke:${INK};stroke-width:.6"/></g>`+(i%3===1?`<circle cx="${f(x)}" cy="${f(y+3)}" r="1.900" style="fill:#b3262d"/>`:"")}return o};
 ART.doorstep={
  /* 1: Marley has been. His chain lies down the steps, with a padlock, a key and a cash-box, and the cold comes off it */
  1:box(chain([[172,316,80],[173,327,95],[170,338,110],[164,347,140],[153,352,170],[141,353,185],[129,356,160],[120,363,120],[117,373,95],[121,382,40],[132,387,12],[144,390,8],[156,393,14],[168,397,20],[180,401,14],[192,404,6],[204,405,-4]])
   +W("#6f7a74","M206 397H228V413H206Z")+D("M206 402H228",.8)+D("M211 397v-4q6 -4 12 0v4",2,"#6f7a74")+W(bs,"M214.500 403h5v5h-5Z")+W("#8d948f","M84 380H98V392H84Z")+D("M87 380v-4a4 4 0 0 1 8 0v4",2.2,INK)+`<circle cx="91" cy="385" r="1.600" style="fill:${INK}"/>`),
  /* 2: the first Spirit's light: it will not stay under the cap */
  2:box(defs+halo(150,150,104,.95)+halo(150,378,80,.95)+D("M150 372L96 330M150 372L118 306M150 372L150 298M150 372L182 306M150 372L204 330",1.6,"#fff3c4")
   +W("#fdf3cf","M88 354H212V360H88Z")+W("#9c9a90","M150 352L172 394H128Z")+D("M150 352V394M139 373q11 4 22 0",.9)+W("#b3262d","M128 394H172V400H128Z")+C("qk",150,349,3)+sprig(228,392,.62,-20)),
  /* 3: plenty: a garland, a wreath, the lamp and fanlight blazing, and a feast on the step */
  3:box(defs+halo(150,160,92,.8)+halo(270,170,52,.9)+garland()+wreath(150,250,24,1)
   +W("#a9744a","M96 366H146L140 392H102Z")+D("M99 374H143M101 383H141M110 366l3 26M122 366v26M134 366l-3 26",.8)+D("M100 366Q121 340 142 366",2.4,"#8a5a36")+at(121,356,.6,S.pudding())+at(184,380,.68,S.turkey())+W(bs,"M222 380q10 -14 14 -24l10 6q-10 18 -20 24Z")+halo(243,350,22,1)+W("#f3b23e","M236 358q-2 -12 7 -18q8 8 3 22Z")),
  /* 4: the last Spirit: no light, no snow, and a shadow on the door with its hand held out */
  4:box(`<rect width="300" height="420" style="fill:#0d1512;opacity:.62"/>`+`<path d="M108 420C104 372 108 330 118 296C112 262 122 226 150 220C178 226 188 262 182 296C188 312 192 330 194 352C197 380 197 402 196 420Z" style="fill:#050807;opacity:.78"/><path d="M176 292C200 288 222 288 246 296L262 294L250 300L262 303L248 304L256 309L242 307C220 308 200 312 184 318Z" style="fill:#050807;opacity:.78"/>`
   +`<path d="M132 262Q150 238 168 262Q166 288 150 294Q134 288 132 262Z" style="fill:#000;opacity:.5"/>`+D("M126 330Q122 370 124 418M150 320V418M176 330Q180 370 178 418",1,"#2b3532")),
  /* 5: Christmas morning: the sun, a wreath, footprints going out, and a boy with a very large turkey */
  5:box(defs+`<path d="M14 14H286V96H14Z" style="fill:#cfe3ea;opacity:.75"/>`+halo(226,46,74,1)+`<circle cx="226" cy="46" r="17" style="fill:#f6cf62;stroke:${INK};stroke-width:.9"/>`+[...Array(12)].map((_,i)=>{const a=i/12*Math.PI*2;return D(`M${f(226+22*Math.cos(a))} ${f(46+22*Math.sin(a))}L${f(226+(i%2?29:34)*Math.cos(a))} ${f(46+(i%2?29:34)*Math.sin(a))}`,1.7,"#e2ad35")}).join("")
   +garland()+wreath(150,250,24,1)+steps([[160,398,20],[172,404,24],[186,401,30],[200,408,34],[216,406,40],[230,413,44]])
   +fig(104,392,.86,{coat:"#6d4a34",hair:["flat","#2d3a33"],mid:W("#b3262d","M-9.400 -67Q0 -61 9.400 -67L10 -61.400Q0 -55 -10 -61.400Z"),la:[-9,-18,-46,-8,-38],ra:[9,20,-44,12,-34],f:{grin:1},still:1})+at(108,352,1.02,S.turkey())+at(27,287,.52,S.robin()))};
})();
