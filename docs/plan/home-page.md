# 紫色首页：计划

> **2026-12-26 三个任务都做完了，等使用者看过。** 下面留着当记录，以真的程序为准，不要再做一次。

> 给 AI：一次做一个任务，照“先写检查，看它失败，再写程序，看它通过，commit”的次序。

**目标：** 打开网站先看到紫色首页。选一种情况，只显示六格；整张地图放到菜单最后。

**做法：** 加一个新页面 `#home`，内容放数据文件，画面放自己的文件。地图页留在 `#map`。宽屏幕左边有菜单，窄屏幕继续用标题的下拉菜单。

**样板：** [图片](home-example/purple-home.png)，或双击 [index.html](home-example/index.html) 来按。`home-example/home.js` 的 `fourth()`、`side()` 和 `tiles`、`paths`，以及 `home-example/home.css` 的 “The purple one” 以下，就是要参考的部分。其他例子（`home-1` 到 `home-3`）和最上面那条浅色的切换栏没有选，不要搬进来。样板只有中文，也没有检查，所以要照原来的程序风格重写，不要直接复制。

## 一定要做到

- 中文和英文都完整。语言切换按钮在每一页都看得到，样板把它藏起来了，真的不可以。
- 最窄 320 像素，没有东西跑出画面。
- 键盘可以用完全部功能，焦点看得见。
- 以前的网址全部继续有效：`#map`、`#start`、`#region-…`、`#concept-…`、`#tours`、`#tour-…`、`#terms`、`#learn`、`#language`、`#components`。
- 少了 `map` 文件夹时，旧的三个页面还能用，首页和左边菜单不出现。
- 打包成一个文件也能用。

## 颜色和尺寸

| 用在哪里 | 值 |
| --- | --- |
| 紫色、深紫色 | `--violet: #ad46ff`、`--violet-deep: #8200db` |
| 方格底色、边线 | `--slate: #0f172b`、`--edge: #24324a` |
| 整页背景 | `linear-gradient(180deg, #0f172b, #02040a 1100px) #02040a` |
| 建议的那一格 | `linear-gradient(90deg, #9f35f5, #8200db)`，白字 |
| 大标题 | `linear-gradient(180deg, #fdf4ff 10%, #b65cff)` 填在字里；不支持时用 `#dab2ff` |
| 左边菜单 | 宽 236px，屏幕宽度至少 921px 才出现 |
| 方格 | 宽屏幕一排三格，760px 以下一排一格 |

每个领域原来的颜色保留，用来分辨领域。

## 首页的文字和去处

第一格是建议，用紫色。去处写 `demo` 的，按了就开始 Demo。

**做新软件**（`make`，英文 New software）。标题：想做一个新软件？／ Want to build something new?　说明：先按紫色的那一格。其他的，用到再看。／ Start with the purple one. The rest can wait until you need it.

| 中文 | 英文 | 去处 |
| --- | --- | --- |
| 开始一个项目 | Start a project | `#start` |
| 先看 Demo | Watch the demo first | `demo` |
| 给 AI 写清需求 | Tell the AI clearly what you want | `#concept-ai-brief` |
| 选编程语言 | Choose a programming language | `#concept-choose-language` |
| 看例子：顾客下单付款 | Example: a customer orders and pays | `#tour-checkout-1` |
| 放上网给别人用 | Put it online for others | `#concept-hosting` |

再看有关的 13 个：`domain-modelling, fullstack-framework, frontend-framework, database-type, http-requests, data-modelling, authentication, version-control, ai-review, testing-levels, common-vulnerabilities, config-secrets, domains-https`

**处理现有软件**（`fix`，英文 Existing software）。标题：软件已经在用了？／ Already have running software?　说明：先让 AI 看懂你的项目，再选你遇到的问题。／ First help the AI understand your project, then pick your problem.

| 中文 | 英文 | 去处 |
| --- | --- | --- |
| 让 AI 看懂我的项目 | Help the AI understand my project | `#concept-ai-context` |
| 出错了，找不到原因 | Something broke and I can't find why | `#concept-debugging` |
| 想加一个新功能 | Add a new feature | `#tour-ai-feature-1` |
| 打开太慢 | It is too slow | `#concept-caching` |
| 检查安不安全 | Check whether it is safe | `#concept-common-vulnerabilities` |
| 把修改发布上线 | Release a change | `#tour-ship-1` |

再看有关的 13 个：`code-layering, ai-brief, monitoring, error-handling, version-control, testing-levels, ai-review, migrations, indexing, dependency-security, ci-cd, release-strategy, backup-recovery`

