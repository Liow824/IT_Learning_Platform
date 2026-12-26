// The guided demo: it walks through the real pages, keeps the page behind it out of reach, and leaves the reader's answers alone.
import {test} from "node:test";
import assert from "node:assert/strict";
import {hash, open, page, visiblePage} from "./open-page.mjs";

const next = () => page.click(".demo-actions .main-btn");
const saved = () => page.evaluate(() => localStorage.getItem("project-starter"));
const running = () => page.locator(".demo[open]").count();

for (const [locale, width, height] of [["zh-CN", 1280, 800], ["en", 1280, 720], ["en", 768, 1024], ["zh-CN", 390, 844], ["en", 320, 640]]) {
  test(`every step shows what it talks about, ${locale} at ${width} pixels`, async () => {
    await open("#home", {locale, width, height});
    await page.click(".demo-btn");
    const steps = await page.evaluate(() => mapDemo.steps.map(s => ({page: s.page, show: s.show ?? []})));
    for (const [i, step] of steps.entries()) {
      const where = `step ${i + 1}`;
      assert.equal(await visiblePage(), "page-" + step.page, where);
      const seen = await page.evaluate(show => {
        const rect = node => { const {left, right, top, bottom} = node.getBoundingClientRect(); return {left, right, top, bottom}; };
        const box = document.querySelector(".demo-box");
        return {box: rect(box), button: rect(box.querySelector(".main-btn")), light: rect(document.querySelector(".demo-light")),
          parts: show.map(s => document.querySelector(s)).map(node => node && rect(node)), size: [innerWidth, innerHeight]};
      }, step.show);
      const {box, light, parts, size} = seen;
      assert.ok(box.left >= 0 && box.top >= 0 && box.right <= size[0] && box.bottom <= size[1], `${where}: the box leaves the window`);
      assert.ok(seen.button.bottom <= box.bottom && seen.button.top >= box.top, `${where}: the button is out of sight`);
      if (locale === "en") assert.doesNotMatch(await page.locator(".demo-box").innerText(), /[\u4e00-\u9fff]/, where);
      if (parts.length) {
        assert.ok(parts.every(Boolean), `${where}: a part is missing`);
        assert.ok(light.top >= 0 && light.bottom <= size[1] && light.bottom - light.top > 40, `${where}: the light is off the screen`);
        assert.ok(parts[0].top >= light.top && parts[0].top < light.bottom, `${where}: the light misses the part`);
        const apart = box.left >= light.right || box.right <= light.left || box.top >= light.bottom || box.bottom <= light.top;
        assert.ok(apart, `${where}: the box covers the part`);
      }
      if (i < steps.length - 1) await next();
    }
  });
}

test("the page behind the demo cannot be used", async () => {
  await open("#home");
  await page.click(".demo-btn");
  await next();
  const start = await page.locator(".start-project").boundingBox();
  await page.mouse.click(start.x + 20, start.y + 10);
  await page.mouse.click(5, 5);
  assert.equal(await hash(), "#home");
  await next();
  const idea = await page.locator("#starter-idea").boundingBox();
  await page.mouse.click(idea.x + 20, idea.y + 10);
  await page.keyboard.type("x");
  assert.equal(await page.inputValue("#starter-idea"), "一家卖手工杯子的小网店");
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    assert.ok(await page.evaluate(() => document.activeElement === document.body || Boolean(document.activeElement.closest(".demo"))));
  }
  const before = await page.evaluate(() => scrollY);
  await page.mouse.move(600, 400);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => scrollY), before);
  assert.equal(await running(), 1);
});

test("the example reaches the prompt, and the reader's own answers come back", async () => {
  await open("#start");
  await page.fill("#starter-idea", "我的项目");
  await page.click('.starter-choice[data-choice="database-type"] summary');
  const before = await saved();
  await page.goto(page.url().split("#")[0] + "#home");
  await page.click(".demo-btn");
  for (let i = 0; i < 8; i++) await next();
  const text = await page.locator(".starter-preview pre").innerText();
  for (const part of ["手工杯子", "几百位顾客", "购物车", "优惠券", "对象存储", "付款服务"]) assert.ok(text.includes(part), part);
  assert.equal(await saved(), before);
  for (let i = 0; i < 3; i++) await next();
  await next();
  assert.equal(await running(), 0);
  assert.equal(await hash(), "#start");
  assert.equal(await page.inputValue("#starter-idea"), "我的项目");
  assert.ok(!(await page.locator(".starter-preview pre").innerText()).includes("杯子"));
  assert.equal(await saved(), before);
  await page.fill("#starter-users", "我");
  assert.ok((await saved()).includes("我的项目"));
});

test("it can be left at any step, with Escape, the button or the browser's Back", async () => {
  await open("#terms");
  await page.goto(page.url().split("#")[0] + "#home");
  const leave = [() => page.keyboard.press("Escape"), () => page.click(".demo-actions .clear-btn")];
  for (const way of leave) {
    await page.click(".demo-btn");
    for (let i = 0; i < 4; i++) await next();
    await way();
    assert.equal(await running(), 0);
    assert.equal(await hash(), "#home");
    assert.equal(await page.evaluate(() => document.activeElement.className), "home-square demo-btn");
    await page.click('.lookup button');
    assert.equal(await hash(), "#terms");
    await page.goBack();
  }
  await page.click(".demo-btn");
  for (let i = 0; i < 4; i++) await next();
  await page.goBack();
  await page.waitForFunction(() => !document.querySelector(".demo"));
  assert.equal(await visiblePage(), "page-terms");
});

test("it also works where the address cannot be replaced", async () => {
  await open("#home");
  await page.evaluate(() => { history.replaceState = () => { throw new Error("no"); }; });
  await page.click(".demo-btn");
  for (let i = 0; i < 11; i++) { await next(); await page.waitForTimeout(30); }
  assert.equal(await running(), 1);
  await next();
  await page.waitForFunction(() => location.hash === "#start");
  assert.equal(await page.inputValue("#starter-idea"), "");
});

test("the arrow keys move through the steps", async () => {
  await open("#home");
  await page.click(".demo-btn");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowLeft");
  assert.ok((await page.locator(".demo-count").innerText()).startsWith("第 2 步"));
});
