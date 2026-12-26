// Saved work checks: export, import, merge, refusals, undo, reserved keys. Run: npm run check:savedwork
// (builds dist/tidings.html first). Needs Playwright + Chromium (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chrome).
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }
let html = readFileSync(new URL("../dist/tidings.html", import.meta.url), "utf8");
const TAIL = "\nboot();\n})();";
if (!html.includes(TAIL)) throw new Error("dist/tidings.html: cannot find the end of the page script");
html = html.replace(TAIL, "\nwindow.__sw={swAllowed,swRule,swParse,SW_VER};" + TAIL);
const dir = mkdtempSync(join(tmpdir(), "tidings-sw-"));
const FILE = join(dir, "test.html");
writeFileSync(FILE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
const URL_ = "file://" + FILE;
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let failures = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { failures++; console.log("  ✗ " + m); } };
const J = JSON.stringify;
const ALL_ERRORS = [];
async function fresh(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  // the evening and morning secrets depend on the clock; pin the hour to midday so a run after 18:00 finds no secret of its own
  await ctx.addInitScript(() => { Date.prototype.getHours = function () { return 12; }; });
  if (opts.init) await ctx.addInitScript(opts.init);
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts|ERR_FAILED|net::|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.route("**/fonts.googleapis.com/**", r => r.abort());
  await page.goto(URL_); await page.waitForTimeout(400);
  return { ctx, page, errors };
}
const done = async ({ ctx, errors }, label) => { ok(!errors.length, "no console errors in " + label + (errors.length ? ": " + errors.join("; ") : "")); ALL_ERRORS.push(...errors); await ctx.close(); };
const seed = async (page, S) => { await page.evaluate(S => { for (const [k, v] of Object.entries(S)) localStorage.setItem(k, v); }, S); await page.reload(); await page.waitForTimeout(400); };
const snap = page => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^td[3-9]?-/.test(k) && !/^td-(sw-|ver$)/.test(k)) o[k] = localStorage.getItem(k); } return o; });
const get = async (page, k) => J_(await page.evaluate(k => localStorage.getItem(k), k));
const J_ = s => s == null ? undefined : JSON.parse(s);
const openSW = async page => { await page.evaluate(() => { location.hash = "#book"; }); await page.waitForSelector(".bp-sw [data-sw-open]"); await page.click(".bp-sw [data-sw-open]"); await page.waitForSelector("#dlg-sw[open]"); };
const pasteImport = async (page, text) => { await page.click("#dlg-sw .sw-paste summary"); await page.fill("#sw-in", text); await page.click('[data-sw="check"]'); };
const msg = page => page.textContent("#sw-m-in");
const apply = async page => { await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(900); };
const doc = (data, over = {}) => J({ app: "tidings", kind: "my-work", format: 1, ver: 1, exportedAt: new Date().toISOString(), from: "https://example.claudeusercontent.com", data, ...over });
const str = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? v : J(v)]));

// This device (after the page has added its own defaults) and the file to bring in
const KA = { id: "q01", p: "q01", q: "Alas", l: "3", t: 1 }, KB = { id: "q02", p: "q02", q: "Burn", l: "", t: 2 }, KC = { id: "q03", p: "q03", q: "Cold", l: "9", t: 3 };
const rec = (n, b = 1) => ({ b, d: 100 + n, w: 0, n });
const DEV = str({
  "td-u-saved": [KA, KB], "td-u-words": [{ w: "Alas", m: "a cry of grief", h: "" }], "td-u-eggs": ["unsinkable"],
  "td-u-studied": { wwtp: true, lp: false }, "td-u-rc": { a: rec(2), c: rec(5) },
  "td-u-notes": { wwtp: { a: "mine", only: "here" } }, "td-u-self": { "271.x": 2 }, "td-set": { size: "s", show: 2 }
});
const FIL = str({
  "td-u-saved": [KB, KC], "td-u-words": [{ w: "ALAS", m: "other", h: "x" }, { w: "Beta", m: "second", h: "" }], "td-u-eggs": ["unsinkable", "goole"],
  "td-u-studied": { wwtp: false, lp: true, fb: true }, "td-u-rc": { a: rec(7), c: rec(2), e: rec(1) },
  "td-u-notes": { wwtp: { a: "theirs", new: "file only" }, lp: { z: "extra" } }, "td-u-self": { "271.x": 3, "271.y": 1 }, "td-set": { size: "l", show: 1, theme: "hard" }
});

