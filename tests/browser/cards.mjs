// The card of one concept.
import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "../load-map.mjs";
import {address, card, hash, open, page, title, visiblePage} from "./open-page.mjs";

const {mapConcepts, mapLinks} = loadMap();
const chip = id => page.locator(`#page-map .board [data-concept="${id}"]`);

test("a concept opens its card and closing returns to the same place", async () => {
  await open("#map");
  const target = chip("authentication");
  await target.scrollIntoViewIfNeeded();
  const scroll = await page.evaluate(() => scrollY);
  await target.click();
  assert.equal(await hash(), "#concept-authentication");
  assert.equal(await title(), "身份认证");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => location.hash === "#map");
  assert.equal(await card().count(), 0);
  assert.equal(await page.evaluate(() => scrollY), scroll);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.concept), "authentication");
});

test("a card can be opened by its address", async () => {
  await open("#concept-authentication");
  assert.equal(await visiblePage(), "page-map");
  assert.equal(await title(), "身份认证");
  await page.click("#dialogContent .close-btn");
  await page.waitForFunction(() => location.hash === "#map");
});

test("a decision card compares every option and says how to work with AI", async () => {
  await open("#concept-authentication");
  const auth = mapConcepts.find(c => c.id === "authentication");
  const text = await card().innerText();
  for (const o of auth.options) for (const key of ["what", "pick", "avoid", "cost"]) assert.ok(text.includes(o[key].zh), o[key].zh);
  const d = auth.detail;
  for (const part of [d.what, d.problem, d.start, d.shop, d.ai.tell, d.ai.ask, d.ai.check]) assert.ok(text.includes(part.zh), part.zh);
  assert.ok(text.includes("后端") && text.includes(d.checked));
  assert.equal(await card().locator("a[href^='https://']").count(), d.sources.length);
});

test("tools already named by the option are not listed again as examples", async () => {
  await open("#concept-fullstack-framework", {locale: "en"});
  const text = await card().locator(".option", {hasText: "Ruby on Rails or Laravel"}).innerText();
  assert.equal(text.match(/Laravel/g).length, 1);
});

test("a mechanism card says when it matters and what it costs", async () => {
  await open("#concept-http-requests");
  const d = mapConcepts.find(c => c.id === "http-requests").detail;
  const text = await card().innerText();
  for (const part of [d.use, d.avoid, d.cost, d.start]) assert.ok(text.includes(part.zh), part.zh);
});

test("every card opens in both languages", async () => {
  await open("#map");
  for (const locale of ["zh-CN", "en"]) {
    await page.evaluate(l => setLocale(l), locale);
    for (const c of mapConcepts) {
      await page.evaluate(id => { location.hash = `#concept-${id}`; }, c.id);
      await page.waitForFunction(name => document.getElementById("detailTitle")?.textContent === name, c.name[locale === "en" ? "en" : "zh"]);
      const text = await card().innerText();
      assert.doesNotMatch(text, /undefined|null|\[object/, `${c.id} ${locale}`);
    }
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => location.hash === "#map");
  }
});

test("a card lists every connection with its reason and leads to the other card", async () => {
  await open("#map");
  await chip("authentication").click();
  const links = mapLinks.filter(([from, , to]) => from === "authentication" || to === "authentication");
  assert.equal(await card().locator("[data-concept]").count(), links.length);
  const text = await card().innerText();
  links.forEach(([, , , why]) => assert.ok(text.includes(why.zh), why.zh));

  await card().locator('[data-concept="authorization"]').click();
  assert.equal(await title(), "权限控制");
  await page.goBack();
  assert.equal(await title(), "身份认证");
  await page.goBack();
  assert.equal(await hash(), "#map");
  assert.equal(await card().count(), 0);
});

test("closing after following a connection returns to the page underneath", async () => {
  await open("#region-backend");
  await page.locator('#page-map [data-concept="authentication"]').first().click();
  await card().locator('[data-concept="authorization"]').click();
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => location.hash === "#region-backend");
  assert.equal(await card().count(), 0);
  assert.ok(await page.locator(".region-page").isVisible());
});

test("a concept clicked right after closing a card opens", async () => {
  const middle = async place => { const b = await place.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  await open("#learn");
  await page.evaluate(() => { location.hash = "#map"; });
  const first = await middle(chip("choose-language")), second = await middle(chip("type-system"));
  for (let i = 0; i < 5; i++) {
    await page.mouse.click(...first);
    await page.mouse.click(...await middle(card().locator(".close-btn")));
    await page.mouse.click(...second);
    await page.waitForTimeout(250);   // time for a late step back to undo the click
    assert.equal(await hash(), "#concept-type-system");
    assert.equal(await title(), "类型系统");
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => location.hash === "#map");
    assert.equal(await card().count(), 0);
  }
  await page.goBack();
  assert.equal(await visiblePage(), "page-learn");
});

test("clicks that reach a slow page all at once end at the last one", async () => {
  await open("#map");
  await page.evaluate(() => {
    document.querySelector('.board [data-concept="choose-language"]').click();
    document.querySelector("#detailDialog .close-btn").click();
    document.querySelector('.board [data-concept="type-system"]').click();
  });
  await page.waitForTimeout(250);
  assert.equal(await hash(), "#concept-type-system");
  assert.equal(await title(), "类型系统");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => location.hash === "#map");
  assert.equal(await card().count(), 0);
});

test("a click still works where the browser refuses to step back", async () => {
  await open("#map");
  await chip("choose-language").click();
  await page.evaluate(() => { history.go = () => {}; });
  await page.keyboard.press("Escape");
  await chip("type-system").click();
  await page.waitForFunction(() => location.hash === "#concept-type-system");
  assert.equal(await title(), "类型系统");
});

test("the breadcrumb of a card leads to its region", async () => {
  await open("#concept-authentication");
  await card().locator(".card-region").click();
  assert.equal(await hash(), "#region-backend");
  assert.equal(await card().count(), 0);
});
