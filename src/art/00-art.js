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

/* THE FIVE LENSES of the department's quote explosion: Meaning (a question mark), Imagery (an eye), Feeling (a heart),
   Writer's aims (a dartboard with a dart in it), Link (a chain link). Bold cut-paper shapes, currentColor, 24 x 24.
   ART.lens stays the Look closer reading glass (a string, for art("lens")) and also carries the five as .m .i .f .a .l;
   the same five are ART.lens5, and the glass alone is ART.lensIcon. */
(()=>{
 const ic=(k,body)=>`<svg viewBox="0 0 24 24" class="ic ic-lens5 ic-lens-${k}" aria-hidden="true" focusable="false">${body}</svg>`;
 const L={
  m:ic("m",`<path d="M7.6 8.4a4.4 4.4 0 1 1 6.6 3.8c-1.5.9-2.2 1.8-2.2 3.4v.9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="20.2" r="1.9" fill="currentColor"/>`),
  i:ic("i",`<path fill-rule="evenodd" d="M1.6 12C4.4 7.2 7.9 4.8 12 4.8s7.6 2.4 10.4 7.2C19.6 16.8 16.1 19.2 12 19.2S4.4 16.8 1.6 12zM12 7.4a4.6 4.6 0 1 0 .01 0z" fill="currentColor"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/><circle cx="13.2" cy="10.8" r=".8" style="fill:var(--card,#fff)"/>`),
  f:ic("f",`<path d="M12 21.2S3.8 16.4 2.2 11C1.1 7.3 3.4 3.8 7 3.8c2.2 0 3.8 1.2 5 3 1.2-1.8 2.8-3 5-3 3.6 0 5.9 3.5 4.8 7.2C20.2 16.4 12 21.2 12 21.2z" fill="currentColor"/><path d="M6.4 7.6c.6-1 1.6-1.4 2.6-1.2" fill="none" style="stroke:var(--card,#fff)" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>`),
  a:ic("a",`<path fill-rule="evenodd" d="M11 2.6a9.4 9.4 0 1 0 .01 0zM11 5.2a6.8 6.8 0 1 1-.01 0zM11 7.8a4.2 4.2 0 1 0 .01 0zM11 10.2a1.8 1.8 0 1 1-.01 0z" fill="currentColor"/><path d="M11.4 11.6L21 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M19 1.4l1 2.6 2.6 1-1.6 1.6-2.4-.8-.8-2.4z" fill="currentColor"/>`),
  l:ic("l",`<path d="M9.6 10.8l-3 3a3.9 3.9 0 0 0 5.5 5.5l3-3M14.4 13.2l3-3a3.9 3.9 0 0 0-5.5-5.5l-3 3" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M9.6 14.4l4.8-4.8" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`)};
 const glass=ART.lens;
 ART.lensIcon=glass;ART.lens5=L;
 ART.lens=Object.assign(new String(glass),L);
})();

(()=>{
 ART.stairs='<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M1.5 18.5h17v-15h-4v3.8h-4v3.8h-4v3.8h-5z" fill="currentColor" opacity=".35"/><path d="M1.5 18.5h5v-3.8h4v-3.8h4V7.1h4V3.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
})();