体检做好以后，第一格换成“项目体检”，去 `#checkup`。

**学编程语言**（`learn`，英文 Programming languages）。标题：想学编程语言？／ Want to learn a programming language?　说明：先看每种语言用来做什么，再决定学哪一门。／ See what each language is for, then decide which one to learn.

| 中文 | 英文 | 去处 |
| --- | --- | --- |
| 看 32 种编程语言 | See 32 programming languages | `#language` |
| 第一次学，从哪里开始 | Where to start as a beginner | `#learn` |
| 比较语言差异 | Compare languages | `#components` |
| 代码怎么运行 | How code runs | `#concept-execution-model` |
| 看代码在网站里做什么 | See what code does in a website | `#tour-login-1` |
| 选语言要看什么 | How to choose a language | `#concept-choose-language` |

再看有关的 7 个：`type-system, error-handling, async-concurrency, package-management, data-structures, programming-paradigms, networking`

六格下面是“再看 N 个有关的”（展开后变成“收起来”），英文 `Show {n} more` 和 `Show less`。最下面是查词，用现有的文字 `lookupLabel`、`lookupHint`、`lookupButton`。

左边菜单的次序：首页（Home）、开始一个项目、实战路线、名词查询、编程语言、语言差异、学习方法、全景地图。最下面一格写“第一次来？”（First time here?）、“跟着一个例子走 12 步。”（Follow one example in 12 steps.）和“看 Demo”按钮。步数从 `mapDemo.steps.length` 来，不要写死。

## 容易漏掉的情况

1. 从首页的一格打开概念卡片，关掉以后要回到首页的同一个标签，焦点回到那一格。（任务 2）
2. 选了“处理现有软件”再换语言，或去别页再按返回，标签还是“处理现有软件”。（任务 2）
3. 直接打开 `#concept-…` 的链接，后面还是地图，不是首页。（任务 2）
4. 从别的页面用左边菜单开始 Demo，结束时回到首页。（任务 3）
5. 屏幕很矮时，左边菜单自己可以滑动，“看 Demo”按得到。（任务 3）

## 任务 1：首页的内容

**文件：** 新增 `map/data/home.js`；修改 `language_learning_app_v4.html`（脚本清单，放在 `demo.js` 数据后面）、`tests/load-map.mjs`（返回值加 `mapHome`）、`tests/content.test.mjs`。

**产出：** `const mapHome = [{id, name, title, lead, squares: [[name, to]], more: [conceptId]}]`。文字都是 `{en, zh}`，`to` 是 `"demo"` 或以 `#` 开头的网址。

- [ ] 在 `content.test.mjs` 把 `mapHome` 加进语言检查的清单，再加一项检查 `"every square on the home page leads somewhere"`：
  - 有三组，`id` 依次是 `make`、`fix`、`learn`，每组正好 6 格。
  - 每个 `to` 是 `demo`，或 `MapLogic.createRouter(...)` 认得的网址。`pageIds` 传 `["home","map","start","tours","terms","learn","language","components"]`。
  - `more` 里都是真的概念，没有重复，也没有已经在六格里的概念。
- [ ] 跑 `npm test`，看到失败。
- [ ] 照上面的表写 `map/data/home.js`。
- [ ] 跑 `npm test`，全部通过。commit。

## 任务 2：首页本身

**文件：** 新增 `map/home.js`、`tests/browser/home.mjs`；修改 HTML、`map/pages.js`、`map/text.js`、`map/map.css`、`map/demo.js`、`map/data/demo.js`、`package.json`，以及受影响的检查。

**产出：** `createHome({el, button, text, t, go, openConcept, demo, lookup}) → {render(root)}`。`demo` 是开始 Demo 的函数，`lookup(word)` 会打开名词查询。选了哪个标签、有没有展开，存在 `createHome` 里面的变量，不存进浏览器；换标签时收起“再看”。

要沿用的名字，这样 Demo 和检查只要小改：去 `#start` 的那一格加 class `start-project`，去 `demo` 的那一格加 `demo-btn`，查词表单用 class `lookup`。标签按钮用 `aria-pressed`，展开按钮用 `aria-expanded`。