console.log("1. Export: shape, allowed keys, reserved keys");
{ const t = await fresh();
  await seed(t.page, { ...DEV, "rk10-x": "1", "td2-x": "1", "td-sw-undo": "{}", "td-sw-return": "{}", "td-sw-other": "1", "lf-mine": "[]", "td4-extra": "kept" });
  await openSW(t.page);
  ok(await t.page.isVisible(".bp-sw [data-sw-open]") && /my work/i.test(await t.page.textContent(".bp-sw [data-sw-open]")), "Save or move my work is on the ex libris (and in Settings)");
  const [dl] = await Promise.all([t.page.waitForEvent("download"), t.page.click('[data-sw="save"]')]);
  ok(/^tidings-my-work-\d{4}-\d\d-\d\d\.json$/.test(dl.suggestedFilename()), "file name " + dl.suggestedFilename());
  const d = JSON.parse(readFileSync(await dl.path(), "utf8")), ks = Object.keys(d.data);
  ok(d.app === "tidings" && d.kind === "my-work" && d.format === 1 && d.ver === 1 && d.count === ks.length && typeof d.exportedAt === "string" && d.from === "file" && /Tidings/.test(d.note) && !/Commonplace|Hereafter|Macbeth/i.test(readFileSync(await dl.path(), "utf8")), "document shape and naming");
  ok(ks.every(k => /^td[3-9]?-./.test(k) && typeof d.data[k] === "string") && ks.join() === [...ks].sort().join(), "only allowed keys, string values, sorted");
  ok(["td-set", "td-u-saved", "td-u-words", "td-u-eggs", "td-u-notes", "td4-extra"].every(k => ks.includes(k)), "work and settings present");
  ok(!ks.some(k => /^rk10-|^td2-|^td-sw-|^lf-/.test(k)) && !ks.includes("td-ver"), "td-ver, td-sw-…, rk10-, td2- and other apps' keys never exported");
  ok(await t.page.evaluate(() => { const a = window.__sw.swAllowed; return a("td-u-saved") && a("td-set") && a("td3-a") && a("td9-z") && !a("rk10-a") && !a("td1-a") && !a("td2-a") && !a("td-ver") && !a("td-sw-undo") && !a("td-sw-x") && !a("td-") && !a("lf-a") && !a(5); }), "swAllowed accepts td-, td3-…td9- and refuses the rest");
  await done(t, "export"); }

console.log("2. Import into an empty browser");
{ const t = await fresh(); await t.page.evaluate(() => { location.hash = "#home"; });
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  ok(await t.page.isVisible("#sw-h-prev"), "preview shown");
  const prev = await t.page.textContent(".sw-prev"); ok(/Kept lines and words/.test(prev) && /Notes and drafts/.test(prev) && /Progress and review/.test(prev) && /Secrets/.test(prev) && /Settings/.test(prev), "categories listed");
  await apply(t.page);
  const s = await snap(t.page);
  ok(J(J_(s["td-u-saved"]).map(x => x.id)) === J([KB.id, KC.id]) && J_(s["td-u-words"]).length === 2 && J_(s["td-u-eggs"]).length === 2, "saved, words and eggs came in");
  ok(J(J_(s["td-u-studied"])) === FIL["td-u-studied"] && J(J_(s["td-u-rc"])) === FIL["td-u-rc"] && J(J_(s["td-u-notes"])) === FIL["td-u-notes"], "studied, review records and notes came in unchanged");
  const set = J_(s["td-set"]); ok(set.size === "l" && set.theme === "hard" && set.show === 1, "settings came in (this device held only defaults)");
  ok(await t.page.evaluate(() => document.documentElement.dataset.size) === "l", "text size applied after the reload");
  await t.page.waitForFunction(() => /Your work is in/.test(document.querySelector("#toast").textContent), null, { timeout: 4000 }).then(() => ok(true, "return message shown with toast()"), () => ok(false, "return message shown with toast()"));
  ok(!(await t.page.evaluate(() => localStorage.getItem("td-sw-return"))) && !!(await t.page.evaluate(() => localStorage.getItem("td-sw-undo"))), "return key cleared, undo copy kept");
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  ok(/Nothing new/.test(await t.page.textContent("#sw-sum")) && await t.page.isDisabled('[data-sw="apply"]'), "the same file again: nothing new");
  await done(t, "empty import"); }

