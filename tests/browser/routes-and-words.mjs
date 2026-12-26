// Walking a route, and looking up a word.
import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "../load-map.mjs";
import {address, card, hash, open, page, title} from "./open-page.mjs";

const {mapTours} = loadMap();

// ---- Routes ----

test("a route can be walked from the first to the last step", async () => {
  await open("#tours");
  assert.equal(await page.locator(".tour-item").count(), mapTours.length);
  await page.locator(".tour-item").first().click();
  assert.equal(await hash(), "#tour-login-1");
  const steps = mapTours[0].steps;
  for (let i = 0; i < steps.length; i++) {
    assert.ok((await page.locator(".tour-step").innerText()).includes(steps[i][1].zh), `step ${i + 1}`);
    if (i < steps.length - 1) await page.click(".tour-step >> text=下一步");
  }
  assert.equal(await hash(), `#tour-login-${steps.length}`);
  assert.equal(await page.locator(".tour-step >> text=下一步").count(), 0);
  await page.goBack();
  assert.equal(await hash(), "#tours");
});

test("arrow keys walk a route", async () => {
  await open("#tour-login-3");
  await page.keyboard.press("ArrowRight");
  assert.equal(await hash(), "#tour-login-4");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  assert.equal(await hash(), "#tour-login-2");
});

test("a card opened from a route returns to the same step", async () => {
  await open("#tour-login-9");
  await page.click(".tour-step .open-card");
  assert.equal(await title(), "身份认证");
  await page.keyboard.press("ArrowRight");
  assert.equal(await title(), "身份认证");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => location.hash === "#tour-login-9");
});

test("the route is drawn from left to right, one line per step", async () => {
  for (const locale of ["zh-CN", "en"]) {
    await open("#tour-login-9", {locale});
    for (const tour of mapTours) {
      await page.goto(`${address}#tour-${tour.id}-3`);
      const drawn = await page.locator(".journey [data-step]").evaluateAll(list => list
        .map(b => ({n: Number(b.dataset.step), id: b.dataset.concept, x: b.querySelector(".step-number").getBoundingClientRect().x}))
        .sort((a, b) => a.n - b.n));
      assert.deepEqual(drawn.map(d => d.id), tour.steps.map(([id]) => id));
      drawn.slice(1).forEach((d, i) => assert.ok(d.x > drawn[i].x + 20, `${tour.id} step ${d.n} is not to the right of step ${i + 1}`));
      assert.equal(await page.locator(".journey .link").count(), tour.steps.length - 1);
      assert.equal(await page.locator(".journey .current").getAttribute("data-step"), "3");
    }
    if (locale === "zh-CN") await page.context().close();
  }
});

test("a step can be chosen in the drawing", async () => {
  await open("#tour-login-1");
  await page.click('.journey [data-concept="authentication"]');
  assert.equal(await hash(), "#tour-login-9");
});

// ---- Looking up a word ----

test("a word from the AI leads to the card that explains it", async () => {
  await open("#home");
  await page.fill(".lookup input", "JWT");
  await page.keyboard.press("Enter");
  assert.equal(await hash(), "#terms");
  const first = page.locator(".term").first();
  assert.ok((await first.innerText()).includes("签名令牌（JWT）"));
  await first.click();
  assert.equal(await title(), "身份认证");
  assert.ok((await card().locator(".option.marked").innerText()).includes("签名令牌（JWT）"));
});

test("a language or tool found by its name opens its own explanation", async () => {
  await open("#terms");
  await page.fill("#termSearch", "Python");
  await page.locator(".term").first().click();
  assert.equal(await title(), "Python");
  await page.keyboard.press("Escape");
  assert.equal(await hash(), "#terms");
  assert.equal(await page.inputValue("#termSearch"), "Python");
});

test("a word that is not on the map gets a next step", async () => {
  await open("#terms");
  await page.fill("#termSearch", "<b>zzz</b>");
  assert.equal(await page.locator(".term").count(), 0);
  assert.ok((await page.locator("#page-terms").innerText()).includes("<b>zzz</b>"));
});

test("words can be narrowed to one region", async () => {
  await open("#terms");
  const all = await page.locator(".term").count();
  await page.selectOption("#termRegion", "database");
  const some = await page.locator(".term").count();
  assert.ok(some > 9 && some < all, `${some} of ${all}`);
});
