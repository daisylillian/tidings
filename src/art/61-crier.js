/* THE CRIER: ART.crier, a man with a handbell and a scroll, who reads any page aloud (features/crier.js). Same theatre as the slides (48-lantern.js).
   His bell arm is a group of its own (.bm-arm), so that c47-crier.css can ring it. ART.crierbell is the bell alone, for the button at the head of a page. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.kit.fig)return;
 const {W,D,C,G,fig,INK}=ART.kit,HAIR="#6b4a34",BLUE="#38506b",GOLD="#d9a83c",RED="#a8323a";
 const bell=W(GOLD,"M-3 0C-4 6 -8 10 -10 15H10C8 10 4 6 3 0Z")+W("#7a4a26","M-2 -12H2V1H-2Z")+D("M-8.500 12.500H8.500",.7)+`<circle cx="0" cy="17.400" r="2.400" style="fill:#8d6a22;stroke:${INK};stroke-width:.7"/>`;
 const hat=W("#2f3a47","M-15 -6C-12 -10 -9 -11 -8 -17Q0 -21 8 -17C9 -11 12 -10 15 -6Q0 -1 -15 -6Z")+D("M-14 -6.400Q0 -2.400 14 -6.400",1.4,GOLD)+W(RED,"M7 -14l5 -7l1 8z");
 const mouth=`<ellipse class="bm-mouth" cx="0" cy="8" rx="2.600" ry="2.200" style="fill:#6b2320;stroke:${INK};stroke-width:.7"/>`;
 const cape=W(BLUE,"M-8 -66Q0 -61 8 -66L15 -52Q0 -44 -15 -52Z")+D("M-14.400 -53Q0 -45.500 14.400 -53",1.2,GOLD);
 const scroll=G("translate(-15 -46) rotate(-8)",W("#fbf4df","M-9 -8H9V12Q0 15 -9 12Z")+W("#e8dcb8","M-10.500 -11H10.500V-7H-10.500Z")+D("M-6 -3H6M-6 1H6M-6 5H3",.8));
 const arm=`<g class="bm-arm">${D("M10 -60L23 -66L21 -84",7.400,INK)+D("M10 -60L23 -66L21 -84",5.800,BLUE)+C("qr",21,-87,.01)}<circle cx="21" cy="-87" r="3.200" style="fill:#f0c9a4;stroke:${INK};stroke-width:.7"/><g class="bm-bell" transform="translate(21 -90) rotate(168)">${bell}</g></g>`;
 ART.crier=`<svg viewBox="-34 -116 74 118" class="st bm-man" aria-hidden="true" focusable="false">${fig(0,0,1,{coat:BLUE,hair:["short",HAIR],legs:"#efe6d0",over:D("M3 -50v.1M3 -43v.1M3 -36v.1",2,GOLD),still:1,f:{},la:[-9,-19,-50,-14,-40],ra:0,mid:cape+scroll,top:hat+mouth})}${arm}</svg>`;
 ART.crierbell=`<svg viewBox="-13 -14 26 36" class="bm-i" aria-hidden="true" focusable="false">${bell}</svg>`;
})();
