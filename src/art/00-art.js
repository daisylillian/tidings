/* ART: the drawings, read by the engine (src/core/01-app-core.js and 02-data.js). This file holds the small working
   icons (Look closer, Keep, the five lenses, Step by step's stairs); the engraved art is in src/art/40-engravings.js.
   Every drawing uses currentColor or a class that src/styles/ colours from the lighting's tokens, never a fixed colour.
   Docs: docs/ART.md. */
const ART={
 /* Look closer: a drawn reading glass, brass rim and a turned handle */
 lens:'<svg viewBox="0 0 24 24" class="ic ic-lens" aria-hidden="true" focusable="false"><circle cx="9.4" cy="9.4" r="6.2" fill="none" stroke="currentColor" stroke-width="2.1"/><path class="ic-glint" d="M6.2 8.4a3.6 3.6 0 0 1 2.6-2.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".55"/><path d="M13.7 13.7l1.5 1.5" stroke="currentColor" stroke-width="2.8"/><path d="M14.6 17.1l2.5-2.5 5.2 5.2a1.75 1.75 0 0 1-2.5 2.5z" fill="currentColor"/></svg>',
 /* Keep: a dressmaker’s pin through a notebook page */
 pin:'<svg viewBox="0 0 24 24" class="ic ic-pin" aria-hidden="true" focusable="false"><path d="M4.6 5.4h9.6l4 4v12H4.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.4 12.6h7.4M7.4 15.6h7.4M7.4 18.6h4.6" stroke="currentColor" stroke-width="1.1" opacity=".55"/><path class="pin-shaft" d="M18.6 3.6L9.8 12.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle class="pin-head" cx="18.8" cy="3.4" r="2.5" fill="currentColor"/></svg>',
 pinned:'<svg viewBox="0 0 24 24" class="ic ic-pin is-pinned" aria-hidden="true" focusable="false"><path d="M4.6 5.4h9.6l4 4v12H4.6z" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.4 12.6h7.4M7.4 15.6h7.4M7.4 18.6h4.6" stroke="currentColor" stroke-width="1.1" opacity=".7"/><path class="pin-shaft" d="M15.6 6.6L12.4 9.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle class="pin-head" cx="16.2" cy="6" r="2.8" fill="currentColor"/></svg>',
 person:{}
};

/* THE FIVE LENSES of the department's quote explosion, drawn as in Hereafter (9 Dec 2026, Daisy: "the correct icons"):
   Meaning a question mark, Imagery an open eye, Feeling a heart, Writer's aims a target, Link two chain links. currentColor, 24 x 24.
   ART.lens stays the reading glass (a string, for art("lens")) and also carries the five as .m .i .f .a .l;
   the same five are ART.lens5, and the glass alone is ART.lensIcon. ART.burst is the Explode button's mark. */
(()=>{
 const ic=(k,body)=>`<svg viewBox="0 0 24 24" class="ic ic-lens5 ic-lens-${k}" aria-hidden="true" focusable="false">${body}</svg>`;
 const L={
  m:`<span class="ic-q" aria-hidden="true">?</span>`,
  i:ic("i",`<path d="M1.5 12 Q12 2.5 22.5 12 Q12 21.5 1.5 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.6" fill="currentColor"/>`),
  f:ic("f",`<path d="M12 21 C4 14.5 1.5 10.5 3.5 6.8 C5.5 3.2 10 3.6 12 7.2 C14 3.6 18.5 3.2 20.5 6.8 C22.5 10.5 20 14.5 12 21Z" fill="currentColor"/>`),
  a:ic("a",`<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2" fill="currentColor"/>`),
  l:ic("l",`<rect x="2" y="8" width="11" height="8" rx="4" fill="none" stroke="currentColor" stroke-width="2.2" transform="rotate(-30 7.5 12)"/><rect x="11" y="8" width="11" height="8" rx="4" fill="none" stroke="currentColor" stroke-width="2.2" transform="rotate(-30 16.5 12)"/>`)};
 ART.burst=`<svg viewBox="0 0 16 16" class="ic ic-burst" aria-hidden="true" focusable="false"><path d="M8 1.2v4.1M8 10.7v4.1M1.2 8h4.1M10.7 8h4.1M3.2 3.2l2.9 2.9M9.9 9.9l2.9 2.9M12.8 3.2 9.9 6.1M6.1 9.9l-2.9 2.9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/></svg>`;
 const glass=ART.lens;
 ART.lensIcon=glass;ART.lens5=L;
 ART.lens=Object.assign(new String(glass),L);
})();

(()=>{
 ART.stairs='<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M1.5 18.5h17v-15h-4v3.8h-4v3.8h-4v3.8h-5z" fill="currentColor" opacity=".35"/><path d="M1.5 18.5h5v-3.8h4v-3.8h4V7.1h4V3.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
})();