console.log("3. Merge: each kind, keeping this device's on a clash, then undo");
{ const t = await fresh(); await seed(t.page, DEV);
  const before = await snap(t.page);
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  ok(await t.page.$$eval("input[data-swr]", r => r.length) >= 6, "choice radios shown for the notes and settings clashes");
  await apply(t.page);
  const s = await snap(t.page), n = J_(s["td-u-notes"]), set = J_(s["td-set"]);
  ok(J(J_(s["td-u-saved"]).map(x => x.id)) === J([KA.id, KB.id, KC.id]), "saved: de-duplicated by id, this device first");
  ok(J_(s["td-u-words"]).length === 2 && J_(s["td-u-words"])[0].m === "a cry of grief" && J_(s["td-u-words"])[1].w === "Beta", "words: de-duplicated by lower-case word (ALAS = Alas)");
  ok(J(J_(s["td-u-eggs"]).sort()) === J(["goole", "unsinkable"]), "eggs: a set");
  const st = J_(s["td-u-studied"]); ok(st.wwtp === true && st.lp === true && st.fb === true, "studied: true wins");
  const rc = J_(s["td-u-rc"]); ok(rc.a.n === 7 && rc.c.n === 5 && rc.e.n === 1, "review records: the larger n wins for each");
  ok(n.wwtp.a === "mine" && n.wwtp.only === "here" && n.wwtp.new === "file only" && n.lp.z === "extra", "notes: joined, a clash keeps this device's");
  ok(J_(s["td-u-self"])["271.x"] === 2 && J_(s["td-u-self"])["271.y"] === 1, "other nested objects join the same way");
  ok(set.size === "s" && set.show === 2 && set.theme === "hard", "settings: clash keeps this device's, a default is replaced by the file's");
  // undo restores exactly
  await openSW(t.page); await t.page.click('[data-sw="undo"]');
  ok(/Press again/.test(await t.page.textContent("#sw-m-undo")), "undo asks first");
  await Promise.all([t.page.waitForEvent("load"), t.page.click('[data-sw="undo"]')]); await t.page.waitForTimeout(700);
  const after = await snap(t.page);
  const diff = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(k => before[k] !== after[k] );   // 
  ok(!diff.length, "undo restores every key exactly" + diff.map(k => "\n      " + k + ": " + before[k] + " -> " + after[k]).join(""));
  ok(!(await t.page.evaluate(() => localStorage.getItem("td-sw-undo"))), "safety copy removed after undo");
  await done(t, "merge keep"); }

console.log("4. Merge: the pupil chooses the file's, per category");
{ const t = await fresh(); await seed(t.page, DEV);
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  await t.page.check('input[data-swr="settings"][value="file"]');
  await apply(t.page);
  let s = await snap(t.page), n = J_(s["td-u-notes"]), set = J_(s["td-set"]);
  ok(set.size === "l" && set.show === 1 && n.wwtp.a === "mine", "the file's for Settings only: settings replaced, notes kept");
  await t.page.evaluate(() => { for (const k of Object.keys(localStorage)) localStorage.removeItem(k); }); await seed(t.page, DEV);
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  await t.page.click('[data-sw="allfile"]');
  ok(/will change/.test(await t.page.textContent("#sw-sum")), "summary updates: " + (await t.page.textContent("#sw-sum")).slice(0, 50));
  await apply(t.page);
  s = await snap(t.page); n = J_(s["td-u-notes"]); set = J_(s["td-set"]);
  ok(n.wwtp.a === "theirs" && n.wwtp.only === "here" && n.wwtp.new === "file only" && set.size === "l" && J_(s["td-u-self"])["271.x"] === 3, "the file's for everything: clashing leaves replaced, the rest joined");
  ok(J_(s["td-u-rc"]).a.n === 7 && J_(s["td-u-studied"]).wwtp === true, "rules for review records and studied do not depend on the choice");
  await done(t, "merge file"); }

