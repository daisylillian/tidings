/* THE WREATH OF THEMES (Themes): a ring of holly with room for eight ornaments, a berry for each pair of themes looked at, and a red ribbon
   between the two that are joined. ART.themeRing({seen, a, b, still}): seen is a list of 28, a and b are places on the ring (0 to 7). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS,leaf,G}=ART.kit,f=n=>+n.toFixed(1),R=158,C=210;
 const on=(deg,r)=>{const t=(deg-90)*Math.PI/180;return [f(C+r*Math.cos(t)),f(C+r*Math.sin(t))]};
 const ring=Array.from({length:120},(_,i)=>{const d=i*3,k=i%4,p=on(d,R+[13,-13,4,-4][k]);return leaf(p[0],p[1],[27,27,24,24][k],d+[-34,34,-14,14][k]+(i%5-2)*7)}).join("");
 const twig=`<circle cx="${C}" cy="${C}" r="${R}" style="fill:none;stroke:#6b4a2c;stroke-width:7"/><circle cx="${C}" cy="${C}" r="${R}" style="fill:none;stroke:#8f6a40;stroke-width:2;stroke-dasharray:14 9"/>`;
 const bow=(x,y,a)=>G(`translate(${x} ${y}) rotate(${a})`,`<g class="wt-bow"><path d="M-2 3L-15 25L-8 23L-5 29L2 5ZM2 3L15 25L8 23L5 29L-2 5Z"/><path d="M0 0C-9-15-29-14-27 0C-29 14-9 13 0 0ZM0 0C9-15 29-14 27 0C29 14 9 13 0 0Z"/><path d="M-5-5H5V5H-5Z"/></g>`);
 ART.themeRing=o=>{const berry=(o.seen||[]).map((s,i)=>{const g=i%8,n=Math.floor(i/8),[x,y]=on(g*45+[22.5,17.500,27.500,22.5][n],R+[-9,5,5,17][n]);return `<circle class="wt-b${s?" on":""}${s===2?" new":""}" cx="${x}" cy="${y}" r="6.4"/>${s?`<circle cx="${f(x-1.7)}" cy="${f(y-1.8)}" r="1.4" style="fill:#fff;opacity:.85"/>`:""}`}).join("");
  let rib="";if(o.a!=null&&o.b!=null){const [x,y]=on(o.a*45,R),[u,v]=on(o.b*45,R),mx=(x+u)/2,my=(y+v)/2,far=Math.hypot(x-u,y-v)/(2*R),k=.3+.35*(1-far);   /* neighbours: the ribbon hangs in towards the middle */
   const cx=f(mx+(C-mx)*k*2),cy=f(my+(C-my)*k*2+(far>.95?46:18)),bx=f((x+u+2*cx)/4),by=f((y+v+2*cy)/4),d=`M${x} ${y}Q${cx} ${cy} ${u} ${v}`;
   rib=`<g class="wt-rib${o.still?"":" go"}"><path class="wt-r1" pathLength="1" d="${d}"/><path class="wt-r2" pathLength="1" d="${d}"/>${bow(bx,by,0)}</g>`}
  return `<svg ${NS} viewBox="0 0 420 420" class="st st-plate st-title wt-svg" aria-hidden="true" focusable="false">${twig}${ring}${berry}${rib}</svg>`}
})();
