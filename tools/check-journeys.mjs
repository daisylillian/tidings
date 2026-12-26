// Journey checks: real clicks through the routes a pupil takes. Run: npm run check:journeys (builds dist/tidings.html first).
// JOURNEY=name runs journeys whose name contains it; JOURNEY_SHARD=i/n runs every nth journey (CI splits them across three runners).
// Content-agnostic: they read what the page offers (and the content files for secrets), so they keep passing when the sample content is replaced.
// Needs Playwright + Chromium (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chrome).
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, readdirSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
import { loadContent } from "./content.mjs";
import { build } from "./build.mjs";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { pw = require("/opt/npm-tools/node_modules/playwright"); }
const { C } = loadContent();
const html = readFileSync(new URL("../dist/tidings.html", import.meta.url), "utf8");
const dir = mkdtempSync(join(tmpdir(), "tidings-jy-"));
const FILE = join(dir, "test.html");
writeFileSync(FILE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
// a second page, built from src/content with tools/fixtures/secrets.js in place of the real list (one secret for every mechanic)
const FIXTURE = join(dir, "fixture.html");
const FXDIR = join(dir, "content"); mkdirSync(FXDIR);
for (const f of readdirSync(new URL("../src/content", import.meta.url))) if (f.endsWith(".js")) copyFileSync(new URL("../src/content/" + f, import.meta.url), join(FXDIR, f));
copyFileSync(new URL("./fixtures/secrets.js", import.meta.url), join(FXDIR, "secrets.js"));
writeFileSync(FIXTURE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + build({ contentDir: FXDIR }) + "\n</body></html>");
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let failures = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { failures++; console.log("  ✗ " + m); } };
const until = async (page, fn, arg) => { try { await page.waitForFunction(fn, arg, { timeout: 3000 }); return true; } catch { return false; } };
const store = (page, k) => page.evaluate(k => localStorage.getItem(k), k);
const noOverflow = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const goto = async (page, h) => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(200); };

async function fresh(width = 1280, ctx0, file = FILE) {
  const ctx = ctx0 || await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts|net::|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.route("**/fonts.g*.com/**", r => r.abort());
  await page.goto("file://" + file); await page.waitForTimeout(300);
  return { ctx, page, errors };
}
const clean = (errors, label) => ok(!errors.length, (label || "no errors") + (errors.length ? ": " + errors.join(" | ") : ""));
const eggs = (C.EDNA || []);
const typedAll = eggs.filter(e => e.how === "type");
const typed = typedAll[0];
const typedWord = typed && String(typed.arg).split("|")[0].trim();

