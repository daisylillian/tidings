// Content and view checks. Run: npm run check:views (builds dist/tidings.html first). QUOTES_ONLY=1 runs the quotation checks alone (no browser).
// 1. The quotations: every bank entry (QUOTES[].text) is word for word in the novella (TEXT, src/content/text.js), and every quotation anywhere
//    else on the site, in « » or “ ”, is in the novella or the bank. “…” may join exact fragments. Every reference to a quotation exists.
// 2. Views: every view renders at 1280 and 390, at Must know and at Stretch, with no console errors, no "Something went wrong" and no sideways scroll.
//    The Look closer dialog is opened at both widths too.
// Needs Playwright + Chromium for part 2 (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chrome).
import { readdirSync, readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { loadContent } from "./content.mjs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ROOT = new URL("../", import.meta.url).pathname;
let failures = 0;
const bad = m => { failures++; console.log("  ✗ " + m); };

/* ---------- 1. the quotation bank ---------- */
console.log("Quotation bank");
import { NAMES } from "./content.mjs";
let C;
try { C = loadContent().C; }
catch (e) { console.log("  ✗ the content files do not run together: " + e.message); process.exit(1); }
const QUOTES = C.QUOTES || [];
if (!QUOTES.length) bad("src/content/quotes.js: QUOTES is missing or empty");
const BY = {}; QUOTES.forEach(q => { if (BY[q.id]) bad(`quotes: duplicate id ${q.id}`); BY[q.id] = q; });
const apos = s => String(s).replace(/'/g, "’");
const flat = s => apos(String(s).replace(/\s+/g, " ").trim());
const BANK = QUOTES.map(q => flat(q.text));
/* the novella, one string per paragraph, with the preface; a quotation may not run across two paragraphs */
const NOVEL = [C.TEXT_PREFACE || ""].concat(...(C.TEXT || []).map(t => t.p || [])).map(flat);
if (!(C.TEXT || []).length) bad("src/content/text.js: TEXT is missing or empty");
/* a quotation that starts a sentence may capitalise its first letter */
const inNovel = part => { const lo = part.charAt(0).toLowerCase() + part.slice(1), up = part.charAt(0).toUpperCase() + part.slice(1); return NOVEL.some(p => p.includes(part) || p.includes(lo) || p.includes(up)); };
const SITE = C.SITE || {};
const WHOS = [...(SITE.speakers || []), "sd"];
const ACT_IDS = (C.ACTS || []).map(a => a.n).concat(["p"]);
const IDEA_IDS = new Set((C.IDEAS || []).map(i => i.id));
const PQ_IDS = new Set((C.PASTQ || []).map(p => p.id).concat(((C.PRACTICE || {}).items || []).map((_, i) => "pr-" + String(i + 1).padStart(2, "0"))));
const PEOPLE_IDS = new Set((C.PEOPLE || []).map(p => p.id));
const TERM_IDS = new Set(Object.keys(C.TERMS || {}));
let nq = 0;

/* a quotation segment (the text between « » or “ ”) must be in the novella or a bank entry; “…” or “ / ” may join exact fragments */
const clean = part => flat(part).replace(/^[«“‘"]+|[»”’"]+$/g, "").replace(/[.,;:!?]+$/, "").replace(/^[.,;:!?]+/, "").trim();
const segOk = seg => String(seg).split(/\s*(?:…|\.\.\.)\s*/).every(part => { part = clean(part); return !part || inNovel(part) || BANK.some(b => b.includes(part)); });
const FIELDS = ["says", "method", "arg", "earlier", "later"];
QUOTES.forEach(q => {
  const at = `quote ${q.id}`;
  if (!q.text || typeof q.text !== "string") bad(`${at}: no text`);
  if (!WHOS.includes(q.who)) bad(`${at}: who “${q.who}” is not one of ${WHOS.join(", ")}`);
  if (!ACT_IDS.includes(q.act)) bad(`${at}: act must be one of ${ACT_IDS.join(", ")}`);
  String(q.text).split(/\s*…\s*/).forEach(part => { part = clean(part); if (part && !inNovel(part)) bad(`${at}: “${part}” is not word for word in the novella`); });
  if (!["notes", "text", "check"].includes(q.src)) bad(`${at}: src must be "notes", "text" or "check"`);
  if (q.who === "sd" && q.sd !== true) bad(`${at}: stage directions need sd:true`);
  (q.themes || []).forEach(t => { if (IDEA_IDS.size && !IDEA_IDS.has(t)) bad(`${at}: unknown theme ${t}`); });
  if (!q.ex) { if (!q.sd) console.log(`  note: ${q.id} has no ex (no Look closer for it)`); return; }
  const e = q.ex;
  for (const f of FIELDS) if (e[f] == null || e[f] === "" || (Array.isArray(e[f]) && f !== "earlier" && f !== "later" && !e[f].length)) bad(`${at}.ex: missing ${f}`);
  if (!Array.isArray(e.method)) bad(`${at}.ex.method must be a list of TERMS ids`); else e.method.forEach(m => { if (!TERM_IDS.has(m)) bad(`${at}.ex.method: “${m}” is not in TERMS`); });
  ["earlier", "later"].forEach(k => { if (!Array.isArray(e[k])) bad(`${at}.ex.${k} must be a list of quote ids`); else e[k].forEach(id => { if (id === q.id) bad(`${at}.ex.${k}: a quotation cannot link to itself`); }); });   // that they exist is checked with every other reference
  if (e.rv != null && (!Array.isArray(e.rv) || !e.rv.every(r => r && r.label && r.text))) bad(`${at}.ex.rv must be {label, text} readings`);
  if (e.w != null && (!e.w.word || !e.w.note)) bad(`${at}.ex.w must be {word, note}`);
  else if (e.w) if (!q.text.toLowerCase().includes(String(e.w.word).toLowerCase())) bad(`${at}.ex.w.word “${e.w.word}” is not in the quotation`);
});

/* every string in the content: quotations in « » or “ ” must be in the bank; references must exist */
const SKIP_ROOTS = new Set(["QUOTES"]);     // the bank itself
const SKIP_KEYS = new Set(["how", "id", "src"]);   // EDNA.how may hold a typed word
const refKeys = new Set(["qid", "first", "eg"]), refListKeys = new Set(["key", "qids", "earlier", "later", "five"]);
function walk(v, root, path, parentKey) {
  if (typeof v === "string") {
    if (SKIP_KEYS.has(parentKey) || (root === "PASTQ" && parentKey === "q")) return;
    for (const m of v.matchAll(/«([^»]*)»|“([^”]*)”/g)) { const seg = m[1] ?? m[2]; nq++; if (!segOk(seg)) bad(`${root}${path}: “${seg}” is not in the quotation bank`); }
    return;
  }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, root, `${path}[${i}]`, parentKey && refListKeys.has(parentKey) ? "__ref" : parentKey)); return; }
  if (v && typeof v === "object") {
    for (const [k, x] of Object.entries(v)) {
      if ((root === "MODELS" || root === "ESSAY" || root === "ESSAYS") && k === "qid") continue;
      if (root === "FIXIT" && k === "t" && v.k === "misquote") continue;   // a misquote is wrong on purpose; its fix is checked   // a past question id, checked below
      if (k === "pq" && typeof x === "string") { nq++; if (!PQ_IDS.has(x)) bad(`${root}${path}.pq: ${x} is not in PASTQ`); continue; }
      if (refKeys.has(k) && typeof x === "string" && x) { nq++; if (!BY[x]) bad(`${root}${path}.${k}: ${x} is not in QUOTES`); continue; }
      if (refListKeys.has(k) && Array.isArray(x)) { x.forEach(id => { nq++; if (typeof id === "string" && !BY[id]) bad(`${root}${path}.${k}: ${id} is not in QUOTES`); }); continue; }
      if (k === "q" && typeof x === "string" && /^q\d+$/.test(x)) { nq++; if (!BY[x]) bad(`${root}${path}.q: ${x} is not in QUOTES`); continue; }
      if (k === "quote" && typeof x === "string") { nq++; if (!BY[x] && !segOk(x)) bad(`${root}${path}.quote: “${x}” is not in the quotation bank`); continue; }
      walk(x, root, `${path}.${k}`, k);
    }
  }
}
for (const n of NAMES) { if (SKIP_ROOTS.has(n) || C[n] == null) continue; walk(C[n], n, "", null); }
// quotations inside the bank's own ex fields, lens model notes and guided prompts
QUOTES.forEach(q => { if (q.ex) walk(q.ex, `quote ${q.id}.ex`, "", null); if (q.lens) walk(q.lens, `quote ${q.id}.lens`, "", null); if (q.ask) walk(q.ask, `quote ${q.id}.ask`, "", null); });
// the five-lens explosion: every quotation with Look closer needs lens (model notes) and ask (guided prompts), keys m i f a l, each a sentence or more
{ const L5 = ["m", "i", "f", "a", "l"], have = QUOTES.filter(q => q.ex && (q.lens || q.ask)).length;
  if (!have) console.log("  note: no quotation has lens/ask yet (the five-lens explosion falls back to the older ex fields)");
  else QUOTES.filter(q => q.ex).forEach(q => ["lens", "ask"].forEach(f => {
    const o = q[f]; if (f === "ask" && o == null) return;   /* guided prompts are optional: the engine has default ones */
    if (!o || typeof o !== "object") { bad(`quote ${q.id}.${f}: missing (five keys ${L5.join(", ")})`); return; }
    L5.forEach(k => { if (typeof o[k] !== "string" || o[k].trim().length < 12) bad(`quote ${q.id}.${f}.${k}: needs a sentence`); });
    Object.keys(o).forEach(k => { if (!L5.includes(k)) bad(`quote ${q.id}.${f}.${k}: not one of ${L5.join(", ")}`); });
  })); }
