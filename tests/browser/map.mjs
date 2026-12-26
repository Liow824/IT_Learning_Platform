// The whole map, the region pages and the older pages.
import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "../load-map.mjs";
import {address, card, hash, open, page, title, visiblePage} from "./open-page.mjs";

const {mapRegions, mapStages, mapConcepts, mapLinks} = loadMap();
const chip = id => page.locator(`#page-map .board [data-concept="${id}"]`);

// ---- Pages and addresses ----

test("the map shows every region and concept", async () => {
  await open("#map");
  assert.equal(await visiblePage(), "page-map");
  assert.equal(await page.locator("#page-map .board [data-concept]").count(), mapConcepts.length);
  for (const r of mapRegions) assert.ok(await page.locator(`#page-map .board [data-region="${r.id}"]`).isVisible(), r.id);
});

test("an older page is gone from the screen after going back to the map", async () => {
  for (const older of ["learn", "language", "components"]) {
    await open("#" + older, {width: 390});
    assert.equal(await visiblePage(), "page-" + older);
    await page.locator("#pageSwitch").click();
    await page.click("#pageMenu >> text=全景地图");
    assert.equal(await visiblePage(), "page-map", `after ${older}`);
  }
});

test("every visit starts with the home page, whatever was read last", async () => {
  await open("#components");
  // The version before the map saved the last page under this name, so its readers still have it.
  await page.evaluate(() => localStorage.setItem("learning-platform-page", "components"));
  await page.goto("about:blank");
  await page.goto(address);
  assert.equal(await visiblePage(), "page-home");
});

test("the map says how much it holds", async () => {
  await open("#map");
  assert.equal(await page.locator("#page-map .board-note").innerText(), `一共 ${mapConcepts.length} 个概念，分成 ${mapRegions.length} 个领域。`);
});

test("a region shows each concept with its question and options, and nothing else", async () => {
  await open("#region-database");
  const c = mapConcepts.find(x => x.id === "indexing"), names = c.options.map(o => o.name.zh ?? o.name);
  const lines = (await page.locator('#page-map .concept-tile[data-concept="indexing"]').innerText()).split(/\n+/);
  assert.deepEqual(lines, ["要懂的知识", c.name.zh, c.question.zh, ...names]);
});

test("the older pages keep their addresses", async () => {
  await open("#learn");
  for (const id of ["learn", "language", "components"]) {
    await page.goto(`${address}#${id}`);
    assert.equal(await visiblePage(), `page-${id}`);
  }
});

test("an unknown address does not break the page", async () => {
  await open("#concept-nothing");
  assert.equal(await visiblePage(), "page-home");
  assert.equal(await card().count(), 0);
});

test("the title menu lists the eight pages and opens them", async () => {
  await open("", {width: 390});
  await page.click("#pageSwitch");
  assert.equal(await page.locator("#pageMenu [role=menuitemradio]").count(), 8);
  await page.click("#pageMenu >> text=名词查询");
  assert.equal(await hash(), "#terms");
  assert.equal(await visiblePage(), "page-terms");
});

test("Back returns to the page before", async () => {
  await open("#map");
  await page.click('.board [data-region="backend"] .region-name');
  assert.equal(await hash(), "#region-backend");
  await page.goBack();
  assert.equal(await hash(), "#map");
  assert.ok(await page.locator("#page-map .board").isVisible());
});

// ---- The board ----

test("pointing at a concept shows only what it is connected to", async () => {
  await open("#map");
  await chip("authentication").hover();
  const links = mapLinks.filter(([from, , to]) => from === "authentication" || to === "authentication");
  const expected = links.map(([from, , to]) => from === "authentication" ? to : from).sort();
  const marked = await page.locator(".board .related").evaluateAll(list => list.map(b => b.dataset.concept).sort());
  assert.deepEqual(marked, expected);
  assert.equal(await page.locator(".board-lines .link").count(), links.length);
  const readout = await page.locator(".readout").innerText();
  assert.ok(readout.includes("身份认证") && readout.includes("权限控制"));
  assert.ok(!readout.includes("取消选中"), "nothing was selected yet");
});

test("the keyboard shows connections too", async () => {
  await open("#map");
  await chip("caching").focus();
  assert.equal(await page.locator(".board-lines .link").count(), mapLinks.filter(([a, , b]) => a === "caching" || b === "caching").length);
});

test("pointing at a concept does not move the page", async () => {
  await open("#map");
  const box = async () => JSON.stringify(await page.locator(".board").boundingBox());
  const before = await box();
  for (const id of ["authentication", "hosting", "data-modelling", "caching"]) {
    await page.evaluate(id => document.querySelector(`.board [data-concept="${id}"]`).dispatchEvent(new PointerEvent("pointerover", {bubbles: true, pointerType: "mouse"})), id);
    assert.equal(await box(), before, id);
  }
});