console.log("5. Malformed values, wrong app, newer version, junk");
{ const t = await fresh(); await seed(t.page, { "td-u-eggs": J(["doorbell"]) });
  const BAD = { "td-u-saved": J([{ id: 1, p: "x" }]), "td-u-words": "not json", "td-u-studied": J({ a: "yes" }), "td-u-rc": J({ a: { b: 1, d: 1, w: 1, n: "x" } }),
    "td-u-notes": J(["x"]), "td-u-plan": J({ a: { b: { c: { d: { e: { f: { g: { h: { i: { j: 1 } } } } } } } } } }), "td-set": J({ size: { a: 1 } }), "td-u-eggs": J(["goole", 5]),
    "rk10-a": "1", "td-ver": "9", "td-sw-undo": "{}", "lf-mine": "[]" };
  await openSW(t.page); await pasteImport(t.page, doc({ ...BAD, "td-u-meth": J({ wwtp: { u: 2 } }) }));
  const prev = await t.page.textContent(".sw-prev");
  ok(/12 items in the file were left out/.test(prev), "malformed and disallowed values reported as left out: " + (prev.match(/\d+ items in the file were left out/) || ["none"])[0]);
  await apply(t.page);
  const s = await snap(t.page);
  ok(J(J_(s["td-u-eggs"])) === J(["doorbell"]) && J(J_(s["td-u-saved"])) === "[]" && J(J_(s["td-u-studied"])) === "{}" && !("rk10-a" in s) && J_(s["td-u-meth"]).wwtp.u === 2, "only the well-formed value was written");
  ok((await t.page.evaluate(() => localStorage.getItem("td-ver"))) === "1", "td-ver untouched");
  ok(await t.page.evaluate(() => { const r = window.__sw.swParse(JSON.stringify({ app: "tidings", format: 1, data: { "__proto__": "x", "td-u-notes": '{"__proto__":{"a":"b"}}' } })); return r.err === "nothing" && ({}).a === undefined; }), "__proto__ is refused");
  for (const [label, text, re] of [
    ["wrong app", doc({ "lf-seen": "[1]" }, { app: "hereafter" }), /another app.*hereafter.*not Tidings/],
    ["newer version", doc({ "td-u-eggs": "[]" }, { ver: 2 }), /newer version of Tidings/],
    ["newer format", doc({ "td-u-eggs": "[]" }, { format: 2 }), /newer version of Tidings/],
    ["junk text", "hello, this is not saved work", /doesn’t look like saved work from Tidings/],
    ["a list", "[1,2,3]", /doesn’t look like saved work/],
    ["no saved work", doc({ "td-sw-undo": "{}" }), /no saved work from Tidings/],
    ["empty", "   ", /nothing to check/]]) {
    await openSW(t.page); await t.page.click("#dlg-sw .sw-paste summary").catch(() => {}); await t.page.fill("#sw-in", text); await t.page.click('[data-sw="check"]');
    ok(re.test(await msg(t.page)) && !(await t.page.isVisible(".sw-prev")), label + " refused: " + (await msg(t.page)).slice(0, 70));
    await t.page.keyboard.press("Escape"); }
  const after = await snap(t.page); ok(J_(after["td-u-eggs"])[0] === "doorbell", "refused imports changed nothing");
  await done(t, "refusals"); }

