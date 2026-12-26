// Starting a project: from the home page to the rule files.
import {test} from "node:test";
import assert from "node:assert/strict";
import {hash, open, page, title, visiblePage} from "./open-page.mjs";

const chosen = area => page.locator(`${area} [aria-pressed=true]`).allInnerTexts();
const cards = () => page.locator(".path-choice .path-card").evaluateAll(all => all.map(c => c.id));
const files = () => page.locator(".path-file:not(.path-brief) summary").allInnerTexts();
const bar = id => page.locator(`#level-${id} .level-bar`).getAttribute("aria-label");
const focus = () => page.evaluate(() => document.activeElement.id);
const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("project-path")));

test("the home page leads to a new project that asks where it runs, not what it is", async () => {
  await open("#home");
  await page.click(".start-project");
  assert.equal(await hash(), "#start");
  assert.equal(await visiblePage(), "page-start");
  assert.deepEqual(await page.locator(".path-platforms strong").allInnerTexts(), ["网页", "电脑软件", "手机应用"]);
  assert.equal(await page.locator("#page-start :is(input[type=text],textarea)").count(), 0);
});

test("the suggestion follows what matters, and a third strength has to wait", async () => {
  await open("#start");
  assert.equal((await cards())[0], "path-full-stack");
  await page.click("#want-security");
  await page.click("#want-cost");
  assert.deepEqual(await chosen(".path-wants"), ["1 安全", "2 运行费用"]);
  assert.equal((await cards())[0], "path-baas");
  assert.ok((await page.locator("#path-baas").innerText()).includes("安全：4 格"));
  await page.click("#want-speed", {force: true});
  assert.equal((await chosen(".path-wants")).length, 2);
  await page.click("#want-security");
  assert.deepEqual(await chosen(".path-wants"), ["1 运行费用"]);
  assert.equal(await focus(), "want-security");
});

test("a path the reader chose stays when the suggestion changes", async () => {
  await open("#start");
  await page.click("#path-separate");
  await page.click("#want-cost");
  assert.equal((await cards())[0], "path-baas");
  assert.equal(await page.locator("#path-separate").getAttribute("aria-pressed"), "true");
});

test("a choice moves the levels, and an open level shows the sum", async () => {
  await open("#start");
  assert.ok((await bar("security")).startsWith("5 "));
  await page.click("#level-security");
  await page.click("#login-own");
  assert.equal(await focus(), "login-own");
  assert.ok((await bar("security")).startsWith("3 "));
  const sum = await page.locator(".level-sum").innerText();
  assert.ok(sum.includes("−1") && sum.includes("自己写登录") && sum.includes("+1") && sum.includes("应用平台"));
  await page.click("#level-cost");
  assert.equal(await page.locator(".level.open").count(), 1);
  assert.equal(await page.locator("#level-cost").getAttribute("aria-expanded"), "true");
  await page.click("#level-cost");
  assert.equal(await page.locator(".level.open").count(), 0);
});

for (const [width, height] of [[1280, 900], [1280, 600]]) {
  test(`an open level never makes the panel taller than a window of ${height} pixels`, async () => {
    await open("#start", {width, height});
    await page.locator(".path-side").evaluate(side => side.scrollIntoView());
    for (const level of await page.locator(".level > button").evaluateAll(all => all.map(b => b.id))) {
      await page.focus("#" + level);
      await page.keyboard.press("Enter");
      const seen = await page.evaluate(() => {
        const list = document.querySelector(".path-levels > ul"), row = list.querySelector(".open"), panel = document.querySelector(".path-levels");
        return {fits: panel.offsetHeight <= innerHeight, start: row.offsetTop >= list.scrollTop - 1, end: row.offsetTop + Math.min(row.offsetHeight, list.clientHeight) <= list.scrollTop + list.clientHeight + 1};
      });
      assert.deepEqual(seen, {fits: true, start: true, end: true}, level);
    }
  });
}

