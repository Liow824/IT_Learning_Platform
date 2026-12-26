// Both languages, every screen size, and what happens when only the HTML file was copied.
import {test} from "node:test";
import assert from "node:assert/strict";
import {copyFileSync, mkdtempSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import {pageFile} from "../load-map.mjs";
import {bundle} from "../../tools/bundle.mjs";
import {address, hash, open, page, problems, title, visiblePage} from "./open-page.mjs";

const views = ["#home", "#map", "#start", "#review", "#region-backend", "#region-ai", "#concept-authentication", "#concept-indexing", "#tours", "#tour-login-3", "#terms", "#learn", "#language", "#components"];

test("switching the language keeps the reader in place", async () => {
  await open("#tour-login-3");
  await page.click("#localeEn");
  assert.equal(await hash(), "#tour-login-3");
  const text = await page.locator(".tour-page").innerText();
  assert.ok(text.includes("Step 3 of 12"), text.slice(0, 200));
  assert.doesNotMatch(text, /[\u4e00-\u9fff]/);
});

test("English pages contain no Chinese", async () => {
  await open("#map", {locale: "en"});
  for (const view of views.slice(0, 11)) {
    await page.goto(address + view);
    const text = await page.evaluate(() => {
      const open = document.querySelector("dialog[open]") || document.querySelector(".page:not([hidden])");
      const copy = open.cloneNode(true);
      copy.querySelectorAll("[lang='zh-CN']").forEach(n => n.remove());
      return copy.textContent;
    });
    assert.doesNotMatch(text, /[\u4e00-\u9fff]/, view);
  }
});

for (const width of [320, 390, 768, 1024, 1280]) {
  test(`nothing runs off the side at ${width} pixels`, async () => {
    await open("#map", {width, height: 800});
    for (const locale of ["zh-CN", "en"]) {
      await page.evaluate(l => localStorage.setItem("language-map-locale", l), locale);
      for (const view of views) {
        await page.goto("about:blank");
        await page.goto(address + view);
        const extra = await page.evaluate(() => {
          const dialog = document.querySelector("dialog[open]");
          return [document.documentElement.scrollWidth - innerWidth, dialog ? dialog.scrollWidth - dialog.clientWidth : 0];
        });
        assert.ok(extra[0] <= 0 && extra[1] <= 0, `${view} ${locale}: ${extra}`);
      }
    }
  });
}

test("scrollbars and form controls are dark like the rest", async () => {
  await open("#map");
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), "dark");
});

// ---- When only the HTML file was copied ----

test("without the map folder the older pages still work and say what is missing", async () => {
  const folder = mkdtempSync(join(tmpdir(), "map-missing-"));
  copyFileSync(pageFile, join(folder, "app.html"));
  await open("", {url: pathToFileURL(join(folder, "app.html")).href});
  assert.equal(await visiblePage(), "page-language");
  assert.ok(await page.locator(".language-btn").count() > 30);
  assert.ok((await page.locator(".missing-map").innerText()).includes("map"));
  // The browser itself reports the missing files; nothing else may go wrong.
  problems.splice(0, problems.length, ...problems.filter(p => !p.includes("ERR_FILE_NOT_FOUND")));
});

test("the packed single file works on its own", async () => {
  const file = join(mkdtempSync(join(tmpdir(), "map-packed-")), "packed.html");
  writeFileSync(file, bundle());
  await open("#concept-authentication", {url: pathToFileURL(file).href});
  assert.equal(await title(), "身份认证");
  assert.equal(await page.locator(".missing-map").count(), 0);
  const chip = page.locator('.board [data-concept="authentication"]');
  assert.notEqual(await chip.evaluate(b => getComputedStyle(b).borderRadius), "0px", "the styles are missing");
});
