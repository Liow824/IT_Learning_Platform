// Reviewing an app: choosing a folder, repairing what is loose, and taking the rules along.
import {test} from "node:test";
import assert from "node:assert/strict";
import {mkdirSync, mkdtempSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname, join} from "node:path";
import {address, hash, open, page, visiblePage} from "./open-page.mjs";

const state = id => page.locator(`[data-check=${id}]`).getAttribute("class").then(c => c.split(" ").pop());
const saved = () => page.evaluate(() => localStorage.getItem("project-review"));
const focus = () => page.evaluate(() => document.activeElement.id);
const guard = () => page.locator(".review-guard").textContent();
function folder(files) {
  const root = join(mkdtempSync(join(tmpdir(), "review-")), "shop");
  for (const [path, text] of Object.entries(files)) { mkdirSync(dirname(join(root, path)), {recursive: true}); writeFileSync(join(root, path), text); }
  return root;
}
const choose = async root => { await page.locator("#page-review input[type=file]").setInputFiles(root); await page.waitForSelector(".review-findings"); };
const loose = {
  "package.json": JSON.stringify({dependencies: {vue: "3"}, devDependencies: {typescript: "~5.9.0"}}), ".env": "KEY=secret123", ".gitignore": "node_modules\n",
  "tsconfig.json": "{}", "src/components/A.ts": "const key = 'secret123'", "src/db/b.ts": ""
};

test("the home page leads to the review, which says first that nothing leaves the computer", async () => {
  await open("#home");
  await page.locator(".home-tab").nth(1).click();
  await page.locator(".home-square").first().click();
  assert.equal(await hash(), "#review");
  assert.equal(await visiblePage(), "page-review");
  assert.ok((await page.locator(".review-choose").innerText()).includes("什么都不会离开你的电脑"));
});

test("a real folder is read, .env and code stay closed, and nothing is sent", async () => {
  await open("#review");
  const sent = [];
  page.on("request", r => sent.push(r.url()));
  await page.evaluate(() => {
    window.opened = [];
    const text = Blob.prototype.text;
    Blob.prototype.text = function () { window.opened.push(this.webkitRelativePath); return text.call(this); };
  });
  await choose(folder(loose));
  assert.deepEqual([...new Set(await page.evaluate(() => window.opened))].sort(), ["shop/.gitignore", "shop/package.json", "shop/tsconfig.json"]);
  assert.deepEqual(sent, []);
  assert.doesNotMatch(await saved(), /secret123/);
  assert.equal(await page.locator("#review-title").innerText(), "shop");
  assert.ok((await page.locator(".review-keeps").innerText()).includes("Vue"));
  for (const id of ["secrets", "lock", "tests", "ci", "types"]) assert.equal(await state(id), "loose", id);
  for (const id of ["history", "shape"]) assert.equal(await state(id), "unknown", id);
});

test("a repair adds its rule, can be undone, and is still there after a reload", async () => {
  await open("#review");
  await choose(folder(loose));
  assert.equal(await page.locator(".review-guard .path-file").count(), 0);
  await page.click("#done-secrets");
  assert.equal(await state("secrets"), "fixed");
  assert.equal(await focus(), "done-secrets");
  assert.ok((await guard()).includes("gitleaks"));
  await page.click("#accept-tests");
  assert.equal(await state("tests"), "accepted");
  await page.reload();
  assert.equal(await state("secrets"), "fixed");
  assert.equal(await state("tests"), "accepted");
  await page.click("#done-secrets");
  assert.equal(await state("secrets"), "loose");
  assert.ok(!(await guard()).includes("gitleaks"));
});

test("reading the folder again believes the files, not the button", async () => {
  await open("#review");
  await choose(folder(loose));
  await page.click("#done-secrets");
  await page.click("#done-types");
  await page.click("#none-history");
  await choose(folder({...loose, ".gitignore": ".env\n"}));
  assert.equal(await state("secrets"), "fine");
  assert.equal(await state("types"), "loose");
  assert.equal(await state("history"), "fine");
  assert.ok((await page.locator(".review-status").innerText()).includes("重新读好了"));
});

test("the result of a command is read, and anything else is refused and not kept", async () => {
  await open("#review");
  await choose(folder(loose));
  await page.fill("#paste-history", "KEY=secret123");
  await page.click("#read-history");
  assert.equal(await state("history"), "unknown");
  assert.ok((await page.locator("[data-check=history] .review-trouble").innerText()).length > 10);
  assert.equal(await page.inputValue("#paste-history"), "");
  await page.fill("#paste-history", ".env\n");
  await page.click("#read-history");
  assert.equal(await state("history"), "loose");
  assert.doesNotMatch(await saved(), /secret123/);
  assert.equal(await page.inputValue("#side-from"), "src/components");
  await page.selectOption("#side-from", "src");
  await page.fill("#paste-shape", "✔ no dependency violations found (12 modules, 9 dependencies cruised)");
  await page.click("#read-shape");
  assert.equal(await state("shape"), "fine");
  assert.ok((await page.locator("[data-check=shape] .path-file pre").first().textContent()).includes("^src/"));
  assert.ok((await guard()).includes("npx depcruise src"));
  await page.click("#again-shape");
  assert.equal(await state("shape"), "unknown");
});

test("the example goes from loose to back on track, and is not saved", async () => {
  await open("#review");
  await page.click("#review-example");
  assert.ok((await page.locator(".review-findings h2").innerText()).includes("4"));
  await page.click("#level-security");
  assert.ok((await page.locator(".level-sum").innerText()).includes("−1"));
  await page.click("#sample-history");
  await page.click("#sample-shape");
  for (const id of ["secrets", "history", "tests", "ci", "types", "shape"]) await page.click("#done-" + id);
  assert.equal(await page.locator(".review-findings h2").innerText(), "回到正轨了");
  assert.ok((await guard()).includes("--ignore-known"));
  assert.doesNotMatch(await saved() ?? "", /美发店/);
  await page.click("#review-leave");
  assert.equal(await focus(), "review-pick");
});

test("without a folder everything can be answered by hand", async () => {
  await open("#review", {width: 390});
  await page.click("#open-hand");
  await page.click("#hand-other");
  await page.click("#there-secrets");
  assert.equal(await state("secrets"), "fine");
  await page.click("#missing-tests");
  assert.equal(await state("tests"), "loose");
  assert.ok((await guard()).includes("gitleaks"));
});

test("a folder with two apps lets the reader choose which one", async () => {
  await open("#review");
  await choose(folder({"web/package.json": loose["package.json"], "web/yarn.lock": "", "phone/pubspec.yaml": "dependencies:\n  flutter:\n    sdk: flutter\n"}));
  assert.deepEqual(await page.locator("#review-app option").allInnerTexts(), ["phone", "web"]);
  await page.selectOption("#review-app", {label: "web"});
  assert.equal(await state("lock"), "fine");
  await page.click("#done-tests");
  await page.selectOption("#review-app", {label: "phone"});
  assert.equal(await state("tests"), "loose");
});

test("English and narrow: every state fits, and no Chinese is left", async () => {
  for (const width of [320, 1280]) {
    await open("#review", {width, locale: "en"});
    await page.click("#review-example");
    await page.click("#sample-history");
    for (const id of await page.locator("#page-review details:not([open]) > summary").evaluateAll(all => all.map(s => s.id))) await page.locator(`[id="${id}"]`).click();
    await page.click("#done-secrets");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width));
    assert.doesNotMatch(await page.locator("#page-review").innerText(), /[\u4e00-\u9fff]/);
    if (width === 320) await page.context().close();
  }
});