test("every path on every platform can be chosen and ends in files", async () => {
  await open("#start");
  const seen = new Set();
  for (const platform of ["web", "desktop", "mobile"]) {
    await page.click("#platform-" + platform);
    for (const id of await cards()) {
      await page.click("#" + id);
      assert.equal(await page.locator("#" + id).getAttribute("aria-pressed"), "true");
      assert.ok((await files()).includes(".github/workflows/check.yml"), id);
      for (const option of await page.locator(".path-part .path-chip").evaluateAll(all => all.map(c => c.id))) {
        await page.click("#" + option);
        assert.equal(await page.locator("#" + option).getAttribute("aria-pressed"), "true", `${id} ${option}`);
      }
      seen.add(id);
    }
  }
  assert.equal(seen.size, 9);
});

test("a rule can be left out or added, and its file follows", async () => {
  await open("#start");
  assert.deepEqual(await files(), ["tsconfig.json", ".github/workflows/check.yml"]);
  await page.uncheck("#rule-types");
  await page.check("#rule-circle");
  assert.equal(await focus(), "rule-circle");
  assert.deepEqual(await files(), [".dependency-cruiser.cjs", ".github/workflows/check.yml"]);
  assert.ok((await page.locator(".path-line").innerText()).includes("dependency-cruiser"));
  await page.click("#language-javascript");
  assert.equal(await page.locator("#rule-types").count(), 0);
});

test("choices survive a reload and a change of language, and can be cleared", async () => {
  await open("#start");
  await page.reload();   // from here on without the test's own script, see open-page.mjs
  await page.click("#platform-mobile");
  await page.click("#want-build");
  await page.click("#path-flutter");
  await page.click("#offline-copy");
  await page.reload();
  assert.deepEqual(await chosen(".path-choice"), await page.locator("#path-flutter").allInnerTexts());
  assert.equal(await page.locator("#offline-copy").getAttribute("aria-pressed"), "true");
  await page.click("#localeEn");
  assert.deepEqual(await chosen(".path-wants"), ["1 Development speed"]);
  await page.click(".path-files > .clear-btn");
  assert.equal(await focus(), "platform-web");
  assert.deepEqual(await chosen(".path-wants"), []);
  assert.equal((await saved()).path, null);
});

test("damaged saved choices do not break the page", async () => {
  await open("#start");
  for (const value of ["{", "null", "[]", '{"wants":["x","cost","cost","build","ux"],"platform":"mobile","path":"baas","picks":{"backend":7},"on":3}', '{"wants":5,"picks":null,"platform":"gone"}']) {
    await page.evaluate(v => localStorage.setItem("project-path", v), value);
    await page.reload();
    assert.equal((await cards()).length, 3, value);
    assert.ok((await chosen(".path-wants")).length <= 2, value);
  }
});

test("copying puts the whole file on the clipboard, or selects it when the browser refuses", async () => {
  await open("#start");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  const file = page.locator(".path-file", {hasText: "check.yml"});
  await file.locator("summary").click();
  await file.locator(".entry-btn").click();
  await file.locator(".path-said", {hasText: "复制好了。"}).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await file.locator("pre").textContent());
  await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error("no")); });
  await file.locator(".entry-btn").click();
  await file.locator(".path-said", {hasText: "Ctrl+C"}).waitFor();
  assert.ok((await page.evaluate(() => getSelection().toString())).startsWith("name: check"));
});

test("an open file stays open when another choice is made", async () => {
  await open("#start");
  await page.locator(".path-file summary", {hasText: "check.yml"}).click();
  await page.click("#want-security");
  const file = page.locator(".path-file", {hasText: "check.yml"});
  assert.equal(await file.getAttribute("open"), "");
  assert.ok((await file.locator("pre").innerText()).includes("gitleaks"));
});

test("a card opened from a choice returns to the project", async () => {
  await open("#start");
  await page.click("#card-login");
  assert.equal(await title(), "身份认证");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => location.hash === "#start");
  assert.equal(await focus(), "card-login");
});