// the bank's reference lists
(C.WHOSAID || []).forEach(id => { if (!BY[id]) bad(`WHOSAID: ${id} is not in QUOTES`); });
(C.PEOPLE || []).forEach(p => { ["key"].forEach(k => (p[k] || []).forEach(id => { if (!BY[id]) bad(`PEOPLE ${p.id}.${k}: ${id} is not in QUOTES`); })); if (p.foil) { const f = typeof p.foil === "string" ? { id: p.foil } : p.foil; if (!f || !PEOPLE_IDS.has(f.id)) bad(`PEOPLE ${p.id}.foil: ${f && f.id} is not a person`); else if (typeof p.foil === "object" && !String(f.why || "").trim()) bad(`PEOPLE ${p.id}.foil needs a why`); } });
(C.IDEAS || []).forEach(i => (i.pastq || []).forEach(id => { if (!PQ_IDS.has(id)) bad(`IDEAS ${i.id}.pastq: ${id} is not in PASTQ`); }));
(C.CHAIN || []).forEach(c => { if (c.who && !WHOS.includes(c.who)) bad(`CHAIN ${c.n}: who “${c.who}” is not a known speaker`); });
(C.ACTS || []).forEach(a => (a.key || []).forEach(id => { if (!BY[id]) bad(`ACTS ${a.n}.key: ${id} is not in QUOTES`); }));
if (C.TEXT) (C.ACTS || []).forEach(a => { if (!C.TEXT.some(t => t.n === a.n)) bad(`ACTS ${a.n}: no text for this stave in TEXT`); });
/* the other content: shapes the views read */
const str = (v, at) => { if (typeof v !== "string" || !v.trim()) bad(`${at}: needs text`); };
(C.TIMELINE || []).forEach((t, i) => ["when", "what", "why"].forEach(k => str(t[k], `TIMELINE[${i}].${k}`)));
(C.DEBATES || []).forEach((d, i) => ["q", "known", "unknown", "best"].forEach(k => str(d[k], `DEBATES[${i}].${k}`)));
(C.FIXES || []).forEach((d, i) => ["wrong", "right"].forEach(k => str(d[k], `FIXES[${i}].${k}`)));
(C.LEVELS || []).forEach((d, i) => ["lvl", "marks", "desc"].forEach(k => d[k] == null && bad(`LEVELS[${i}].${k} is missing`)));
(C.EXAMINER || []).forEach((d, i) => ["year", "says", "use"].forEach(k => str(String(d[k] ?? ""), `EXAMINER[${i}].${k}`)));
(C.FRAMES || []).forEach((d, i) => ["label", "text"].forEach(k => str(d[k], `FRAMES[${i}].${k}`)));
(C.EXPLODE || []).forEach((d, i) => ["lens", "ask"].forEach(k => str(d[k], `EXPLODE[${i}].${k}`)));
(C.DECODE || []).forEach((d, i) => ["part", "means", "ask", "slip"].forEach(k => str(d[k], `DECODE[${i}].${k}`)));
if (C.PRACTICE) { str(C.PRACTICE.note, "PRACTICE.note"); (C.PRACTICE.items || []).forEach((d, i) => { str(d.g, `PRACTICE.items[${i}].g`); str(d.q, `PRACTICE.items[${i}].q`); if (!Array.isArray(d.bullets)) bad(`PRACTICE.items[${i}].bullets must be a list`); }); }
if (C.ESSAY) { const e = C.ESSAY; if (!PQ_IDS.has(e.qid)) bad(`ESSAY.qid ${e.qid} is not in PASTQ`); ["label", "note", "q", "why"].forEach(k => str(e[k], `ESSAY.${k}`)); (e.paras || []).forEach((p, i) => { str(p.kind, `ESSAY.paras[${i}].kind`); (p.ao || []).forEach(a => { if (!String(p.text || "").includes(a.span)) bad(`ESSAY.paras[${i}]: annotation span “${String(a.span).slice(0, 40)}” is not in the paragraph`); }); }); }
(C.ESSAYS || []).forEach(e => { if (!PQ_IDS.has(e.qid)) bad(`ESSAYS ${e.id}: qid ${e.qid} is not in PASTQ`); if (e.pair && !(C.ESSAYS.find(x => x.id === e.pair) || {}).id) bad(`ESSAYS ${e.id}: no essay ${e.pair}`); (e.paras || []).forEach((p, i) => { str(p.job, `ESSAYS ${e.id}.paras[${i}].job`); (p.ao || []).forEach(a => { if (!p.text.includes(a.span)) bad(`ESSAYS ${e.id}.paras[${i}]: the span “${a.span.slice(0, 50)}” is not in the paragraph`); }); }); });
Object.keys(C.WHOSAID_HINTS || {}).forEach(id => { if (!BY[id]) bad(`WHOSAID_HINTS: ${id} is not in QUOTES`); });
(C.STEPS || []).forEach((s, i) => { const x = s.example; if (!x) bad(`STEPS[${i}] has no example`); else if (!(x.lines || x.moments)) bad(`STEPS[${i}].example needs lines or moments`); if (!Array.isArray(s.what)) bad(`STEPS[${i}].what must be a list`); });
if (C.ORDER) { const o = C.ORDER, ids = (o.items || []).map(x => x.id); ["happened", "revealed"].forEach(k => { if ([...(o[k] || [])].sort().join() !== [...ids].sort().join()) bad(`ORDER.${k} must list every ORDER.items id once`); }); }
(C.LEDGER || []).forEach((l, i) => { if (!PEOPLE_IDS.has(l.id)) bad(`LEDGER[${i}].id ${l.id} is not a person`); if (!Array.isArray(l.rv) || l.rv.length < 1) bad(`LEDGER[${i}].rv needs readings`); });
(C.TEACH || []).forEach((t, i) => { if (!t.h || !Array.isArray(t.items)) bad(`TEACH[${i}] needs h and items`); });
(C.HELP || []).forEach((t, i) => { if (!t.title || !Array.isArray(t.body)) bad(`HELP[${i}] needs title and body`); });
/* Step by step (src/content/sbs.js): shapes, and that every phrase is inside the bank entry it names */
{ const SP = C.SBS_SPINE || [], SQ = C.SBS_Q || [], inside = (id, ph) => BY[id] && flat(BY[id].text).includes(flat(ph).replace(/[.,;:!?]+$/, ""));
  const ids = new Set(SP.map(m => m.id)), LK = ["m", "i", "f", "a", "l"], ST = new Set((C.SBS_STEPS || []).map(x => x.id));
  if ((C.SBS_STEPS || []).length && (C.SBS_STEPS || []).length !== 5) bad("SBS_STEPS: five steps expected");
  (C.SBS_STEPS || []).forEach(x => { ["id", "t", "h", "goal", "chk5"].forEach(k => str(x[k], `SBS_STEPS ${x.id}.${k}`)); if ((x.chk || []).length !== 3) bad(`SBS_STEPS ${x.id}: three ticks expected`); if ((x.short || []).length !== 3) bad(`SBS_STEPS ${x.id}: three short lines expected`); });
  SP.forEach(m => { ["t", "ev", "who"].forEach(k => str(m[k], `SBS_SPINE ${m.id}.${k}`)); if (!inside(m.qid, m.quote)) bad(`SBS_SPINE ${m.id}: “${m.quote}” is not in ${m.qid}`); (m.idea || []).forEach(k => { if (!IDEA_IDS.has(k)) bad(`SBS_SPINE ${m.id}: idea ${k}`); }); (m.people || []).forEach(k => { if (!PEOPLE_IDS.has(k)) bad(`SBS_SPINE ${m.id}: person ${k}`); }); });
  if (SP.length && (SP.length < 8 || SP.length > 10)) bad(`SBS_SPINE: about 8 to 10 moments expected, found ${SP.length}`);
  (C.SBS_PEOPLE || []).forEach(p => { if (!PEOPLE_IDS.has(p.id)) bad(`SBS_PEOPLE: ${p.id} is not a person`); ["who", "wants", "end", "how"].forEach(k => str(p[k], `SBS_PEOPLE ${p.id}.${k}`)); if (!["yes", "no", "little"].includes(p.change)) bad(`SBS_PEOPLE ${p.id}: change must be yes, no or little`); });
  (C.SBS_IDEAS || []).forEach(d => { if (!IDEA_IDS.has(d.id)) bad(`SBS_IDEAS: ${d.id}`); ["one", "more", "ask"].forEach(k => str(d[k], `SBS_IDEAS ${d.id}.${k}`)); (d.see || []).forEach(k => { if (!ids.has(k)) bad(`SBS_IDEAS ${d.id}: moment ${k}`); }); });
  if ((C.SBS_IDEAS || []).length && ((C.SBS_IDEAS || []).length < 5 || (C.SBS_IDEAS || []).length > 6)) bad("SBS_IDEAS: five or six themes expected");
  if (SQ.length && (SQ.length < 12 || SQ.length > 15)) bad(`SBS_Q: 12 to 15 quotations expected, found ${SQ.length}`);
  SQ.forEach(q => { const at = `SBS_Q ${q.qid}`; if (!BY[q.qid]) { bad(`${at}: not in QUOTES`); return; }
    if (!["m", "u", "x"].includes(q.tier)) bad(`${at}: tier`);
    ["quote", "learn"].forEach(k => { if (!inside(q.qid, q[k])) bad(`${at}.${k}: “${q[k]}” is not in the bank entry`); });
    ["say", "w", "gap", "up"].forEach(k => str(q[k], `${at}.${k}`));
    if (!/\[\[.+?\]\]/.test(q.gap || "")) bad(`${at}.gap needs [[gaps]]`);
    if (!(q.k || []).length) bad(`${at}.k needs key words`);
    LK.forEach(k => { const l = (q.L || {})[k]; if (!Array.isArray(l) || l.length !== 2 || !l.every(t => typeof t === "string" && t.trim().length > 8)) bad(`${at}.L.${k}: [question, model] expected`); });
    (q.use || []).forEach(u => { if (!IDEA_IDS.has(u[0])) bad(`${at}.use: idea ${u[0]}`); }); if (!(q.use || []).length) bad(`${at}.use needs ideas`); });
  if (SQ.length) { const n = t => SQ.filter(q => q.tier === t).length; if (n("m") < 5 || n("u") < 3 || n("x") < 2) bad("SBS_Q: tiers need roughly 6 must know, 5 useful, 3 stretch"); }
  const E = C.SBS_ESSAY; if (E) { if ((E.jobs || []).length !== 4) bad("SBS_ESSAY.jobs: four jobs expected"); (E.jobs || []).forEach(j => ["k", "n", "d", "st"].forEach(k => str(j[k], `SBS_ESSAY.jobs ${j.k}.${k}`))); if (!(E.check || []).length) bad("SBS_ESSAY.check is empty"); }
  const T = C.SBS_TEACH; if (T) (T.diag || []).forEach((d, i) => { if (!ST.has(d[3]) && !["story", "people", "ideas", "quotes", "essay"].includes(d[3])) bad(`SBS_TEACH.diag[${i}]: ${d[3]}`); });
  const all = JSON.stringify([C.SBS_STEPS, C.SBS_SPINE, C.SBS_PEOPLE, C.SBS_IDEAS, C.SBS_Q, C.SBS_ESSAY]); if (/\b(SEND|EAL)\b/.test(all) || /lower.attain|struggling/i.test(all)) bad("Step by step pupil content must not say SEND, EAL, lower attainers or struggling"); }