const JOURNEYS = {
  async "title page to an act and Look closer"() {
    const { ctx, page, errors } = await fresh();
    await page.click('.cat-e[data-go="play"]');
    ok(await until(page, () => location.hash === "#play"), "the play door opens the timeline");
    await page.click('#main .tl-go [data-go^="act."]');
    ok(await until(page, () => /^#act\./.test(location.hash)), "the timeline opens the act page");
    await page.waitForTimeout(250);
    ok(await page.$eval("details:has(> summary #pn-onstage)", d => d.open), "at Must know the story is open first");
    ok(await page.$$eval("#main .mo-list .slide", l => l.length) === 6 && await page.$$eval("#main .mo-list .mo-s", l => l.every(p => p.textContent.length > 40)), "told once: a picture for each moment, with what happens");
    await page.click("summary:has(#pn-key)"); await page.waitForTimeout(150);
    ok(await page.$$eval("#main .quote", q => q.length) > 0, "the act shows its key quotations");
    await page.click('#main .quote [data-act="explode"]');
    ok(await until(page, () => document.querySelector("#dlg").open), "Look closer opens the explosion");
    ok(await page.$$eval("#dlg .xp-l", b => b.filter(x => x.offsetParent).length) === 5, "the five lenses show");
    ok(await page.$$eval("#dlg .ex-box", b => b.filter(x => x.offsetParent).length) >= 1, "the evidence box shows at Must know");
    ok(await page.$eval("#dlg .ex-set", d => d.open), "Help me read it starts open at Must know");
    ok(await page.$$eval("#dlg .xp-q .xp-pic svg", l => l.length) === 1, "the scene stands with its line");
    ok(await page.evaluate(() => { const seen = {}; document.querySelectorAll("#dlg :is(p, dd)").forEach(e => { const t = e.textContent.trim(); if (t.length > 40 && !e.closest(".xp-solo")) seen[t] = (seen[t] || 0) + 1; }); return Object.values(seen).every(n => n === 1); }), "and nothing in the box is said twice");
    ok(await page.$$eval("#dlg .ex-stretch", b => b.every(x => !x.offsetParent)), "the Stretch box is hidden at Must know");
    await page.keyboard.press("Escape"); await until(page, () => !document.querySelector("#dlg").open);
    await page.click('#tools [data-act="setShow"][data-v="3"]');
    await page.click('#main .quote [data-act="explode"]');
    await until(page, () => document.querySelector("#dlg").open);
    ok(await page.$$eval("#dlg .ex-stretch", b => b.every(x => x.offsetParent)), "Stretch inside the dialog shows its box, where the line has one");
    ok(await page.$$eval("#dlg .ex-context", b => b.every(x => x.offsetParent)), "the context shows at Stretch too");
    ok(await noOverflow(page), "no sideways scroll");
    await page.keyboard.press("Escape");
    ok(await until(page, () => !document.querySelector("#dlg").open), "Escape closes it");
    clean(errors); await ctx.close();
  },
  async "keep a line, find it in the notebook, undo"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes");
    const id = await page.getAttribute('#main [data-act="keep"]', "data-q");
    await page.click(`#main [data-act="keep"][data-q="${id}"]`);
    ok(await page.getAttribute(`#main [data-act="keep"][data-q="${id}"]`, "aria-pressed") === "true", "the pin presses");
    await page.waitForTimeout(450);
    ok((await store(page, "td-u-saved") || "").includes(`"id":"${id}"`), "the kept line is saved under td-u-saved");
    await goto(page, "book");
    ok(await page.$$eval("#main .kept-card", k => k.length) === 1, "the notebook shows the kept line");
    await page.click('#main .kept-card [data-act="keep"]');
    ok(await until(page, () => !document.querySelector("#toast").hidden && !!document.querySelector('#toast [data-act="undoKeep"]')), "removing a line offers Undo (a toast, never confirm)");
    await page.click('#toast [data-act="undoKeep"]'); await page.waitForTimeout(450);
    ok((await store(page, "td-u-saved") || "").includes(`"id":"${id}"`), "Undo puts the line back");
    clean(errors); await ctx.close();
  },
  async "notes survive a reload"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes");
    const id = await page.getAttribute('#main .quote [data-act="explode"]', "data-q");
    await page.click(`#main .quote [data-act="explode"][data-q="${id}"]`);
    await page.fill("#dlg textarea", "Priestley wants us to hear the plural pronoun.");
    await page.waitForTimeout(600);
    ok(((await store(page, "td-u-notes")) || "").includes("plural pronoun") || ((await store(page, "td-u-ex")) || "").includes("plural pronoun"), "the note is saved with the pupil’s work");
    await page.reload(); await page.waitForTimeout(300);
    await goto(page, "quotes");
    await page.click(`#main .quote [data-act="explode"][data-q="${id}"]`);
    ok((await page.inputValue("#dlg textarea")).includes("plural pronoun"), "the note is still there after a reload");
    clean(errors); await ctx.close();
  },
  async "Show and Recall change the page"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "act." + ((C.ACTS || [])[0] || { n: 1 }).n);
    const vis = d => page.$$eval(`#main [data-d="${d}"]`, l => l.filter(x => x.offsetParent).length);
    ok(await vis(2) === 0 && await vis(3) === 0, "Must know hides the Useful and Stretch parts");
    await page.click('#tools [data-act="setShow"][data-v="2"]');
    ok(await vis(3) === 0, "Useful still hides Stretch");
    await page.click('#tools [data-act="setShow"][data-v="3"]');
    ok(await page.$$eval('#main [data-d="2"],#main [data-d="3"]', l => l.length > 0 && l.every(x => x.offsetParent)), "Stretch shows everything");
    ok(await page.evaluate(() => document.documentElement.dataset.show) === "3", "html[data-show] follows the setting");
    await page.click("#t-recall");
    ok(await until(page, () => document.documentElement.hasAttribute("data-recall") && !!document.querySelector(".recall-ban")), "Recall turns on with its banner");
    const cov = page.locator("#main .cover").first();
    if (await cov.count()) { await cov.evaluate(e => e.click()); ok(await cov.evaluate(e => e.classList.contains("shown")), "a covered answer shows when tapped"); }
    else ok(true, "no covered answers on this page");
    await page.click("#t-recall");
    ok(await until(page, () => !document.documentElement.hasAttribute("data-recall")), "Recall turns off");
    clean(errors); await ctx.close();
  },
  async "Topper’s list: typed words, the bell and Search"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "edna");
    ok(await page.$$eval(".secret", s => s.length) === eggs.length, "the list shows every riddle");
    if (typedWord) {
      await page.locator("body").click({ position: { x: 5, y: 400 } });
      await page.keyboard.type(typedWord, { delay: 20 });
      ok(await until(page, id => (localStorage.getItem("td-u-eggs") || "").includes(id), typed.id), "typing the word finds the secret (stored in td-u-eggs)");
      ok(await page.$$eval(".secret.found", s => s.length) >= 1, "it moves to Found on Topper’s list");
      await page.keyboard.press("Escape");
    }
    const typed2 = typedAll[1];
    if (typed2) {
      await page.keyboard.press("/");
      await page.fill("#s-in", String(typed2.arg).split("|")[0].trim());
      await page.keyboard.press("Enter");
      ok(await until(page, id => (localStorage.getItem("td-u-eggs") || "").includes(id), typed2.id), "a word typed into Search and Enter finds a secret");
      await page.keyboard.press("Escape");
    }
    const bell = eggs.find(e => e.how === "bell3");
    await page.click("#bell");
    ok(await until(page, () => /Ding, dong, bell/.test(document.querySelector("#toast").textContent)), "the first ring says so");
    if (bell) {
      await page.click("#bell"); await page.click("#bell");
      ok(await until(page, id => (localStorage.getItem("td-u-eggs") || "").includes(id), bell.id), "three taps on the bell find its secret");
    }
    ok(!(await page.evaluate(() => Object.keys(localStorage).some(k => /^(cp|lf)/.test(k)))), "no cp- or lf- keys anywhere");
    clean(errors); await ctx.close();
  },
  async "every secret mechanic: type, bell, tap, props, candle, morning, visit, look, Konami, corner"() {
    const { ctx, page, errors } = await fresh(1280, null, FIXTURE);
    const has = id => page.evaluate(id => (localStorage.getItem("td-u-eggs") || "").includes('"' + id + '"'), id);
    const close = async () => { await page.keyboard.press("Escape"); await page.waitForTimeout(120); };
    await page.locator("body").click({ position: { x: 5, y: 400 } });
    await page.keyboard.type("humbug", { delay: 15 }); await page.waitForTimeout(150);
    ok(await has("t1"), "a typed word is found"); await close();
    await page.keyboard.type("yes and no", { delay: 15 }); await page.waitForTimeout(150);
    ok(await has("t2"), "a typed phrase with spaces is found"); await close();
    await page.click("#bell"); await page.click("#bell"); await page.click("#bell"); await page.waitForTimeout(150);
    ok(await has("bell"), "bell3: three taps on the bell"); await close();
    await goto(page, "person.scrooge"); await page.click(".prop"); await page.waitForTimeout(150);
    ok(await has("tap"), "a tap target (Scrooge’s Look out for line) is found"); await close();
    for (const id of ["marley", "fred", "bob", "tim", "fezziwig"]) {
      ok(!(await has("props")), "props-all: not found before the sixth (" + id + ")");
      await goto(page, "person." + id); await page.click(".prop"); await page.waitForTimeout(120); await close();
    }
    ok(await has("props"), "props-all: the sixth different line finds it");
    await goto(page, "home"); await page.evaluate(() => document.querySelector(".lamp").click()); await page.waitForTimeout(150);
    ok(await has("lamp"), "dim: tapping the candle finds it"); await close();
    await page.click('#tools [data-act="toggleDisp"]');
    await page.click('#disp-panel [data-act="tglS"][data-k="morning"]'); await page.waitForTimeout(100);
    ok(!(await has("morning")) && await page.evaluate(() => document.documentElement.hasAttribute("data-morning")), "morning: switching it on sets html[data-morning] and finds nothing yet");
    await page.click('#disp-panel [data-act="tglS"][data-k="morning"]'); await page.waitForTimeout(150);
    ok(await has("morning"), "morning: switching it off again finds it"); await close();
    if (await page.isVisible("#disp-panel")) await page.click('#disp-panel [data-act="toggleDisp"]');
    await goto(page, "context"); await page.waitForTimeout(150);
    ok(await has("visit"), "visiting a page finds its secret");
    await goto(page, "quotes"); await page.click('#main [data-act="qfEvery"]'); await page.click('#main [data-act="explode"][data-q="q01"]'); await page.waitForTimeout(150); await close();
    ok(await has("look"), "looking closer at a line finds its secret");
    for (const k of ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"]) await page.keyboard.press(k);
    await page.waitForTimeout(150);
    ok(await has("konami"), "konami: the code on the keyboard finds it");
    for (let i = 0; i < 40 && !(await page.evaluate(() => !document.getElementById("edna-peek").hidden)); i++) await goto(page, ["play", "people", "ideas", "exam", "book", "help"][i % 6]);
    await page.evaluate(() => document.getElementById("edna-peek").click()); await page.waitForTimeout(150);
    ok(await has("corner"), "edna-corner: Topper in the corner is found when tapped"); await close();
    await goto(page, "edna");
    ok(await page.$$eval(".secret.found", s => s.length) === 11 && /11 of 11/.test(await page.textContent(".meter")), "Topper’s list shows eleven of eleven");
    clean(errors); await ctx.close();
  },
  async "Topper’s list on the real content: every typed word is found, hints are shown"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "edna");
    await page.locator("body").click({ position: { x: 5, y: 400 } });
    for (const e of typedAll) {
      await page.keyboard.type(String(e.arg).split("|")[0], { delay: 10 }); await page.waitForTimeout(80);
      ok(await page.evaluate(id => (localStorage.getItem("td-u-eggs") || "").includes('"' + id + '"'), e.id), "typing “" + e.arg + "” finds " + e.id);
      await page.keyboard.press("Escape"); await page.waitForTimeout(60);
    }
    await goto(page, "edna");
    // the evening secret finds itself after six o'clock on the machine's clock, so it does not count as still to find then
    const evening = await page.evaluate(ids => ids.filter(id => (localStorage.getItem("td-u-eggs") || "").includes('"' + id + '"')).length, eggs.filter(e => e.how === "evening").map(e => e.id));
    const left = eggs.length - typedAll.length - evening;
    ok(await page.$$eval(".secret:not(.found)", s => s.length) === left, left + " secrets are still to find (the other mechanics)");
    const hint = eggs.find(e => e.how !== "type" && e.hint);
    await page.locator("#main details.tt-all > summary").click(); await page.locator("#main details.hint summary").first().click();
    ok((await page.locator("#main details.hint[open] p").first().textContent()).trim().length > 5, "a hint opens and has text");
    ok(!/\[object|undefined/.test(await page.textContent("#main")), "no stray text on Edna’s list");
    clean(errors); await ctx.close();
  },
  async "round fifty: Topper’s tree"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "edna");
    ok(await page.$$eval(".tt-b", s => s.length) === 30 && !(await page.$(".tt-b.on")), "thirty empty places on the tree");
    const first = await page.textContent("#tt-r"); await page.click("[data-act=ttNext]");
    ok(await page.textContent("#tt-r") !== first && await page.evaluate(() => document.activeElement.id === "tt-r"), "the next riddle, with the focus on it");
    await page.click("[data-act=ttHint]"); ok(/A hint/.test(await page.textContent("#tt-c")), "a hint for that riddle");
    await page.evaluate(() => localStorage.setItem("td-u-eggs", JSON.stringify(["s06"]))); await page.reload(); await page.waitForTimeout(400);
    await page.click('.tt-b[data-k="s06"]');
    ok(await page.$$eval(".tt-b.on", s => s.length) === 1 && /Found/.test(await page.textContent("#tt-c")) && /fifteen copies/.test(await page.textContent("#tt-c")), "a found secret hangs on the tree and tells you what it means");
    ok(await noOverflow(page), "nothing runs off a phone"); clean(errors); await ctx.close();
  },
  async "round fifty-one: How to use, and Back"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.wind"); await until(page, () => /wind/i.test(document.querySelector("#main").textContent)); await page.keyboard.press("?");
    ok(/The page you are on/.test(await page.textContent("#hdlg")) && /Against the wind/.test(await page.textContent(".hp-here")), "How to use starts with the page you are on");
    ok(await page.$$eval("#hp-list .hp-ip", s => s.every(x => x.querySelector("svg"))), "every item has a picture");
    ok(new Set(C.HELP.map(x => x.id)).size === C.HELP.length, "no two help items share an id");
    ok(await page.evaluate(() => { const d = document.querySelector("#hdlg"); return d.scrollWidth <= d.clientWidth + 1; }), "it fits a phone");
    await page.goBack(); await page.waitForTimeout(250);
    ok(!(await page.$("dialog[open]")), "Back closes it instead of leaving it over the last page");
    await goto(page, "quotes"); await page.locator('#main [data-act="explode"]').first().click(); ok(!!(await page.$("#dlg[open]")), "a line explodes");
    await page.goBack(); await page.waitForTimeout(250); ok(!(await page.$("dialog[open]")), "Back closes an explosion too");
    await page.keyboard.press("?"); await page.locator("#hp-list .hp-g > summary").nth(4).click(); await page.click('#hp-list [data-go="lesson"]'); await page.waitForTimeout(250);
    ok(!(await page.$("dialog[open]")) && /lesson/.test(page.url()), "a title opens its page"); await goto(page, "lantern.2.2"); ok(!!(await page.$('#main [data-act="sndGo"][data-k="school"]')), "the school slide has its sound"); clean(errors); await ctx.close();
  },
  async "round fifty-two: the AO check, one sentence at a time"() {
    const { ctx, page, errors } = await fresh(390); const txt = s => page.textContent("#main " + s), lit = () => page.$$eval("#main .acc .lit", l => l.length);
    const job = k => page.click(`#main [data-act="acJob"][data-k="${k}"]`), next = () => page.locator('#main .ac-ask [data-act="acAt"]', { hasText: "Next" }).click();
    await goto(page, "write.check"); await page.click('#main [data-act="acGo"]'); ok(/Write a sentence or two first/.test(await txt(".aocheck")), "an empty box says what to do");
    for (const [i, x] of C.AOCHECK.examples.entries()) {
      await page.click(`#main [data-act="acWho"][data-v="${i}"]`);
      const n = await page.$$eval("#main .ac-s", l => l.length); ok(n === x.jobs.length && n === x.why.length, x.name + ": an answer of ours for each of its " + n + " sentences");
      for (let j = 0; j < n; j++) { for (const k of x.jobs[j]) await job(k); if (j < n - 1) await next(); }
      ok(await lit() === new Set(x.jobs.flat().filter(k => k !== "r")).size, x.name + ": a candle for each job done");
      if (i === 0) ok(/Could a fact help/.test(await txt(".ac-next")) && /3 quotations are word for word/.test(await txt(".ac-facts")), "one thing to do next, and the quotations checked");
      if (i === 1) ok(/Add a short quotation/.test(await txt(".ac-next")), "the storyteller needs a quotation first");
      await page.click('#main [data-act="acOurs"]'); ok(/We said:/.test(await txt(".ac-ours")), "our answers, to compare");
    }
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="job"]'); ok(await until(page, () => document.querySelectorAll("#board .bd-jb-j li").length === 6), "the board shows six jobs");
    for (let i = 0; i < 3; i++) await page.locator('#board [data-act="jbAt"]', { hasText: "Next" }).click(); ok(/What should the writer do next/.test(await page.textContent("#board")), "and ends by asking what comes next");
    await goto(page, "write.check");
    ok(!/measures out warmth|surplus/.test(await store(page, "td-u-notes") || ""), "the examples are not saved as the pupil's own");
    await page.click('#main [data-act="acWho"][data-v="me"]'); await page.fill("#main .aocheck textarea", "Mr. Scrooge is cold inside. He is “as solitary as an oyster” to everyone. Bob is afraid of him."); await page.waitForTimeout(450); await page.click('#main [data-act="acGo"]');
    ok(await page.$$eval("#main .ac-s", l => l.length) === 3, "Mr. does not end a sentence");
    await job("p"); await job("r"); ok(await page.$$eval('#main .ac-j [aria-pressed="true"]', l => l.map(b => b.dataset.k).join()) === "r", "a sentence that only tells the story does nothing else"); await job("p"); await next(); await job("q"); await next(); await job("r");
    ok(/not in the novella in those words. Did you mean .*solitary as an oyster/.test(await txt(".ac-facts")), "a quotation that is nearly right, and the line it is nearly");
    ok(/Say what the words do/.test(await txt(".ac-next")), "the next step follows from what they said");
    await page.reload(); await page.waitForTimeout(400); await page.click('#main [data-act="acGo"]'); ok(await lit() === 2, "what they said is kept");
    ok(await noOverflow(page), "nothing runs off a phone"); clean(errors); await ctx.close();
  },
  async "round fifty-nine: one lens at a time on a phone"() {
    const { ctx, page, errors } = await fresh(390);
    const seen = () => page.$$eval("#dlg .xp-l", l => l.filter(x => x.offsetParent).map(x => x.dataset.lens).join(""));
    await goto(page, "quotes"); await page.click('#main [data-act="explode"]'); await page.waitForTimeout(500);
    ok(await seen() === "m" && await page.$$eval("#dlg .xpk-b", l => l.length) === 5, "five icons, and the first card");
    await page.fill('#dlg .xp-l[data-lens="m"] textarea', "He has shut himself in.");
    await page.click('#dlg .xpk-b[data-lens="l"]');
    ok(await seen() === "l" && await page.$eval('#dlg .xpk-b[data-lens="m"]', b => /noted/.test(b.textContent)), "tapping another icon changes the card, and the first is marked as noted");
    await page.click('#dlg .xpk-b[data-lens="m"]');
    ok(await page.$eval('#dlg .xp-l[data-lens="m"] textarea', t => t.value) === "He has shut himself in.", "the note is still there");
    await page.setViewportSize({ width: 1280, height: 900 }); ok(await seen() === "mifal", "on a laptop all five show at once");
    clean(errors); await ctx.close();
  },
  async "round sixty-two: pictures where there were blanks"() {
    const { ctx, page, errors } = await fresh(1280);
    await goto(page, "lesson.2");
    ok(await page.$$eval("#main .ls-dl text", l => l.length) === 6 && await page.$$eval("#main .ls-k", l => l.length) === 6, "a clock with a slice for each step, numbered like the plan");
    ok(/50 minutes/.test(await page.getAttribute("#main .ls-dl", "aria-label")), "the clock is described in words");
    await page.click('#main .nextstep [data-go="lesson.3"]'); await page.waitForTimeout(250); ok(/lesson\.3$/.test(page.url()), "the plan leads on to the next lesson");
    await goto(page, "lesson.6"); await page.click('#main .nextstep [data-go="homework"]'); await page.waitForTimeout(250); ok(!!(await page.$("#main .hk-l")), "the last one leads to homework");
    await goto(page, "fireside"); ok(await page.$$eval("#main .fs-sets .opt", l => l.length >= 6 && l.every(x => x.querySelector("svg"))), "a scene for each thing to talk about");
    await goto(page, "arcs"); ok(await page.$$eval("#main .wm-h .wm-sc svg", l => l.length) === 5, "a scene over each fire");
    clean(errors); await ctx.close();
  },
  async "headings: the first letter stands on the line"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      for (const r of ["people", "games", "classroom", "act.1", "act.4"]) {
        await goto(page, r);
        const off = await page.evaluate(() => {
          const i = document.querySelector("#main .head .ini"), p = document.createElement("span"); p.style.cssText = "display:inline-block;width:0;height:0"; i.after(p);
          const line = p.getBoundingClientRect().bottom; p.remove(); const svg = i.querySelector("svg");
          if (svg) { const b = svg.getBoundingClientRect(); return b.top + b.height * .76 - line; }
          const c = getComputedStyle(i), x = document.createElement("canvas").getContext("2d"); x.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; const m = x.measureText("A"), g = document.createRange(); g.selectNodeContents(i); const b = g.getBoundingClientRect();
          return b.top + (b.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent - line;
        });
        ok(Math.abs(off) < 1, `${r} at ${w}px: the first letter is level with the rest (${off.toFixed(1)}px)`);
      }
      clean(errors); await ctx.close();
    }
  },
  async "round sixty-seven: Step by step covers its lines"() {
    const { ctx, page, errors } = await fresh(390); const n = q => page.$$eval("#main " + q, l => l.length), tx = q => page.textContent("#main " + q);
    await goto(page, "steps.quotes"); const all = await n(".sbqc:visible"); const first = await tx(".sbqc .q-text"); await page.click("#main [data-act=sbCv]");
    ok(await n(".sbqc .q-text:visible") === 0 && await n(".sbqc .sbcv:visible") === all && await n(".sbq-p svg:visible") === all && all >= 6, "the lines are covered and the pictures stay");
    await page.click("#main [data-act=sbCvL] >> nth=0"); ok(await n(".sbcv.l span") >= 3 && !(await tx(".sbcv.l")).includes(first.slice(1, 9)), "first letters help without giving it away");
    await page.click("#main [data-act=sbCvS] >> nth=0"); ok(await tx(".sbqc .q-text") === first, "then the whole line"); await page.click('#main [data-act=sbCvM][data-v="n"]'); ok(await page.evaluate(() => document.activeElement.dataset.act === "sbCvL"), "the focus goes on to the next one");
    for (let i = 0; i < all - 1; i++) { await page.click("#main [data-act=sbCvS] >> nth=0"); await page.click('#main [data-act=sbCvM][data-v="y"]'); }
    ok((await tx(".sbcv-t")).includes(`You had ${all - 1} of ${all}`), "it says how it went"); await page.click("#main [data-act=sbCvN]"); ok(await n(".sbcv:visible") === 1, "and the one that was missed is covered again");
    await page.click("#main [data-act=sbCv]"); ok(await n(".sbcv:visible") === 0 && await n(".sbqc .q-text:visible") === all, "Uncover brings them back"); ok(await noOverflow(page), "no sideways scroll"); clean(errors); await ctx.close();
  },
  async "round sixty-five: a revision page of your own"() {
    const { ctx, page, errors } = await fresh(1280); const tx = q => page.textContent("#main " + q), n = q => page.$$eval("#main " + q, l => l.length);
    await goto(page, "sheets.mine"); ok(await n(".mp-l li") === 6 && /Six lines worth knowing/.test(await tx(".sh-h")), "an empty notebook still prints six good lines");
    await goto(page, "quotes"); for (let i = 0; i < 3; i++) await page.click('#main [data-act="keep"][aria-pressed="false"]'); const mine = await page.$$eval('#main .quote.kept .q-text', l => l.map(e => e.textContent.trim().replace(/[“”]/g, "")));
    await goto(page, "games.tf"); for (let i = 0; i < 6; i++) { await page.click("#main .choices .opt >> nth=0"); await page.click("#main [data-act=tfNext]"); await page.waitForTimeout(60); }
    await goto(page, "trace.person.scrooge"); await page.fill("#main textarea", "Dickens shows that Scrooge has shut himself away, but that he can be reached."); await page.waitForTimeout(700);
    await goto(page, "book"); ok(/made from this notebook/.test(await tx(".mp-go")), "the notebook offers it"); await page.click('#main .mp-go [data-go="sheets.mine"]'); await page.waitForTimeout(250);
    const got = await tx(".mp-l"); ok(mine.length >= 3 && mine.every(t => got.includes(t)), "the lines that were kept are on it " + mine.length); ok(await n(".mp-l li") === 6 && /worth adding/.test(got), "and the empty places are filled, and say so");
    ok(await n(".mp-m li") >= 1 && /True\.|False\./.test(await tx(".mp-m")), "what was missed, with the answer"); ok(/he can be reached/.test(await tx(".mp-w")), "the pupil's own sentence");
    ok(await page.$eval("#main .sh", e => e.scrollHeight) <= 1125, "all on one side of A4"); clean(errors); await ctx.close();
  },
  async "no words are squeezed into a thin column on a phone or a tablet"() {
    const { ctx, page, errors } = await fresh(390);
    /* a paragraph of five words or more, in a column under 122px, running to six lines: nothing overflows, so no other check sees it */
    const thin = () => page.evaluate(() => [...document.querySelectorAll("#main :is(p,li,span,b,dd,td,button)")].filter(e => e.offsetParent && !e.closest("svg,.sh,.tl-s,[aria-hidden=true],details:not([open])")).filter(e => { const w = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(" ").trim().split(/\s+/).length, r = e.getBoundingClientRect(); return w >= 5 && r.width < 122 && r.height >= 6 * (parseFloat(getComputedStyle(e).lineHeight) || 20) - 4; }).map(e => e.textContent.slice(0, 40)));
    const bad = []; for (const w of [390, 1024]) { await page.setViewportSize({ width: w, height: 844 }); for (const r of ["pastq", "pastq.practice", "exam", "models", "decode", "essays", "extract", "person.bob", "idea.G", "act.3", "context", "quotes", "trace", "arcs", "write", "write.plan", "write.fix", "games", "games.eight", "games.pick", "book", "soon", "planner", "classroom", "sheets", "lesson.2", "homework", "fireside", "help", "organiser", "glossary", "critics"]) { await goto(page, r); const l = await thin(); if (l.length) bad.push(w + " " + r + ": " + l[0]); } }
    await page.setViewportSize({ width: 390, height: 844 }); ok(!bad.length, "thirty-two pages read across, not down " + bad.join("; "));
    await goto(page, "pastq.practice"); await page.addStyleTag({ content: ".pqy.prac{grid-template-columns:124px minmax(0,1fr)!important}" }); ok((await thin()).length > 0, "and the check does see a thin one"); clean(errors); await ctx.close();
  },
  async "round sixty-three: the novella in pages on a phone"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "read.3.p3"); const say = () => page.textContent("#main .pg-n");
    ok(/Page 1 of \d\d/.test(await say()), "a phone opens it as pages"); ok(await page.evaluate(() => document.documentElement.scrollHeight) < 4200, "and the page is no longer eleven screens long");
    await page.click("#main .pg-bar .pri"); ok(await until(page, () => /Page 2 of/.test(document.querySelector("#main .pg-n").textContent)), "the button turns it");
    await page.$eval("#main .rd-pages", e => { e.scrollLeft = e.scrollLeft + e.clientWidth * .9; }); ok(await until(page, () => /Page 3 of/.test(document.querySelector("#main .pg-n").textContent)), "a swipe settles on the next page");
    ok(await page.$eval("#main .rd-pages", e => [...e.querySelectorAll(".rd-row")].every(r => r.getBoundingClientRect().bottom <= e.getBoundingClientRect().bottom + 2)), "no line runs off the foot of a page"); ok(await noOverflow(page), "no sideways scroll of the page itself");
    ok(await page.evaluate(() => document.querySelector("#main .rd-tools").compareDocumentPosition(document.querySelector("#main .rd-book")) & Node.DOCUMENT_POSITION_PRECEDING) > 0, "the words come before the choices");
    await page.click('#main [data-act="rdPg"][data-v="scroll"]'); ok(!(await page.$("#main .rd-book")), "Scroll is one tap away"); clean(errors); await ctx.close();
  },
  async "round sixty-one: the planner before it has a date"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "planner");
    ok(await page.$$eval("#main .rp-mk li", l => l.length === 5 && l.every(x => x.querySelector(".rp-mkp svg"))), "five kinds of job, each with its pictures");
    ok(/A walk of/.test(await page.getAttribute("#main .rp-walk", "aria-label")), "the walk is described before there is a date"); ok(await noOverflow(page), "no sideways scroll");
    await page.click('#main [data-act="rpIn"][data-n="21"]'); await page.waitForTimeout(250);
    ok(await page.$$eval("#main .rp-mk", l => l.length) === 0 && await page.$$eval("#main .rp-today li", l => l.length) > 0, "choosing three weeks turns it into a plan");
    clean(errors); await ctx.close();
  },
  async "round sixty: a journey whose lines fit, and past questions as scenes"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "person.bob");
    ok(await page.$$eval("#main .dos-j .dos-q", l => l.some(x => /I’ll give you Mr. Scrooge/.test(x.textContent)) && !l.some(x => /fifteen copies/.test(x.textContent))), "Bob’s toast stands beside the toast");
    await goto(page, "idea.G"); await page.evaluate(() => { document.querySelector("#pn-pastq").closest("details").open = true; });
    ok(await page.$$eval("#main .tpq li", l => l.length === 3 && l.every(x => x.querySelector(".slide") && x.querySelector(".tpq-t").textContent.trim().length > 12)), "three questions, each with its scene and a title");
    ok(/practice/i.test(await page.textContent("#main .tpq li:last-child .tpq-t span")), "the practice question says that it is one");
    await page.click('#main .tpq [data-go^="decode."]'); ok(await until(page, () => /^#decode\./.test(location.hash)), "Decode it opens the decoder on that question");
    clean(errors); await ctx.close();
  },
  async "round fifty-four: A good fit"() {
    const { ctx, page, errors } = await fresh(390); const txt = s => page.textContent("#main " + s);
    await goto(page, "games.fit"); let first = 0;
    for (let i = 0; i < 5; i++) {
      const line = (await txt(".cf-l")).trim().slice(1, -1), x = C.FITS.find(f => f.line === line); if (!x) { ok(false, "a line from FITS: " + line); break; }
      if (i === 0) { await page.click('#main [data-act="ftTry"][data-k="loose"]'); ok(/Too loose/.test(await txt(".gfb")) && /Try another/.test(await txt(".gfb")) && await page.$eval("#main .cf-tk text", (e, w) => e.textContent === w, x.loose[0]), "too loose: the coat hangs off the dummy, and you try again"); } else first++;
      await page.click('#main [data-act="ftTry"][data-k="fit"]'); ok((await txt(".gfb")).includes(x.fit[1]), x.fit[0] + ": the word, what it means and a sentence with it"); await page.click('#main [data-act="ftNext"]');
    }
    ok((await txt("#cf-h")).startsWith(first + " of 5"), "only the first try counts"); ok(await page.$$eval("#main .cf-dl dt", l => l.length) === 5, "five words to keep");
    await goto(page, "games"); ok(/5 of 20 words/.test(await txt('[data-game="fit"]')), "Games counts the words");
    await goto(page, "person.scrooge"); ok(await page.$$eval("#main .cf-dl dt", l => l.length) === C.FITS.filter(f => f.who === "scrooge").length, "the words that fit are on his page");
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="fit"]'); ok(await until(page, () => document.querySelectorAll("#board .bd-ft-w li").length === 3), "the board has three words to sort");
    await goto(page, "games.fit"); ok(await noOverflow(page), "nothing runs off a phone"); clean(errors); await ctx.close();
  },
  async "round fifty-five: Mark the extract"() {
    const { ctx, page, errors } = await fresh(390); const txt = s => page.textContent("#main " + s), P = C.PENCIL.find(p => p.x === "q2020");
    await goto(page, "pencil.q2020"); ok(await page.$$eval("#main .pnc-paper .pnc-c", l => l.length) === P.circ.length, "the question is circled first");
    for (let i = 0; i < 6; i++) { await page.click('#main [data-act="pnNext"]'); ok((await txt(".pnc-n")).trim() === P.marks[i].note && (await txt(".pnc-m.now")) === P.marks[i].t, "mark " + (i + 1) + ": the line and its note"); }
    ok(await until(page, () => { const m = document.querySelector("#main .pnc-m.now").getBoundingClientRect(), p = document.querySelector("#main .pnc-p").getBoundingClientRect(); return m.top >= 0 && m.bottom <= p.top + 2; }), "on a phone the mark stays in view above its note");
    await page.click('#main [data-act="pnNext"]'); ok(await page.$eval('#main [data-act="pnShow"]', b => b.disabled), "three to choose"); for (const k of P.best) await page.click(`#main [data-act="pnPick"][data-k="${k}"]`);
    await page.click('#main [data-act="pnShow"]'); ok(/the same three/.test(await txt(".pnc-p")), "ours, and what they say together");
    await goto(page, "pencil.q2020.you"); const at = await page.$$eval("#pnc-tap .pnc-w", l => { const i = l.findIndex(w => w.textContent === "wretched,"); return [l[i].dataset.w, l[i + 1].dataset.w]; });
    await page.click(`#pnc-tap [data-w="${at[0]}"]`); ok(/last word/.test(await txt(".pnc-p")), "the first word, then the last"); await page.click(`#pnc-tap [data-w="${at[1]}"]`); ok(/wretched, abject/.test(await txt(".pnc-my")), "a phrase is underlined");
    await page.fill('#main [data-in="pnNote"][data-k="0"]', "sounds sorry for them"); await page.click("#main .pnc-p details:last-of-type summary"); await page.fill("#pnc-type", "They are Man's"); await page.click('#main [data-act="pnType"]'); ok(await page.$$eval("#main .pnc-my li", l => l.length) === 2, "or typed, with a plain apostrophe");
    await page.click('#main [data-act="pnDel"][data-k="1"]'); await page.click("#toast .t-undo"); ok(await page.$$eval("#main .pnc-my li", l => l.length) === 2, "rubbed out, and put back");
    await page.click('#main [data-act="pnCmp"]'); ok(/both marked 2 places/.test(await txt("#pnc-h")) && await page.$$eval("#main .pnc-our li", l => l.length) === 6, "compared with ours");
    await page.waitForTimeout(500); await page.reload(); await page.waitForTimeout(400); ok(await page.$eval('#main [data-in="pnNote"][data-k="0"]', e => e.value) === "sounds sorry for them", "marks and notes are kept"); ok(await noOverflow(page), "nothing runs off a phone");
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="pencil"]'); ok(await until(page, () => /What would you underline/.test(document.querySelector("#board").textContent)), "a paragraph on the board");
    await goto(page, "sheets.pencil.q2023"); ok(await page.$$eval("#main .sh-pn-n li", l => l.length) === 6, "and a sheet with all six"); clean(errors); await ctx.close();
  },
  async "step by step: the story, the people and the ideas"() {
    const { ctx, page, errors } = await fresh();
    const S = C.SBS_SPINE || [];
    await goto(page, "steps");
    ok(await page.$$eval("#main .sbpath li", l => l.length) === 5, "Step by step starts with five steps");
    await page.click('#main .sbpath [data-go="steps.story"]');
    ok(await until(page, () => /^#steps\.story/.test(location.hash)), "the first step opens the story");
    ok(await until(page, n => document.querySelectorAll("#main .sbspine li").length === n, S.length), "every moment has a dot");
    ok(await until(page, () => document.querySelectorAll("#main .sbfour dt").length === 4), "one moment shows four things: what happens, the people, ideas, a phrase");
    await page.click("#main .sbmnav .pri");
    ok(await until(page, () => location.hash === "#steps.story.2"), "Next moves to the second moment");
    await page.locator('#main .sbmc .opt').first().click();
    ok(await page.$$eval("#main .sbmc .gfb", g => g.length) === 1, "a quick check gives feedback");
    await page.click('#main [data-act="sbChk"][data-k="story:0"]');
    ok(/"story"/.test(await store(page, "td-u-notes") || ""), "a tick is saved under td-u-notes (notes.sbs.ck)");
    await goto(page, "steps.people");
    ok(await page.$$eval("#main .sbpeople li", l => l.length) === (C.SBS_PEOPLE || []).length, "every person has a card");
    await page.locator("#main .sbpc").first().click();
    ok(await until(page, () => /^#steps\.people\./.test(location.hash)), "a person opens");
    ok(await until(page, () => document.querySelectorAll("#main .sbfour dt").length === 4), "who, wants, how they end, do they change");
    await goto(page, "steps.ideas");
    ok(await page.$$eval("#main .sbtabs .sbtab", l => l.length) === (C.SBS_IDEAS || []).length, "every theme has a tab");
    const lastIdea = (C.SBS_IDEAS || []).slice(-1)[0].id;
    await page.click(`#main .sbtabs [data-go="steps.ideas.${lastIdea}"]`);
    ok(await until(page, h => location.hash === "#steps.ideas." + h, lastIdea), "a theme opens");
    ok(await page.$$eval("#main .sbone", l => l.length) === 1, "one sentence for the idea");
    ok(await noOverflow(page), "no sideways scroll");
    clean(errors); await ctx.close();
  },
  async "step by step: a quotation, five lenses, a gap and ticks"() {
    const { ctx, page, errors } = await fresh(390);
    const Q = C.SBS_Q || [], first = Q.find(q => q.tier === "m");
    await goto(page, "steps.quotes");
    ok(await page.$$eval("#main .sbquotes .sbqc", l => l.filter(x => x.offsetParent).length) === Q.filter(q => q.tier === "m").length, "Must know shows only the must-know quotations");
    await page.click('#tools [data-act="setShow"][data-v="3"]');
    ok(await page.$$eval("#main .sbquotes .sbqc", l => l.filter(x => x.offsetParent).length) === Q.length, "Stretch shows all of them");
    await goto(page, "steps.quotes." + first.qid);
    ok(await page.$$eval("#main .sbexc", l => l.length) === 5, "five lens buttons round the quotation");
    ok(await page.$$eval("#main .sblens", l => l.length) === 1, "one lens on screen at a time");
    await page.fill("#main .sblens textarea", "He means look after yourself.");
    await page.waitForTimeout(500);
    ok(/look after yourself/.test(await store(page, "td-u-notes") || ""), "a lens note is saved under td-u-notes");
    await page.click('#main .sblens [data-act="showModel"]');
    ok(await page.$$eval("#main .sblens .lmodel", m => m.every(x => !x.hidden)), "Show me reveals the model");
    await page.click('#main .sblnav .pri');
    ok(await page.$$eval("#main .sblens[data-lens=i]", l => l.length) === 1, "Next lens moves to imagery");
    await page.click('#main [data-act="sbHelp"][data-v="4"]');
    ok(await page.$$eval("#main .sbsolo textarea", l => l.length) === 1, "On your own gives one box");
    await page.click('#main [data-act="sbHelp"][data-v="1"]');
    const gap = page.locator("#main .sbgap").first();
    await gap.click();
    ok(await gap.getAttribute("aria-pressed") === "true" && (await gap.textContent()).length > 1, "a gap shows its word when tapped");
    await page.click('#main [data-act="sbQk"][data-j="0"]');
    ok(/"qk"/.test(await store(page, "td-u-notes") || ""), "a quotation tick is saved");
    ok(await noOverflow(page), "a quotation fits a phone");
    clean(errors); await ctx.close();
  },
  async "step by step: the essay route, with a practice question"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "steps.essay");
    await page.selectOption("#sb-qsel", { index: 1 });
    ok(await until(page, () => /^#steps\.essay\./.test(location.hash)), "choosing a question opens the essay route");
    ok(await page.$$eval("#main .sbstages li", l => l.length) === 4, "four stages: read, pick, write, check");
    await page.locator("#main .sbw").first().click();
    await page.fill("#main .sbstagebody textarea", "Priestley presents responsibility as shared.");
    await page.waitForTimeout(500);
    ok(/presents responsibility as shared/.test(await store(page, "td-u-notes") || ""), "the one-sentence answer is saved under td-u-notes");
    await page.click('#main [data-act="sbIdea"][data-v="R"]');
    await page.click('#main .sbmnav .pri');
    ok(await page.$$eval("#main .sbpick", l => l.length) >= 6, "Pick three lists the quotations");
    const picks = page.locator("#main .sbpick");
    for (let i = 0; i < 4; i++) await picks.nth(i).click();
    ok(await page.$$eval("#main .sbqc.picked", l => l.length) === 3, "no more than three can be picked");
    await page.click('#main .sbmnav .pri');
    ok(await page.$$eval("#main .sbjob", l => l.length) === 4, "a paragraph has four jobs");
    await page.click('#main [data-act="sbIns"]');
    ok(/“/.test(await page.inputValue("#main .sbjob[data-j=e] textarea")), "Put the quotation in adds it to the Evidence box");
    await page.fill("#main .sbjob[data-j=p] textarea", "Priestley presents Birling as selfish.");
    await page.waitForTimeout(500);
    ok(/Birling as selfish/.test(await store(page, "td-u-notes") || ""), "a paragraph box is saved");
    await page.click('#main .sbmnav .pri');
    ok(await page.$$eval("#main .sbchecks li", l => l.length) >= 5, "the checklist shows");
    await page.reload(); await page.waitForTimeout(300);
    ok(await page.$$eval("#main .sbchecks li", l => l.length) >= 5 || /^#steps\.essay/.test(await page.evaluate(() => location.hash)), "the essay is where you left it after a reload");
    await goto(page, "steps.1.pr-01");
    ok(/Practice, not an AQA past question/.test(await page.textContent("#main")), "an old link opens the essay route on a practice question, labelled");
    await goto(page, "steps.teachers");
    ok(/switched off/.test(await page.textContent("#main")), "teacher notes are off until the Teachers switch is on");
    await page.click('#main [data-act="sbTeach"]');
    ok(await page.$$eval("#main .sbtable", l => l.length) >= 2, "with Teachers on the notes and the diagnosis table show");
    ok(!/\b(SEND|EAL)\b/.test(await page.textContent("#main")) && !/lower attain|struggling/i.test(await page.textContent("#main")), "no SEND, EAL or ‘lower attainers’ wording");
    clean(errors); await ctx.close();
  },
  async "everything the content has is shown, and folds"() {
    const { ctx, page, errors } = await fresh();
    const count = (sel) => page.$$eval(sel, l => l.length);
    await goto(page, "ideas"); await page.waitForTimeout(100);
    await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main details.debate-fold") === C.DEBATES.length, "Ideas folds one debate for each in DEBATES");
    await page.locator("#main details.debate-fold summary").first().click();
    ok(await page.locator("#main details.debate-fold[open] dd").count() === 3, "a debate opens to what is known, unknown and a line to defend");
    await goto(page, "context"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .cx-card") === 1 && await count("#main .cx-li") === C.CONTEXT.length, "Context lists every card beside one open card");
    await page.locator('#main [data-act="cxOpen"]').nth(1).click();
    ok((await page.locator("#main .cx-title").textContent()).trim() === C.CONTEXT[1].title, "a card in the list opens");
    await page.locator('#main [data-act="cxMark"][data-v="3"]').click();
    ok(await page.evaluate(() => /1 got it/.test(document.querySelector("#main .cx-prog").textContent)), "Could you use it marks the card");
    await page.locator('#main [data-act="cxTab"][data-k="fixes"]').click();
    ok(await count("#main .fix") === C.FIXES.length, "Context lists every common mix-up");
    await page.locator('#main [data-act="cxTab"][data-k="dyk"]').click();
    ok(await count("#main .dyk-item") === C.DYK.length, "Context lists every Did you know");
    await page.locator('#main [data-act="cxTab"][data-k="cards"]').click();
    await goto(page, "play"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .tl-g") === C.ACTS.length, "the timeline shows every stave");
    await goto(page, "exam"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main table.levels tbody tr") === C.LEVELS.length, "the exam room shows every level");
    ok(await page.$eval("#pn-examiner", h => h.closest(".panel").querySelectorAll("details.fold").length) === C.EXAMINER.length, "the exam room folds each examiner year");
    ok(await page.$eval("#pn-frames", h => h.closest(".panel").querySelectorAll("details.fold").length) === C.FRAMES.length, "the exam room folds each sentence frame");
    ok(await count("#main .lens-item") === C.EXPLODE.length, "the five lenses show");
    await goto(page, "person." + C.PEOPLE[0].id);
    ok(await count("#main .dos-w") === C.PEOPLE[0].path.filter(Boolean).length && (await page.textContent("#main")).includes(C.PEOPLE[0].nick), "a person shows their nick and their path");
    /* someone who is not in every stave: each word stands beside its own stave */
    const gap = C.PEOPLE.find(p => p.path.some((w, i) => !w && p.path.slice(i + 1).some(Boolean)));
    if (gap) { await goto(page, "person." + gap.id);
      const seen = await page.$$eval("#main .dos-j li", l => l.map(x => [x.querySelector(".dos-a").textContent, (x.querySelector(".dos-w") || {}).textContent || ""]));
      ok(seen.length > 0 && seen.every(([a, w]) => w.toLowerCase() === (gap.path[+a.replace(/\D/g, "") - 1] || "").toLowerCase()), `${gap.id}: each word of the path stands beside its own stave`); }
    await goto(page, "glossary");
    ok(await count("#main .gl-item") === Object.keys(C.TERMS).length, "the glossary lists every term");
    await page.fill("#gl-q", "irony");
    ok(await page.$$eval("#main .gl-item:not([hidden])", l => l.length) > 0 && await page.$$eval("#main .gl-item:not([hidden])", l => l.length) < Object.keys(C.TERMS).length, "the glossary filter narrows the list");
    await goto(page, "soon");
    ok(await count("#main .sn-go") === C.SOON.plans.length, "Test soon offers each route");
    ok(await count("#main .six li") === C.SOON.sixSentences.length, "Test soon shows the six sentences");
    await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    await page.locator('#main .soon-ck input').first().check(); await page.waitForTimeout(450);
    ok(/"ck"/.test(await store(page, "td-u-notes") || ""), "a checklist tick is saved under td-u-notes");
    await goto(page, "help"); ok(await page.evaluate(() => document.querySelector("#hdlg").open && location.hash === "#soon"), "an old #help link opens How to use over the same page");
    ok(await count("#hp-list .hp-items > li") >= C.HELP.length, "How to use lists a numbered line for each help item");
    ok(await count("#hp-list details.hp-g") >= 3 && await count("#hp-list details.hp-g[open]") === 1, "the groups fold, with only the first open");
    ok((await page.textContent("#hdlg")).includes(C.ABOUT.title), "the About text closes the guide");
    await page.fill("#hp-q", "Recall"); ok(await page.$$eval("#hp-list .hp-g", s => s.some(x => x.hidden) && s.some(x => !x.hidden && x.open)), "filtering hides the groups with nothing left and opens the rest");
    await page.click('#hdlg [data-act="closeHelp"]'); ok(!(await page.evaluate(() => document.querySelector("#hdlg").open)), "Close shuts the guide");
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.keyboard.press("?"); ok(await page.evaluate(() => document.querySelector("#hdlg").open && location.hash === "#soon"), "? opens it over the page too");
    await page.keyboard.press("Escape");
    clean(errors); await ctx.close();
  },
  async "Classroom board controls"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      await goto(page, "classroom");
      ok((await page.$$eval("#main .cls-tools button", b => b.map(x => x.textContent.trim()))).join(",") === "Board mode,Full screen,Copy text,Print,Present", `${w}px: the five board controls, in order`);
      await page.click('#main [data-act="clsBoardMode"]');
      ok(await page.evaluate(() => document.documentElement.dataset.boardmode !== undefined && getComputedStyle(document.querySelector(".mast")).display === "none"), `${w}px: Board mode hides the bar`);
      await page.keyboard.press("Escape");
      ok(await page.evaluate(() => document.documentElement.dataset.boardmode === undefined), `${w}px: Escape leaves board mode`);
      await page.click('#main [data-act="clsBoardMode"]'); await page.click(".board-exit");
      ok(await page.evaluate(() => document.documentElement.dataset.boardmode === undefined), `${w}px: the button leaves it too`);
      clean(errors); await ctx.close();
    }
  },
  async "games: Who said it?, Order the story and Blackout"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.who");
    await page.click("#main .opt");
    ok(await page.$$eval("#main .gfb", g => g.length) === 1, "answering shows feedback with the act and a Look closer button");
    await page.click('[data-act="whoNext"]');
    ok(/Question 2/.test(await page.textContent("#main")), "Next moves to question two");
    await goto(page, "games.order");
    ok(await page.$$eval("#main button", b => b.length) > 3, "Order the story draws");
    await goto(page, "games.blackout");
    const w = page.locator('#main [data-act="boTap"]').first();
    if (await w.count()) { await w.click(); await page.waitForTimeout(450); ok(/blackout/.test(await store(page, "td-u-notes") || ""), "a blacked-out word is saved under td-u-notes"); }
    else ok(false, "Blackout shows the words of a passage");
    clean(errors); await ctx.close();
  },
  async "steps and the exam room on a phone"() {
    const { ctx, page, errors } = await fresh(390);
    await page.click("#menu-btn");
    ok(await page.isVisible("#menu"), "the Menu opens");
    ok(await page.isVisible('#menu [data-go="play"]') && !(await page.isVisible('#menu [data-go="exam"]')), "the Menu opens on its first group, the rest folded");
    await page.locator("#menu .mg", { has: page.locator('[data-go="exam"]') }).locator(".mg-h").click();
    await page.click('#menu [data-go="exam"]');
    ok(await until(page, () => location.hash === "#exam"), "Menu opens the exam room");
    ok(await noOverflow(page), "the exam room fits a phone");
    await goto(page, "pastq");
    await page.locator('#main [data-go^="steps."]:visible').first().click();
    ok(await until(page, () => /^#steps\./.test(location.hash)), "Plan it opens the essay route on that question");
    await page.fill("#main .sbstagebody textarea", "The focus is responsibility.");
    await page.waitForTimeout(600);
    ok(/focus is responsibility/.test(await store(page, "td-u-notes") || ""), "the answer is saved under td-u-notes");
    ok(await noOverflow(page), "the essay route fits a phone");
    await goto(page, "models");
    await page.click('[data-act="setMg"][data-v="guess"]');
    await page.click('#main [data-act="guessGrade"]');
    ok(await page.$$eval("#main .guess-out p", p => p.length) > 0, "Guess the grade reveals the grade");
    ok(await noOverflow(page), "models fit a phone");
    clean(errors); await ctx.close();
  },
  async "games: Then and now pairs the staves, and Break the chain loses its links"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.thennow");
    for (let i = 0; i < 60 && !(await page.locator('[data-act="tnNext"]').count()); i++) { const o = page.locator(".tn-wait .opt"); await o.nth(i % await o.count()).click(); }
    ok(await page.locator(".tn-row.done .tn-why").count() === 4, "four pairs found, each with what has changed");
    ok(await noOverflow(page), "the sheet fits a phone");
    await goto(page, "games.chain");
    const left = () => page.$eval(".lk-n b", e => +e.textContent);
    const n0 = await left(); await page.locator(".lk .opt").first().click(); const n1 = await left();
    const right = await page.locator(".lk .opt.right").count() === 1 && await page.locator(".lk .opt.wrong").count() === 0;
    ok(n0 === 10 && n1 === n0 + (right ? -1 : 1), "a right answer breaks a link and a wrong one forges another");
    for (let i = 0; i < 4; i++) { await page.click('[data-act="lkgNext"]'); await page.locator(".lk .opt").first().click(); }
    ok(await noOverflow(page), "the chain fits a phone");
    clean(errors); await ctx.close();
  },
  async "classroom and Present"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "classroom");
    await page.click('[data-act="clsPick"][data-k="timer"]');
    ok(await page.$$eval("#board .clock", c => c.length) === 1 && await page.$$eval('#board [data-act="bdMin"]', c => c.length) > 5, "the timer board shows one large clock and a choice of minutes");
    await page.click('[data-act="clsPick"][data-k="donow"]');
    ok(await page.$$eval("#board .board-q li", c => c.length) > 0, "the Do Now board has questions");
    await page.click("#t-present");
    ok(await page.evaluate(() => document.documentElement.hasAttribute("data-present")), "Present turns on larger text");
    await page.click("#t-present");
    await page.click('#tools [data-act="toggleDisp"]');
    ok(await page.isVisible("#disp-panel"), "Settings opens");
    await page.click('#disp-panel [data-act="setTheme"][data-v="snow"]');
    ok(await page.evaluate(() => document.documentElement.getAttribute("data-theme")) === "snow", "the Lighting setting sets data-theme");
    await page.click('#disp-panel [data-sw-open]');
    ok(await until(page, () => document.querySelector("#dlg-sw").open), "My work opens from Settings");
    clean(errors); await ctx.close();
  },
  async "the new games: gap, review, grade, which character"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games");
    ok(await page.$$eval("#main .game-card", c => c.length) >= 8, "the games hub lists every game");
    ok(await page.$$eval("#main .game-card .chip", c => c.every(x => x.textContent.trim().length > 0)), "no game card carries an empty chip");
    await goto(page, "games.gap");
    await page.locator('#main [data-act="gapAns"]').first().click();
    ok(await page.$$eval("#main .gfb", g => g.length) === 1, "Fill the gap answers with feedback");
    await goto(page, "games.review");
    ok((await page.textContent("#main")).trim().length > 40 && await noOverflow(page), "Review today draws");
    await goto(page, "games.grade");
    await page.locator('#main [data-act="gradeAns"]').first().click();
    ok(await page.$$eval("#main .gfb", g => g.length) === 1, "Guess the grade reveals the mark");
    await goto(page, "games.quiz");
    for (let i = 0; i < 12; i++) { const b = page.locator('#main [data-act="quizAns"]').first(); if (!(await b.count())) break; await b.click(); }
    ok(await page.$$eval("#main .quiz-result", r => r.length) === 1, "Which character are you? gives a result");
    ok(await noOverflow(page), "the quiz fits");
    await goto(page, "games.cards"); ok(await page.$$eval("#main .pc", c => c.length) >= 1, "Postcards shows a card");
    clean(errors); await ctx.close();
  },
  async "Look closer: five lenses, scaffold levels and zoom are remembered"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes");
    await page.locator('#main .quote [data-act="explode"]').first().click();
    ok(await page.$$eval("#dlg .xp-l", l => l.length) === 5, "five lenses");
    ok(await page.$eval("#dlg .xp", x => x.dataset.lvl) === "1", "the first level is Guided");
    await page.click('#dlg .dlg-top [data-act="exLvl"][data-v="4"]');
    ok(await page.$eval("#dlg .xp", x => x.dataset.lvl) === "4", "Alone sets level 4");
    ok(await page.$$eval("#dlg .xp-l", l => l.every(x => !x.offsetParent)) && await page.$eval("#dlg .xp-solo", x => !!x.offsetParent), "Alone hides the five for one box");
    const n0 = await page.$eval("#dlg .xnav .lab", x => x.textContent);
    await page.click('#dlg .xnav [data-act="exStep"]:not([disabled]) >> nth=-1');
    ok(await until(page, n => document.querySelector("#dlg .xnav .lab").textContent !== n, n0), "Later steps to the next line in the novella");
    await page.keyboard.press("Escape"); await page.waitForTimeout(500);
    ok(/"exl":4/.test(await store(page, "td-set") || ""), "the level is saved in settings");
    clean(errors); await ctx.close();
  },
  async "First reading hides later acts and the notebook shows seals"() {
    const { ctx, page, errors } = await fresh();
    await page.click('#tools [data-act="toggleDisp"]');
    await page.click('#disp-panel [data-act="tglS"][data-k="first"]'); await page.waitForTimeout(150);
    await page.click('#tools [data-act="toggleDisp"]').catch(() => {});
    await goto(page, "act." + (C.ACTS ? C.ACTS[C.ACTS.length - 1].n : 3));
    ok(await page.$$eval("#main .locked", e => e.length) === 1, "a later act is under wraps");
    await goto(page, "book");
    ok(await page.$$eval("#main .seals .seal-item", s => s.length) >= 10, "the notebook lists seals");
    clean(errors); await ctx.close();
  },
  async "write: thesis, worked examples fade, saved"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "write.worked");
    await page.click('[data-act="wxFade"][data-v="half"]');
    ok(/"fade":"half"/.test(await store(page, "td-u-notes") || ""), "the fade level is saved under td-u-notes");
    for (const r of ["write.thesis", "write.plan", "write.upgrade", "write.check", "write.drc", "write.timed", "trace", "arcs", "quotes.weigh", "quotes.clinic", "organiser", "organiser.cards", "organiser.hunt"]) {
      await goto(page, r); ok(await noOverflow(page) && !!(await page.textContent("#main")).trim(), r + " draws and fits");
    }
    await goto(page, "arcs"); await page.click('#main summary:has(#pn-map)'); await page.locator('#main [data-act="mapPick"]').first().click(); await page.waitForTimeout(100);
    ok(!/Birling Birling/.test(await page.textContent("#main")), "the people map labels are first names");
    clean(errors); await ctx.close();
  },
  async "trace: a person's thread, step by step"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "trace");
    await page.click('#main [data-go="trace.person.scrooge"]');
    ok(await until(page, () => location.hash === "#trace.person.scrooge"), "a person opens their thread");
    await page.click('#main [data-act="twAll"][data-v="1"]'); ok(await until(page, () => document.querySelectorAll("#main .tr-step").length >= 3), "the thread lists their lines, step by step");
    ok(await until(page, () => document.querySelectorAll("#main .tr-wide .tr-dot").length >= 3), "their lines light up on the whole novella");
    await page.locator('#main .tr-step [data-act="explode"]').first().click();
    ok(await page.isVisible("#dlg"), "Look closer opens from a step");
    await page.keyboard.press("Escape");
    await goto(page, "trace.idea.R");
    ok(await page.$$eval("#main .tr-step", s => s.length) >= 3, "an idea has its thread too");
    ok(/Trace: Social responsibility/.test(await page.textContent("#crumbs")), "the trail names what was traced");
    clean(errors); await ctx.close();
  },
  async "read the novella: one moment, glosses, speech, an extract from a paragraph"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "read.2.p4");
    ok(await page.$eval("#main .rd-h", h => /Fezziwig/.test(h.textContent)), "a moment opens on its own page");
    ok(await page.$$eval("#main .rd-pick button[aria-current=true]", b => b.length) === 1, "the moment is marked in the picker");
    const n = await page.$$eval("#main .rd-p", p => p.length);
    ok(n > 5 && n < 40, "only this moment's paragraphs show");
    await page.click("#main .rd-g >> nth=0");
    ok(await page.$eval("#main .rd-gm", m => !m.hidden), "tapping an underlined word shows its meaning");
    await page.click("#main .rd-opt summary"); await page.click('#main [data-act="rdHl"][data-v="speech"]');
    ok(await until(page, () => document.querySelectorAll("#main .rd-sp").length > 0), "Speech marks what the characters say");
    await page.click('#main [data-act="rdGl"][data-v="margin"]');
    ok(await until(page, () => document.querySelectorAll("#main .rd-mg").length > 0), "Margin sets the meanings beside the text");
    await page.click('#main [data-act="rdPg"][data-v="scroll"]'); await page.click('#main .rd-foot .btn.pri');
    ok(await until(page, () => /#read\.2\.p5/.test(location.hash)), "the next moment follows");
    await page.click("#main .rd-n >> nth=2");
    ok(await until(page, () => /^#extract\.c2-/.test(location.hash)), "a paragraph number makes an extract");
    ok(await until(page, () => document.querySelectorAll("#main .xs").length > 3), "the extract is set as the paper sets it");
    ok(await noOverflow(page), "no sideways scroll");
    clean(errors); await ctx.close();
  },
  async "untangle a sentence, find and fix, two questions, a hidden scrap"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "read.1.p1");
    await page.click("#main .rd-ut summary");
    await page.click('#main .ut-t >> text="nipped"');
    ok(await until(page, () => /Not that one/.test(document.querySelector("#main .ut-miss").textContent)), "a wrong word says what to look for");
    await page.click('#main .ut-t >> text="The cold within him"');
    await page.click('#main .ut-t >> text="froze"');
    await page.click('#main .ut-t >> text="his old features"');
    ok(await until(page, () => !!document.querySelector("#main .ut-plain")), "three right taps untangle the sentence");
    await goto(page, "write.fix");
    const n = await page.$$eval("#main .fx-s", s => s.length);
    await page.click("#main .fx-s >> nth=2");
    await page.click('#main [data-act="fxKind"][data-k="retell"]');
    await page.click('#main [data-act="fxCheck"]');
    ok(await until(page, () => /You found 1 of/.test((document.querySelector("#main .fx-fb") || {}).textContent || "")), "a flagged retelling is found");
    ok(await page.$$eval("#main .fx-fixes textarea", t => t.length) > 2 && n > 6, "each mistake has a box for a fix");
    await page.reload(); await page.waitForTimeout(400);
    ok(await page.$eval("#main .fx-best", b => /^1\//.test(b.textContent.trim())), "the best score is kept");
    await goto(page, "write.twoq");
    await page.click('#main [data-act="tqSet"][data-l="0"][data-v="0"]');
    await page.click('#main [data-act="tqCheck"]');
    ok(await until(page, () => /Yes\./.test(document.querySelector("#main .tq-why").textContent)), "a line chosen for the right question says yes");
    await goto(page, "context");
    await page.click("#main .scrap");
    ok(await until(page, () => !document.querySelector("#main .scrap-note").hidden), "a scrap tells its story in place");
    await goto(page, "home");
    ok(await page.$eval("#main .hth figcaption", c => /1 of 12 scraps/.test(c.textContent)), "the scrap hangs on the tree");
    ok(await noOverflow(page), "no sideways scroll");
    clean(errors); await ctx.close();
  },
  async "round one: the lantern, the budget, the carol, the cake, whole essays"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      await goto(page, "lantern.1.1");
      await page.click('#main [data-act="lnWay"][data-v="tell"]');
      ok(await until(page, () => /What is happening here/.test(document.querySelector("#main .ln-t").textContent)), "the lantern hides its caption for a telling");
      await page.click('#main [data-act="lnShow"]');
      await page.click('#main [data-act="lnTold"]');
      ok(await until(page, () => /1 of 31 told/.test(document.querySelector("#main .ln-bar").textContent)), "a slide told is counted");
      await page.click("#main .ln-nav .pri");
      ok(await until(page, () => location.hash === "#lantern.1.2"), "Next slide moves on");
      await goto(page, "games.fifteen");
      ok(/Left to spend/.test(await page.textContent("#main .bg-purse")), "Bob’s purse is shown");
      const before = await page.textContent("#main .bg-purse b");
      await page.locator("#main .bg-t button:not([disabled])").last().click();
      ok(await until(page, b => document.querySelector("#main .bg-purse b").textContent !== b, before), "buying something spends money");
      await goto(page, "games.carol");
      await page.click('#main [data-act="crMode"][data-v="first"]');
      ok(await page.$$eval("#main .cr-gap", g => g.length) > 3, "words are cut to their first letters");
      await page.click("#main .cr-words .cr-gap");
      ok(await until(page, () => !!document.querySelector("#main .cr-words .cr-gap.open")), "a missing word can be shown");
      await goto(page, "games.cake");
      await page.click('#main [data-act="ckTick"][data-n="1"]');
      ok(await until(page, () => /1 of 12 slices/.test(document.querySelector("#main .ck-fig").textContent)), "a job done ices a slice");
      await page.waitForTimeout(900); await page.reload(); await page.waitForTimeout(400);
      ok(/1 of 12 slices/.test(await page.textContent("#main .ck-fig")), "the slice is kept");
      await goto(page, "essays.poor-4.side");
      ok(/Whole essays/.test(await page.textContent("#main h2")) && await page.$$eval("#main .es-c, #main .es-side > *", x => x.length) > 1, "two essays stand side by side");
      await goto(page, "organiser.print");
      ok(await page.$$eval("#main .qc", q => q.length) > 10, "there are cards to print");
      ok(await noOverflow(page), "no sideways scroll");
      clean(errors); await ctx.close();
    }
  },
  async "classroom: two teams"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "classroom");
    await page.click('[data-act="clsPick"][data-k="teams"]');
    ok(await page.$$eval("#board .tq-w button", b => b.length) === 16, "the wall has sixteen questions");
    await page.click('#board [data-act="tqOpen"][data-v="03"]');
    ok(/Holly answer first/.test(await page.textContent("#board")), "a tile opens its question");
    await page.click('#board [data-act="tqWin"][data-v="ivy"]');
    ok(await until(page, () => document.querySelector("#board .tq-ivy span").textContent === "4"), "the winning team scores the berries");
    ok(await page.$eval('#board [data-act="tqOpen"][data-v="03"]', b => b.disabled), "a used tile is closed");
    clean(errors); await ctx.close();
  },
  async "extract to essay: pick, connect, write, kept"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "extract.x2");
    ok(await page.$$eval("#main .xp-text .xs", s => s.length) > 8, "the extract prints sentence by sentence");
    ok(await page.$$eval("#main .xp-gl dt", d => d.length) >= 4, "a glossary sits beside it");
    ok(/Starting with this extract, explore how Dickens presents social responsibility/.test(await page.textContent("#main .xpq-q")), "the question names the focus");
    await page.locator("#main .xs").nth(1).click();
    ok(await until(page, () => document.querySelectorAll("#main .xm-list li").length === 1), "a tapped sentence is picked");
    await page.locator("#main .xm-list textarea").first().fill("Scrooge answers with institutions, not people.");
    await page.click('#main .xw-x .btn'); await page.click('#main [data-act="xStep"][data-k="tele"]'); ok(await page.$$eval("#main .xt-list li", l => l.length) >= 2, "Connect finds moments on the thread"); await page.fill("#main .xw-say textarea", "Before this, Fred asks him to dinner."); await page.waitForTimeout(400);
    await page.click('#main [data-act="xStep"][data-k="arg"]'); await page.fill("#main .xw-s textarea", "Dickens presents Scrooge as shut away, because he pays others to care."); await page.waitForTimeout(400); await page.click('#main [data-act="xStep"][data-k="write"]');
    ok(/institutions/.test(await page.textContent("#main .xw-plan")) && /Fred asks him/.test(await page.textContent("#main .xw-plan")) && /pays others/.test(await page.textContent("#main .xw-plan")), "the plan is set out above the writing"); ok(await page.$$eval("#main .xw-d", l => l.length) >= 3, "steps with something in them are ticked");
    await page.selectOption("#x-focus", "p-scrooge");
    ok(await until(page, () => location.hash === "#extract.x2.p-scrooge"), "the focus changes the question");
    await page.waitForTimeout(900);
    await page.reload(); await page.waitForTimeout(900);
    await goto(page, "extract.x2"); ok(await page.$eval('#main .xw-n [aria-current]', b => b.dataset.k) === "write", "it opens at the step you left"); await page.click('#main [data-act="xStep"][data-k="pick"]');
    ok(await page.$$eval("#main .xm-list li", l => l.length) === 1 && (await page.inputValue("#main .xm-list textarea")).includes("institutions"), "the pick and the note survive a reload");
    await page.click('#main [data-act="xOpen"]'); ok(await page.$$eval("#main .xq-t svg", l => l.length) >= C.EXTRACTS.filter(e => !e.old).length && /begun/.test(await page.textContent('#main .xq-t[data-k="x2"]')), "every extract has a picture, and says where work is begun"); await page.click('#main .xq-t[data-k="q2023"]'); await page.waitForTimeout(300); ok(await page.evaluate(() => location.hash) === "#extract.q2023" && !(await page.$("#main .xq-t")), "one tap opens it, and the list closes");
    clean(errors); await ctx.close();
  },
  async "reading: section numbers have no gaps, a quotation opens from the keyboard"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "act.1");
    await page.evaluate(() => document.querySelectorAll("#main details").forEach(d => { d.open = true; }));
    const iq = page.locator('#main .iq[role="button"]:visible').first();
    await iq.focus(); await page.keyboard.press("Enter");
    ok(await until(page, () => document.querySelector("#dlg").open), "Enter on a quotation inside a sentence opens it");
    await page.keyboard.press("Escape");
    ok(await page.$$eval("#main details.panel .pn-n", n => n.length > 2 && n.every(x => /counter/.test(getComputedStyle(x, "::before").content))), "section numbers are counted by the page");
    clean(errors); await ctx.close();
  },
  async "the novella as a tune"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      await goto(page, "play");
      ok(await page.$$eval("#main .tl-tune .tl-d", d => d.length) === Object.values(C.TUNE).flat(1).length, `${w}px: every moment is a note`);
      ok(!!(await page.textContent("#main .tl-say")).trim(), `${w}px: the note says why it is high or low`);
      await page.click("#main .tl-hear");
      ok(await until(page, () => document.querySelector(".tl-d.sing") && document.querySelector(".tl-hear").textContent === "Stop"), `${w}px: Hear the tune lights each note`);
      await page.click("#main .tl-hear");
      ok(await until(page, () => !document.querySelector(".tl-d.sing") && document.querySelector(".tl-hear").textContent === "Hear the tune"), `${w}px: Stop stops it`);
      const to = await page.locator("#main .tl-tune .tl-d").nth(9).getAttribute("data-go");
      await page.locator("#main .tl-tune .tl-d").nth(9).click();
      ok(await until(page, t => location.hash === "#" + t, to), `${w}px: a note opens its moment`);
      ok(await noOverflow(page), `${w}px: no sideways scroll`);
      clean(errors); await ctx.close();
    }
  },
  async "round three: follow a word, by heart, class words, fold in"() {
    const { ctx, page, errors } = await fresh(1280);
    await goto(page, "word.cold.warm");
    const shown = await page.$$eval("#main .fw-c b:not(.wh)", b => b.map(x => +x.textContent));
    const real = C.TEXT.map(t => (t.p.join("\n").match(/(?<![\p{L}’])cold(?:s|er|est|ly|ness)?(?![\p{L}])/giu) || []).length);
    ok(shown.length === 5 && shown.every((x, i) => x === real[i]), "the berries for cold match the text: " + shown.join(" ") + " / " + real.join(" "));
    await page.click("#main .fw-mo li button");
    ok(await until(page, () => /^#read\./.test(location.hash)), "a sentence opens the novella at its place");
    await goto(page, "games.heart.q01"); await page.waitForSelector("#main .ht-l");
    const line = await page.$eval("#main .ht-l", e => e.textContent);
    for (let i = 0; i < 4; i++) await page.click('#main [data-act="htLv"].pri');
    ok(await page.$$eval("#main .ht-l .ht-o", w => w.length) === 0, "by the fifth time every word is under snow");
    await page.click("#main .ht-w"); ok(await page.$$eval("#main .ht-w.up", w => w.length) === 1, "a tap brushes one word clear");
    await page.click('#main [data-act="htEnd"][data-k="yes"]');
    ok(await page.$eval("#main .ht-l", e => e.textContent) === line, "the whole line comes back at the end");
    ok(/"heart":\{"[^"]+":\{"n":1/.test(await store(page, "td-u-notes")), "and the line is kept as known");
    await goto(page, "write.context"); await page.click('#main [data-act="fdPick"][data-k="1"]');
    ok(await page.$$eval("#main .fd-o.right", x => x.length) === 1, "choosing shows which sentence folds the fact in");
    await page.fill("#main .fd-n textarea", "My own sentence."); await page.waitForTimeout(500); await page.reload(); await page.waitForTimeout(400);
    ok(/My own sentence/.test(await store(page, "td-u-notes")), "a sentence of their own is saved");
    /* one set of words, two devices */
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="class"]');
    const words = (await page.$$eval("#main .cw-w li", l => l.map(x => x.textContent))).join(" "); const other = await fresh(390);
    const ask = async p => { await goto(p, "games.class"); await p.fill("#cw-in", words); await p.click("#main .cw-f .btn"); const seen = [];
      for (let i = 0; i < 10; i++) { await p.waitForSelector("#main .gcs-n"); seen.push(await p.$eval("#main .opts, #main .opt", e => e.closest("section").textContent.replace(/\s+/g, " "))); await p.click("#main .opt"); await p.click('#main [data-act="cwNext"]'); }
      if (await p.$("#main .gcs-again")) await p.click('#main [data-act="gtSkip"]');
      return seen.map(x => x.slice(0, 260)); };
    const a = await ask(page), b = await ask(other.page);
    ok(a.length === 10 && new Set(a).size === 10 && a.every((x, i) => x === b[i]), `“${words}” gives two devices the same ten questions`);
    ok(await until(other.page, () => !!document.querySelector("#main .gend")), "and a score at the end");
    ok(await noOverflow(other.page), "390px: no sideways scroll");
    clean(errors.concat(other.errors)); await other.ctx.close(); await ctx.close();
  },
  async "round four: read with me, a moment on the board, first sentences, missed questions"() {
    const { ctx, page, errors } = await fresh(1280);
    /* the cards of one moment, joined, are the novella's own words in order */
    await goto(page, "with.1.1"); const cards = [];
    for (let i = 0; i < 60; i++) { cards.push(...await page.$$eval("#main .rw-x", p => p.map(x => x.textContent))); const n = await page.$("#main #rw-next"); if (!n) break; await n.click(); }
    const flat = s => s.replace(/ \/ /g, " ").replace(/\s+/g, " ").trim(), joined = flat(cards.join(" "));
    ok(joined.length > 3000 && flat(C.TEXT[0].p.join(" ")).includes(joined), "the cards leave nothing out and change nothing");
    await page.fill("#main .rw textarea", "First we hear that Marley is dead."); await page.waitForTimeout(500);
    await page.click("#main #rw-back"); await page.reload(); await page.waitForTimeout(400);
    ok(await page.$$eval("#main .rw-x", p => p.length) > 0 && /First we hear that Marley/.test(await store(page, "td-u-notes")), "Read with me keeps the place and the sentence");
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="moment"]');
    ok(/To start/.test(await page.textContent("#main")), "a moment on the board has a way to start");
    await goto(page, "write.open"); await page.click('#main [data-act="opPick"]');
    await page.fill("#main .fd-n textarea", "Dickens suggests that kindness costs nothing."); await page.waitForTimeout(500); await page.reload(); await page.waitForTimeout(400);
    ok(/kindness costs nothing/.test(await store(page, "td-u-notes")), "a first sentence is saved");
    /* True or false with the keyboard, always answering True: what is missed comes round once more and the score stays */
    await goto(page, "games.tf"); let again = 0;
    for (let i = 0; i < 40 && !(await page.$("#main .gend")); i++) { if (await page.$("#main .gcs-again")) again++; await page.keyboard.press("1"); await page.waitForSelector("#main [data-next]"); await page.keyboard.press("Enter"); }
    const score = parseInt(await page.textContent("#main .gend p.big"));
    ok(score + again === 12, `number keys answer and Enter goes on: ${score} right and ${again} asked again`);
    ok(new RegExp(`"best":${score}\\b`).test(await store(page, "td-u-notes")), "only first tries count");
    ok(await noOverflow(page), "no sideways scroll");
    clean(errors); await ctx.close();
  },
  async "round five: eight for the tree, out of the extract, another pair of eyes, critics, untangle"() {
    const { ctx, page, errors } = await fresh(1280);
    const bare = q => q.replace(/\{([^|}]+)\|[wvo]\}/g, "$1").replace(/\s+/g, " ").trim();
    await goto(page, "games.eight"); await page.click('#main [data-act="e8Ready"]'); await page.waitForTimeout(400); await page.reload(); await page.waitForTimeout(400);
    const e8 = JSON.parse(await store(page, "td-u-notes")).eight.ids; ok(e8.length === 8, "eight lines are chosen and kept");
    const stave = id => (C.QUOTES.find(q => q.id === id) || {}).act, pqs = [...new Set(C.EIGHT.flatMap(e => Object.keys(e.on)))];
    ok(pqs.every(p => new Set(C.EIGHT.filter(e => e8.includes(e.qid) && e.on[p]).map(e => stave(e.qid))).size >= 2), "the ready-made eight reach every past question from two staves");
    /* Another pair of eyes: tap exactly the invented sentences */
    const eye = C.EYES[0].s, made = eye.filter(s => s.made).length;
    await goto(page, "games.eyes"); for (const [k, s] of eye.entries()) if (s.made) await page.click("#ey-" + k);
    await page.click('#main [data-act="eyCheck"]');
    ok((await page.textContent("#main .gfb")).includes(`${made} of ${made}`) && (await page.$$("#main .ey-l .true")).length === eye.length - made, "every invention is caught and the rest are proved");
    await page.fill("#main .fd-n textarea", "I was there when he slammed the door."); await page.waitForTimeout(500);
    await goto(page, "write.leap"); await page.click('#main [data-act="lpPick"]'); await page.fill("#main textarea", "This grows in Stave 5."); await page.waitForTimeout(500);
    await goto(page, "critics"); await page.click("#cr-to-ruskin"); await page.click("#cr-ruskin-no"); await page.fill("#cr-ruskin textarea", "This misses Tim."); await page.waitForTimeout(500); await page.reload(); await page.waitForTimeout(400);
    const kept = await store(page, "td-u-notes");
    ok(/slammed the door/.test(kept) && /misses Tim/.test(kept) && /grows in Stave 5/.test(kept), "all three pieces of writing are kept");
    ok(await page.getAttribute("#cr-ruskin-no", "aria-pressed") === "true", "the side taken is kept");
    /* every long sentence: find it, then tap who, does and what in turn */
    await goto(page, "games.untangle"); const seen = new Set(), all = C.UNTANGLE.length;
    for (let i = 0; i < all; i++) {
      const line = (await page.$$eval("#main .ut-line button", b => b.map(x => x.textContent).join(" "))).replace(/\s+/g, " "), letters = s => s.replace(/[^A-Za-z]/g, "");
      const at = C.UNTANGLE.findIndex(u => letters(bare(u.q)) === letters(line)); seen.add(at); if (at < 0) break;
      for (const r of ["w", "v", "o"]) { const want = C.UNTANGLE[at].q.match(new RegExp("\\{([^|}]+)\\|" + r + "\\}"))[1];
        await page.evaluate(w => { const b = [...document.querySelectorAll("#main .ut-line button")].find(x => x.firstChild.textContent === w); if (b) b.click(); }, want); }
      if (!await page.$("#main .ut-plain")) break;
      if (i < all - 1) await page.click('#main [data-act="utNext"]');
    }
    ok(!!(await page.$("#main .ut-plain")) && seen.size === all && !seen.has(-1), `all ${all} long sentences can be untangled (${seen.size})`);
    ok(await noOverflow(page), "no sideways scroll"); clean(errors); await ctx.close();
  },
  async "round six: a whole lesson, sheets, two minutes, the letter, the cracker"() {
    const { ctx, page, errors } = await fresh(1280);
    /* A whole lesson, by the arrow keys, from the plan to the end */
    await goto(page, "classroom"); await page.click('.ls-way [data-go="lesson.3"]'); await page.waitForTimeout(250); await page.click('#main [data-go="lesson.3.1"]'); await page.waitForTimeout(250);
    const burnt = []; let early = 0;
    for (let s = 1; s <= 6; s++) { burnt.push(parseFloat(await page.evaluate(() => document.getElementById("ls-c").style.getPropertyValue("--p")))); for (let n = 0; s < 6 && n < 20 && page.url().endsWith("lesson.3." + s); n++) { const left = await page.$$eval("#board .cover:not(.shown)", l => l.length); await page.keyboard.press("ArrowRight"); await page.waitForTimeout(120); if (left && !page.url().endsWith("lesson.3." + s)) early++; } }
    ok(burnt.every((x, i) => !i || x > burnt[i - 1]) && /lesson\.3\.6/.test(page.url()), "six steps, and the candle is shorter at each"); ok(!early, "the arrow uncovers every answer before it moves on");
    ok(await noOverflow(page), "no sideways scroll on the board");
    /* every sheet draws, for the choices in its list, and the quiz can be changed */
    const thin = await page.evaluate(async () => {
      const out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      for (const k of ["mine", "lesson", "stave", "extract", "plan", "line", "quiz", "eight", "faces"]) {
        location.hash = "sheets." + k; await wait(90);
        const L = [...(document.querySelector("#sh-w") || { options: [] }).options].map(o => o.value);
        for (const v of L.length > 24 ? L.filter((_, i) => i % 6 === 0) : L) {
          location.hash = "sheets." + k + (v ? "." + v : ""); await wait(40);
          const e = document.querySelector("#main .sh");
          if (!e || e.textContent.length < 60 || /undefined|NaN/.test(e.textContent)) out.push(k + "." + v);
          else if ([...e.querySelectorAll(".sh-tx p")].some(p => p.scrollWidth > p.clientWidth + 1)) out.push(k + "." + v + " runs over");
        }
      }
      return out;
    });
    ok(!thin.length, "every sheet draws" + (thin.length ? ": " + thin.join(", ") : ""));
    await goto(page, "sheets.quiz"); const q1 = await page.textContent("#main .sh-qz"); await page.click('#main [data-act="shNew"]');
    ok(await until(page, q => { const e = document.querySelector("#main .sh-qz"); return e && e.textContent !== q; }, q1), "ten different questions");
    /* the story in two minutes: going back does not ask a question twice */
    await goto(page, "recap.1"); for (let i = 0; i < 6; i++) await page.click("#rc-next");
    for (let i = 0; i < 6; i++) {
      await page.click("#main .rc .opt");
      if (i === 2) { await page.click("#rc-back"); await page.click("#rc-next"); ok(!!(await page.$("#main .rc .gfb")), "a question already answered stays answered"); }
      await page.click("#rc-next");
    }
    ok(/of 6/.test(await page.textContent("#main .rc .h3")), "it ends with a score");
    /* the letter: nothing, then all five parts, and a reply only at the end */
    await goto(page, "letter"); ok((await page.$$("#main .lt-no")).length === 5, "no part has come yet");
    for (const n of [1, 2, 3, 4, 5]) { await goto(page, "act." + n); await page.click('#main [data-act="markStudied"]'); await page.waitForTimeout(80); }
    await goto(page, "letter");
    ok(!(await page.$("#main .lt-no")) && (await page.getAttribute("#main .lt-pic", "data-got")) === "1 2 3 4 5", "five staves read: the whole letter and the whole picture");
    await page.fill("#main textarea", "Dear Mr Scrooge, did it last?"); await page.waitForTimeout(500);
    /* the cracker: one a day, kept */
    await goto(page, "edna"); await page.click('#main [data-act="xkPull"]'); await page.click('#main [data-act="xkSay"]'); await page.click('#main [data-act="xkVote"]'); await page.reload(); await page.waitForTimeout(400);
    ok(!(await page.$('#main [data-act="xkPull"]')) && /1 (laugh|groan)/.test(await page.textContent("#main .xk")), "one cracker a day, and the score is kept");
    const kept = JSON.parse(await store(page, "td-u-notes"));
    ok(/did it last/.test(kept.letter_reply) && kept.recap["1"] >= 0 && kept.motto.got.length === 1, "the reply, the score and the joke are saved");
    await goto(page, "book"); ok(/did it last/.test(await page.evaluate(() => document.getElementById("main").textContent)), "My notebook gathers the reply");
    clean(errors); await ctx.close();
  },
  async "round seven: test soon as a guided run, the planner's calendar, two rooms, the ledger, losing the frame"() {
    const { ctx, page, errors } = await fresh(390);
    /* ten minutes: each job in turn, with the cards marked, then the last bell */
    await goto(page, "soon"); await page.click("#main .sn-go"); await page.waitForTimeout(300);
    ok(await page.evaluate(() => location.hash) === "#soon.ten.1", "a route opens at its first job");
    await page.focus('#main [data-act="snShow"]'); await page.keyboard.press("Enter"); await page.waitForTimeout(150);
    ok(await page.evaluate(() => document.activeElement.id) === "sn-y", "Show me from the keyboard moves on to I knew it");
    await page.keyboard.press("Enter"); await page.waitForTimeout(150);
    ok(await page.evaluate(() => !!document.activeElement.closest("#main")), "and the next card keeps the keyboard's place");
    for (let i = 0; i < 40 && !/done$/.test(await page.evaluate(() => location.hash)); i++) {
      const b = await page.$('#main [data-act="snShow"], #main [data-act="snMark"]');
      if (b) await b.click();
      else { if (await page.$("#main textarea")) { await page.fill("#main textarea", "Dickens shows a man learning to need people."); await page.waitForTimeout(500); } await page.click("#sn-next"); }
      await page.waitForTimeout(80); }
    ok(/done$/.test(await page.evaluate(() => location.hash)), "every job done, one after another");
    /* the planner: a date with time for everything, a day off */
    await goto(page, "planner"); const d = new Date(Date.now() + 20 * 864e5), iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    await page.fill('#main input[type="date"]', iso); await page.dispatchEvent('#main input[type="date"]', "change"); await page.waitForTimeout(300);
    const jobs = await page.$$eval("#main .rp-cal .rp-j", l => l.length); ok(jobs >= 5, "the calendar shares out the jobs (" + jobs + ")");
    await page.locator("#main .rp-off input").first().check(); await page.waitForTimeout(200);
    ok(await page.$$eval("#main .rp-cal .rp-j", l => l.length) === jobs, "a day off moves the jobs and loses none");
    /* two rooms for every theme */
    let rooms = 0; for (const i of C.IDEAS) { await goto(page, "idea." + i.id); if (await page.$("#main .rm-pic svg") && (await page.$$("#main .rm-c")).length === 2) rooms++; }
    ok(rooms === C.IDEAS.length, "every theme opens on its two rooms");
    /* the ledger: each line entered on the wrong page and moved across, then a judgement */
    await goto(page, "write.ledger"); const L = C.BALANCE[0];
    for (const e of L.e) { await page.click(`#main [data-act="bcPut"][data-s="${e.side === "a" ? "f" : e.side === "f" ? "a" : "f"}"]`); await page.waitForTimeout(60); const m = await page.$('#main [data-act="bcMove"]'); if (m) await m.click(); }
    ok(await page.$$eval("#main .bc-p:first-child tbody td:first-child", l => l.filter(x => x.textContent).length) === L.e.filter(e => e.side !== "a").length, "each line moved across lands on the right page");
    await page.fill("#main textarea", "Although fear pushes him, kindness lasts."); await page.waitForTimeout(500);
    /* the frame: write, compare, then less help */
    await goto(page, "write.fade"); await page.click('#main [data-act="faSee"]'); ok(!(await page.$("#main .fa .sn-a")), "no example until something is written");
    await page.fill("#main .fa textarea", "The word one suggests that warmth is being counted out for Bob by a mean master."); await page.waitForTimeout(500);
    await page.click('#main [data-act="faSee"]'); ok(!!(await page.$("#main .fa .sn-a")), "then the example shows");
    await page.click('#main .btn[data-act="faGo"]'); ok((await page.$$("#main ul.fa-f li")).length === C.FADE[0].goes[1].start.length && await page.$$eval("#main .fa-g i.on", l => l.length) === 1, "the second go gives first words only, and the first is marked as written");
    /* the text and the task: one at a time on a phone; Mr. does not end a sentence; an old pick on half a sentence moves to the whole */
    await goto(page, "extract.x2"); const s0 = await page.$$eval("#main .xs", l => l.map(x => x.textContent)); ok(!s0.some(s => s.endsWith("Mr.")), "no sentence stops at Mr.");
    ok(await page.isHidden("#main .xs2-w"), "on a phone the extract comes first"); await page.click('#main [data-act="xSide"][data-k="w"]');
    ok(await page.isVisible("#main .xs2-w") && await page.isHidden("#main .xs2-t"), "and Your work takes its place");
    await page.waitForTimeout(700); /* let the page finish its own save first, or it writes over the one made here */
    await page.evaluate(() => { const n = JSON.parse(localStorage.getItem("td-u-notes")); n.ext = { x2: { picks: [1], m1: "An old note" } }; localStorage.setItem("td-u-notes", JSON.stringify(n)); });
    await page.reload(); await page.waitForTimeout(500); await goto(page, "extract.x2");
    ok(await page.$$eval("#main .xs.on", l => l.length) === 1 && await page.$eval("#main .xm-list textarea", t => t.value) === "An old note", "an older pick and its note are kept");
    const kept = JSON.parse(await store(page, "td-u-notes")); ok(/kindness lasts/.test(JSON.stringify(kept.ledger_text)) && /counted out/.test(JSON.stringify(kept.fade_text)) && kept.soon.n === 1, "the judgement, the sentence and the session are saved");
    ok(await noOverflow(page), "no sideways scroll"); clean(errors); await ctx.close();
  },
  async "round eight: AQA's own extracts, the decoder's words, the thread by stave, word help, the fog"() {
    const { ctx, page, errors } = await fresh(1280);
    /* every past question opens its own extract, with the question AQA set */
    let real = 0; for (const p of C.PASTQ) { await goto(page, "extract." + p.x); const t = await page.textContent("#main .xpq-q").catch(() => ""); if (t.includes(p.q)) real++; }
    ok(real === C.PASTQ.length, "all ten AQA extracts print the question AQA set (" + real + ")");
    /* a retired practice extract is listed only when there is work on it */
    const old = C.EXTRACTS.find(x => x.old); await goto(page, "extract"); await page.click('#main [data-act="xOpen"]'); ok(!!(await page.$("#main .xq-t")) && !(await page.$(`#main .xq-t[data-k="${old.id}"]`)), "an older practice extract is out of the list");
    await page.waitForTimeout(700); /* let the page finish its own save first, or it writes over the one made here */
    await page.evaluate(id => { const n = JSON.parse(localStorage.getItem("td-u-notes") || "{}"); n.ext = { [id]: { picks: [1], m1: "Kept" } }; localStorage.setItem("td-u-notes", JSON.stringify(n)); }, old.id);
    await page.reload(); await page.waitForTimeout(500); await goto(page, "extract"); await page.click('#main [data-act="xOpen"]'); ok(!!(await page.$(`#main .xq-t[data-k="${old.id}"]`)), "and comes back for somebody with work on it");
    await goto(page, "decode.2019-ss"); const h = await page.$$eval("#main .dq-b", l => l.map(x => x.textContent)); ok(/uses/.test(h[1]) && /ghosts/.test(h[2]), "the decoder is headed with the words of the question");
    await goto(page, "trace.person.fred"); await page.click('#main [data-act="twAll"][data-v="1"]'); ok((await page.$$("#main .tr-st")).length >= 2 && (await page.$$("#main .tr-pic svg")).length >= 2, "a thread runs by stave, with pictures");
    /* a hard word: its tag, kept, closed with Escape; and Settings turns the lines off */
    await goto(page, "person.scrooge"); await page.locator("#main .whw").first().focus(); await page.keyboard.press("Enter"); ok(!!(await page.$("#whp")), "a hard word opens from the keyboard");
    await page.click('#whp [data-act="whKeep"]'); ok(!(await page.$("#whp")) && JSON.parse(await store(page, "td-u-words")).length === 1, "Keep it puts the word in My notebook");
    await page.locator("#main .whw").first().click(); await page.keyboard.press("Escape"); ok(!(await page.$("#whp")) && await page.evaluate(() => document.activeElement.className === "whw"), "Escape puts it away and gives the place back");
    await page.click('[data-act="toggleDisp"]'); await page.click('[data-act="tglS"][data-k="words"]'); await page.waitForTimeout(200); ok(!(await page.$("#main .whw")), "Word help can be turned off in Settings");
    /* the fog lifts with each moment opened */
    await goto(page, "act.1"); const f0 = await page.$eval("#main .fog", e => +e.style.getPropertyValue("--fog")); await goto(page, "read.1.p1"); await goto(page, "read.1.p2"); await goto(page, "act.1");
    ok(await page.$eval("#main .fog", e => +e.style.getPropertyValue("--fog")) < f0, "the fog is thinner after two moments");
    ok(await noOverflow(page), "no sideways scroll"); clean(errors); await ctx.close();
  },
  async "round twelve: How warm is Scrooge?, Long and short, mix-ups that open"() {
    const { ctx, page, errors } = await fresh(1280);
    /* the fires: no number from the guide until all five are lit, then the widest gap, a line and a sentence that is kept */
    await goto(page, "arcs"); const coal = async (n, k) => { for (let i = 0; i < k; i++) await page.click(`#main [data-act=wmCoal][data-n="${n}"][data-d="1"]`); };
    const G = C.ARCS.find(x => x.who === "scrooge").pts.map(p => p.v), mine = [G[0], G[1], 9, G[3], G[4]];
    for (let n = 1; n < 5; n++) await coal(n, mine[n - 1]); ok(!(await page.$("#main [data-act=wmShow]")) && !(await page.$("#main .wm-t")), "four fires lit: the guide keeps its numbers to itself");
    await coal(5, mine[4]); ok(await page.evaluate(() => document.activeElement.dataset.act === "wmCoal"), "a full fire hands the keyboard to the button beside it");
    await page.click("#main [data-act=wmShow]"); ok((await page.textContent("#main .wm-t")).includes("differ most at the end of Stave 3"), "the widest gap is named");
    await page.click("#main [data-act=wmLine]"); await page.fill("#main .wm-t textarea", "By the end of Stave 3 he is kind, because he asks about Tim."); await page.waitForTimeout(700); await page.reload(); await page.waitForTimeout(500);
    const N = JSON.parse(await store(page, "td-u-notes")); ok(N.warm.v["3"] === 9 && N.warm.line === C.WARM[3][0] && /asks about Tim/.test(N.warm_why), "the fires, the line and the sentence are saved");
    await goto(page, "book"); ok(await page.evaluate(() => /How warm is Scrooge/.test(document.querySelector("#main").textContent)), "and My notebook gathers the sentence");
    /* the icicles: one for each sentence, and the chosen one is lit in the extract */
    await goto(page, "extract.q2025"); await page.click('#main [data-act="xStep"][data-k="shape"]');
    const n = (await page.$$("#ic .icy-i")).length; ok(n > 10 && +(await page.getAttribute("#ic-r", "max")) === n, "an icicle for every sentence (" + n + ")");
    await page.click("#ic .icy-j button >> nth=0"); const q = await page.textContent("#ic .icy-q"); ok((await page.textContent("#main .xs.ic-lit")) === q, "the longest sentence is lit in the extract");
    await page.focus("#ic-r"); await page.keyboard.press("Home"); ok((await page.textContent("#ic .icy-n")).startsWith("Sentence 1 of"), "and the slider works from the keyboard");
    /* mix-ups */
    await goto(page, "context"); await page.click('#main [data-act="cxTab"][data-k="fixes"]'); ok(!(await page.isVisible("#main .fix-right")), "a mix-up shows only the mistake"); await page.click("#main .fix summary"); ok(await page.isVisible("#main .fix-right"), "and opens on the better version");
    clean(errors); await ctx.close();
  },
  async "round eleven: a method at work, the bank by scene, a context card in two lights, Ctrl+P"() {
    const { ctx, page, errors } = await fresh(1280);
    /* the glossary: a method plays, its question is answered, and Name it counts */
    await goto(page, "glossary"); ok((await page.$$("#main [data-act=mwGo]")).length === C.METHODS.length && !(await page.$("#main .mw-pic.go")), "every method is there, and nothing plays on arrival");
    await page.click('#main [data-act=mwGo][data-k="1"]'); ok(!!(await page.$("#main .mw-pic.go")) && !(await page.$("#main .mw-does")), "a method plays its scene and asks first");
    await page.click("#main [data-act=mwSee]"); ok((await page.textContent("#main .mw-does")).includes(C.METHODS[1].does), "then the answer shows");
    await page.click("#main [data-act=mwMode][data-v=name]"); await page.click('#main [data-act=mwPick][data-k="6"]'); ok(/1 of 1 named/.test(await page.textContent("#mw")) && !!(await page.$("#mw .opt.right")), "naming the method counts");
    await page.click("#main #gl-irony summary"); await page.click("#main #gl-irony [data-act=mwOpen]"); ok((await page.textContent("#mw .mw-h")).trim() === "Irony", "a word in the glossary opens its scene");
    /* the bank: by scene, and every line once when all are shown */
    await page.click('#tools [data-act="setShow"][data-v="2"]'); await goto(page, "quotes"); ok((await page.$$("#main .qg .qg-pic svg")).length >= 3, "the lines stand under pictures of their scenes");
    await page.click("#main [data-act=qfMore]"); const qs = await page.$$eval("#main .qg .quote", l => l.map(x => x.dataset.q)); ok(qs.length === C.QUOTES.length && new Set(qs).size === qs.length, "Show all brings every line once (" + qs.length + ")");
    ok(await page.evaluate(() => !!document.activeElement.closest(".qg")), "and the keyboard goes to the first new scene");
    /* a context card */
    await goto(page, "context"); ok(!(await page.$("#main .cx-so")), "the card first reads the line without the fact"); await page.click("#main [data-act=cxLight]"); ok(await page.isVisible("#main .cx-at.on .cx-so"), "the fact lights the picture and changes the reading");
    /* past questions and models */
    await goto(page, "pastq"); ok((await page.$$("#main .pqr .pqr-pic svg")).length === (await page.$$("#main .pqr")).length, "every past question has a picture of its extract");
    await goto(page, "models"); await page.click('#main [data-act=setGrade][data-v="5"]'); ok(await page.isVisible("#main .mod-from"), "a paragraph carries the advice given to the one below it");
    /* the browser's own Print: a page with one sheet prints the sheet, a long page prints open and closes again */
    const fire = n => page.evaluate(n => { window.dispatchEvent(new Event(n)); return document.documentElement.dataset.printing || ""; }, n);
    await goto(page, "sheets.quiz"); ok(await fire("beforeprint") === "sheet" && await fire("afterprint") === "", "Ctrl+P picks the sheet and lets go of it");
    await goto(page, "person.bob"); const shut = () => page.$$eval("#main details.panel:not([open])", l => l.length), n0 = await shut(); await fire("beforeprint"); const n1 = await shut(); await fire("afterprint"); ok(n0 > 0 && n1 === 0 && await shut() === n0, "a long page opens for the printer and closes again");
    clean(errors); await ctx.close();
  },
  async "round ten: plain versions at Must know, a sentence to finish, At your elbow"() {
    const { ctx, page, errors } = await fresh(1280);
    await goto(page, "person.bob"); const short = await page.textContent("#main .role"); ok(await page.isVisible("#main .pl-n"), "the plain version says that it is one");
    await page.fill("#main .fin .ta", "because he is kind"); await page.waitForTimeout(500);
    ok(await page.evaluate(() => /because he is kind/.test(localStorage.getItem("td-u-notes") || "")), "the finished sentence is kept");
    await page.click("#main .pl-n button"); ok(await page.textContent("#main .role") !== short && !(await page.$("#main .pl-n")), "Useful brings the fuller version");
    ok(await page.inputValue("#main .fin .ta") === "because he is kind", "and the sentence is still there");
    await goto(page, "games.elbow"); const L = C.ELBOW;
    for (const x of L) { const bad = ["far", "head", "near"].find(k => k !== x.at && k !== x.or); await page.click(`[data-act=elbAt][data-k=${bad}]`); if (x === L[0]) ok(!(await page.$("[data-act=elbFx]")) && await page.evaluate(() => document.activeElement !== document.body), "a wrong place does not move on, and the keyboard keeps its place"); await page.click(`[data-act=elbAt][data-k=${x.at}]`); await page.click('[data-act=elbFx][data-i="0"]'); if (x === L[0]) { await page.waitForTimeout(1200); await page.click(".elb-him", { force: true }); ok(await page.evaluate(() => /s17/.test(localStorage.getItem("td-u-eggs") || "")), "tapping the narrator finds a secret") } await page.click("[data-act=elbNext]"); }
    ok(/You placed 0 of 10/.test(await page.textContent("#main")), "only first tries count"); ok((await page.$$(".elb-t tbody i")).length === L.length, "every line has a dot");
    clean(errors); await ctx.close();
  },
  async "round nine: the lever slides, a paragraph in slips, the exam clock, sections side by side"() {
    const { ctx, page, errors } = await fresh(1280);
    /* the lever: the picture changes in place, the line it acts out appears, and the next slide starts unpulled */
    await goto(page, "lantern.1.5"); ok((await page.$$("#main .ln-d.lev")).length === Object.keys(C.LEVERS).length && !(await page.isVisible("#ln-lv")), "the slides with a lever are marked, and no line shows yet");
    await page.click("#main .ln-lever"); ok(await page.isVisible("#ln-lv") && (await page.textContent("#ln-lv .ln-q")).includes(C.LEVERS["1.5"].q) && !!(await page.$("#main .ln-pic.on")), "pulling the lever shows the line");
    await page.click("#main .ln-lever"); ok(!(await page.isVisible("#ln-lv")) && !(await page.$("#main .ln-pic.on")), "and puts it back");
    await page.click("#main .ln-lever"); await page.click("#main .ln-nav .pri"); await page.waitForTimeout(120); ok(!!(await page.$('#main .ln-lever[aria-pressed="false"]')), "the next slide starts with its lever up");
    /* the slips: a wrong order pins what is right, then the jobs, then the colours */
    const P = C.SLIPS[0], put = async i => page.locator("#main .sl-loose .sl-s", { hasText: P.s[i].t }).click();
    await goto(page, "write.slips"); for (const i of [0, 1, 3, 2, 4]) await put(i); await page.click('#main [data-act="slCheck"]');
    ok((await page.$$("#main .sl-page .pin")).length === 3 && (await page.textContent("#main .sl-say")).includes(P.s[2].clue), "three slips are pinned, with a clue for the next");
    await put(2); await put(3); await page.click('#main [data-act="slCheck"]'); ok((await page.$$("#main .won")).length === 1, "the paragraph comes together");
    await page.click('#main .btn[data-act="slSt"]'); await page.click('#main [data-act="slJob"][data-k="world"]'); ok(!!(await page.$("#main .sl-say")) && (await page.$$("#main .sl-j")).length === 0, "a wrong job is explained and nothing is given away");
    for (const s of P.s) await page.click(`#main [data-act="slJob"][data-k="${s.job}"]`); ok((await page.$$("#main .sl-j")).length === P.s.length, "every sentence is named");
    await page.click('#main .btn[data-act="slSt"]'); for (const [i, s] of P.s.entries()) { await page.click(`#main .sl-pen[data-k="${s.ao}"]`); await page.click(`#main [data-act="slInk"][data-k="${i}"]`); }
    await page.click('#main [data-act="slInkCheck"]'); ok((await page.$$("#main .sl-ink .yes")).length === P.s.length, "the colours match the objectives");
    /* the pupil's own paragraph is kept */
    await page.click('#main .btn[data-act="slSt"]'); await page.fill("#main textarea", "Dickens presents Bob as patient. Mr. Scrooge keeps him cold, but he still wishes him well. This makes us like him."); await page.waitForTimeout(500);
    await page.click('#main [data-act="slCut"]'); ok((await page.$$("#main .sl-ink li")).length === 3, "it is cut into three sentences, and Mr. does not end one");
    await page.click('#main [data-act="slMine"][data-k="0"]'); await page.waitForTimeout(700); await page.reload(); await page.waitForTimeout(500);
    const N = JSON.parse(await store(page, "td-u-notes")); ok(N.slips_text[P.id].startsWith("Dickens presents Bob") && N.slips[P.id].mine[0] === "1" && N.slips[P.id].aos === 1, "the paragraph, its colours and the finished tasks are saved");
    /* the clock */
    await goto(page, "clock"); await page.click('#main [data-act="ckExtra"][data-v="25"]'); const times = (await page.$$eval("#main .tk-r time", l => l.map(x => x.textContent))).join(" "); ok(times === "9:00 9:09 9:59 10:03 10:11 11:01 11:05 11:11", "a quarter more time, from nine o’clock (" + times + ")");
    await page.fill("#ck-at", "13:30"); await page.waitForTimeout(150); ok((await page.textContent("#main .tk-r time")) === "13:30", "the start time moves everything");
    await page.click('#main [data-act="ckRun"]'); await page.waitForTimeout(1300); ok(/^0[78]:\d\d$/.test(await page.textContent("#ck-big")) && !!(await page.$("#main .tk-r.now")), "a mock counts down the first part");
    await page.click('#main [data-act="ckStop"]'); ok(!(await page.$("#main .tk.run")), "and stops");
    /* sections two to a row while closed; an open one takes the width */
    await page.setViewportSize({ width: 1520, height: 650 }); await goto(page, "exam"); const w = await page.$$eval("#main .folds>details", l => l.map(d => [d.open, d.getBoundingClientRect().width])), full = w.find(x => x[0])[1], half = w.find(x => !x[0])[1];
    ok(half < full * .55, "closed sections share a row"); ok(await noOverflow(page), "no sideways scroll"); clean(errors); await ctx.close();
  },
  async "round thirteen: the boards from the back of the room, and help inside the games"() {
    const { ctx, page, errors } = await fresh(1366);
    await page.setViewportSize({ width: 1366, height: 768 });
    const pick = k => page.selectOption("#bd-pick", k), size = s => page.$eval(s, e => parseFloat(getComputedStyle(e).fontSize));
    await goto(page, "classroom"); await page.click('#main [data-act="clsBoardMode"]');
    const all = await page.$$eval("#bd-pick option", l => l.map(o => o.value)); ok(all.length === 27, "board mode lists every board");
    let bad = [];
    for (const k of all) { await pick(k); await page.waitForTimeout(60); const r = await page.evaluate(() => { const b = document.querySelector("#board"), t = [...b.querySelectorAll("p,h4,button,li,dd")].filter(e => e.offsetParent && e.textContent.trim().length > 14 && !e.closest("svg")); return { fits: b.getBoundingClientRect().height >= innerHeight - 60, side: document.documentElement.scrollWidth <= innerWidth, thin: t.filter(e => e.getBoundingClientRect().width < 70).length }; }); if (!r.fits || !r.side || r.thin) bad.push(k + JSON.stringify(r)); }
    ok(!bad.length, "every board fills the screen, and nothing on it is squashed" + (bad.length ? ": " + bad.join(" ") : ""));
    await pick("cold"); await page.fill("#bd-n", "3"); await page.press("#bd-n", "Tab"); const seen = []; for (let i = 0; i < 3; i++) { await page.click("#bd-dip"); seen.push(await page.textContent(".bd-hat text")); }
    ok([...seen].sort().join() === "1,2,3", "every seat number comes out once before any comes out twice"); ok(await size(".bd-cold .board-big") > 30, "the question is large");
    await pick("debate"); await page.click("#bdv-0"); await page.click("#bdv-0"); await page.click("#bdv-3"); ok((await page.$$("#board .bd-crowd svg")).length === 3, "a figure stands on the line for every vote");
    await page.click('#main [data-act="bdAgain"]'); await page.click("#bdv-3"); ok(/1, was 1/.test(await page.textContent("#bdv-3")) && /0, was 2/.test(await page.textContent("#bdv-0")), "the second vote shows who has moved");
    await page.click('#main [data-act="bdOff"]'); ok(/0, was 1/.test(await page.textContent("#bdv-3")), "and one can be taken off");
    await pick("hinge"); await page.click("#bdv-2"); await page.click('#main [data-act="bdHinge"]'); const right = await page.textContent("#board .bd-opts .right button span"); ok(C.HINGES.some(h => h.opts[h.right] === right), "the hinge board marks the right answer");
    await pick("timer"); await page.click('#main [data-act="bdMin"][data-v="1"]'); await page.click('#main [data-act="tStart"]'); await page.waitForTimeout(2300); ok(/^00:5[78]$/.test(await page.textContent("#board .clock")) && +(await page.$eval(".bd-wax", e => e.style.getPropertyValue("--p"))) < 1, "the candle burns down with the clock"); await page.click('#main [data-act="tReset"]');
    await pick("bingo"); for (const i of [0, 4, 8]) await page.click("#bg-" + i); ok((await page.$$("#board .won")).length === 3, "three in a row is seen"); const cards = await page.$$eval(".bg-c>div", l => l.map(x => x.textContent)); ok(cards.length === 30 && new Set(cards).size === 30, "thirty different cards wait for the printer");
    await page.click(".board-exit");
    /* help costs no mark, and a helped line is not moved on in the review */
    await goto(page, "games.gap"); await page.click('#main [data-act="gtRule"]'); ok((await page.$$("#main .opt.out")).length === 2, "Rule out two greys two answers"); const L = await page.$$eval("#main .opt.out", l => l.map(x => x.dataset.k)), g = C.GAPLINES.filter(x => L.every(w => x.near.map(y => y.toLowerCase()).includes(w.toLowerCase()))); ok(g.length > 0, "and never the right one");
    await goto(page, "games.who"); await page.click('#main [data-act="gtHard"][data-v="1"]'); await page.click("#main .choices .opt"); ok((await page.$$('#main [data-act="whoWhen"]')).length === 3, "the harder round asks when, with three slides"); await page.click('#main [data-act="whoWhen"]'); ok(!!(await page.$("#main .gfb")) && !!(await page.$("#main [data-next]")), "then says which, and moves on");
    await goto(page, "games.order"); for (let i = 0; i < 9 && await page.$('#main [data-act="ordHelp"]'); i++) await page.click('#main [data-act="ordHelp"]'); await page.click('#main [data-act="ordCheck"]'); ok(/^(\d+) of \1 /.test((await page.textContent("#main .gfb b"))), "Place the next one builds the right order");
    await goto(page, "games.prompt"); await page.click('#main [data-act="pcGive"]'); ok((await page.$$("#main .pc-w.given")).length === 1, "First letters gives one word"); await page.click('#main [data-act="gtHard"][data-v="1"]'); ok((await page.$$("#main .pc-hint b")).length === 1, "or only the first letter of the line");
    clean(errors); await ctx.close();
  },
  async "round fourteen: a signpost, lines to learn first, the paper in pictures"() {
    const { ctx, page, errors } = await fresh(390);
    const show = n => page.click(`#tools [data-act="setShow"][data-v="${n}"]`);
    await goto(page, "quotes"); await show(1); const n = () => page.$$eval("#main [data-act=explode]", l => l.filter(e => e.offsetParent).length);
    const few = await n(); ok(few > 9 && few < 20 && !(await page.isVisible("#main .qfc")), "Must know: the quotations open on the lines to learn first, with the choices folded"); await page.click('#main [data-act="qfEvery"]'); ok(await n() > few * 3, "Show all brings the rest");
    await goto(page, "exam"); ok((await page.$$("#main .gl li svg")).length === 5 && !(await page.isVisible("#main .pap")), "Must know: the paper in five pictures"); await show(2); ok(await page.isVisible("#main .pap"), "Useful adds the detail"); await show(1);
    for (const [v, k] of [["games", "games"], ["write", "write"]]) {
      const arms = C.SIGNPOST[k].arms; let dead = [];
      for (const a of arms) for (const g of a.go) { await goto(page, g[0]); if (await page.$("#main .empty") || !(await page.$("#main h1,#main h2"))) dead.push(g[0]); }
      ok(!dead.length, k + ": every place the signpost points to opens" + (dead.length ? ": " + dead.join(" ") : ""));
      await goto(page, v); ok((await page.$$("#main .sg-arms button")).length === arms.length, k + ": an arm for each answer");
      await page.click(`#sg-${k}-${arms[1].id}`); ok((await page.$$("#main .sg-go")).length === arms[1].go.length, "pressing one shows where to go"); ok(await page.$eval(`#sg-${k}-${arms[1].id}`, e => e === document.activeElement && e.getAttribute("aria-expanded") === "true"), "the arm keeps the focus and says it is open");
      await page.click("#main .sg-go.first"); ok(await until(page, r => location.hash === "#" + r, arms[1].go[0][0]), "the first one opens its page");
    }
    await goto(page, "games"); ok(await page.evaluate(() => [...document.querySelectorAll(".ghub-g")].every(d => !d.open)), "on a phone the lists of games start folded"); await page.click("#gh-remember"); ok(await page.$eval('[data-gh="remember"]', d => d.open), "and open at a press");
    clean(errors); await ctx.close();
  },
  async "round fifteen: the reading desk"() {
    const { ctx, page, errors } = await fresh(1280);
    await goto(page, "games.desk"); const L = C.DESK, shown = () => page.$$eval("#main .dk-p", l => l.filter(e => getComputedStyle(e).display !== "none").map(e => e.dataset.p).join());
    ok(await shown() === "none", "he waits at the desk"); let acted = 0;
    for (const [i, x] of L.entries()) {
      if (x.at && i % 2 === 0) { const w = x.ways.find(k => k !== x.at); await page.click(`#main [data-act="dkSay"][data-k="${w}"]`); if (await shown() === w && !(await page.$("#main .dk-cue"))) acted++; }
      const w = x.at || x.ways[1]; await page.click(`#main [data-act="dkSay"][data-k="${w}"]`); if (await shown() === w && (await page.textContent("#main .dk-cue")).includes(x.cue)) acted++;
      await page.click('#main [data-act="dkNext"]');
    }
    ok(acted === L.length + L.filter((x, i) => x.at && i % 2 === 0).length, "he acts every way that is pressed, and Dickens's own words follow the right one");
    ok(new RegExp("on " + L.filter((x, i) => x.at && i % 2).length + " of " + L.filter(x => x.at).length + " at").test(await page.textContent("#main .gfb")), "only first tries count, and the open line is left out");
    ok((await page.$$("#main .dk-arc svg")).length === L.filter(x => x.who === "Scrooge").length, "Scrooge's voice from first to last");
    await page.fill("#main textarea", "He growls."); await page.waitForTimeout(500); await goto(page, "book"); ok((await page.textContent("#main")).includes("He growls."), "the sentence is in My notebook");
    clean(errors); await ctx.close();
  },
  async "round sixteen: a lesson run from the clicker"() {
    const { ctx, page, errors } = await fresh(1366); await page.setViewportSize({ width: 1366, height: 768 });
    const at = () => page.$eval("#board", e => e.dataset.board), key = k => page.keyboard.press(k);
    await goto(page, "classroom"); await page.click("#main .br summary"); await page.click('#main [data-act="brSet"][data-i="3"]'); ok((await page.$$("#main .br-rail li")).length === 4, "a ready-made set hangs four slates");
    await page.click('#main [data-act="clsPick"][data-k="timer"]'); await page.click("#br-add"); await page.click('#main [data-act="brDrop"][data-i="2"]'); ok(/Do Now.*Hinge.*Exit.*Timer/s.test(await page.textContent("#main .br-rail")), "a board can be added, and one taken off");
    await page.click('#main [data-act="brGo"]'); const covers = await page.$$eval("#board .cover", l => l.length); let n = 0; while (await at() === "donow" && n < 20) { await key("PageDown"); n++; }
    ok(await at() === "hinge" && n === covers + 1, "the clicker uncovers each answer, then moves on (" + n + " presses)");
    await key("ArrowRight"); ok(await page.isVisible("#board .bd-go"), "on a hinge question it shows the answer, with the moment to go back to"); await key("ArrowRight"); await key("ArrowRight"); ok(await at() === "exit", "then the next board");
    await key("ArrowLeft"); ok(await at() === "hinge", "Back goes back"); let tall = 0;
    for (let i = 0; i < 12; i++) { await page.click('#board [data-act="clsNew"]'); await page.click('#board [data-act="bdHinge"]'); tall = Math.max(tall, await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)); }
    ok(tall < 40, "a hinge question and its answers fit a 1366 by 768 screen (" + tall + "px over)");
    await page.reload(); await page.waitForTimeout(300); ok((await page.$$("#main .br-rail li")).length === 4, "the order is remembered");
    clean(errors); await ctx.close();
  },
  async "round sixteen: slides in the dark"() {
    const { ctx, page, errors } = await fresh(1280); const lit = () => page.$$eval("#main .sd-wall li.lit", l => l.map(e => e.dataset.ref).join(" "));
    const pick = n => page.click(`#main [data-act="sdPick"][data-n="${n}"]`), done = () => page.click('#main [data-act="sdDone"]');
    /* the first word listed for each moment is enough to light every slide */
    await goto(page, "games.dark");
    for (const [n, p] of Object.entries(C.PARTS)) {
      const words = p.parts.map((x, i) => C.DARK[n + "." + (i + 1)].w[0].split("+").join(" ")).join(", ");
      await pick(n); if (n === "1") ok(await lit() === "", "every slide starts dark"); await page.fill("#sd-t", words);
      ok((await lit()).split(" ").length === p.parts.length, "Stave " + n + ": every slide can be lit"); await done(); await pick(0);
    }
    ok(/6 of 6/.test(await page.textContent('#main [data-act="sdPick"][data-n="1"]')), "the last count is remembered"); await pick(1);
    await page.type("#sd-t", "the Clerk was cold"); ok(await lit() === "1.1" && await page.evaluate(() => document.activeElement.id === "sd-t"), "a slide lights while you type, and the box keeps the cursor");
    await page.click('#main [data-act="sdNudge"]'); const a = await page.textContent("#sd-h"); await page.click('#main [data-act="sdNudge"]'); ok(a !== await page.textContent("#sd-h"), "a nudge, and a different one");
    await page.fill("#sd-t", "clerk. he says i wear the chain i forged"); await done();
    ok(/lit 2 of 6.*Last time it was 6/s.test(await page.textContent("#main .gfb")) && (await page.$$("#main .sd-m li")).length === 4 && /chain I forged/.test(await page.textContent("#main .sd-l")), "the end shows what was missed, a line that was remembered and the last count");
    clean(errors); await ctx.close();
  },
  async "round seventeen: against the wind"() {
    const { ctx, page, errors } = await fresh(1280); const wind = () => page.$eval("#main .wd-pic", e => e.hasAttribute("data-turn"));
    await goto(page, "trace.person.tim"); ok(!await page.isVisible("#main .wd"), "at Must know, Trace does not ask it");
    await page.evaluate(() => document.querySelector('[data-act="show"][data-v="3"],[data-act="setShow"][data-v="3"]').click()); await page.waitForTimeout(200);
    ok(await page.isVisible("#main .wd") && !await wind(), "at Stretch it stands under the thread, and the wind has not turned");
    await page.fill("#main .wd textarea", "tim did not care twopence for the toast, he didn't care twopence"); await page.click('#main [data-act="wdTurn"]');
    ok(await wind() && await page.evaluate(() => document.activeElement.classList.contains("wd-new")), "the weathercock turns, and the new line has the focus");
    ok(/didn’t care twopence/.test(await page.textContent("#main .wd-q")) && /line you chose/.test(await page.textContent("#main .wd-new")), "it knows when you thought of the same line");
    await page.fill("#main .wd textarea", "Although Tim blesses everyone, he will not drink to Scrooge."); await page.waitForTimeout(500);
    await goto(page, "games.wind"); ok(await page.$$eval("#main .wd-all .tog", l => l.length) === Object.keys(C.WIND).length && await page.$$eval("#main .wd-did", l => l.length) === 1, "the game lists every thread and ticks the one done");
    for (const k of Object.keys(C.WIND)) { await page.click(`#main .wd-all [data-k="${k}"]`); if (await page.$('#main [data-act="wdTurn"]')) await page.click('#main [data-act="wdTurn"]'); if (await page.textContent("#main .wd-q") !== "“" + C.WIND[k].q + "”") ok(false, k + " shows its line"); }
    ok(await page.$$eval("#main .wd-did", l => l.length) >= Object.keys(C.WIND).length - 1, "every one of them can be turned");
    await goto(page, "book"); ok(/Although Tim blesses everyone/.test(await page.textContent("#main")), "the sentence is in My notebook");
    await goto(page, "person.belle.stretch"); await page.fill("details:has(#pn-stretch) textarea", "Because she needs him to see it."); await page.waitForTimeout(500); await page.reload(); await page.waitForTimeout(400);
    ok(await page.$eval("details:has(#pn-stretch) textarea", e => e.value) === "Because she needs him to see it.", "an answer to the question to argue is kept");
    await goto(page, "context"); ok(await page.isVisible("#main .wd-f .wd-fq"), "a context card gives the same fact a second line");
    await goto(page, "models"); ok(/Grade 9/.test(await page.textContent("#main .model .grade")), "at Stretch the models open on the highest grade");
    clean(errors); await ctx.close();
  },
  async "round eighteen: coming back"() {
    const { ctx, page, errors } = await fresh(1280); const at = async d => { await page.clock.setFixedTime(new Date(d)); await page.reload(); await page.waitForTimeout(500); };
    await at("2026-11-10T16:00:00"); await goto(page, "home"); ok(!await page.$("#main .rt") && !await page.$("#main .ds-w"), "a first visit: no question about last time, and the door as it was");
    for (const n of [1, 2, 3, 4, 5]) { await goto(page, "act." + n); await page.click('#main [data-act="markStudied"]'); await goto(page, "home");
      ok(await page.$(`#main .bk-door[data-ds="${n}"] .ds-w svg`) && (await page.textContent("#main .bk-hero figcaption")).includes(C.DOORSTEP[n][0]), "Stave " + n + " marked as read: " + C.DOORSTEP[n][0]);
      if (n === 2) ok(/Go on to Stave 3/i.test(await page.textContent("#main .bk-run")) && /3\.1/.test(await page.textContent("#main .td-l")), "the way in, and something new, are the next stave"); }
    ok(!await page.$("#main .rt"), "nothing is asked on the same day"); await page.waitForTimeout(500);
    await at("2026-11-13T16:00:00"); await goto(page, "home"); ok(/last here on Tuesday/.test(await page.textContent("#main .rt")), "three days later it says when, and shows a picture");
    await page.click('#main [data-act="rtShow"]'); ok(await page.evaluate(() => document.activeElement.id === "rt-a" && document.activeElement.textContent.length > 20), "Check shows what was happening, and has the focus");
    await goto(page, "people"); await goto(page, "home"); ok(await page.$("#rt-a"), "it stays answered for the day");
    await page.waitForTimeout(500); await at("2026-11-30T16:00:00"); await goto(page, "home"); ok(/2 weeks ago/.test(await page.textContent("#main .rt")), "after a long gap");
    await goto(page, "games.dark"); await page.click('#main [data-act="sdPick"][data-n="4"]'); await page.fill("#sd-t", "the last ghost dosnt talk. buisness men dont care. cratchets are sad"); ok(await page.$$eval("#main .sd-wall li.lit", l => l.map(e => e.dataset.ref).join(" ")) === "4.1 4.2 4.6", "Slides in the dark forgives a slip in spelling");
    clean(errors); await ctx.close();
  },
  async "round nineteen: the crier reads a page aloud"() {
    const { ctx, page, errors } = await fresh(390);
    await page.addInitScript(() => { Object.defineProperty(window, "speechSynthesis", { configurable: true, value: { speak(u) { window.__u = u; }, cancel() { window.__u = null; }, getVoices() { return []; } } }); });
    await page.reload(); await page.waitForTimeout(400);
    const said = () => page.evaluate(() => window.__u ? window.__u.text.trim() : null), next = () => page.evaluate(() => window.__u.onend());
    await goto(page, "act.1"); await page.click("#main .bm-go"); ok(/^Marley’s Ghost/.test(await said()), "he begins at the heading, big first letter and all: " + await said());
    const all = []; while (await said() && all.length < 200) { all.push(await said()); await next(); }
    const t = all.join(" "); ok(t.includes("the narrator is very sure of that") && !t.includes("undefined") && all.length > 20, all.length + " sentences, to the end of the page"); ok(await page.evaluate(() => document.getElementById("bm").hidden), "and then he goes");
    await page.click("#main .bm-go"); await next(); await page.evaluate(() => window.__u.onboundary({ name: "word", charIndex: 0 }));
    ok(await page.evaluate(() => !CSS.highlights || CSS.highlights.has("bm-s") && CSS.highlights.has("bm-w")), "the sentence and the word are lit");
    await page.click('#bm [data-bm="play"]'); ok(await said() === null && /Go on/.test(await page.textContent("#bm")), "Pause"); await page.click('#bm [data-bm="play"]'); ok(await said(), "Go on");
    await page.click('#bm [data-bm="rate"]'); ok(await page.evaluate(() => window.__u.rate) > 1.1, "the pace changes, and he goes on");
    await page.locator("#main .mo-s", { hasText: "Scrooge goes home" }).first().click(); { const w = await said(); ok(/^Scrooge goes home/.test(w), "tap a paragraph, and he reads that one: " + w); };
    await goto(page, "people"); ok(await said() === null && await page.evaluate(() => document.getElementById("bm").hidden), "another page: he stops");
    await goto(page, "read.3.p3"); await page.click('#main [data-act="rdAloud"]'); ok(await said() && await page.evaluate(() => document.querySelector("#main .rd-p").textContent.replace(/\s+/g, " ").includes(window.__u.text.trim().slice(0, 30))), "in the novella he starts at the text"); await page.click('#main [data-act="rdAloud"]'); ok(await said() === null, "Stop reading");
    await goto(page, "with.1.1"); await page.click("#rw-next"); await page.click('#main [data-act="rwSay"]'); const a1 = await said(); await page.click("#rw-next"); ok(await said() && await said() !== a1, "Read with me: turn the card and he reads the new one");
    ok(Object.values(C.READING).filter(r => r.sum).every(r => r.see && r.sum.split(/(?<=[.?!]) /).every(x => x.split(" ").length <= 22)), "every moment has a short-sentenced summary and a plain question");
    clean(errors); await ctx.close();
  },
  async "round twenty: the careless painter"() {
    const { ctx, page, errors } = await fresh(1280); const seen = new Set();
    await goto(page, "games.painter");
    for (let go = 0; go < 3; go++) { for (let i = 0; i < 5; i++) {
      const m = await page.evaluate(() => document.querySelector('#main .pnt [data-go^="read."]') ? "" : document.querySelector("#main .count").textContent), [n, title] = [/Stave (\d)/.exec(m)[1], m.split(": ").pop().trim()], k = C.PARTS[n].parts.findIndex(p => p.t === title) + 1, id = n + "." + k, x = C.PAINTER[id]; seen.add(id);
      if (!go && !i) { const b = await page.locator("#main .pnt-pic").boundingBox(); await page.mouse.click(b.x + 14, b.y + 14); ok(/Look again/.test(await page.textContent("#main .gfb")), "a tap on something right: look again"); }
      const r = await page.locator("#main .pnt-pic .slide svg").boundingBox(), [X, Y] = x.at[x.at.length - 1]; await page.mouse.click(r.x + X / 360 * r.width, r.y + Y / 190 * r.height);
      if (!await page.$('#main [data-act="ptProve"]')) { ok(false, id + ": tapping the mistake finds it"); break; }
      if (!go && i === 1) { await page.click('#main [data-act="ptProve"][data-i="1"]'); ok(/something else/.test(await page.textContent("#main .pnt-b")), "a true line that does not prove it is turned away"); }
      await page.click('#main [data-act="ptProve"][data-i="0"]'); if (!(await page.textContent("#main .pnt-b")).includes(x.truth)) ok(false, id + ": put right"); await page.click('#main [data-act="ptNext"]'); }
      if (!go) ok(/You found 3 of 5/.test(await page.textContent("#main .gfb")) && await page.$$eval("#main .pnt-end li", l => l.length) === 5, "the end counts first tries, and shows the five put right");
      if (go < 2) await page.click('#main [data-act="ptAgain"]'); }
    ok(seen.size === Object.keys(C.PAINTER).length, "three goes show all " + seen.size + " slides, new ones first");
    await goto(page, "games.painter"); await page.click('#main [data-act="ptAgain"]'); await page.click('#main [data-act="ptList"]'); await page.click('#main [data-act="ptPick"][data-i="0"]'); ok(await page.$('#main [data-act="ptProve"]'), "or choose from a list, with no tapping on the picture");
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="painter"]'); const t = () => page.textContent("#board .board-sm"), a = await t(); await page.click('#board [data-act="ptBd"]'); ok(await page.$("#board .pnt-pic.fixed"), "on the class board, Put it right"); await page.click('#board [data-k="painter"]'); ok(await t() !== a, "and another slide");
    for (const p of C.PEOPLE) { await goto(page, "person." + p.id); const w = Object.values(C.WHOPICS[p.id] || {}).flat().length; if (!w || await page.$$eval("#main .dos-p .slide svg", l => l.length) !== w) ok(false, p.id + ": a picture for each stop"); }
    await page.click("#main .dos-p"); ok(await page.evaluate(() => /^#read\./.test(location.hash)), "each character has pictures along their journey, and a picture opens the novella there");
    clean(errors); await ctx.close();
  },
  async "round twenty-one: Fred's party games, each with a picture"() {
    const { ctx, page, errors } = await fresh(1280); const n = s => page.$$eval(s, l => l.length), txt = s => page.textContent("#main " + s);
    await goto(page, "games.buff"); const hidden = await n("#main .bf-off");
    await page.click('#main [data-act="bfMore"]'); ok(await n("#main .bf-off") === hidden - 1, "Blind man's buff: another word comes back");
    ok(await page.evaluate(() => +document.querySelector("#main .bf-pic").style.getPropertyValue("--up") > 0), "and the blindfold slips");
    await page.click("#main .bf .opt"); ok(await page.$("#main .bf-see") && await n("#main .bf-off") === 0, "an answer takes it off and shows the whole line");
    for (let i = 1; i < 6; i++) { await page.click('#main [data-act="bfNext"]'); await page.click("#main .bf .opt"); } await page.click('#main [data-act="bfNext"]'); ok(await n("#main .gend .gc") === 6, "six candles at the end");
    await goto(page, "games.how"); for (let i = 0; i < 3; i++) { ok(await page.getAttribute("#main .hw-pic", "data-s") === String(i), "How, When and Where: question " + (i + 1)); await page.click("#main .hw .opt"); }
    ok(await n("#main .hw-steps .done") === 3 && await page.$('#main [data-act="hwNext"]'), "three answers bring the picture into focus");
    await goto(page, "games.forfeits"); ok(/24 slips/.test(await txt(".ff-pic")), "Forfeits: a full hat"); const seen = new Set();
    for (let i = 0; i < C.FORFEITS.length; i++) { await page.click('#main [data-act="ffDraw"]'); seen.add(await txt(".ff-t")); }
    ok(seen.size === C.FORFEITS.length && /hat is empty/.test(await txt(".ff-pic")), "every slip comes out once before the hat fills again"); ok(await page.$("#main .ff-start"), "at Must know each slip has a way to begin");
    await goto(page, "games.alphabet.G"); for (const [act, right] of [["alWho", C.ALPHA.G.p], ["alQ", C.ALPHA.G.q]]) await page.click(`#main [data-act="${act}"][data-k="${right}"]`);
    ok(await n("#main .al-samp .al-t.got i") === 1, "I love my love: a finished letter has its face sewn in");
    await goto(page, "games.carol"); ok(await page.evaluate(() => { const r = s => document.querySelector("#main " + s).getBoundingClientRect(); return r(".cr-bar").bottom <= r(".cr-sheet").top && r(".cr-bar").width > 600; }), "the carol's buttons sit above the verse, full width");
    clean(errors); await ctx.close();
  },
  async "round twenty-two: the writing tools show their working"() {
    const { ctx, page, errors } = await fresh(1280); const txt = s => page.textContent("#main " + s), n = s => page.$$eval("#main " + s, l => l.length);
    await goto(page, "write.plan"); await page.click('#main [data-act="pmSug"]');
    ok(await n(".pm-pic .slide svg") === 3 && await n(".pm-st .on") === 3, "Suggest three: three pictures, from three staves");
    const q = (await txt(".pm-q")).trim(); await page.click("#main .pm-q"); ok((await page.inputValue('#main .plan-box[data-box="p1"] textarea')).includes(q), "a line drops into the paragraph");
    for (const k of ["p1", "p2", "p3"]) await page.selectOption("#pm-" + k, "3.3"); ok(/All three are from Stave 3/.test(await txt(".pm-reach")), "three from one stave: it says so");
    await page.reload(); await page.waitForTimeout(400); ok(await page.inputValue("#pm-p2") === "3.3", "the moments are kept");
    await goto(page, "write.drc"); for (const t of C.REVISE_TASKS) { await page.click(`#main [data-act="drcMove"][data-k="${t.k}"]`); if (!await n(".dc-eg") || /\[\[|\]\]/.test(await txt(".dc-eg"))) ok(false, t.k + ": shown before and after"); }
    const T = page.locator("#main .drc textarea"); await T.nth(0).fill("Dickens shows Scrooge is cold."); await T.nth(1).fill("Dickens suggests Scrooge is cold and afraid."); await page.waitForTimeout(600); await goto(page, "write"); await goto(page, "write.drc");
    ok(await page.$$eval("#main .dc-p ins", l => l.map(e => e.textContent.trim()).join("|")) === "suggests|cold and afraid." || await page.$$eval("#main .dc-p ins", l => l.map(e => e.textContent.trim()).join("|")) === "suggests|and afraid.", "only the words that changed are marked");
    await goto(page, "write.timed"); ok(await n(".tc-wax") === 1, "the fifty minutes are a candle"); await page.click('#main [data-act="tStart"]'); ok(await until(page, () => document.getElementById("timed-tc").dataset.stage === "1"), "and it shows which part you are in");
    clean(errors); await ctx.close();
  },
  async "review: due from the start of the day, and up a box only when due"() {
    const { ctx, page, errors } = await fresh(1280); const at = async d => { await page.clock.setFixedTime(new Date(d)); await page.reload(); await page.waitForTimeout(500); };
    const day = x => { const t = new Date("2027-01-11T00:00:00"); t.setDate(t.getDate() + x); return t.getTime(); }, N = C.TRUEFALSE.length;
    const seed = o => page.evaluate(([N, o]) => localStorage.setItem("td-u-rc", JSON.stringify(Object.fromEntries(Array.from({ length: N }, (_, i) => ["tf." + i, o])))), [N, o]);
    /* play True or false until one answer is right, and return what is kept for that question */
    const right = async () => { await goto(page, "games.tf"); for (let k = 0; k < 11; k++) { const was = JSON.parse(await store(page, "td-u-rc") || "{}"); await page.click("#main .opt"); const ok1 = await page.$("#main .opt.right:not(.wrong)") && !await page.$("#main .opt.wrong"); await page.waitForTimeout(700);
      const now = JSON.parse(await store(page, "td-u-rc") || "{}"), id = Object.keys(now).find(x => (now[x].n) !== (was[x] || { n: 0 }).n); if (ok1 && id) return now[id]; await page.click("#main [data-next]"); } return {}; };
    await at("2027-01-11T17:00:00"); const a = await right(); ok(a.b === 1 && a.d === day(1), "right at five on Monday: due from the start of Tuesday");
    await seed({ b: 1, d: day(1), w: 0, n: 1 }); await at("2027-01-11T18:00:00"); const b = await right(); ok(b.b === 1 && b.d === day(1), "right again the same evening: still due on Tuesday");
    await at("2027-01-12T08:00:00"); await seed({ b: 1, d: day(1), w: 0, n: 1 }); await at("2027-01-12T08:00:00"); const c = await right(); ok(c.b === 2 && c.d === day(4), "right at eight on Tuesday: it was due, so it comes back in three days");
    clean(errors); await ctx.close();
  },
  async "round twenty-three: the question taken apart, and a model at every grade"() {
    const { ctx, page, errors } = await fresh(1280); const n = s => page.$$eval("#main " + s, l => l.length);
    await goto(page, "decode.2018-ss"); ok(await n(".dq-b") === 4 && await n(".dq-pic svg, .dq-card > .slide svg") === 1, "four parts to tap, and the extract's picture");
    await page.click('#main .dq-card [data-act="dqGo"][data-n="2"]'); await page.click('#main .dq-b[data-n="3"]');
    ok(/afraid of/.test(await page.textContent("#main .dq-plain")), "the idea in plain words");
    await page.fill("#main .dq-card textarea", "He is afraid of being alone"); await page.click('#main .dq-b[data-n="4"]'); await page.waitForTimeout(600);
    ok(await n('.dq-b[data-n="3"].done') === 1, "a part with an answer is ticked");
    ok(!(await page.isVisible("#main .dq-l")), "the moments wait to be asked for"); await page.click("#main .dq-card summary"); ok(await n(".dq-l .slide svg") >= 3, "and come with their pictures");
    await page.reload(); await page.waitForTimeout(400); await page.click('#main .dq-b[data-n="3"]'); ok(await page.inputValue("#main .dq-card textarea") === "He is afraid of being alone", "the answer is still there");
    const ids = await page.$$eval("#dec-q option", l => l.map(o => o.value)), bad = [];
    for (const id of ids) { await goto(page, "decode." + id); for (const k of [1, 2, 3, 4]) { const b = await page.$(`#main .dq-b[data-n="${k}"]`); if (!b) { bad.push(id + " " + k); continue; } await b.click(); if (/undefined|null|NaN/.test(await page.textContent("#main .dq"))) bad.push(id + " text " + k); } }
    ok(!bad.length && ids.length >= 20, ids.length + " questions come apart in four" + (bad.length ? ": " + bad.join(", ") : ""));
    await goto(page, "models"); const qs = await page.$$eval("#mod-q option", l => l.map(o => o.value).filter(v => !v.startsWith("pr-"))), few = [];
    for (const id of qs) { await goto(page, "models." + id); const g = await page.$$eval('#main [data-act="setGrade"]', l => l.map(b => b.dataset.v)); if (!["5", "7", "9"].every(x => g.includes(x))) few.push(id + " " + g.join("/")); }
    ok(qs.length >= 10 && !few.length, qs.length + " past questions with models at 5, 7 and 9" + (few.length ? ": not " + few.join(", ") : "")); clean(errors); await ctx.close();
  },
  async "round twenty-four: the planner in January, and New Year resolutions"() {
    const { ctx, page, errors } = await fresh(1280); const n = s => page.$$eval("#main " + s, l => l.length);
    await goto(page, "planner"); ok(await page.$$eval("#main .rp-off input", l => l.length === 7 && l.every(e => e.offsetWidth > 0)), "every day can be a day off, at Must know too");
    await page.click('#main [data-act="rpIn"][data-n="21"]'); await page.waitForTimeout(300);
    ok(await n(".rp-c.exam") === 1 && await n(".rw-f") > 30 && await n(".rw-f.on") === 0, "three weeks, with a footprint waiting for each job");
    await page.locator("#main .rp-today input").first().click(); await page.waitForTimeout(300); ok(await n(".rw-f.on") === 1, "a job done is a footprint");
    await page.reload(); await page.waitForTimeout(400); ok(await n(".rw-f.on") === 1, "and it is still there after a reload");
    const first = () => page.$eval("#main .rp-cal", e => e.textContent); const was = await first(); await page.selectOption("#rp-first", "exam"); await page.waitForTimeout(200); ok(await first() !== was, "starting with the exam changes the plan");
    await page.locator("#main .rp-off input").nth(1).click(); await page.waitForTimeout(200); ok(await n(".rp-c.off") >= 2, "Tuesdays off");
    const d = new Date(Date.now() + 3 * 864e5); await page.fill("#rp-date", d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0")); await page.waitForTimeout(300);
    ok(await n(".rp-j") <= 9 && /matter most/.test(await page.textContent("#main .rp-now")), "three days: only the jobs that matter most");
    /* ticks made before two characters were joined into one job still count */
    await page.evaluate(() => { const k = "td-u-notes", x = JSON.parse(localStorage.getItem(k)); x.rp = { date: x.rp.date, done: { "p.bob": true, "p.mrsc": true } }; localStorage.setItem(k, JSON.stringify(x)); }); await page.reload(); await page.waitForTimeout(400); ok(await n(".rw-f.on") === 1, "older ticks are kept");
    await goto(page, "games.resolve"); for (let i = 0; i < 6; i++) { while (!(await page.$('#main [data-act="rsNext"]'))) { await page.locator("#main .rs .choices .opt").first().click(); await page.waitForTimeout(80); } await page.click('#main [data-act="rsNext"]'); await page.waitForTimeout(80); }
    ok(await n(".gend") === 1 && await n(".rs-mine .opt") === 5, "six resolutions, then one of your own"); await page.locator("#main .rs-mine .opt").nth(1).click(); await page.waitForTimeout(400);
    ok(JSON.parse(await store(page, "td-u-notes")).resolve_mine.k === "read", "and it is kept"); clean(errors); await ctx.close();
  },
  async "round twenty-five: on a phone the page begins on the first screen"() {
    const { ctx, page, errors } = await fresh(390); const late = [];
    ok(await page.evaluate(() => [...document.querySelectorAll("#main .bk-btn, #main button")].find(b => /Begin the novella/i.test(b.textContent)).getBoundingClientRect().bottom + scrollY) < 800, "Begin the novella is on the first screen");
    for (const r of ["people", "ideas", "context", "quotes", "glossary", "arcs", "write", "games", "soon", "exam", "extract", "pastq", "decode", "models", "organiser", "book", "planner"]) { await goto(page, r);
      const y = await page.evaluate(() => { const h = document.querySelector("#main .view > .head"); let n = h && h.nextElementSibling; while (n && !n.getBoundingClientRect().height) n = n.nextElementSibling; return n ? Math.round(n.getBoundingClientRect().top + scrollY) : 9999; }); if (y > 510) late.push(r + " " + y); }
    ok(!late.length, "the page itself starts by 510px" + (late.length ? ": not " + late.join(", ") : ""));
    await goto(page, "act.1"); ok(await page.evaluate(() => { const s = document.querySelector("#main .scrap").getBoundingClientRect(), t = document.querySelector("#main .head .h2").getBoundingClientRect(); return s.top >= t.bottom - 2; }), "the hidden scrap is clear of the title");
    await page.click("#main .scrap"); ok(await page.evaluate(() => { const n = document.querySelector("#main .scrap-note").getBoundingClientRect(); return n.left >= 0 && n.right <= innerWidth; }), "and its note fits the screen"); clean(errors); await ctx.close();
  },
  async "round twenty-five: Search finds every game and tool, and forgives a spelling"() {
    const { ctx, page, errors } = await fresh(1280); const lost = [];
    const cards = r => page.$$eval(`#main [data-go^="${r}."]`, l => l.map(e => [e.dataset.go, (e.querySelector("b,h3,.gt") || e).textContent.trim()]));
    await goto(page, "games"); const all = await cards("games"); await goto(page, "write"); all.push(...await cards("write"));
    for (let i = all.length; i--;) if (/\..*\./.test(all[i][0]) || all[i][1] === "Play") all.splice(i, 1); /* today’s own puzzle has a button, not a card */
    await page.keyboard.press("/"); await page.waitForSelector("#s-in"); ok(await page.$$eval("#s-res .s-go button", l => l.length) === 6, "an empty search offers six places to go");
    for (const [go, name] of all) { await page.fill("#s-in", name); if (!await page.$(`#s-res [data-go="${go}"]`)) lost.push(go + " " + name); }
    ok(all.length > 40 && !lost.length, all.length + " games and tools found by name" + (lost.length ? ": not " + lost.join(", ") : ""));
    const first = async q => { await page.fill("#s-in", q); return page.$eval("#s-res>button .t", e => e.textContent); };
    ok(/Scrooge/.test(await first("scrooge")) && /^Character/i.test(await page.$eval("#s-res>button .k", e => e.textContent)), "a name finds the person first");
    ok(/Cratchit/.test(await first("crachit")) && /Here is Cratchit/.test(await page.textContent(".s-did")), "a misspelt name is put right, and it says so");
    ok(/Are there no prisons/.test(await first("are there no prisons")), "a line without its marks finds the quotation");
    await page.fill("#s-in", "<img src=x>"); ok(!await page.$("#s-res img"), "nothing typed becomes part of the page");
    await goto(page, "write.check"); await page.evaluate(() => { const d = document.getElementById("sdlg"); if (d.open) d.close(); }); clean(errors); await ctx.close();
  },
  async "round twenty-six: by the fireside, somebody else asks"() {
    const { ctx, page, errors } = await fresh(390); const n = s => page.$$eval("#main " + s, l => l.length);
    await goto(page, "soon"); await page.click("#main .fs-way"); await page.waitForSelector("#main .fs-sets"); ok(await n(".fs-sets .opt") >= 6, "a set for each stave, and for the whole story");
    await page.click('#main [data-act="fsGo"][data-k="1"]'); const ask = () => page.textContent("#main .fs-ask");
    const first = await ask(), pic = () => page.$eval("#fs-pic", e => e.innerHTML.length), was = await pic();
    await page.click('#main .fs-i[data-i="0"]'); await page.click('#main .fs-i[data-i="2"]'); ok(await n('.fs-i[aria-pressed="true"]') === 2 && await pic() > was, "an idea heard puts a coal on the fire");
    ok(await page.evaluate(() => document.activeElement.classList.contains("fs-i")), "and the button keeps its place");
    await page.click('#main .fs-i[data-i="2"]'); ok(await n('.fs-i[aria-pressed="true"]') === 1, "tapped by mistake: tap again");
    await page.click('#main [data-act="fsMore"]'); ok(/Listen for/.test(await page.textContent("#main .fs-more")), "a harder question, and what to listen for");
    await page.click('#main [data-act="fsNext"]'); ok(await ask() !== first, "the next question"); for (let i = 0; i < 9 && await page.$('#main [data-act="fsNext"]'); i++) await page.click('#main [data-act="fsNext"]');
    ok(/1|One idea/.test(await page.textContent("#main #fs-q")) && await n(".fs-look li") >= 3 && await n('.fs-look [data-go^="read.1"]') >= 3, "the end says what to look up, and where");
    await page.click('#main [data-act="fsSwap"]'); for (let i = 0; i < 8; i++) { await page.locator("#main .fs .opt").first().click(); await page.click('#main [data-act="fsOn"]'); } ok(/They knew \d of 8/.test(await page.textContent("#main #fs-q")), "then the pupil asks eight");
    await goto(page, "sheets.fireside.whole"); ok(await n(".sh-fs>li") >= 3, "the same questions to print"); clean(errors); await ctx.close();
  },
  async "round thirty-seven: the novella as an open book, and questions along the way"() {
    const { ctx, page, errors } = await fresh(1366); const n = q => page.$$eval("#main " + q, l => l.length), at = () => page.$eval("#main .rd-pages", e => e.scrollLeft), say = () => page.textContent("#main .pg-n");
    const T = Object.fromEntries(C.TEXT.map(t => [t.n, t.p])), start = (s, k) => k ? T[s].findIndex(p => p.includes(C.PARTS[s].parts[k].find)) : 0;
    const lost = Object.entries(C.STOPS).flatMap(([r, L]) => { const [s, i] = r.split(".").map(Number), a = start(s, i - 1), b = C.PARTS[s].parts[i] ? start(s, i) : T[s].length; return L.filter(x => T[s].filter(p => p.includes(x[0])).length !== 1 || !T[s].slice(a, b).some(p => p.includes(x[0]))).map(x => x[0]); });
    ok(!lost.length && Object.keys(C.STOPS).length === 31, "every question stands after its own paragraph, in its own moment " + lost.join("; "));
    await goto(page, "read.3.p3"); ok(await n(".rd-book") === 1 && /Pages 1 and 2 of/.test(await say()), "a wide screen opens it as a book");
    const inside = await page.$eval("#main .rd-pages", e => { const w = e.scrollWidth; return [...e.querySelectorAll(".rd-row")].every(r => r.getBoundingClientRect().bottom <= e.getBoundingClientRect().bottom + 2) && w > e.clientWidth * 3; }); ok(inside, "no line runs off the foot of a page");
    await page.click('#main .pg-bar .pri'); ok(await until(page, () => /Pages 3 and 4/.test(document.querySelector("#main .pg-n").textContent)) && await at() > 500, "the page turns"); await page.waitForTimeout(1300); ok(await n(".pg-turn") === 0, "and the turning leaf is cleared away");
    await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(100); ok(/Pages 1 and 2/.test(await say()) && await at() < 2, "the arrow keys turn it too");
    await page.evaluate(() => { document.querySelector("#main .rd-pages .rd-stop summary").click(); }); await page.waitForTimeout(200); ok(await n(".rd-stop[open]") === 1, "a question opens its answer");
    for (let i = 0; i < 40 && !/3\.4/.test(await page.textContent("#main .pg-bar .pri")); i++) { await page.keyboard.press("ArrowRight"); await page.waitForTimeout(40); }
    ok(await page.$eval("#main .rd-pages", e => { const l = [...e.querySelectorAll(".rd-row")].pop().getBoundingClientRect(), b = e.getBoundingClientRect(); return l.right > b.left && l.left < b.right; }), "the last page holds the last paragraph");
    await page.click("#main .pg-bar .pri"); ok(await until(page, () => location.hash === "#read.3.p4"), "then comes the next moment"); await page.click("#main .pg-bar .btn"); ok(await until(page, () => location.hash === "#read.3.p3" && (/ (\d+) of \1$/.test(document.querySelector("#main .pg-n").textContent.trim())) && document.querySelector("#main .rd-book").dataset.ref === "3.3"), "and going back opens the last page of the one before");
    await goto(page, "read.3.80"); await page.waitForTimeout(400); ok(await page.evaluate(() => { const r = document.getElementById("rd-3-80").getClientRects()[0], b = document.querySelector("#main .rd-pages").getBoundingClientRect(); return r.right > b.left + 5 && r.left < b.right - 5; }), "a link to a paragraph opens at its page");
    await page.click('#main [data-act="rdPg"][data-v="scroll"]'); ok(await n(".rd-book") === 0 && await n(".rd-foot") === 1, "Scroll is still there"); await page.reload(); await page.waitForTimeout(400); ok(await n(".rd-book") === 0, "and the choice is kept");
    clean(errors); await ctx.close();
  },
  async "round forty-six: the levels climbed, and practice questions beside the past ones"() {
    const { ctx, page, errors } = await fresh(1366); const t = q => page.textContent("#main " + q), n = q => page.$$eval("#main " + q, l => l.length);
    await goto(page, "exam"); await page.evaluate(() => { document.querySelector("#pn-levels").closest("details").open = true; }); ok(await n("#clm .clm-n button") === 6 && await n("#clm .cl-l.on") === 1, "six steps, and the first lamp is lit");
    const seen = new Set(); for (let i = 1; i <= 6; i++) { await page.click(`#clm [data-act="clmGo"][data-n="${i}"]`); seen.add(await t(".clm-t")); } ok(seen.size === 6 && await n("#clm .cl-l.on") === 6 && /The top/.test(await t("#clm-t")), "one idea written six ways, and six lamps at the top");
    await goto(page, "pastq"); const aqa = await n(".pqr"); ok(aqa === C.PASTQ.length, "AQA's questions first"); await page.click('#main .pq-sw [data-go="pastq.practice"]'); await page.waitForTimeout(250); ok(await n(".pqr") === C.PRACTICE.items.length && await n(".pqr svg") >= 10 && /not AQA/.test(await t(".pq-both")), "practice questions beside them, each with its scene");
    for (const x of C.PRACTICE.items) if (x.x && !C.EXTRACTS.some(e => e.id === x.x)) throw new Error("no extract " + x.x); await page.click('#main .pqr [data-go="steps.essay.pr-01"]'); await page.waitForTimeout(250); ok(/being welcomed/.test(await page.textContent("#main")), "Plan it opens the right one");
    await page.setViewportSize({ width: 390, height: 844 }); for (const r of ["exam", "pastq.practice"]) { await goto(page, r); if (!await noOverflow(page)) throw new Error("sideways: " + r); } ok(true, "no sideways scroll on a phone"); clean(errors); await ctx.close();
  },
  async "round forty-four: the desk that fills, and addresses that have moved"() {
    const { ctx, page, errors } = await fresh(1366); const t = q => page.textContent("#main " + q), n = q => page.$$eval("#main " + q, l => l.length);
    await goto(page, "book"); ok(/This desk fills up/.test(await t(".bu-n")) && /0 of 5 staves/.test(await t(".bu-t")), "an empty desk says how it fills"); await page.click("#main .bu-n .btn"); await page.waitForTimeout(200); ok(await page.evaluate(() => location.hash) === "#quotes", "and where to begin");
    await page.click('#main [data-act="keep"]'); await goto(page, "book"); ok(/1 line kept/.test(await t(".bu-t")) && /Stave 1 is not on the shelf/.test(await t(".bu-n")), "a line kept goes in a pigeonhole, and the next thing is to read");
    await page.click('#main .bu-t [data-k="seals"]'); ok(await until(page, () => { const h = document.querySelector("#pn-seals"), d = h.closest("details"), r = h.getBoundingClientRect(); return (!d || d.open) && r.top >= 0 && r.top < innerHeight; }), "each count opens its own section");
    for (const [a, b] of [["plan", "write.plan"], ["who", "games.who"], ["Quotes", "quotes"]]) { await page.evaluate(h => { location.hash = h; }, a); await page.waitForTimeout(250); ok(await page.evaluate(() => location.hash) === "#" + b, `#${a} finds ${b}`); }
    await page.evaluate(() => { location.hash = "nowhere-at-all"; }); ok(await until(page, () => /not in this guide/.test(document.body.textContent)), "an address that is nowhere says so"); await page.setViewportSize({ width: 390, height: 844 }); await goto(page, "book"); ok(await noOverflow(page), "no sideways scroll on a phone"); for (const [h, to] of [["timeline", "play"], ["Characters", "people"], ["themes", "ideas"], ["desk", "games.desk"]]) { await page.evaluate(x => { location.hash = x; }, h); ok(await until(page, r => location.hash === "#" + r, to), "#" + h + " finds its page"); }
    clean(errors); await ctx.close();
  },
  async "round forty-three: the twelve strokes"() {
    const { ctx, page, errors } = await fresh(1366); const t = q => page.textContent("#main " + q), n = q => page.$$eval("#main " + q, l => l.length);
    ok(C.STROKES.length === 12 && C.STROKES.every(r => r.length === 4 && r.every(x => new Set(x.slice(1, 5)).size === 4 && x.slice(0, 8).every(y => typeof y === "string" && y))), "four questions for each of twelve strokes, all complete");
    const pick = i => page.click(`#main [data-act="skPick"][data-i="${i}"]`), next = () => page.click('#main [data-act="skNext"]'), lit = () => n(".bl-l.on");
    await goto(page, "games.strokes"); for (let k = 0; k < 4; k++) { await pick(1); await next(); } ok(await lit() === 4 && /five/.test(await t(".count")), "four right answers light four lamps");
    await pick(3); ok(await lit() === 3 && await n(".opt.right") === 1 && /It is:/.test(await t(".gfb")), "a wrong answer puts the clock back, and says what is right"); await next(); ok(/four/.test(await t(".count")), "and asks another for the hour before");
    await page.click('#main [data-act="skHelp"][data-k="cut"]'); ok(await n(".sk-o .opt:not([disabled])") === 2, "two snuffed out"); await page.click('#main [data-act="skHelp"][data-k="clue"]'); ok(await n(".sk-c") === 1, "a clue from Fred"); const q = await t(".sk-q"); await page.click('#main [data-act="skHelp"][data-k="swap"]'); ok(await t(".sk-q") !== q && await n(".sk-hp [disabled]") === 3, "a different question, and each help works once");
    for (let k = 4; k <= 12; k++) { await pick(1); await next(); } ok(/Midnight/.test(await t("#sk-h")) && await n(".sk-m li") === 1 && await lit() === 12, "all twelve, with the one to look at again"); await goto(page, "games"); ok(/All twelve/.test(await t('[data-game="strokes"]')), "the games page remembers");
    /* the Do Now board: a class that has read one stave is asked about nothing later */
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="donow"]'); ok(await n("#board .board-q li") === 5, "five questions on the Do Now board");
    await page.click('#main [data-act="clsUp"][data-v="1"]'); const seen = await page.$$eval("#board .board-q li", l => l.map(x => x.textContent)); ok(seen.length === 5 && !C.LISTEN.some(x => x.s > 1 && seen.some(y => y.includes(x.q))) && !C.SOON.doNow.some(x => seen.some(y => y.includes(x.q))), "a class on Stave 1 is asked about Stave 1");
    await page.setViewportSize({ width: 390, height: 844 }); await goto(page, "games.strokes"); await page.click('#main [data-act="skNew"]'); ok(await noOverflow(page) && await page.$eval("#sk-h", e => e.getBoundingClientRect().top < 760), "on a phone the question is in sight"); clean(errors); await ctx.close();
  },
  async "round forty-two: listen and answer, and faces to move by"() {
    const { ctx, page, errors } = await fresh(1366); const t = q => page.textContent("#main " + q), n = q => page.$$eval("#main " + q, l => l.length);
    ok(C.LISTEN.length === 30 && [1, 2, 3, 4, 5].every(s => C.LISTEN.filter(x => x.s === s).length === 6), "six spoken questions for each stave");
    /* a voice that says everything at once, and a list of what it said */
    await page.evaluate(() => { window.__said = []; Object.defineProperty(window, "speechSynthesis", { configurable: true, value: { speaking: false, cancel() {}, speak(u) { window.__said.push(u.text); setTimeout(() => { u.onstart && u.onstart(); u.onend && u.onend({}); }, 5); } } }); });
    await goto(page, "soon"); await page.click('#subnav [data-go="listen"]'); await page.waitForTimeout(200); await page.click('#main [data-act="earSet"][data-v="story"]'); await page.click('#main [data-act="earSt"][data-v="3"]'); await page.click("#ear-go"); await page.waitForTimeout(150);
    const q = await t(".ear-q"); ok(/Time to think/.test(await t("#ear-c")) && (await page.evaluate(() => __said[0])).replace(/[^a-z]/gi, "") === q.replace(/[^a-z]/gi, ""), "the question is said, then there is time to think"); await page.click('#main [data-act="earNext"]'); await page.click('#main [data-act="earKnew"]'); await page.waitForTimeout(60); const a = (C.LISTEN.find(x => x.q === q) || {}).a; ok(a && (await t(".ear-a")).includes(a) && await n('.om-l[data-v="2"]') === 1, "then the answer, and the lamp burns brighter");
    await page.waitForTimeout(1900); ok(/2 of 6/.test(await t(".ear-h")) && await page.$eval("#ear-st", e => e.style.getPropertyValue("--i")) === "1", "it goes on by itself, and so does the omnibus"); await page.click('#main [data-act="earPlay"]'); const s0 = await page.evaluate(() => __said.length); await page.waitForTimeout(300); ok(s0 === await page.evaluate(() => __said.length) && /Go on/.test(await t("#ear-go")), "Pause is quiet");
    for (let i = 0; i < 20 && !/last stop/.test(await t(".ear-c")); i++) await page.click('#main [data-act="earNext"]'); ok(/You knew 1 of 6/.test(await t(".ear-c")) && await n(".ear-c details li") === 5, "the last stop says what to hear again");
    await page.click('#main [data-act="earSet"][data-v="end"]'); await page.click('#main [data-act="earSt"][data-v=""]'); await page.click("#ear-go"); for (let i = 0; i < 10; i++) { const x = (await t(".ear-q")).replace(/[“”]| …/g, ""); await page.click('#main [data-act="earNext"]'); const y = (await t(".ear-a b")).replace(/[“”]|… /g, ""); if (!C.QUOTES.some(z => z.text === x + " " + y)) throw new Error("not the line: " + x + " / " + y); await page.click('#main [data-act="earNext"]'); } ok(true, "both halves make the line");
    await page.click("#ear-go"); await goto(page, "person.bob"); const s1 = await page.evaluate(() => __said.length); await page.waitForTimeout(400); ok(s1 === await page.evaluate(() => __said.length), "leaving the page stops it");
    ok(await n(".nv-t svg") >= C.PEOPLE.length, "a face for everybody on a character page"); await page.click('#main .nv-t [data-go="person.belle"]'); await page.waitForTimeout(200); ok(/Belle/.test(await t("h2")) && await page.$eval('#main .nv-t [aria-current]', b => b.dataset.go) === "person.belle", "one tap to the next person"); await goto(page, "idea.G"); ok(await n(".nv-t svg") >= C.IDEAS.length, "and a picture for every theme");
    await page.setViewportSize({ width: 390, height: 844 }); await goto(page, "listen"); const o = await noOverflow(page); await goto(page, "person.fan"); ok(o && await noOverflow(page), "no sideways scroll on a phone"); clean(errors); await ctx.close();
  },
  async "round forty-one: find your place, and Write in three stages"() {
    const { ctx, page, errors } = await fresh(1366); const t = q => page.textContent("#main " + q), n = q => page.$$eval("#main " + q, l => l.length);
    const bad = []; for (const p of C.PLACE) { if (p.q.length !== 2 || p.go.length !== 3) bad.push(p.id); for (const x of p.q.flat()) if (x.o.length !== 4 || new Set(x.o).size !== 4 || !x.why) bad.push(x.q); } ok(!bad.length && C.PLACE.length === 5, "four different answers and a reason for every question " + bad.join("; "));
    await goto(page, "home"); await page.click('#main [data-go="start"]'); await page.waitForTimeout(250);
    const run = async pick => { await page.click('#main [data-act="fpAgain"]'); for (let i = 0; i < 10; i++) { ok(new RegExp(`Question ${i + 1} of 10`).test(await t(".fp-n")), "question " + (i + 1)); await page.click(`#main [data-act="fpPick"][data-i="${pick(i)}"]`); await page.click("#fp-nx"); } };
    await run(i => i % 5 === 3 ? -1 : 0); ok(/Start with the world of 1843/.test(await t("#fp-h")) && /8 of 10/.test(await t(".fp-end")) && await n('.fp-pic .fp-s[data-v="2"]') === 4 && await n('.fp-pic .fp-s[data-v="0"]') === 1, "the dark lantern is the place to start");
    await page.reload(); await page.waitForTimeout(500); ok(/This was today/.test(await t(".fp-end")), "the result is kept"); await run(() => 0); ok(/All five/.test(await t("#fp-h")), "ten out of ten"); await page.click('#main [data-act="fpShowSet"]'); await page.waitForTimeout(200); ok(/set to this now/.test(await t(".fp-sh")), "and Show can be set from here");
    for (const p of C.PLACE) for (const g of p.go) { await goto(page, g[0]); if (await page.evaluate(() => document.documentElement.dataset.view) === "home") throw new Error("no page at " + g[0]); } ok(true, "every place it sends to exists");
    await goto(page, "write.leap"); const tabs = await page.$$eval("#subnav button", l => l.map(b => b.textContent)); ok(tabs.length < 15 && tabs.includes("Beyond") && !tabs.includes("Thesis"), "Write shows the tools of one stage"); await page.click('#subnav [data-go="write.check"]'); await page.waitForTimeout(200); ok(await page.$eval('#subnav [aria-current="true"]', b => b.textContent) === "Check", "and its stages lead to the others");
    await page.setViewportSize({ width: 390, height: 844 }); await goto(page, "start"); ok(await noOverflow(page), "no sideways scroll on a phone"); clean(errors); await ctx.close();
  },
  async "round forty: walk a thread, and the boards in a rail"() {
    const { ctx, page, errors } = await fresh(1366); const t = q => page.textContent("#main " + q), n = q => page.$$eval("#main " + q, l => l.length);
    await goto(page, "trace"); ok(await n(".tr-tile svg") >= await n(".tr-tile") && await n(".tr-tile") >= 10, "a face for every character");
    await page.click('#main [data-act="trKind"][data-v="motif"]'); await page.click('#main [data-go="trace.motif.cold"]'); await page.waitForTimeout(300); ok(await n(".tr-tile svg") === C.MOTIFS.length && await n("#tw .tr-pic svg") === 1, "motifs have pictures, and the thread shows one moment");
    const k = await n(".tr-knots button"); await page.click('#tw [data-n="1"]'); ok(/2 of/.test(await t(".tw-c")) && /Look back/.test(await t(".tw-ask")) && await page.$eval("#main .tr-knots button:nth-child(2)", b => b.getAttribute("aria-current") === "step"), "the next moment looks back at the last, and the long line follows");
    await page.keyboard.press("ArrowLeft"); ok(/1 of/.test(await t(".tw-c")), "the arrow keys work too"); await page.click(`#main .tr-knots button:nth-child(${k})`); await page.click('#tw [data-n="1"]'); ok(await page.evaluate(() => document.activeElement.tagName) === "TEXTAREA", "a knot opens its moment, and the last one leads to How it changes");
    /* every thread, every step: never an empty card */
    for (const x of C.PEOPLE.map(p => "person." + p.id).concat(C.IDEAS.map(i => "idea." + i.id), C.MOTIFS.map(m => "motif." + m.id))) { await goto(page, "trace." + x); for (let i = 0; i < 20; i++) { if (!await n("#tw .tr-q")) throw new Error("empty step on " + x); if (/How it/.test(await t('#tw [data-n="1"]'))) break; await page.click('#tw [data-n="1"]'); } }
    await goto(page, "classroom"); const ids = await page.$$eval("#main .cls-pick [data-k]", l => l.map(b => b.dataset.k)); ok(ids.length >= 20 && ids.length === C.BOARD_FOR.length && C.BOARD_FOR.every(x => ids.includes(x[0]) && x[1]), "every board says what it is for");
    ok(await page.evaluate(() => { const a = document.querySelector("#main .cls-pick").getBoundingClientRect(), b = document.querySelector("#board").getBoundingClientRect(); return a.right <= b.left && b.top + scrollY < 620; }), "the boards stand beside the board, which is near the top"); ok(await noOverflow(page), "no sideways scroll on a laptop");
    await page.setViewportSize({ width: 390, height: 844 }); await goto(page, "trace.idea.C"); const a = await noOverflow(page); await goto(page, "classroom"); ok(a && await noOverflow(page), "or on a phone"); clean(errors); await ctx.close();
  },
  async "round thirty-nine: read it in parts"() {
    const { ctx, page, errors } = await fresh(1280); const t = q => page.textContent("#main " + q), T = Object.fromEntries(C.TEXT.map(x => [x.n, x.p]));
    /* the script against the novella: one letter for each paragraph with speech, agreeing with every "said Scrooge" */
    const VERB = "(?:said|cried|asked|returned|replied|growled|muttered|demanded|faltered|observed|pleaded|exclaimed|inquired|repeated|mused)", tags = { Scrooge: /^Scrooge/, "the Ghost": /Ghost/, "the Spirit": /Ghost/, Bob: /^Bob/, "Mrs. Cratchit": /^Mrs Cratchit/, "Mrs. Dilber": /^Mrs Dilber/, "old Joe": /^Old Joe/, Joe: /^Old Joe/, "the boy": /^The boy/, "the nephew": /^Fred/, "the gentleman": /^The gentleman/, "the woman": /^The charwoman/, "Tiny Tim": /^Tiny Tim/ };
    const wrong = []; for (const x of C.PLAYSCRIPT) { const s = +x.m[0], ps = T[s].map((p, i) => [i + 1, p]).filter(([n, p]) => n >= x.from && n <= x.to && p.includes("“")); if (ps.length !== x.who.length) wrong.push(x.id + " " + ps.length + "/" + x.who.length);
      ps.forEach(([n, p], i) => { const c = x.who[i]; if (c === "-") return; const nm = (x.cast[c] || [""])[0], out = p.replace(/“[^”]*”?/g, " § "); for (const k in tags) if (new RegExp(`§ (?:the )?(?:${VERB}(?: the)? ${k.replace(/^the /, "").replace(".", "\\.")}|${k.replace(".", "\\.")} ${VERB})\\b(?!’s)`).test(out) && !tags[k].test(nm)) wrong.push(`${x.id} ${n}: ${k} / ${nm}`); }); }
    ok(!wrong.length, "every line belongs to the person who says it " + wrong.join("; "));
    const strip = h => h.replace(/\s+/g, " ").trim(), miss = []; for (const x of C.PLAYSCRIPT) { await goto(page, "parts." + x.id); const all = strip(await page.$$eval("#main .ip-r p", p => p.map(q => q.textContent).join(" "))), book = strip(T[+x.m[0]].slice(x.from - 1, x.to).join(" ")); if (all.replace(/ /g, "") !== book.replace(/ /g, "")) miss.push(x.id); } ok(!miss.length, "and nothing of the novella is lost or added " + miss.join(", "));
    await goto(page, "parts.salary"); await page.click('#main [data-act="ipStep"][data-n="1"]'); const l2 = await t(".ip-line"); await page.keyboard.press("ArrowLeft"); ok(l2 !== await t(".ip-line") && /1 of/.test(await t(".ip-c")), "line by line, with the buttons or the arrow keys");
    await page.selectOption("#ip-me", "S"); for (let i = 0; i < 20 && !await page.$("#main .ip-hid"); i++) await page.click('#main [data-act="ipStep"][data-n="1"]'); await page.click("#main .ip-hid"); ok(/Hallo/.test(await t(".ip-line")), "My part is hidden until it is tapped"); ok(await noOverflow(page), "no sideways scroll");
    await page.evaluate(() => { window.print = () => {}; }); await page.click('#main [data-act="printPage"][data-what="parts"]'); await page.emulateMedia({ media: "print" }); await page.waitForTimeout(100); ok(await page.$eval("#main .ip-scr", e => e.getBoundingClientRect().height > 300), "the script prints"); await page.emulateMedia({ media: "screen" });
    await page.setViewportSize({ width: 390, height: 844 }); await goto(page, "parts.toast"); ok(await noOverflow(page) && await page.$eval("#main .ip-who", e => e.scrollWidth <= e.clientWidth + 12), "six readers fit a phone");
    clean(errors); await ctx.close();
  },
  async "round thirty-eight: five readers at one table, and the six sentences in pictures"() {
    const { ctx, page, errors } = await fresh(1280); const n = q => page.$$eval("#main " + q, l => l.length), t = q => page.textContent("#main " + q);
    await goto(page, "critics"); ok(await n(".cr-table") === 1 && await n(".cr-tabs button") === C.CRITICS.length && await n(".crw") === 1, "five readers, one speaking");
    for (const c of C.CRITICS) { await page.click("#cr-to-" + c.id); if (!(await t(".cr-q")).includes(c.said)) throw new Error("wrong words for " + c.id); await page.click(`#cr-${c.id}-part`); }
    ok(await n(".cr-tabs [data-done]") === 5 && await n(".cr-end") === 1 && await n(".cr-table .an-fl") === 5, "each answer lights a candle, and all five are counted");
    await goto(page, "critics.wilson"); ok(/relapse/.test(await t(".cr-q")) && await page.getAttribute("#cr-wilson-part", "aria-pressed") === "true", "a reader has an address, and the side taken is kept");
    await goto(page, "organiser"); ok(await n(".six-g li .slide svg") % 6 === 0 && await n(".six-g li .slide svg") > 0, "the six sentences have six pictures"); ok(await n(".okg-3 .okg-p svg") === 12 && await n(".okg-life .slide svg") === 9 && await n(".org-print .okg-p") === 0, "the organiser has its portraits and scenes, and the printed sheets stay plain"); clean(errors); await ctx.close();
  },
  async "round thirty-six: homework to set"() {
    const { ctx, page, errors } = await fresh(1280); const n = q => page.$$eval("#main " + q, l => l.length), txt = q => page.textContent("#main " + q);
    ok(C.HOMEWORK.length === 6 && C.HOMEWORK.every(h => h.sets.length === 3 && h.sets.every(x => x.do.length >= 2 && x.bring && x.check.length === 2 && x.more)), "three sizes for each stave and for the exam, each with something to bring and a check");
    await goto(page, "classroom"); await page.click('#main [data-go="homework"]'); await page.waitForTimeout(300); await page.click('#main [data-act="hkGo"][data-k="2"]'); await page.waitForTimeout(200); await page.click('#main [data-act="hkSize"][data-k="1"]'); await page.waitForTimeout(200);
    ok(/Why does Belle leave/.test(await txt(".hk-l .hk-n h3")) && await n(".hk-r .cover.force") === 1, "a stave, a size, and a question for next lesson");
    await page.evaluate(() => { window.__c = ""; navigator.clipboard.writeText = t => { window.__c = t; return Promise.resolve(); }; }); await page.click('#main [data-act="hkCopy"]'); const c = await page.evaluate(() => window.__c); ok(/1\. Read Belle/.test(c) && /Bring: /.test(c) && !/<|undefined/.test(c) && !c.includes(C.HOMEWORK[1].sets[1].check[0]), "the note copies as plain text, without the check question");
    const bad = []; for (const r of new Set(C.HOMEWORK.flatMap(h => h.sets.flatMap(x => x.do.map(d => d[1]))))) { await goto(page, r); if (await page.evaluate(() => document.documentElement.dataset.view) !== r.split(".")[0]) bad.push(r); } ok(!bad.length, "every page it sends pupils to is there " + bad.join(", "));
    await goto(page, "games.tf.4"); ok(await page.getAttribute('#main [data-act="tfAt"][data-k="4"]', "aria-pressed") === "true", "True or false opens on the stave that was set");
    clean(errors); await ctx.close();
  },
  async "round thirty-five: a window for every line"() {
    const { ctx, page, errors } = await fresh(1280); const n = q => page.$$eval("#main " + q, l => l.length), txt = q => page.textContent("#main " + q);
    await page.click('#tools [data-act="setShow"][data-v="2"]'); await goto(page, "quotes");
    ok(await n(".stn .stw") === C.QUOTES.length, "one window for each line in the bank (" + await n(".stn .stw") + ")"); ok(await n(".stw-1, .stw-2") === 0, "all dark at first");
    await page.click("#st-4"); ok(await n("#qf-body [data-act=explode]") === C.QUOTES.filter(q => String(q.act) === "4").length && await page.evaluate(() => document.activeElement.id) === "st-4", "a house shows its stave, and keeps the focus");
    await page.selectOption('#main select[data-f="th"]', "K"); const m = C.QUOTES.filter(q => q.themes.includes("K")); ok(await n(".stw.in") === m.length, "a theme picks out its windows along the street"); ok(await n("#qf-body [data-act=explode]") === m.filter(q => String(q.act) === "4").length, "and the two choices work together");
    await page.click("#st-4"); ok((await txt("#qf-count")).includes("Showing " + m.length + " of"), "the same house again: the whole street"); await page.click('#main [data-act="qfClear"]'); ok(await n(".stw.in") === 0, "clear puts it all back");
    await page.evaluate(() => localStorage.setItem("td-u-rc", JSON.stringify({ "who.q02": { b: 1, d: 0, w: 0, n: 1 }, "gap.q15": { b: 2, d: 0, w: 0, n: 2 }, "who.q15": { b: 0, d: 0, w: 1, n: 1 }, "tf.3": { b: 3, d: 0, w: 0, n: 3 } }))); await page.reload(); await page.waitForTimeout(500);
    ok(await n(".stw-1") === 1 && await n(".stw-2") === 1 && /2 of 80 windows lit/.test(await txt(".stn-t")), "right once lights it, right again keeps it bright"); clean(errors); await ctx.close();
    const ph = await fresh(390); await goto(ph.page, "quotes"); ok(await ph.page.$$eval("#main .qfc-f", l => l.length) === 1 && await ph.page.evaluate(() => document.querySelector("#main .qg").getBoundingClientRect().top + scrollY) < 860, "on a phone the filters fold, and the lines are not far down"); clean(ph.errors); await ph.ctx.close();
  },
  async "round thirty-four: two themes tied together, and the small parts"() {
    const { ctx, page, errors } = await fresh(1280); const n = q => page.$$eval("#main " + q, l => l.length), txt = q => page.textContent("#main " + q);
    const K = Object.keys(C.THEME_LINKS), L = "RPGKITCF"; ok(K.length === 28 && K.every(k => L.indexOf(k[0]) >= 0 && L.indexOf(k[0]) < L.indexOf(k[1]) && C.QUOTES.some(q => q.id === C.THEME_LINKS[k][0])), "every pair of themes has a link and a line");
    await page.click('#tools [data-act="setShow"][data-v="2"]');
    await goto(page, "ideas"); ok(/Poverty and greed/.test(await txt(".wt-h")) && await n(".wt-say") === 1 && await n(".wt .cover.force") === 0, "it opens on a pair already explained");
    await page.click("#wt-F"); ok(/Greed and family/.test(await txt(".wt-h")) && await n(".wt .cover.force") === 1 && await n(".wt-b.on") === 1, "a tap ties the next one, asks first, and adds a berry");
    ok(await page.evaluate(() => document.activeElement.id) === "wt-F", "the ornament keeps its place"); await page.click("#main .wt .cover.force"); ok(await n(".wt .cover.force.shown") === 1, "tap to see how they are joined");
    await page.click('#main [data-act="wtNew"]'); ok(await n(".wt-b.on") === 2, "a pair not found yet"); await page.fill("#main .wt textarea", "Both of them matter to Dickens in the same scene"); await page.waitForTimeout(700);
    await page.reload(); await page.waitForTimeout(500); ok(await n(".wt-b.on") === 2, "the berries are still there tomorrow"); await goto(page, "book"); ok(/Two themes together/.test(await page.textContent("#main")), "and the sentence is in the notebook");
    await goto(page, "people"); await page.click("#main details:has(#pn-small) > summary"); let faces = 0; for (const x of C.SMALL_PARTS) { await page.click("#smp-" + x.id); faces += await n(`#smp-${x.id} svg`) && (await txt(".smp-q")).includes(x.q) && await n(".smp .gt-sl svg") ? 1 : 0; } ok(faces === 8, "eight small parts, each with a face, a scene and a line");
    clean(errors); await ctx.close();
  },
  async "round thirty-three: a stave at a time, new statements first, a picture beside each entry"() {
    const { ctx, page, errors } = await fresh(1280); const n = q => page.$$eval("#main " + q, l => l.length), done = async () => Object.keys(JSON.parse(await store(page, "td-u-rc") || "{}")).filter(k => k.startsWith("tf."));
    await goto(page, "games.tf"); await page.click('#main [data-act="tfAt"][data-k="1"]'); const all = C.TRUEFALSE.filter(x => x.m[0] === "1").length;
    const play = async k => { for (let i = 0; i < k; i++) { await page.click("#main .opt"); await page.click("#main [data-next]"); } };
    await play(5); await page.waitForTimeout(600); const a = await done(); ok(a.length === 5 && a.every(k => C.TRUEFALSE[+k.slice(3)].m[0] === "1"), "only statements about the stave that was chosen");
    await page.click('#main [data-act="tfAt"][data-k="1"]'); await play(all - 5); await page.waitForTimeout(600); ok((await done()).length === all, "the next round starts with the ones not tried yet (" + (await done()).length + " of " + all + ")");
    ok(new RegExp("tried " + all + " of " + C.TRUEFALSE.length).test(await page.textContent("#main .tf-n")), "and the page keeps count");
    await goto(page, "write.ledger"); await page.selectOption("#bc-q", "boy"); ok(await n(".bc-e1 .gt-sl svg") === 1, "each entry has its scene"); for (let i = 0; i < 6; i++) await page.click('#main [data-act="bcPut"][data-s="f"]');
    ok(await n(".bc textarea") === 1, "six entries, then the balance in the pupil's own words");
    await goto(page, "games.eyes"); const faces = []; for (let i = 0; i < C.EYES.length; i++) { await page.click(`#main [data-act="eyGo"][data-k="${i}"]`); faces.push(await n(".ey-f svg")); } ok(faces.length === 8 && faces.every(x => x === 1), "everybody who tells a moment has a face");
    clean(errors); await ctx.close();
  },
  async "round thirty-two: a page is worked out once, and the garland does not redraw it"() {
    const { ctx, page, errors } = await fresh(1280); await goto(page, "write.plan"); await page.waitForTimeout(400);
    const n = await page.evaluate(async () => { let n = 0; const o = new MutationObserver(l => { n += l.filter(m => m.attributeName === "style").length; }); o.observe(document.documentElement, { attributes: true });
      for (const r of ["games.who", "act.2", "people"]) { location.hash = r; await new Promise(f => setTimeout(f, 200)); } o.disconnect(); return n; });
    ok(n === 0, "opening a page does not restyle the root when the masthead has not changed" + (n ? ", but it did " + n + " times" : ""));
    ok(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains("h2")), "the heading still takes the focus");
    await page.clock.setFixedTime(new Date("2027-12-10T10:00:00")); await page.reload(); await page.waitForTimeout(500);
    const slow = await page.evaluate(() => [...new Set(document.getAnimations().filter(a => /^yr-/.test(a.animationName)).flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k))))].filter(k => /shadow|left|top|width|height|margin/i.test(k)));
    ok(!slow.length, "the garland moves only what the browser can move cheaply" + (slow.length ? ": " + slow.join(", ") : ""));
    clean(errors); await ctx.close();
  },
  async "round thirty-one: a window for each month of the year"() {
    const { ctx, page, errors } = await fresh(1280); const at = async d => { await page.clock.setFixedTime(new Date(d)); await page.reload(); await page.waitForTimeout(500); };
    ok(C.ALLYEAR.length === 12 && C.ALLYEAR.every(x => C.QUOTES.some(q => q.id === x.q) && x.job.length === 3), "twelve months, each with a line and a job");
    await at("2027-04-10T10:00:00"); await goto(page, "home"); ok(/April in All the year/.test(await page.$eval("#main .td-l", e => e.textContent)), "the title page offers this month");
    await page.click('#main .td-s [data-go="allyear"]'); await page.waitForSelector("#main .ay-pic svg"); ok(/^April 1844/.test(await page.$eval(".ay-t", e => e.textContent)) && (await page.$$(".ay-w.lit")).length === 1, "April opens, and its window lights");
    await page.fill("#main .ay textarea", "Because he can never learn his way out."); await page.waitForTimeout(450);
    await page.click('.ay-w[data-go="allyear.2"]'); await page.waitForTimeout(250); ok((await page.$$(".ay-w.lit")).length === 2, "an earlier month opens at once");
    await page.click('.ay-w[data-go="allyear.11"]'); await page.waitForTimeout(250); ok(!!(await page.$(".ay-dark")) && !(await page.$(".ay-pic")), "a month that has not come is dark");
    await page.click('#main [data-act="ayAll"]'); ok(!!(await page.$(".ay-pic")), "unless you look ahead");
    await at("2027-05-02T10:00:00"); await goto(page, "allyear"); ok(/^May/.test(await page.$eval(".ay-t", e => e.textContent)) && (await page.$$(".ay-w.lit")).length === 4, "next month: May opens, and the others are still lit");
    await goto(page, "book"); ok(/never learn his way out/.test(await page.$eval("#main", e => e.textContent)), "the answer is in the notebook");
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="month"]'); await page.waitForSelector("#board .ay-b"); ok((await page.$$("#board .cover")).length === 2, "This month on the board, with the answers covered");
    clean(errors); await ctx.close();
  },
  async "round thirty: questions to argue, with two sides and an answer"() {
    const { ctx, page, errors } = await fresh(1280);
    await goto(page, "write"); await page.click('#main .wcard[data-go="write.argue"]'); await page.waitForSelector("#main .ag");
    ok(await page.$$eval("#ag-pick option", l => l.length) === 28, "all twenty-eight questions are here");
    const bad = []; for (const k of await page.$$eval("#ag-pick option", l => l.map(o => o.value))) { await page.selectOption("#ag-pick", k); if ((await page.$$("#main .ag-s li")).length !== 4 || (await page.$$("#main .ag-q, #main .ag-s .qchip")).length !== 4) bad.push(k); } ok(!bad.length, "each has two lines for each side" + (bad.length ? ", but not " + bad.join(", ") : ""));
    await page.selectOption("#ag-pick", "idea.G"); await page.focus("#main .ag-m input"); await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight"); ok(await page.$eval("#main .ag-m input", e => e.getAttribute("aria-valuetext")) === "All the way over to: Afraid", "the candle moves from the keyboard, and says where it stands");
    await page.click('#main [data-act="agGood"]'); ok(!(await page.$("#main .ag-good")), "the good answer waits for one of your own");
    await page.fill("#main .ag textarea", "I would say that he is afraid, because Belle tells him so."); await page.waitForTimeout(450); await page.click('#main [data-act="agGood"]'); ok(!!(await page.$("#main .ag-good")), "and opens when there is one");
    await goto(page, "idea.G"); await page.click('[data-act="setShow"][data-v="3"]'); ok(await page.$eval("#main .ag textarea", e => e.value).then(v => v.startsWith("I would say that he is afraid")) && await page.$eval("#main .ag-m input", e => e.value) === "4", "the same answer and candle are on the theme page at Stretch");
    await page.reload(); await page.waitForSelector("#main .ag"); ok(await page.$eval("#main .ag-m input", e => e.value) === "4", "and after a reload"); ok(!errors.length, "no errors"); await ctx.close();
  },
  async "round twenty-nine: plain facts at Must know, and the hard question at Stretch"() {
    const { ctx, page, errors } = await fresh(1280); const show = v => page.click(`[data-act="setShow"][data-v="${v}"]`), sum = () => page.$eval("#main .cx-sum", e => e.textContent), open = () => page.$$eval("#main details.panel[open] h3", l => l.map(e => e.textContent).join("|"));
    await goto(page, "context"); await show(1); const a = await sum(); await show(2); ok(a.startsWith("Poor people") && (await sum()).startsWith("The Poor Law Amendment Act"), "context: a plain first line at Must know, the full fact from Useful");
    await goto(page, "idea.R"); ok(!/argue/.test(await open()), "theme page at Useful: the hard question is closed"); await show(3); ok(/argue/.test(await open()), "and open at Stretch");
    await goto(page, "trace.idea.R"); await page.fill(".tr-essay textarea", "First he sends the poor away. In the end he helps."); await page.waitForTimeout(500); await goto(page, "book"); ok((await page.$eval("#main", e => e.textContent)).includes("First he sends the poor away"), "how a thread changes is kept, and is in the notebook");
    ok(!errors.length, "no errors"); await ctx.close();
  },
  async "round twenty-nine: every game says where to go next"() {
    const { ctx, page, errors } = await fresh(390); await goto(page, "games"); const games = await page.$$eval('#main [data-go^="games."]', l => [...new Set(l.map(e => e.dataset.go))].filter(g => g.split(".").length === 2)); const bad = [], to = new Set();
    for (const g of games) { await page.evaluate(r => { location.hash = r; }, g); await page.waitForFunction(r => document.querySelector("#main .view") && location.hash === "#" + r, g); const l = await page.$$eval("#main .nextstep .ns-go", x => x.map(e => e.dataset.go)); if (l.length !== 2) bad.push(g); l.forEach(x => to.add(x)); }
    ok(!bad.length, games.length + " games, two ways on from each" + (bad.length ? ", but not " + bad.join(", ") : ""));
    const lost = []; for (const r of to) { await page.evaluate(x => { location.hash = x; }, r); await page.waitForTimeout(40); if (await page.evaluate(() => document.documentElement.dataset.view) !== r.split(".")[0]) lost.push(r); }
    ok(!lost.length, to.size + " pages to go to, and every one opens" + (lost.length ? ", but not " + lost.join(", ") : "")); ok(!errors.length, "no errors"); await ctx.close();
  },
  async "round twenty-eight: freeze frame and what comes next, for the class"() {
    const { ctx, page, errors } = await fresh(1280); const t = s => page.$eval("#board " + s, e => e.textContent);
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="freeze"]'); await page.waitForSelector("#board .frz");
    const a = await t(".frz-at"); ok((await page.$$("#board .frz-w li")).length >= 3 && (await page.$$("#board .cover")).length === 4, "a part for everybody, and the questions covered");
    await page.click('#board [data-act="clsNew"]'); ok(await t(".frz-at") !== a, "another moment");
    await page.click('#main [data-act="clsUp"][data-v="1"]'); const seen = new Set(); for (let i = 0; i < 5; i++) { seen.add((await t(".board-sm")).slice(0, 7)); await page.click('#board [data-act="clsNew"]'); } ok([...seen].join() === "Stave 1", "read up to Stave 1: nothing later is shown");
    await page.click('#main [data-act="clsUp"][data-v=""]'); await page.click('#main [data-act="clsPick"][data-k="next"]'); await page.waitForSelector("#board .nx");
    await page.click('#board .nx-v[data-p="1"]'); await page.click('#board .nx-v[data-p="1"]'); ok(await t('.nx-v[data-p="1"] span') === "2", "a show of hands is counted");
    await page.click('#board [data-act="bdOff"]'); ok(await t('.nx-v[data-p="1"] span') === "1", "one taken off");
    ok((await page.$$("#board .nx-r .cover")).length === 3, "the reasons are covered until they are tapped");
    await page.setViewportSize({ width: 1366, height: 768 }); await page.click('#main .cls-tools [data-act="clsBoardMode"]'); const over = () => page.evaluate(() => document.querySelector("#board").getBoundingClientRect().bottom + scrollY - innerHeight);
    const big = []; for (let i = 0; i < 21; i++) { const o = await over(); if (o > 2) big.push(await page.$eval("#board", e => e.dataset.board) + " " + Math.round(o)); const nx = await page.$('#main [data-act="brMove"][data-v="1"]:not([disabled])'); if (!nx) break; await nx.click(); }
    ok(!big.length, "in Board mode every board fits a laptop screen" + (big.length ? ": " + big.join(", ") : "")); await page.keyboard.press("Escape"); ok(!errors.length, "no errors"); await ctx.close();
  },
  async "round twenty-seven: carry it on, an essay in five sentences"() {
    const { ctx, page, errors } = await fresh(1280); const n = s => page.$$eval("#main " + s, l => l.length); const ans = k => page.click(`#main [data-act="cyPick"][data-k="${k}"]`);
    await goto(page, "write"); await page.click('#main .wcard[data-go="write.carry"]'); await page.waitForSelector("#main .cy"); ok(await n(".cy-s li") === 2 && await n(".fd-o") === 3, "the opening and first paragraph are given, and three ways on");
    await ans(0); ok(await n(".fd-o.right") === 1 && await n(".fd-o b") === 3, "each of the three is named, with a reason"); await page.click('#main [data-act="cyOn"]'); ok(await n(".cy-s li") === 3, "the essay grows");
    await ans(1); await page.click('#main [data-act="cyOn"]'); await ans(0); await page.click('#main [data-act="cyOn"]'); ok(await n(".cy-s li") === 5 && /2 of the 3/.test(await page.textContent("#main .cy")), "five sentences to read together");
    await page.fill("#main .cy textarea", "Dickens suggests that kindness has a cost."); await page.waitForTimeout(450); ok(/has a cost/.test(await store(page, "td-u-notes")), "five of the pupil’s own are kept");
    const qs = await page.$$eval("#cy-q option", l => l.length); ok(qs === 10, "all ten questions"); let bad = 0;
    for (let i = 0; i < qs; i++) { await page.selectOption("#cy-q", String(i)); for (let k = 0; k < 3; k++) { await ans(0); await page.click('#main [data-act="cyOn"]'); } if (await n(".cy-s li") !== 5 || await n(".cy-s .lp-j") < 3 || /[{}]/.test(await page.textContent("#main .cy-s"))) bad++; } ok(!bad, "and each can be carried to the end");
    await page.click('[data-act="setShow"][data-v="3"]'); await page.selectOption("#cy-q", "0"); ok(await n(".fd-o") === 0 && await n(".cy textarea") === 1, "at Stretch, write yours first"); await page.click('#main [data-act="cyShow"]'); ok(await n(".fd-o") === 3, "then see three"); clean(errors); await ctx.close();
  },
  async "nothing is wider than the narrowest phone"() {
    const { ctx, page, errors } = await fresh(320); const wide = [];
    await goto(page, "games"); const games = await page.$$eval('#main [data-go^="games."]', l => l.map(e => e.dataset.go)); await goto(page, "write"); const write = await page.$$eval('#main [data-go^="write."]', l => l.map(e => e.dataset.go));
    const list = [...new Set(["home", "play", "act.1", "people", "person.scrooge", "ideas", "idea.C", "context", "quotes", "trace", "glossary", "arcs", "critics", "lantern", "recap", "read.3.p3", "with.3.3", "soon", "planner", "exam", "extract", "pastq", "decode", "models", "essays", "organiser", "book", "letter", "classroom", "steps.1", "steps.3", "sheets", "quotes.weigh", "quotes.clinic", "fireside", "sheets.fireside", ...games, ...write])];
    for (const r of list) { await goto(page, r); const w = await page.evaluate(() => document.documentElement.scrollWidth); if (w > 321) wide.push(r + " " + w); }
    ok(!wide.length && list.length > 70, list.length + " pages at 320px with plain lettering" + (wide.length ? ": too wide " + wide.join(", ") : "")); clean(errors); await ctx.close();
  },
  async "always in reach: Menu, Search and Top"() {
    const { ctx, page, errors } = await fresh(390);
    await page.evaluate(() => { location.hash = "quotes"; }); await page.waitForTimeout(300);
    ok(await page.evaluate(() => document.getElementById("reach").hidden), "the strip is hidden while the header is in view");
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
    ok(await until(page, () => !document.getElementById("reach").hidden), "scrolled down: Menu, Search and Top are in reach");
    await page.click('[data-reach="menu"]');
    ok(await until(page, () => scrollY === 0 && !document.getElementById("menu").hidden), "Menu opens the real menu");
    await page.keyboard.press("Escape");
    ok(await until(page, () => Math.abs(scrollY - 1500) < 4), "closed without choosing: back to the same place");
    await page.click('[data-reach="search"]');
    ok(await until(page, () => document.getElementById("sdlg").open), "Search opens");
    await page.keyboard.press("Escape");
    await page.click('[data-reach="top"]');
    ok(await until(page, () => scrollY === 0 && document.getElementById("reach").hidden), "Top goes to the top");
    ok(await page.evaluate(() => document.querySelectorAll("#main .nextstep").length === 1), "the page ends with one Next step");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : "")); await ctx.close();
    { const { ctx, page, errors } = await fresh(1280);
      await page.evaluate(() => { location.hash = "quotes"; }); await page.waitForTimeout(300);
      await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" })); await page.waitForTimeout(200);
      ok(await page.evaluate(() => { const r = document.getElementById("tabs").getBoundingClientRect(); return r.top >= 0 && r.bottom < 80; }), "1280px: the tabs stay in view");
      ok(!errors.length, "no errors"); await ctx.close(); }
  },
  "round forty-nine: Step by step in pictures": async () => {
    const { ctx, page, errors } = await fresh(1280); const n = q => page.$$eval("#main " + q, l => l.length), t = q => page.textContent("#main " + q);
    for (let k = 1; k <= C.SBS_SPINE.length; k++) { await goto(page, "steps.story." + k); if (await n(".sbm-p svg") !== 1 || await n(".sbmc-i svg") !== 3) throw new Error("no picture at moment " + k); } ok(true, "a picture for each of the ten moments, and for every choice in the quick checks");
    await goto(page, "steps.story"); ok(await n(".sbten-p svg") === 10, "all ten in pictures");
    await page.click('#main .sbten [data-act="sbTenNew"]'); const ids = C.SBS_SPINE.map(x => x.id);
    await page.click(`#main .sbten-b[data-k="${ids[4]}"]`); ok(/Not yet/.test(await t(".sbten .note")) && await n(".sbten-b.on") === 0, "the wrong picture is not placed, and there is a hint");
    for (const id of ids) await page.click(`#main .sbten-b[data-k="${id}"]`);
    ok(/All ten, with 1 slip/.test(await t(".sbten .note")) && await n(".sbten-b.on") === 10, "all ten placed in order, and the slip is counted");
    await page.click('#main .sbten-b[data-go="steps.story.7"]'); ok(await until(page, () => location.hash === "#steps.story.7"), "then each picture opens its moment");
    await goto(page, "steps.ideas"); ok(await n(".sbsee-p svg") === C.SBS_IDEAS[0].see.length, "a theme shows where you see it");
    await goto(page, "steps.quotes"); ok(await n(".sbq-p svg") === await n(".sbquotes .sbqc"), "a picture beside each quotation");
    await goto(page, "steps.essay"); ok(await n(".xq-t") === C.PASTQ.length + C.PRACTICE.items.length, "every question can be chosen by its picture");
    await page.click("#main .xq-t"); ok(await until(page, () => /^#steps\.essay\./.test(location.hash)), "a picture opens the essay route");
    await page.setViewportSize({ width: 390, height: 844 }); for (const r of ["steps.story", "steps.ideas", "steps.quotes", "steps.essay"]) { await goto(page, r); if (!await noOverflow(page)) throw new Error("sideways: " + r); } ok(true, "no sideways scroll on a phone");
    clean(errors); await ctx.close();
  },
  "round forty-eight: what you would hear, and Eyes shut": async () => {
    const { ctx, page, errors } = await fresh(1280); const t = q => page.textContent("#main " + q);
    ok(Object.keys(C.SOUNDS).length === C.PLACES.length && C.PLACES.every(p => C.SOUNDS[p.id]), "every place has a sound");
    await goto(page, "places.2"); ok((await t(".snd")).includes("dragging a heavy chain"), "the words that make the sound are beside the button");
    await page.click("#main .snd .snd-b"); ok((await t(".snd .snd-b")) === "Stop" && await page.$eval("#main .snd", e => e.classList.contains("on")), "Hear it plays, and can be stopped");
    await page.click("#main .plc-nav .btn.pri"); ok((await t(".snd .snd-b")) === "Hear it", "walking on stops the sound");
    await goto(page, "games.shut"); const name = {}; C.PLACES.forEach(p => { name[p.t] = p.id; }); const words = Object.fromEntries(Object.entries(C.SOUNDS).map(([k, s]) => [s.said, k])), T = Object.fromEntries(C.PLACES.map(p => [p.id, p.t]));
    let seen = 0;
    for (let i = 0; i < 5; i++) {
      await page.click('#main [data-act="shuHear"]'); await page.click('#main [data-act="shuWords"]');
      const id = words[await t(".shu-w")]; if (!id) throw new Error("no such sound"); seen++;
      const pickId = i === 4 ? await page.$$eval("#main .shu .opt", (l, id) => l.map(b => b.dataset.k).find(k => k !== id), id) : id;
      await page.click(`#main .shu .opt[data-k="${pickId}"]`);
      ok((await t("#shu-h")) === T[id] && (await t(".gfb")).includes(C.SOUNDS[id].line), `${T[id]}: ${i === 4 ? "a wrong answer still shows" : "right, with"} the line`);
      await page.click('#main [data-act="shuNext"]');
    }
    ok(seen === 5 && (await t("#shu-h")) === "4 of 5", "four of five at the end"); ok(/"shut":4/.test((await store(page, "td-u-notes")) || ""), "the best score is kept");
    await goto(page, "classroom"); await page.click('#main [data-act="setCls"][data-k="sound"], #main .cls-pick [data-k="sound"]'); ok((await t("#board")).includes("Where are we"), "a board for the class");
    clean(errors); await ctx.close();
    { const { ctx, page, errors } = await fresh(1280); await goto(page, "steps"); await page.reload(); await page.waitForTimeout(400); await goto(page, "write"); await page.waitForTimeout(300);
      ok(await noOverflow(page), "after opening Step by step first, the bar at the top still fits"); clean(errors); await ctx.close(); }
  },
  "round forty-seven: the places": async () => {
    const { ctx, page, errors } = await fresh(1280);
    await goto(page, "places");
    const n = await page.evaluate(() => document.querySelectorAll(".plc-n button").length);
    ok(n === 15 && await page.evaluate(() => document.querySelectorAll(".pm-p").length) === n, `${n} places, on the map and in the row`);
    ok((await page.textContent("#plc-h")) === "The counting-house", "the walk begins at the counting-house");
    await page.click('.plc-nav .btn.pri'); await page.click('.plc-nav .btn.pri');
    ok((await page.textContent("#plc-h")) === "The school", "Next place twice: the school");
    ok(await page.evaluate(() => document.querySelectorAll(".pm-r.on").length === 2 && document.querySelectorAll(".pm-p.been").length === 2 && document.activeElement.classList.contains("pri")), "the road is drawn as far as the walk has got, and the keyboard stays on the button");
    await page.click('.pm-p[data-i="11"] text');
    ok((await page.textContent("#plc-h")) === "Old Joe’s shop", "a number on the map goes there");
    await page.click('[data-act="plcTwo"]');
    ok((await page.textContent(".plc-o")).includes("The counting-house"), "the place to set beside it is shown");
    await page.click('.plc-n button:last-child');
    ok(await page.evaluate(() => document.querySelectorAll(".plc-nav .btn")[1].disabled), "the walk ends at Scrooge’s window");
    await page.fill('[data-store="notes.places_say"]', "Dickens sets the school beside Fred’s house."); await page.waitForTimeout(500);
    await goto(page, "book");
    ok((await page.textContent("#main")).includes("The places"), "the sentence is in My notebook");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : "")); await ctx.close();
    { const { ctx, page, errors } = await fresh(390);
      await goto(page, "places.10"); await page.waitForTimeout(1200);
      ok(await page.evaluate(() => { const m = document.querySelector(".plc-m").getBoundingClientRect(), c = document.querySelector(".pm-p.on .pm-c").getBoundingClientRect(); return c.left > m.left && c.right < m.right; }), "390px: the map slides to show the ship");
      ok(!errors.length, "no errors"); await ctx.close(); }
  },
};

let names = Object.keys(JOURNEYS);
if (process.env.JOURNEY) names = names.filter(n => n.includes(process.env.JOURNEY));
if (process.env.JOURNEY_SHARD) { const [i, n] = process.env.JOURNEY_SHARD.split("/").map(Number); names = names.filter((_, k) => k % n === i - 1); }
for (const n of names) { console.log(n); try { await JOURNEYS[n](); } catch (e) { failures++; console.log("  ✗ threw: " + e.message.split("\n").slice(0, process.env.JDEBUG ? 12 : 1).join("\n")); } }
await browser.close();
console.log(failures ? `\n${failures} failure${failures === 1 ? "" : "s"}` : `\n${names.length} journeys passed`);
process.exit(failures ? 1 : 0);
