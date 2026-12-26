// The home page, and the menu at the side of every page.
import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "../load-map.mjs";
import {address, card, hash, open, page, title, visiblePage} from "./open-page.mjs";

const {mapHome, mapConcepts} = loadMap();
const squares = () => page.locator(".home-square").allInnerTexts();
const tab = id => page.locator(".home-tab").nth(mapHome.findIndex(s => s.id === id));
const chosen = () => page.locator(".home-tab[aria-pressed=true]").innerText();
const fix = mapHome.find(s => s.id === "fix");

test("a first visit shows the home page with six squares, and no map", async () => {
  await open();
  assert.equal(await visiblePage(), "page-home");
  assert.equal(await page.locator(".home-square").count(), 6);
  assert.equal(await page.locator(".board").count(), 0);
});

for (const [locale, key] of [["zh-CN", "zh"], ["en", "en"]]) {
  test(`each tab shows its own six squares, and more when asked (${locale})`, async () => {
    await open("#home", {locale});
    for (const s of mapHome) {
      await tab(s.id).click();
      const six = s.squares.map(([name]) => name[key]);
      assert.equal(await page.locator(".home-title").innerText(), s.title[key]);
      assert.deepEqual(await squares(), six);
      await page.click(".home-more");
      assert.deepEqual(await squares(), [...six, ...s.more.map(id => { const {name} = mapConcepts.find(c => c.id === id); return name[key] ?? name; })]);
      await page.click(".home-more");
      assert.deepEqual(await squares(), six);
    }
  });
}

test("every square opens what it promises", async () => {
  await open("#home");
  for (const s of mapHome) {
    for (const [i, [name, to]] of s.squares.entries()) {
      await page.goto("about:blank");
      await page.goto(address + "#home");
      await tab(s.id).click();
      await page.locator(".home-square").nth(i).click();
      if (to === "demo") assert.equal(await page.locator(".demo[open]").count(), 1);
      else assert.equal(await hash(), to, name.zh);
    }
  }
});

test("closing a card returns to the same tab and square", async () => {
  await open("#home");
  await tab("fix").click();
  await page.click(".home-square >> text=出错了，找不到原因");
  assert.equal(await title(), "调试");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => location.hash === "#home");
  assert.equal(await card().count(), 0);
  assert.equal(await chosen(), fix.name.zh);
  assert.equal(await page.evaluate(() => document.activeElement.textContent), "出错了，找不到原因");
});

test("the tab stays after switching the language and after Back", async () => {
  await open("#home");
  await tab("fix").click();
  await page.click("#localeEn");
  assert.equal(await chosen(), fix.name.en);
  await page.click(".home-square >> text=Release a change");
  await page.goBack();
  assert.equal(await visiblePage(), "page-home");
  assert.equal(await chosen(), fix.name.en);
});

test("a link to a concept still has the map behind it", async () => {
  await open("#concept-authentication");
  assert.equal(await title(), "身份认证");
  assert.equal(await visiblePage(), "page-map");
});

// ---- The menu at the side ----

test("the side menu opens every page and marks the current one", async () => {
  await open("#home");
  const ids = ["home", "start", "review", "tours", "terms", "language", "components", "learn", "map"];
  assert.equal(await page.locator(".side-item").count(), ids.length);
  for (const [i, id] of ids.entries()) {
    await page.locator(".side-item").nth(i).click();
    assert.equal(await hash(), "#" + id);
    assert.equal(await visiblePage(), "page-" + id);
    assert.deepEqual(await page.locator(".side-item").evaluateAll(list => list.flatMap((b, n) => b.getAttribute("aria-current") === "page" ? [n] : [])), [i]);
  }
});

test("a narrow screen has the menu under the title instead", async () => {
  for (const [width, side] of [[1280, true], [390, false]]) {
    await open("#terms", {width});
    assert.equal(await page.locator(".side-menu").isVisible(), side);
    assert.equal(await page.locator("#pageSwitch").isVisible(), !side);
    if (side) await page.context().close();
  }
});

test("the language can be switched on every page", async () => {
  for (const width of [1280, 390]) {
    await open("#home", {width});
    for (const id of ["home", "start", "review", "tours", "terms", "language", "components", "learn", "map"]) {
      await page.goto(`${address}#${id}`);
      assert.ok(await page.locator("#localeEn").isVisible(), `${id} at ${width}`);
    }
    if (width === 1280) await page.context().close();
  }
});

test("the demo started from the side menu ends on the home page", async () => {
  await open("#home");
  await tab("learn").click();
  await page.locator(".side-item >> text=编程语言").click();
  await page.click(".side-demo");
  await page.click(".demo-actions .main-btn");
  assert.ok(await page.locator(".start-project").isVisible());
  await page.keyboard.press("Escape");
  assert.equal(await hash(), "#home");
  assert.equal(await visiblePage(), "page-home");
});

test("the side menu can be scrolled on a low screen", async () => {
  await open("#home", {height: 480});
  await page.click(".side-demo");
  assert.equal(await page.locator(".demo[open]").count(), 1);
});