/* the newer content: shapes and references the games and views read */
{ const PP = new Set([...PEOPLE_IDS, ...Object.keys(SITE.who || {})]);
  (C.GAPLINES || []).forEach((g, i) => { if (!BY[g.qid]) bad(`GAPLINES[${i}]: ${g.qid} is not in QUOTES`); else if (!BY[g.qid].text.toLowerCase().includes(String(g.word).toLowerCase())) bad(`GAPLINES[${i}]: “${g.word}” is not in ${g.qid}`); if (new Set([g.word].concat(g.near || []).map(x => x.toLowerCase())).size !== 4) bad(`GAPLINES[${i}]: ${g.qid} needs three other words (near)`); if (!g.why) bad(`GAPLINES[${i}]: ${g.qid} needs why`); });
  (C.PINKHARD || []).forEach((p, i) => { if (!BY[p.qid]) bad(`PINKHARD[${i}]: ${p.qid} is not in QUOTES`); if (!["pink", "hard"].includes(p.side)) bad(`PINKHARD[${i}]: side must be pink or hard`); str(p.why, `PINKHARD[${i}].why`); });
  if (C.SEATING) (C.SEATING.moments || []).forEach((m, i) => { str(m.title, `SEATING[${i}].title`); str(m.fact, `SEATING[${i}].fact`); (m.present || []).forEach(w => { if (!PP.has(w)) bad(`SEATING[${i}]: ${w} is not a person`); }); });
  if (C.DIRECT) (C.DIRECT.choices || []).forEach((c, i) => { if (c.qid && !BY[c.qid]) bad(`DIRECT[${i}].qid ${c.qid} is not in QUOTES`); if ((c.options || []).length < 2) bad(`DIRECT[${i}] needs two options`); (c.options || []).forEach((o, j) => { str(o.label, `DIRECT[${i}].options[${j}].label`); str(o.effect, `DIRECT[${i}].options[${j}].effect`); }); });
  if (C.WHOAMI) { const W = C.WHOAMI, ks = new Set([...(W.people || []), ...(W.never ? [W.never] : [])]); (W.questions || []).forEach((q, i) => (q.a || []).forEach((o, j) => Object.keys(o.w || {}).forEach(k => { if (!ks.has(k)) bad(`WHOAMI q${i} a${j}: unknown character ${k}`); }))); (W.people || []).forEach(k => { if (!(W.results || {})[k]) bad(`WHOAMI: no result for ${k}`); else if (W.results[k].qid && !BY[W.results[k].qid]) bad(`WHOAMI result ${k}: ${W.results[k].qid} is not in QUOTES`); }); if (W.never && (Object.keys(W.results || {}).includes(W.never) || (W.people || []).includes(W.never))) bad("WHOAMI: " + W.never + " must never be a result"); }
  (C.WEIGH || []).forEach((w, i) => { if ((w.lines || []).length !== 3 || !(w.lines || []).every(id => BY[id])) bad(`WEIGH[${i}] needs three lines from QUOTES`); if (!(w.against >= 0 && w.against < 3)) bad(`WEIGH[${i}].against must be 0, 1 or 2`); ["claim", "why", "fairer"].forEach(k => str(w[k], `WEIGH[${i}].${k}`)); });
  (C.CLINIC || []).forEach((c, i) => ["bad", "fix", "why"].forEach(k => str(c[k], `CLINIC[${i}].${k}`)));
  (C.RIVALS || []).forEach((r, i) => { str(r.q, `RIVALS[${i}].q`); ["a", "b"].forEach(s => { if (!r[s] || !r[s].label || !r[s].text) bad(`RIVALS[${i}].${s} needs label and text`); }); (r.ev || []).forEach((x, j) => { if (!BY[x.qid]) bad(`RIVALS[${i}].ev[${j}]: ${x.qid} is not in QUOTES`); if (!["a", "b", "both"].includes(x.side)) bad(`RIVALS[${i}].ev[${j}].side must be a, b or both`); }); });
  (C.ARCS || []).forEach((a, i) => { if (!PEOPLE_IDS.has(a.who)) bad(`ARCS[${i}].who ${a.who} is not a person`); if ((a.pts || []).length !== (C.ARC_STOPS || []).length) bad(`ARCS[${i}] needs one point for each of the ${(C.ARC_STOPS || []).length} stops`); (a.pts || []).forEach((p, j) => { if (!(p.v >= 0 && p.v <= 10)) bad(`ARCS[${i}].pts[${j}].v must be 0 to 10`); str(p.why, `ARCS[${i}].pts[${j}].why`); }); });
  (C.RELATIONS || []).forEach((r, i) => { if (!PP.has(r.a) || !PP.has(r.b)) bad(`RELATIONS[${i}]: ${r.a} or ${r.b} is not a person`); str(r.label, `RELATIONS[${i}].label`); });
  (C.UPGRADES || []).forEach((u, i) => { str(u.weak, `UPGRADES[${i}].weak`); str(u.better && u.better.t, `UPGRADES[${i}].better`); str(u.best && u.best.t, `UPGRADES[${i}].best`); });
  (C.HINGES || []).forEach((h, i) => { if ((h.opts || []).length !== 4 || !(h.right >= 0 && h.right < 4)) bad(`HINGES[${i}] needs four options and a right answer 0 to 3`); str(h.q, `HINGES[${i}].q`); str(h.why, `HINGES[${i}].why`); });
  (C.CLS_DEBATES || []).forEach((d, i) => { str(d.s, `CLS_DEBATES[${i}].s`); [...(d.for || []), ...(d.against || [])].forEach(id => { if (!BY[id]) bad(`CLS_DEBATES[${i}]: ${id} is not in QUOTES`); }); });
  (C.THESIS ? C.THESIS.methods || [] : []).forEach(m => { if (!TERM_IDS.has(m)) bad(`THESIS.methods: ${m} is not in TERMS`); });
  Object.keys(C.NOWUSE || {}).forEach(k => str(C.NOWUSE[k], `NOWUSE.${k}`));
  /* the case file (src/content/casefile.js) */
  (C.KNOWS || []).forEach((k, i) => { if (!BY[k.qid]) bad(`KNOWS[${i}].qid ${k.qid} is not in QUOTES`); ["title", "set", "audience", "ask"].forEach(f => str(k[f], `KNOWS[${i}].${f}`)); (k.rows || []).forEach((r, j) => { if (!PP.has(r.who)) bad(`KNOWS[${i}].rows[${j}].who ${r.who} is not a person`); str(r.knows, `KNOWS[${i}].rows[${j}].knows`); str(r.not, `KNOWS[${i}].rows[${j}].not`); }); });
  (C.ECHOES || []).forEach((e, i) => { ["a", "b"].forEach(s => { if (!BY[e[s]]) bad(`ECHOES[${i}].${s} ${e[s]} is not in QUOTES`); }); str(e.what, `ECHOES[${i}].what`); str(e.ask, `ECHOES[${i}].ask`); });
  (C.NEWQ || []).forEach((n, i) => { if (!BY[n.qid]) { bad(`NEWQ[${i}].qid ${n.qid} is not in QUOTES`); return; } (n.pick || []).forEach(w => { if (!BY[n.qid].text.includes(w)) bad(`NEWQ[${i}].pick “${w}” is not in ${n.qid}`); }); str(n.ask, `NEWQ[${i}].ask`); str(n.why, `NEWQ[${i}].why`); });
  { const stave = n => ((C.TEXT || []).find(t => String(t.n) === String(n)) || { p: [] }).p.join("\n"), S1 = stave(1), S5 = stave(5);
    (C.THENNOW || []).forEach((t, i) => { const at = `THENNOW[${i}] ${t.id}`; if (!S1.includes(t.a)) bad(`${at}.a is not in Stave 1: ${t.a}`); if (!S5.includes(t.b)) bad(`${at}.b is not in Stave 5: ${t.b}`); ["h", "why", "w"].forEach(f => str(t[f], `${at}.${f}`)); }); }
  (C.PICKS || []).forEach((k, i) => { const at = `PICKS[${i}] ${k.pq}`; if (!PQ_IDS.has(k.pq)) bad(`${at}: not in PASTQ`);
    const ids = [...(k.best || []).map(x => x.id), ...(k.alt || []).map(x => x.id), k.trap && k.trap.id, ...(k.other || [])];
    if ((k.best || []).length !== 3) bad(`${at}: needs three best lines`); if (!k.trap || !k.trap.why) bad(`${at}: needs a trap with why`);
    if (ids.length !== 8 || new Set(ids).size !== 8) bad(`${at}: needs eight different lines`); ids.forEach(id => { if (!BY[id]) bad(`${at}: ${id} is not in QUOTES`); });
    [...(k.best || []), ...(k.alt || [])].forEach(x => str(x.why, `${at} ${x.id}.why`)); (k.best || []).forEach(x => str(x.role, `${at} ${x.id}.role`)); });
  /* Eight for the tree: every line and question exists, and no line is said to suit a question that Pick the evidence calls it a trap for */
  (C.EIGHT || []).forEach((e, i) => { const at = `EIGHT[${i}] ${e.qid}`; if (!BY[e.qid]) bad(`${at}: not in QUOTES`);
    Object.keys(e.on || {}).forEach(p => { if (!PQ_IDS.has(p)) bad(`${at}: ${p} is not in PASTQ`); str(e.on[p], `${at}.${p}`); if ((C.PICKS || []).some(k => k.pq === p && k.trap && k.trap.id === e.qid)) bad(`${at}: Pick the evidence calls this line a trap for ${p}`); }); });
  Object.entries(C.LEVERS || {}).forEach(([k, l]) => { const at = `LEVERS["${k}"]`; if (!(C.LANTERN || {})[k]) bad(`${at}: there is no such slide`); if (!inNovel(flat(l.q))) bad(`${at}: not word for word in the novella: ${l.q}`); ["see", "more"].forEach(f => { if (!l[f]) bad(`${at}: ${f} is missing`); }); });
  { const all = JSON.stringify(C.TEXT); (C.DESK || []).forEach((x, i) => { const at = `DESK[${i}]`; if (!all.includes(x.cue)) bad(`${at}: the cue is not in the novella`); if (x.ways.length !== 3 || !x.ways.every(w => C.DESK_WAYS[w]) || (x.at ? !x.ways.includes(x.at) : !x.ways.every(w => (x.fair || {})[w]))) bad(`${at}: ways, at or fair`); }); }
  (C.HINGES || []).forEach(h => { const [n, k] = String(h.m).split("."); if (!(((C.PARTS || {})[n] || {}).parts || [])[k - 1]) bad(`HINGES ${h.id}: no moment ${h.m}`); if ((h.whys || []).length !== h.opts.length || h.whys.some((w, i) => (i === h.right) !== !w)) bad(`HINGES ${h.id}: every wrong answer needs a why, and the right one uses the main why`); if ((h.again || []).length !== 2) bad(`HINGES ${h.id}: again`); });
  Object.entries(C.WHOPICS || {}).forEach(([id, o]) => { if (!C.PEOPLE.some(p => p.id === id)) bad(`WHOPICS ${id}: nobody of that name`); Object.entries(o).forEach(([k, l]) => l.forEach(m => { const [n, i] = m.split("."); if (n !== k || !((C.PARTS[n] || {}).parts || [])[i - 1]) bad(`WHOPICS ${id}.${k}: ${m}`); })); });
  /* two features must not give a button the same name: the later one would quietly take over the earlier one's (round forty-two did this to the magic lantern) */
  { const at = {}, walk = d => readdirSync(d, { withFileTypes: true }).forEach(f => { const p = join(d, f.name); if (f.isDirectory()) return walk(p); if (!/\.js$/.test(f.name)) return; const t = readFileSync(p, "utf8");
      for (const m of t.matchAll(/\b(ACT|IN|CH|VIEWS|AFTER|VIEW_GAMES)\.(\w+)\s*=(?!=)/g)) { const k = m[1] + "." + m[2]; if (!new RegExp("=\\s*" + m[1] + "\\." + m[2] + "\\b(?!\\s*=)").test(t)) (at[k] = at[k] || new Set()).add(f.name); } });
    walk(ROOT + "src"); Object.entries(at).forEach(([k, s]) => { if (s.size > 1) bad(`${k} is set in ${[...s].join(" and ")}: rename one`); }); }
  /* The careless painter: each slide has its mistake drawn, four things to choose from, and three lines that are all in that stave */
  Object.entries(C.PAINTER || {}).forEach(([m, x]) => { const [n, k] = m.split("."), all = JSON.stringify(C.TEXT.find(t => String(t.n) === n)), at = `PAINTER ${m}`; if (!((C.PARTS[n] || {}).parts || [])[k - 1]) bad(`${at}: no such moment`); if (x.pick.length !== 4 || x.q.length !== 3 || !x.at.length || !x.hint || !x.truth || !x.why) bad(`${at}: a part is missing`); x.q.forEach(q => (q.match(/“[^”]+”/g) || ["?"]).forEach(l => { if (!all.includes(l.slice(1, -1).replace(/^./, c => c)) && !all.includes(l.slice(2, -1))) bad(`${at}: ${l} is not in Stave ${n}`); })); });
  /* Against the wind: every thread on Trace has its line, and each line stands in the moment it names */
  { const paras = n => C.TEXT.find(t => String(t.n) === String(n)).p.map(x => x.t || x), at = (m, q) => { const [n, k] = m.split("."), P = paras(n), L = C.PARTS[n].parts, i = P.findIndex(t => t.includes(L[k - 1].find)), j = L[k] ? P.findIndex(t => t.includes(L[k].find)) : P.length; return P.slice(i, j).some(t => t.includes(q)); };
    const keys = [...C.SITE.trace.map(x => "person." + x), ...C.IDEAS.map(x => "idea." + x.id), ...C.MOTIFS.map(x => "motif." + x.id)];
    keys.forEach(k => { const w = (C.WIND || {})[k]; if (!w || !w.say || !w.hint || !w.why || !w.use) return bad(`WIND ${k}: missing, or a part of it is`); if (!at(w.m, w.q)) bad(`WIND ${k}: the line is not in ${w.m}`); if (w.fit.length !== 2 || !w.fit.every(f => C.QUOTES.some(q => q.id === f))) bad(`WIND ${k}: fit needs two bank lines`); });
    Object.keys(C.WIND || {}).filter(k => !keys.includes(k)).forEach(k => bad(`WIND ${k}: there is no such thread`));
    C.CONTEXT.forEach(c => { const w = (C.WIND_FACT || {})[c.id]; if (!w || !at(w.m, w.q)) bad(`WIND_FACT ${c.id}: missing, or its line is not in the moment`); }); }
  Object.entries(C.PARTS || {}).forEach(([n, p]) => p.parts.forEach((x, i) => { const d = (C.DARK || {})[`${n}.${i + 1}`]; if (!d || !d.ask || !(d.w || []).length || d.w.some(w => /[^a-z0-9 +]/.test(w))) bad(`DARK ${n}.${i + 1}: needs an ask, and words in plain lower case`); }));
  Object.entries(C.SIGNPOST || {}).forEach(([k, p]) => p.arms.forEach(arm => { const at = `SIGNPOST.${k}.${arm.id}`; if (!arm.t || arm.go.length < 2 || arm.go.length > 3) bad(`${at}: an arm needs words and two or three places`); if (new Set(arm.go.map(g => g[0])).size !== arm.go.length) bad(`${at}: the same place twice`); arm.go.forEach(g => { if (!g[1] || !g[2]) bad(`${at}: ${g[0]} needs a name and a reason`); }); }));
  (C.SLIPS || []).forEach((x, i) => { const at = `SLIPS[${i}]`, jobs = (C.SLIP_JOBS || []).map(j => j[0]); if (!(C.LANTERN || {})[x.m]) bad(`${at}: no slide ${x.m}`); (x.s || []).forEach((s, j) => { if (!jobs.includes(s.job)) bad(`${at}.s[${j}]: job ${s.job}`); if (![s.ao, s.or || "1"].every(a => ["1", "2", "3"].includes(a))) bad(`${at}.s[${j}]: ao`); if (!s.t || !s.clue || !s.why) bad(`${at}.s[${j}]: t, clue or why is missing`); }); });
  (C.LEAPS || []).forEach((l, i) => { const at = `LEAPS[${i}]`; if (!PQ_IDS.has(l.pq)) bad(`${at}: ${l.pq} is not in PASTQ`); if ((l.to || []).filter(t => t.k === "best").length !== 1) bad(`${at}: needs one best leap`); if ((l.bridge || []).length !== 3) bad(`${at}: needs three parts to the bridge`); });
  Object.entries(C.WARM || {}).forEach(([n, l]) => l.forEach(q => { if (!inNovel(flat(q))) bad(`WARM.${n}: not word for word in the novella: ${q}`); }));
  (C.METHODS || []).forEach((x, i) => { const at = `METHODS[${i}]`; if (!C.TERMS[x.id]) bad(`${at}: ${x.id} is not a term`); if (x.short && !BY[x.q].text.includes(x.short)) bad(`${at}: short is not in ${x.q}: ${x.short}`); if (!x.ask || !x.does || !x.more) bad(`${at}: something is missing`); });
  (C.CONTEXT || []).forEach(c => { const w = (C.WITHFACT || {})[c.id]; if (C.WITHFACT && !w) bad(`WITHFACT: ${c.id} is missing`); else if (w && !inNovel(flat(w.line.replace(/\.$/, ""))) && !segOk(w.line)) bad(`WITHFACT.${c.id}: not word for word in the novella: ${w.line}`); });
  (C.ELBOW || []).forEach((x, i) => { const at = `ELBOW[${i}]`, K = (C.ELBOW_AT || []).map(a => a[0]); if (!inNovel(flat(x.q))) bad(`${at}: not word for word in the novella: ${x.q}`); if (![x.at, x.or || x.at].every(k => K.includes(k))) bad(`${at}: place ${x.at}`); if ((x.fx || []).length !== 2 || !x.no || !x.why || !x.more) bad(`${at}: something is missing`); });
  ["person", "act"].forEach(k => (k === "person" ? C.PEOPLE : C.ACTS).forEach(p => { const id = p.id || p.n; if (!((C.PLAINLY || {})[k] || {})[id]) bad(`PLAINLY.${k}.${id} is missing`); if (k === "person" && !(C.FINISH || {})[id]) bad(`FINISH.${id} is missing`); }));
  (C.EYES || []).forEach((e, i) => { const at = `EYES[${i}]`, n = (e.s || []).filter(s => s.made).length; if (n < 2) bad(`${at}: needs at least two invented sentences`); (e.s || []).forEach((s, j) => { if (!s.made && !inNovel(clean(s.p || ""))) bad(`${at} sentence ${j}: “${s.p}” is not in the novella`); }); });
  /* A whole lesson: the reading exists, the line to look at is a bank line, and there is a line for each side */
  const PARA = n => (((C.TEXT || {}).staves || C.TEXT || []).find(t => +t.n === n) || {}).p || [];
  (C.LESSONS || []).forEach((l, i) => { const at = `LESSONS[${i}]`; if (!BY[l.line]) bad(`${at}: ${l.line} is not in QUOTES`);
    (l.read || []).forEach(([n, a, b]) => { if (!(a <= b) || !PARA(n)[a] || !PARA(n)[b]) bad(`${at}: Stave ${n} has no paragraphs ${a} to ${b}`); });
    if ((l.hear || []).length !== 3 || (l.look || []).length !== 3 || (l.leave || []).length !== 3 || ((l.write || {}).ways || []).length !== 3) bad(`${at}: needs three of each`);
    [...((l.talk || {}).yes || []), ...((l.talk || {}).no || [])].forEach(x => { if (!inNovel(clean(x))) bad(`${at}.talk: “${x}” is not in the novella`); }); if (l.min && l.min.reduce((a, b) => a + b, 0) !== 50) bad(`${at}: the steps must come to 50 minutes`); });
  /* Theme pages: two rooms, both real moments. Strike a balance: six bank lines with a case on each side. Lose the frame: three goes, each with one kind of help */
  Object.entries(C.ROOMS || {}).forEach(([k, r]) => { const at = `ROOMS.${k}`; if (!(C.IDEAS || []).some(i => i.id === k)) bad(`${at}: not a theme`); [r.a, r.b].forEach(x => { const [n, m] = x.m.split("."); if (!(((C.PARTS || {})[n] || {}).parts || [])[m - 1]) bad(`${at}: ${x.m} is not a moment`); }); });
  (C.BALANCE || []).forEach((l, i) => { const at = `BALANCE[${i}] ${l.id}`, n = s => l.e.filter(e => e.side === s).length; l.e.forEach(e => { if (!BY[e.q]) bad(`${at}: ${e.q} is not in QUOTES`); }); if (l.e.length !== 6 || new Set(l.e.map(e => e.q)).size !== 6 || n("f") < 2 || n("a") < 2 || n("f") + n("a") + n("e") !== 6) bad(`${at}: needs six different lines, at least two on each side`); });
  (C.FADE || []).forEach((f, i) => { const at = `FADE[${i}] ${f.id}`; if (f.goes.length !== 3 || !f.goes[0].frame || !f.goes[1].start || !f.goes[2].jobs) bad(`${at}: needs a frame, then first words, then jobs`); f.goes.forEach(g => { if (!BY[g.q]) bad(`${at}: ${g.q} is not in QUOTES`); }); });
  (((C.SOON || {}).plans) || []).forEach(p => { if (!p.steps.length || p.steps.some(s => !(s.m > 0) || !s.t || !s.say)) bad(`SOON.${p.id}: each job needs minutes, a title and a line`); });
  if ((C.LETTER || []).length !== 5) bad("LETTER needs a part for each stave");
  // the places and their sounds: every line is word for word in the novella, and every id is a place
  const whole = (C.TEXT.staves || C.TEXT).flatMap(t => t.p).join("\n"), spots = new Set((C.PLACES || []).map(p => p.id));
  (C.PLACES || []).forEach(p => { if (!whole.includes(p.line)) bad(`PLACES.${p.id}: the line is not in the novella`); if (!spots.has(p.set)) bad(`PLACES.${p.id}: nothing called ${p.set}`); });
  (C.ACTS || []).forEach(x => { const P = (C.PARTS || {})[x.n]; if (P && P.parts && x.onstage.length !== P.parts.length) bad(`ACTS.${x.n}.onstage: ${x.onstage.length} entries for ${P.parts.length} moments`); });
  // Mark the extract: each mark is in its extract once, inside one paragraph and in order; each line from elsewhere is in its stave
  (C.PENCIL || []).forEach(p => { const x = C.EXTRACTS.find(e => e.id === p.x), T = x && C.TEXT.find(t => +t.n === +x.n), Q = x && C.PASTQ.find(q => q.id === x.pq); if (!T || !Q) return bad(`PENCIL.${p.x}: no such exam extract`);
    const ps = T.p.slice(x.from, x.to + 1); let last = -1; p.circ.forEach(w => { if (!Q.q.includes(w)) bad(`PENCIL.${p.x}: “${w}” is not in the question`); });
    p.marks.forEach((m, i) => { const k = ps.findIndex(s => s.includes(m.t)), n = ps.reduce((a, s) => a + s.split(m.t).length - 1, 0), at = k * 1e5 + (k < 0 ? 0 : ps[k].indexOf(m.t)); if (n !== 1) bad(`PENCIL.${p.x}.${i}: found ${n} times in the extract`); if (at <= last) bad(`PENCIL.${p.x}.${i}: out of order`); last = at + m.t.length;
      if (!C.PENCIL_ASK[m.k]) bad(`PENCIL.${p.x}.${i}: kind ${m.k}`); if (m.far && !C.TEXT.find(t => +t.n === m.far[0]).p.join(" ").includes(m.far[1])) bad(`PENCIL.${p.x}.${i}: the line from Stave ${m.far[0]} is not there`); });
    if (p.best.length !== 3 || p.best.some(i => !p.marks[i])) bad(`PENCIL.${p.x}: best needs three marks`); });
  (C.FITS || []).forEach(x => { if (!whole.includes(x.line)) bad(`FITS.${x.id}: the line is not in the novella`); if (!(C.PEOPLE || []).some(p => p.id === x.who)) bad(`FITS.${x.id}: nobody called ${x.who}`); if (new Set([x.loose[0], x.tight[0], x.fit[0]]).size !== 3 || x.fit.length !== 3) bad(`FITS.${x.id}: needs three different words, and a meaning`); });
  Object.entries(C.SOUNDS || {}).forEach(([k, s]) => { if (!spots.has(k)) bad(`SOUNDS.${k}: not a place`); if (!whole.includes(s.line)) bad(`SOUNDS.${k}: the line is not in the novella`); });
  (C.MOTTOES || []).forEach((m, i) => { const at = `MOTTOES[${i}]`; str(m.q, at + ".q"); str(m.a, at + ".a"); if (!(m.n >= 1 && m.n <= 5)) bad(`${at}: n must be a stave`); });
  (C.LINKS || []).forEach((l, i) => { const at = `LINKS[${i}]`; if (!BY[l.a] || !BY[l.b]) bad(`${at}: ${l.a} or ${l.b} is not in QUOTES`); else if (l.a >= l.b) bad(`${at}: a must come before b`); str(l.kind, `${at}.kind`); str(l.how, `${at}.how`); });
  (C.CASEBOARD || []).forEach((c, i) => { if (!PP.has(c.who)) bad(`CASEBOARD[${i}].who ${c.who} is not a person`); str(c.clue, `CASEBOARD[${i}].clue`); });
  (C.BLACKOUT || []).forEach((b, i) => { const t = (C.TEXT || []).find(x => x.n === b.stave), n = t ? t.p.filter(p => p.startsWith(b.find)).length : 0; if (n !== 1) bad(`BLACKOUT[${i}]: “${b.find}” must start exactly one paragraph of Stave ${b.stave} (found ${n})`); ["id", "label", "ask"].forEach(k => str(b[k], `BLACKOUT[${i}].${k}`)); });
  /* Untangle a sentence: the sentence without its markers is word for word in TEXT, with all three roles marked */
  (C.UNTANGLE || []).forEach((u, i) => { const at = `UNTANGLE[${i}]`, plain = flat(String(u.q || "").replace(/\{([^|}]+)\|[wvo]\}/g, "$1"));
    if (!NOVEL.some(p => p.includes(plain))) bad(`${at}: the sentence is not word for word in the novella: ${plain.slice(0, 60)}`);
    ["w", "v", "o"].forEach(r => { if (!new RegExp("\\{[^|}]+\\|" + r + "\\}").test(u.q)) bad(`${at}: no {…|${r}} marker`); });
    if (!Array.isArray(u.a) || u.a.length !== 3) bad(`${at}: needs three questions in a`); str(u.p, `${at}.p`); if (u.k && u.k.length !== 3) bad(`${at}.k needs three labels`); });
  /* Find and fix: kinds exist, mistakes have why and fix; Two questions: past questions and extract exist, lines are in TEXT */
  (C.FIXIT || []).forEach((e, i) => { const at = `FIXIT[${i}] ${e.id}`; if (!PQ_IDS.has(e.pq)) bad(`${at}: pq ${e.pq} is not in PASTQ`);
    (e.p || []).flat().forEach((s, j) => { str(s.t, `${at} sentence ${j}`); str(s.why, `${at} sentence ${j}.why`); if (s.k) { if (!(C.FIX_TYPES || {})[s.k]) bad(`${at} sentence ${j}: kind ${s.k} is not in FIX_TYPES`); str(s.fix, `${at} sentence ${j}.fix`); } }); });
  (C.TWOQ || []).forEach((t, i) => { const at = `TWOQ[${i}]`; (t.qs || []).forEach(q => { if (!PQ_IDS.has(q)) bad(`${at}: ${q} is not in PASTQ`); });
    if (!(C.EXTRACTS || []).some(x => x.id === t.x)) bad(`${at}: extract ${t.x} is not in EXTRACTS`);
    (t.lines || []).forEach((l, j) => { if (!inNovel(clean(l.q))) bad(`${at} line ${j}: “${l.q}” is not in the novella`); if (![0, 1, 2].includes(l.to)) bad(`${at} line ${j}: to must be 0, 1 or 2`); str(l.why, `${at} line ${j}.why`); }); });
  if (C.POSTER) (C.POSTER.lines || []).forEach(id => { if (!BY[id]) bad(`POSTER.lines: ${id} is not in QUOTES`); });
  (C.PRINTS || []).forEach((f, i) => { str(f.route, `PRINTS[${i}].route`); str(f.sel, `PRINTS[${i}].sel`); str(f.hint, `PRINTS[${i}].hint`); });
  (C.RESOURCES || []).forEach((r, i) => { str(r.title, `RESOURCES[${i}].title`); if (!/^https:\/\//.test(r.url || "")) bad(`RESOURCES[${i}].url must start https://`); });
  (C.EDNA || []).forEach(e => { if (["tap", "visit", "look"].includes(e.how) && !String(e.arg || "").trim()) bad(`EDNA ${e.id}: ${e.how} needs arg`); if (e.how === "look" && !BY[e.arg]) bad(`EDNA ${e.id}: look arg ${e.arg} is not in QUOTES`); });
}
/* Topper’s list (EDNA): the engine implements these mechanic ids (src/features/secrets.js) */
const HOWS = ["type", "bell3", "edna-corner", "dim", "morning", "props-all", "tap", "visit", "look", "evening", "perfect-who", "konami"];
const seenEdna = new Set();
(C.EDNA || []).forEach((e, i) => {
  if (seenEdna.has(e.id)) bad(`EDNA[${i}]: duplicate id ${e.id}`); seenEdna.add(e.id);
  if (!HOWS.includes(e.how)) bad(`EDNA ${e.id}: how “${e.how}” is not a mechanic the engine implements (${HOWS.join(", ")})`);
  if (e.how === "type" && !String(e.arg || "").trim()) bad(`EDNA ${e.id}: a typed secret needs arg (the word)`);
  ["riddle", "hint", "reveal"].forEach(k => str(e[k], `EDNA ${e.id}.${k}`));
});
const modelsN = (C.MODELS || []).length, qs = new Set((C.MODELS || []).map(m => m.qid));
(C.MODELS || []).forEach((m, i) => {
  if (m.qid && !PQ_IDS.has(m.qid)) bad(`MODELS[${i}]: qid ${m.qid} is not in PASTQ`);
  (m.ao || []).forEach(a => { if (a.span && m.text && !m.text.includes(a.span)) bad(`MODELS[${i}]: annotation span “${a.span}” is not in the paragraph`); });
});
console.log(`  ${QUOTES.length} quotations in the bank (${QUOTES.filter(q => q.ex).length} with Look closer), ${nq} references and quotations checked, ${modelsN} models across ${qs.size} question${qs.size === 1 ? "" : "s"}`);

/* Yes and No: every question names real answers, and no two answers may be alike in every question, or the game could not be won */
if (C.YESNO) { const ids = Object.keys(C.YESNO.think), sig = {};
  C.YESNO.ask.forEach(([k, , l]) => l.forEach(x => { if (!C.YESNO.think[x]) bad(`YESNO.${k}: ${x} is not in think`); }));
  ids.forEach(x => { const s = C.YESNO.ask.map(a => +a[2].includes(x)).join(""); if (sig[s]) bad(`YESNO: ${x} and ${sig[s]} have the same answers`); sig[s] = x;
    const n = C.YESNO.think[x].st; [["s1", 1], ["s3", 3]].forEach(([k, v]) => { const a = C.YESNO.ask.find(q => q[0] === k); if (a && a[2].includes(x) !== (n === v)) bad(`YESNO: ${x} is first met in Stave ${n}, but ${k} says otherwise`); }); }); }

/* ---------- 2. views ---------- */
if (process.env.QUOTES_ONLY) { console.log(failures ? `\n${failures} problem${failures === 1 ? "" : "s"}` : "\nQuotations OK"); process.exit(failures ? 1 : 0); }
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = null; } }
if (!pw) { console.log("Views: Playwright not found, skipped"); }
else {
  console.log("Views");
  let html = readFileSync(ROOT + "dist/tidings.html", "utf8");
  const TAIL = "\nboot();\n})();";
  if (!html.includes(TAIL)) { bad("dist/tidings.html: cannot find the end of the page script"); }
  html = html.replace(TAIL, "\nwindow.__td={EGGS,eggMech,EDL,PRL};" + TAIL);
  const dir = mkdtempSync(join(tmpdir(), "tidings-views-"));
  const FILE = join(dir, "test.html");
  writeFileSync(FILE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
  const P0 = (C.PASTQ || [])[0] || {}, P1 = (C.PASTQ || [])[1] || P0, PR0 = "pr-01", M0 = ((C.MODELS || [])[0] || {}).qid || P0.id;
  const fixed = ["home", "start", "listen", "places", "places.8", "games.shut", "games.fit", "pencil", "pencil.q2020.you", "pastq.practice", "play", "read", "read.3.p3", "read.4.40", "read.1.p9", "people", "ideas", "context", "quotes", "steps", "exam", "pastq", "decode", "models", "essays", "essays.poor-4.side", "organiser.print", "games.fifteen", "games.carol", "games.cake", "games.eight", "games.eyes", "games.elbow", "games.desk", "games.dark", "games.untangle", "critics", "write.leap", "lesson", "lesson.3", "lesson.1.2", "lesson.3.3", "lesson.6.5", "sheets", "sheets.mine", "sheets.lesson.2", "sheets.stave.4", "sheets.extract", "sheets.plan", "sheets.line", "sheets.quiz", "sheets.eight", "sheets.faces", "homework", "homework.4.2", "homework.exam.1", "parts", "parts.joe", "recap", "recap.2", "letter", "glossary", "soon", "soon.ten.1", "soon.thirty.4", "soon.night.5", "soon.morning.3", "soon.ten.done", "write.ledger", "write.fade", "write.slips", "clock", "planner", "games", "games.who", "games.order", "games.tf", "games.thennow", "games.chain", "games.prompt", "games.review", "games.gap", "games.grade", "games.cards", "games.blackout", "games.pick", "games.pick.2017-ss", "games.link", "games.ladder", "games.ladder.chain", "games.heart", "games.class", "word", "word.cold.warm", "word.ghost", "write.context", "write.open", "with.1.1", "with.3.3", "with.9.9", "extract", "extract.x7.p-scrooge", "extract.x9.m-cold", "extract.nope", "extract.c2-84-87", "extract.c9-1-2", "trace", "trace.person.scrooge", "trace.idea." + (((C.IDEAS || [])[0] || {}).id), "arcs", "write", "write.thesis", "write.plan", "write.worked", "write.upgrade", "write.check", "write.fix", "write.twoq", "write.drc", "write.timed", "organiser", "organiser.cards", "organiser.hunt", "book", "classroom", "edna", "act.nope", "read.nope", "person.nobody", "idea.nothing", "steps.9.nope"];
  const routes = fixed.concat((C.ACTS || []).flatMap(a => ["act." + a.n, "read." + a.n]), (C.PEOPLE || []).map(p => "person." + p.id), (C.IDEAS || []).map(i => "idea." + i.id),
    ["ideas..debates", "context..fixes", "exam..frames", "exam..practice", "models." + M0, "steps.1." + PR0, "decode." + PR0, "pastq..y2025"],
    ["steps.story", "steps.story.10", "steps.people", "steps.ideas", "steps.quotes", "steps.essay", "steps.teachers"].concat((C.SBS_PEOPLE || []).map(p => "steps.people." + p.id), (C.SBS_IDEAS || []).map(i => "steps.ideas." + i.id), (C.SBS_Q || []).map(q => "steps.quotes." + q.qid), (C.PASTQ || []).slice(0, 2).map(p => "steps.essay." + p.id)),
    (C.PASTQ || []).slice(0, 3).flatMap(p => ["steps.1." + p.id, "steps.6." + p.id, "decode." + p.id, "models." + p.id]));
  const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  for (const w of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.route("**/fonts.googleapis.com/**", r => r.abort());
    await page.route("**/fonts.gstatic.com/**", r => r.abort());
    const errs = [];
    page.on("pageerror", e => errs.push(e.message));
    page.on("console", m => { if (m.type() === "error" && !/fonts|net::|Failed to load resource/.test(m.text())) errs.push(m.text()); });
    await page.goto("file://" + FILE); await page.waitForTimeout(300);
    if (errs.length) bad(`${w}px load: ${errs.join(" | ")}`);
    // the secrets mechanics are recognised
    const eg = await page.evaluate(() => window.__td.EDL.map(e => ({ id: e.id, how: e.how, m: window.__td.eggMech(e) })));
    eg.forEach(e => { if (e.m.mech === "type" && e.how !== "type") bad(`EDNA ${e.id}: the engine does not recognise how:"${e.how}"`); if (e.m.mech === "type" && !(e.m.words || []).length) bad(`EDNA ${e.id}: no word to type`); });
    for (const show of [1, 3]) {
      await page.evaluate(v => { const b = document.querySelector(`[data-act="setShow"][data-v="${v}"]`); if (b) b.click(); }, show);
      for (const r of routes) {
        errs.length = 0;
        await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(70);
        const info = await page.evaluate(() => {
          const m = document.querySelector("#main"), e = m && m.querySelector(".empty b");
          const txt = m ? m.textContent : "";
          const stray = (txt.match(/\[object \w+\]|\bundefined\b|\bnull\b|\bNaN\b|\b(?:qid|revealOrder|byAct|sixSentences|doNow|WHOSAID|MODEL_NOTE)\b/g) || []);
          const emptyPanels = [...document.querySelectorAll("#main .panel, #main details.fold")].filter(p => { const h = p.querySelector(".ph3, summary"); return (p.textContent.replace(h ? h.textContent : "", "").trim().length < 2) && !p.querySelector("img,svg,input,textarea,button"); }).map(p => (p.querySelector(".ph3, summary") || p).textContent.trim().slice(0, 40));
          return { sx: document.documentElement.scrollWidth > innerWidth + 1, broke: !!e && e.textContent === "Something went wrong", len: m ? m.innerText.length : 0, stray: [...new Set(stray)], emptyPanels };
        });
        if (errs.length) bad(`${w}px show ${show} #${r}: ${errs.slice(0, 2).join(" | ")}`);
        if (info.broke) bad(`${w}px show ${show} #${r}: the view did not render`);
        if (info.sx) bad(`${w}px show ${show} #${r}: the page scrolls sideways`);
        if (info.len < 60) bad(`${w}px show ${show} #${r}: the view is nearly empty`);
        if (info.stray.length) bad(`${w}px show ${show} #${r}: stray text in the page: ${info.stray.join(", ")}`);
        if (info.emptyPanels.length) bad(`${w}px show ${show} #${r}: empty panel: ${info.emptyPanels.join(", ")}`);
      }
      // Look closer, for every quotation that has it (first four at Must know, all at Stretch), and with Recall on
      const ids = QUOTES.filter(q => q.ex).map(q => q.id);
      for (const id of show === 3 ? ids : ids.slice(0, 4)) {
        errs.length = 0;
        await page.evaluate(i => { location.hash = "quotes"; }, id); await page.waitForTimeout(40);
        await page.evaluate(i => { const b = document.createElement("button"); b.dataset.act = "explode"; b.dataset.q = i; document.body.appendChild(b); b.click(); b.remove(); }, id);
        await page.waitForTimeout(40);
        const d = await page.evaluate(() => { const x = document.querySelector("#dlg"); return { open: x.open, sx: x.scrollWidth > x.clientWidth + 1, len: x.innerText.length }; });
        if (errs.length) bad(`${w}px show ${show} look closer ${id}: ${errs.slice(0, 2).join(" | ")}`);
        if (!d.open || d.len < 40) bad(`${w}px show ${show} look closer ${id}: the dialog did not open`);
        if (d.sx) bad(`${w}px show ${show} look closer ${id}: the dialog scrolls sideways`);
        const lens = await page.evaluate(() => ({ n: document.querySelectorAll("#dlg .xp-l").length }));
        if (lens.n !== 5) bad(`${w}px show ${show} look closer ${id}: expected five lenses, found ${lens.n}`);
        await page.keyboard.press("Escape");
      }
    }
    // Recall on: a few views, no errors
    await page.evaluate(() => { const b = document.querySelector('[data-act="setRecall"]'); if (b && !document.documentElement.hasAttribute("data-recall")) b.click(); });
    for (const r of ["play", "act.1", "read.1", "person." + ((C.PEOPLE || [])[0] || {}).id, "quotes", "soon", "games.who", "exam", "steps.1." + P0.id, "steps.3." + P0.id, "steps.4." + P0.id, "context", "ideas", "models." + M0, "glossary", "games.order", "games.gap", "games.blackout", "trace.person.scrooge", "arcs", "write.check", "organiser", "classroom"]) {
      errs.length = 0; await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(60);
      if (errs.length) bad(`${w}px recall #${r}: ${errs.slice(0, 2).join(" | ")}`);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) bad(`${w}px recall #${r}: the page scrolls sideways`);
    }
    await page.close();
  }
  await browser.close();
  console.log(`  ${routes.length} views at 1280 and 390, Show at Must know and Stretch, Look closer, and Recall`);
}
console.log(failures ? `\n${failures} problem${failures === 1 ? "" : "s"}` : "\nAll clear");
process.exit(failures ? 1 : 0);
