/* EYES SHUT (features/sounds.js): Scrooge in the dark in his nightcap, with his eyes shut and one hand to his ear. ART.eyesShut(open): open when the game is over. 320 by 240; the rings move while a sound plays (.snd.on). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS,D,W,INK,SKIN,SNOW}=ART.kit;
 ART.eyesShut=o=>`<svg ${NS} viewBox="0 0 320 240" class="st st-plate st-title ey-s" aria-hidden="true" focusable="false"><rect width="320" height="240" style="fill:#1b2733"/>
  ${[[30,30],[72,58],[24,110],[288,34],[250,66],[300,128],[52,176],[276,196]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.600" style="fill:#e8dfc6;opacity:.7"/>`).join("")}
  <g class="ey-r">${[34,54,74].map(r=>`<path d="M${214+r*.5} ${122-r*.86}A${r} ${r} 0 0 1 ${214+r*.5} ${122+r*.86}" style="fill:none;stroke:#f0cf7a;stroke-width:3;stroke-linecap:round"/>`).join("")}</g>
  ${W("#efe9da","M84 240C86 196 116 182 156 182S226 196 228 240Z")}${D("M130 186L156 214L182 186",2)}
  <circle cx="156" cy="126" r="54" style="fill:${SKIN};stroke:${INK};stroke-width:2.600"/>
  ${W("#efe9da","M98 112C100 64 128 50 160 50C196 50 212 78 214 108C176 92 134 92 98 112Z")}${W("#d8d0ba","M160 50C196 34 244 44 250 92C236 82 224 80 210 92C200 66 184 54 160 50Z")}<circle cx="251" cy="100" r="10" style="fill:#a3242c;stroke:${INK};stroke-width:2"/>${W("#fbf7ea","M94 116Q154 84 218 112L216 100Q154 74 96 104Z")}
  ${o?`<circle cx="138" cy="128" r="5" style="fill:${INK}"/><circle cx="174" cy="128" r="5" style="fill:${INK}"/>${D("M136 152Q156 170 176 152",3)}`:`${D("M128 130q9 7 18 0M165 130q9 7 18 0",3)}${D("M130 116q8 -5 16 -2M165 114q9 -3 16 3",2.600,"#b9b3a4")}${D("M148 156q8 -4 16 0",3)}`}
  ${D("M156 132Q164 144 154 146",2.200)}<circle cx="124" cy="146" r="7" style="fill:#d98f76;opacity:.45"/><circle cx="188" cy="146" r="7" style="fill:#d98f76;opacity:.45"/>
  ${W("#efe9da","M196 214C206 196 208 178 206 160L226 156C234 184 230 214 220 236H190Z")}${W(SKIN,"M200 164C196 146 198 128 206 116C210 110 216 114 214 122C220 116 226 120 223 128C230 126 232 134 227 140C229 152 226 160 222 164Z")}</svg>`;
})();
