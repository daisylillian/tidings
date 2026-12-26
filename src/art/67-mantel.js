/* A QUESTION TO ARGUE (features/argue.js): ART.mantel(), a mantelpiece with holly along it and a candle that stands at one of five places. The place is the CSS variable
   --at, 0 to 4, on the box round it (styles/c60-argue.css), so the candle slides without the picture being drawn again. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {W,D,at,f,S,INK}=ART.kit,WD="#8a5a34",WL="#a87446",GR="#3f6b4a";
 const leaf=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${W(GR,"M0 0Q4 -7 9 -3Q12 -8 17 -3Q20 -5 24 0Q20 5 17 3Q12 8 9 3Q4 7 0 0Z")}</g>`;
 const berry=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.4" style="fill:#b23a3f;stroke:${INK};stroke-width:1"/>`;
 const swag=(x0,x1)=>{let o="";const n=13;for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=95+Math.sin(Math.PI*t)*22;o+=leaf(f(x-10),f(y),f((i%2?28:-24)+Math.cos(Math.PI*t)*26));if(i%2)o+=berry(f(x),f(y+3))}return o};
 ART.mantel=()=>{const b=[`<rect width="640" height="132" style="fill:#d9c9a6"/>`];
  for(let x=20;x<640;x+=40)b.push(`<path d="M${x} 0V74" style="stroke:#c5b28a;stroke-width:2"/>`);
  b.push(`<g class="ag-gl"><circle cx="80" cy="34" r="66" style="fill:#fbe3a0;opacity:.55"/><circle cx="80" cy="34" r="34" style="fill:#fdf0c4;opacity:.7"/></g>`);
  b.push(W(WD,"M34 90H606V132H34Z")+W(WL,"M18 76H622V90H18Z")+`<path d="M22 81H618" style="stroke:#c99763;stroke-width:1.6"/>`);
  for(let i=0;i<5;i++)b.push(`<path d="M${80+i*120} 84v4" style="stroke:${INK};stroke-width:2"/>`);
  b.push(swag(50,310)+swag(330,590));
  b.push(`<g class="ag-cd"><g transform="translate(80 76)">${W("#c49a3f","M-19 0Q-19 -7 0 -7T19 0Z")+W("#c49a3f","M19 -5q9 -3 9 4t-9 1")+W("#f6ecd0","M-7 -6V-38Q0 -42 7 -38V-6Z")+D("M0 -39V-45",1.6)}<g class="mv-fl">${at(0,-46,.34,S.flame())}</g></g></g>`);
  return `<svg viewBox="0 0 640 132" class="st st-plate st-title" aria-hidden="true" focusable="false">${b.join("")}</svg>`};
 const cn=(x,l)=>W("#c49a3f",`M${x-8} 46Q${x-8} 41 ${x} 41T${x+8} 46Z`)+W("#f6ecd0",`M${x-3.500} 42V24H${x+3.500}V42Z`)+(l?W("#e8a13a",`M${x} 10Q${x+5} 18 ${x} 22Q${x-5} 18 ${x} 10Z`):"");
 if(ART.kit.emb&&ART.write){ART.write.argue=ART.kit.emb(W(WL,"M6 46H58V52H6Z")+W(WD,"M11 52H53V60H11Z")+cn(20,0)+cn(44,1),"em-w-argue");if(ART.page)ART.page["write.argue"]=ART.write.argue}
})();