test("the last opened concept stays marked until it is cleared", async () => {
  await open("#map");
  await chip("indexing").click();
  await page.keyboard.press("Escape");
  await page.mouse.move(2, 2);
  assert.ok(await page.locator(".board .current").count());
  await page.click(".readout >> text=取消选中");
  assert.equal(await page.locator(".board .current").count(), 0);
  assert.equal(await page.locator(".board-lines .link").count(), 0);
});

test("a click on an empty part of the board clears the mark", async () => {
  await open("#map");
  await chip("indexing").click();
  await page.keyboard.press("Escape");
  await page.locator('.board [data-region="deployment"]').click({position: {x: 12, y: 8}});
  assert.equal(await page.locator(".board .current").count(), 0);
});

test("on a phone every concept stays readable after a card was closed", async () => {
  await open("#map", {width: 390, height: 800});
  await chip("indexing").click();
  await page.click("#dialogContent .close-btn");
  await page.waitForFunction(() => location.hash === "#map");
  const faded = await page.locator(".board .concept-chip").evaluateAll(list => list.filter(b => Number(getComputedStyle(b).opacity) < 1).length);
  assert.equal(faded, 0);
});

// ---- Region pages ----

test("a region page shows its concepts and the way to its neighbours", async () => {
  await open("#region-backend");
  const own = mapConcepts.filter(c => c.region === "backend");
  assert.equal(await page.locator(".region-page .concept-tile").count(), own.length);
  const text = await page.locator(".region-page").innerText();
  own.forEach(c => assert.ok(text.includes(c.question.zh), c.id));
  await page.click(".region-page >> text=/下一层.*数据库/");
  assert.equal(await hash(), "#region-database");
  await page.click(".region-page >> text=回到整张地图");
  assert.equal(await hash(), "#map");
});

test("a region page explains each connection to other regions", async () => {
  await open("#region-database");
  const own = new Set(mapConcepts.filter(c => c.region === "database").map(c => c.id));
  const text = await page.locator(".region-links").innerText();
  mapLinks.filter(([a, , b]) => own.has(a) !== own.has(b)).forEach(([, , , why]) => assert.ok(text.includes(why.zh), why.zh));
});

// ---- Older pages lead to the map ----

// ---- The older pages ----

test("the language region leads to the details of every language", async () => {
  await open("#region-language");
  for (const [id, name] of [["language", "编程语言"], ["components", "语言差异"]]) {
    await page.locator("#page-map .start-btn", {has: page.locator(`strong >> text="${name}"`)}).click();
    assert.equal(await hash(), `#${id}`);
    await page.goBack();
  }
  await page.goto(`${address}#region-framework`);
  assert.equal(await page.locator("#page-map .start-btn").count(), 0, "only the language region has these pages");
});

test("the pages about languages lead back to their layer on the map", async () => {
  await open("#language");
  for (const id of ["language", "components"]) {
    await page.goto(`${address}#${id}`);
    await page.locator(".header >> text=在全景地图上看").click();
    assert.equal(await hash(), "#region-language");
  }
  assert.equal(await page.locator(".header >> text=在全景地图上看").count(), 0, "not needed on the map itself");
});

for (const locale of ["zh-CN", "en"]) {
  test(`every project stage in How to Learn leads to its places on the map (${locale})`, async () => {
    await open("#learn", {locale});
    const places = page.locator("#page-learn .stage .place");
    assert.equal(await page.locator("#page-learn .stage", {has: page.locator(".place")}).count(), mapStages.length);
    for (let i = 0; i < await places.count(); i++) {
      const name = await places.nth(i).innerText();
      await places.nth(i).click();
      if (await card().count()) {
        assert.equal(await title(), name);
        await page.keyboard.press("Escape");
        await page.waitForFunction(() => location.hash === "#learn");
      } else {
        assert.equal(await page.locator("#page-map .region-head h2").innerText(), name);
        await page.goBack();
      }
    }
  });
}

test("a tool in the language catalogue leads to its place on the map", async () => {
  await open("#language");
  await page.click(".language-btn >> text=JavaScript");
  await page.click(".tech-btn >> text=React");
  await card().locator("text=在全景地图上看").click();
  assert.equal(await title(), "前端框架");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => location.hash === "#language");
  assert.equal(await visiblePage(), "page-language");
});

test("How to Learn starts with the map", async () => {
  await open("#learn");
  await page.locator(".start-btn").first().click();
  assert.equal(await hash(), "#map");
});
