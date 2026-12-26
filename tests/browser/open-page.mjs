// Opens the real page in a browser by its double-click address (file://), so it is used like a reader would.
import {before, after, afterEach} from "node:test";
import assert from "node:assert/strict";
import {pathToFileURL} from "node:url";
import {chromium} from "playwright";
import {pageFile} from "../load-map.mjs";

export const address = pathToFileURL(pageFile).href;
export let page;
export const problems = [];   // errors the page reported; every test fails when there are any
let browser;

before(async () => { browser = await chromium.launch(); });
after(() => browser.close());
afterEach(async () => {
  await page.context().close();
  assert.deepEqual(problems, [], "the page reported errors");
});

export async function open(hash = "", {locale = "zh-CN", width = 1280, height = 900, url = address} = {}) {
  const context = await browser.newContext({viewport: {width, height}, reducedMotion: "reduce"});
  page = await context.newPage();
  page.setDefaultTimeout(4000);
  problems.length = 0;
  page.on("pageerror", e => problems.push(e.message));
  page.on("console", m => { if (m.type() === "error") problems.push(m.text()); });
  const chooseLocale = await page.addInitScript(value => {
    if (location.protocol === "file:" && !localStorage.getItem("language-map-locale")) localStorage.setItem("language-map-locale", value);
  }, locale);
  await page.goto(url + hash);
  // Left in place, a script that reads localStorage before the page does can make a reload lose what was saved. Only tests have it.
  await chooseLocale.dispose();
}

export const hash = () => page.evaluate(() => location.hash);
export const card = () => page.locator("#detailDialog[open]");
export const title = () => page.locator("#detailTitle").innerText();
// Reads what is on screen, because a display rule can undo the hidden attribute.
export const visiblePage = () => page.evaluate(() => [...document.querySelectorAll(".page")].filter(p => p.checkVisibility()).map(p => p.id).join());
