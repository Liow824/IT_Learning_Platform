// Starting a project: from the map to a copied prompt.
import {test} from "node:test";
import assert from "node:assert/strict";
import {hash, open, page, title, visiblePage} from "./open-page.mjs";

const prompt = () => page.locator(".starter-preview pre").innerText();
const choice = id => page.locator(`.starter-choice[data-choice="${id}"]`);

test("the map leads to a new project, and the prompt follows every answer", async () => {
  await open("#map");
  await page.click(".start-project");
  assert.equal(await hash(), "#start");
  assert.equal(await visiblePage(), "page-start");
  await page.fill("#starter-idea", "一家卖杯子的网店");
  assert.ok((await prompt()).includes("一家卖杯子的网店"));
  assert.equal(await choice("file-storage").count(), 0);
  await page.check('.starter-check input[value="upload"]');
  assert.ok(await choice("file-storage").isVisible());
  assert.ok((await prompt()).includes("对象存储"));
});

test("a choice shows its options, stays open, and changes what depends on it", async () => {
  await open("#start");
  await choice("fullstack-framework").locator("summary").click();
  await choice("fullstack-framework").locator('input[value="Nuxt"]').check();
  assert.equal(await choice("fullstack-framework").getAttribute("open"), "");
  assert.ok((await page.locator(".settled").innerText()).includes("Vue"));
  const text = await prompt();
  assert.ok(text.includes("Nuxt") && text.includes("Vue") && !text.includes("React"));
  assert.equal(await page.evaluate(() => document.activeElement.value), "Nuxt");
});

test("the arrow keys move through the options", async () => {
  await open("#start");
  await choice("hosting").locator("summary").focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowDown");
  assert.ok((await prompt()).includes("无服务器函数"));
  await page.keyboard.press("ArrowDown");
  assert.ok((await prompt()).includes("云服务器"));
});

test("two choices that do not go together are pointed out and can be solved", async () => {
  await open("#start");
  await page.check('.starter-check input[value="later"]');
  assert.equal(await page.locator(".starter-warning").count(), 0);
  await choice("hosting").locator("summary").click();
  await choice("hosting").locator('input[value="Serverless functions"]').check();
  assert.equal(await page.locator(".starter-warning").count(), 1);
  await page.click(".starter-warning .entry-btn");
  assert.equal(await page.locator(".starter-warning").count(), 0);
  assert.ok((await prompt()).includes("应用平台（PaaS）"));
});

test("answers survive a reload and a change of language, and can be cleared", async () => {
  await open("#start");
  await page.fill("#starter-idea", "<b>shop</b>");
  await page.selectOption("#starter-system", "mac");
  await page.waitForTimeout(200);   // a reload in the same instant can overtake the browser writing localStorage
  await page.reload();
  assert.equal(await page.inputValue("#starter-idea"), "<b>shop</b>");
  await page.click("#localeEn");
  assert.ok((await prompt()).includes("<b>shop</b>"));
  assert.ok((await prompt()).includes("Mac Terminal"));
  await page.click(".starter-fields .clear-btn");
  assert.equal(await page.inputValue("#starter-idea"), "");
  assert.ok(!(await prompt()).includes("shop</b>"));
});

test("damaged saved answers do not break the page", async () => {
  await open("#start");
  for (const saved of ["{", "null", "[]", '{"features":5,"picks":{"hosting":7},"approach":"gone","level":"x"}']) {
    await page.evaluate(value => localStorage.setItem("project-starter", value), saved);
    await page.reload();
    assert.ok((await prompt()).includes("Next.js"), saved);
  }
});

test("copying puts the whole prompt on the clipboard", async () => {
  await open("#start");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.click(".starter-preview .main-btn");
  await page.waitForFunction(() => document.querySelector(".starter-said").textContent);   // the browser copies in its own time
  assert.equal(await page.locator(".starter-said").innerText(), "复制好了。");
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await page.locator(".starter-preview pre").textContent());
});

test("when the browser refuses to copy, the text is selected instead", async () => {
  await open("#start");
  await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error("no")); });
  await page.click(".starter-preview .main-btn");
  assert.ok((await page.locator(".starter-said").innerText()).includes("Ctrl+C"));
  assert.equal((await page.evaluate(() => getSelection().toString())).slice(0, 6), "# 我的情况");
});

test("the second prompt is for a new conversation", async () => {
  await open("#start");
  await page.click(".starter-preview .tab >> nth=1");
  assert.ok((await prompt()).includes("# 进度摘要"));
});

test("every approach of every kind can be chosen, and the prompt follows", async () => {
  await open("#start");
  const seen = new Set();
  for (const tab of await page.locator(".starter-form .starter-kinds .tab").all()) {
    await tab.click();
    const count = await page.locator(".starter-approach").count();
    assert.ok(count >= 2);
    for (let i = 0; i < count; i++) {
      const card = page.locator(".starter-approach").nth(i), name = await card.locator("strong").innerText();
      await card.click();
      assert.equal(await card.getAttribute("aria-pressed"), "true", name);
      assert.ok((await prompt()).includes(`方案：${name}。`), name);
      assert.equal(await page.locator(".starter-warning").count(), 0, name);
      seen.add(await prompt());
    }
  }
  assert.equal(seen.size, 14);
});

test("the ticked features follow the kind of project until they are changed", async () => {
  await open("#start");
  const login = page.locator('.starter-check input[value="login"]');
  const choose = async (kind, approach) => {
    await page.locator(".starter-form .starter-kinds .tab").nth(kind).click();
    await page.locator(".starter-approach").nth(approach).click();
  };
  assert.ok(await login.isChecked());
  await choose(1, 0);
  assert.ok(!await login.isChecked());
  await login.check();
  await choose(4, 0);
  assert.ok(await login.isChecked());
});

test("a feature the approach cannot do is pointed out, with an approach that can", async () => {
  await open("#start");
  await page.locator(".starter-form .starter-kinds .tab").nth(1).click();
  await page.locator(".starter-approach").first().click();
  await page.check('.starter-check input[value="login"]');
  assert.ok((await page.locator(".starter-warning").innerText()).includes("登录"));
  await page.click(".starter-warning .entry-btn");
  assert.equal(await page.locator(".starter-warning").count(), 0);
  assert.ok((await prompt()).includes("方案：全栈一体。"));
  assert.ok(await page.locator('.starter-check input[value="login"]').isChecked());
});

test("a card opened from a choice returns to the project", async () => {
  await open("#start");
  await choice("database-type").locator("summary").click();
  await choice("database-type").locator(".mini-btn").click();
  assert.equal(await title(), "数据库类型");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => location.hash === "#start");
  assert.equal(await page.evaluate(() => document.activeElement.closest("[data-choice]").dataset.choice), "database-type");
});