- [ ] 写 `tests/browser/home.mjs`，并加进 `package.json` 的 `test:pages`：
  - `"a first visit shows the home page"`：`open()` 以后 `visiblePage()` 是 `page-home`，看得到 6 格，看不到 `.board`。
  - `"each tab shows its own six squares"`：中英文各按一遍三个标签，格子的字和 `mapHome` 一样。
  - `"more shows the related concepts and hides them again"`：展开后格子数是 `6 + more.length`，再按回到 6。
  - `"every square opens what it promises"`：每一格按下去，网址等于 `to`；`demo` 那一格会出现 `.demo[open]`。
  - `"closing a card returns to the same tab and square"`：在 `fix` 打开 `#concept-debugging`，按 Escape，网址是 `#home`，标签还是 `fix`，焦点在那一格。
  - `"the tab stays after switching the language and after Back"`。
  - `"a link to a concept still has the map behind it"`：打开 `#concept-authentication`，`visiblePage()` 是 `page-map`。
- [ ] 跑 `node --test tests/browser/home.mjs`，看到失败。
- [ ] HTML：`pages` 最前面加 `{id:"home", fromMap:true, en:"Home", zh:"首页", subEn:"Start with what you want to do.", subZh:"从你想做的事开始。"}`，并加 `<div id="page-home" class="page" hidden></div>`。
- [ ] HTML 的 `openFirstAddress`：没有网址或网址不认得时，打开 `#home`；直接打开概念卡片时，后面放 `#map`；没有 `map` 文件夹时，和现在一样打开 `#language`。
- [ ] `map/pages.js`：`render` 加上 `home`；从地图页拿掉 `entry()`（开始按钮、Demo 按钮、四条路线、查词），因为它们都在首页或菜单里了。拿掉以后没人用的文字和样式也一起删。
- [ ] Demo：`map/data/demo.js` 里 4 个 `page: "map"` 改成 `"home"`，文字检查一遍是否还对；`map/demo.js` 的 `end()` 从 `#map` 改成 `#home`。Demo 开始时首页要在 `make` 标签，否则找不到 `.start-project`，所以 `createHome` 再给一个 `showFirst()`，由 `demo.start` 先叫它。
- [ ] 更新旧的检查。它们检查的事没有变，只是地方换了：
  - `map.mjs`：第一次打开、每次打开、网址不认得，都改成 `page-home`；“the map says how much it holds” 用 `open("#map")`；菜单从 7 项变 8 项；从旧页面回地图的检查，改成在菜单里选“全景地图”。
  - `demo.mjs`、`start.mjs` 的入口检查、`routes-and-words.mjs` 的 `.lookup` 检查：`#map` 改成 `#home`。
  - `languages-and-sizes.mjs`：`views` 最前面加 `#home`，并把 `slice(0, 9)` 改成 `slice(0, 10)`。
- [ ] 跑 `npm test` 和 `npm run test:pages`，全部通过。电脑（1280）和手机（390、320）各看一次中英文画面。commit。

## 任务 3：左边菜单和紫色外观

**文件：** 新增 `map/menu.js`；修改 HTML（`renderPage`、脚本清单、外层结构）、`map/map.css`、`map/text.js`、`tests/browser/home.mjs`。

**产出：** `createMenu({el, button, t, go, pages, label, demo}) → {node, show(pageId)}`。`pages` 是上面写的次序，`label(page)` 给出现在语言的名字。`demo` 按钮用 class `side-demo`，不要用 `demo-btn`，因为 Demo 结束时会把焦点放回第一个 `.demo-btn`。

- [ ] 先写检查：
  - `"the side menu opens every page and marks the current one"`：1280 宽，8 项依次按下，网址正确，`aria-current="page"` 只有一个。
  - `"a narrow screen has the title menu instead"`：390 宽，左边菜单看不到，`#pageSwitch` 看得到；1280 宽刚好相反。
  - `"the language can be switched on every page"`：1280 和 390，每一页都看得到 `#localeEn`。
  - `"the demo started from the side menu ends on the home page"`：在 `#language` 按 `.side-demo`，再按 Escape，网址是 `#home`。
  - `"the side menu can be scrolled on a low screen"`：1280×480，可以滑到并按到 `.side-demo`。
- [ ] 看到失败，再写程序。背景和紫色按钮用在整个网站，不只是首页。概念、领域、路线这些页面，菜单上标“全景地图”或“实战路线”。
- [ ] 地图页旁边多了菜单，会变窄。在 1280 和 1024 宽看一遍 `#map`，字不能被切掉。样板的 `home.css` 有调好的数字：`--band-width: 112px` 和 `.map-layer` 的 `136px`。
- [ ] 跑全部检查，再跑 `npm run bundle`，双击 `dist/it-learning-platform.html` 看一次。更新 `README.md` 的页面表、文件表和网址，更新 `TODO.md`、`HISTORY.md`。commit。

## 怎样算做完

第一次来的人打开网站，只看到三个标签和六格，不用解释就知道先按哪里；Demo 的 12 步全部走得通；全部检查通过；使用者看过并说可以。