console.log("6. Wording, entry points and the storage warning");
{ const t = await fresh(); await openSW(t.page);
  const txt = await t.page.textContent("#dlg-sw");
  ok(/Tidings/.test(txt) && !/Commonplace|Hereafter|Macbeth/i.test(txt), "dialogue speaks of Tidings only");
  ok((await t.page.evaluate(() => window.__sw.swParse(JSON.stringify({ app: "tidings", format: 1, data: {} })).err)) === "nothing", "an empty file is refused");
  await t.page.keyboard.press("Escape");
  ok(await t.page.evaluate(() => document.activeElement.matches(".bp-sw [data-sw-open]")), "focus returns to the button that opened it");
  await t.page.evaluate(() => { location.hash = "#mywork"; }); await t.page.reload(); await t.page.waitForTimeout(900);
  ok(await t.page.isVisible("#dlg-sw[open]") && (await t.page.evaluate(() => location.hash)) === "#home", "#mywork opens the dialogue");
  await done(t, "dialogue");
  const b = await fresh({ init: "Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')}" });
  await b.page.waitForTimeout(300);
  ok(await b.page.isVisible("#sw-warn") && /isn’t being saved/.test(await b.page.textContent("#sw-warn")), "blocked storage shows the warning");
  await b.page.click('#sw-warn [data-sw="hide"]'); ok(!(await b.page.isVisible("#sw-warn")), "the warning can be hidden");
  await done(b, "blocked storage"); }

console.log("Closing: what was just typed is kept, and nothing old is written back");
{ const t = await fresh(); const ty = (page, k, v) => page.evaluate(([k, v]) => { let a = document.querySelector("#zz-ta"); if (!a) { a = document.createElement("textarea"); a.id = "zz-ta"; document.querySelector("#main").append(a); } a.dataset.store = "notes." + k; a.value = v; a.dispatchEvent(new Event("input", { bubbles: true })); }, [k, v]);
  await ty(t.page, "zz1", "typed, then reloaded"); await t.page.reload(); await t.page.waitForTimeout(500);
  ok((await get(t.page, "td-u-notes")).zz1 === "typed, then reloaded", "typed and reloaded at once: kept");
  await ty(t.page, "zz2", "typed, then left"); await t.page.goto("about:blank"); await t.page.goto(URL_); await t.page.waitForTimeout(500);
  ok((await get(t.page, "td-u-notes")).zz2 === "typed, then left", "typed and left at once: kept");
  await ty(t.page, "zz3", "typed, then hidden"); const now = await t.page.evaluate(() => { Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true }); document.dispatchEvent(new Event("visibilitychange")); delete document.visibilityState; return localStorage.getItem("td-u-notes"); });
  ok(J_(now).zz3 === "typed, then hidden", "hidden (a phone putting the tab away): saved in the same moment");
  const p2 = await t.ctx.newPage(); await p2.goto(URL_); await p2.waitForTimeout(500); await t.page.waitForTimeout(400); await ty(p2, "zz4", "from the other tab"); await p2.waitForTimeout(500);
  await t.page.goto("about:blank"); ok((await get(p2, "td-u-notes")).zz4 === "from the other tab", "a tab with nothing waiting closes without writing over another tab's work");
  await p2.close(); await t.page.goto(URL_); await t.page.waitForTimeout(500);
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  const was = await t.page.evaluate(() => { document.querySelector('[data-sw="apply"]').click(); const n = localStorage.getItem("td-u-notes"); let a = document.createElement("textarea"); a.dataset.store = "notes.zz5"; a.value = "too late"; document.querySelector("#main").append(a); a.dispatchEvent(new Event("input", { bubbles: true })); const s = document.querySelector('[data-act="setShow"][data-v="3"]'); if (s) s.click(); return n; });
  await t.page.waitForEvent("load").catch(() => {}); await t.page.waitForTimeout(900);
  const n5 = await get(t.page, "td-u-notes"); ok(J(n5) === was && n5.lp.z === "extra" && !n5.zz5, "typing in the moment after an import cannot put the old copy back over it");
  await done(t, "closing"); }

await browser.close();
console.log(failures ? "\n" + failures + " check(s) FAILED" : "\nAll saved-work checks passed");
process.exit(failures ? 1 : 0);
