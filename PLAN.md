# 完整计划和交接

写于 2026-12-26。这份文件让你在另一台电脑，或用另一个 AI 工具（Cursor、ChatGPT Codex 等）直接接着做，不需要看以前的对话。

## 先从这里开始

全部还没合并的工作，都在 `feat/guided-demo` 这个分支。`main` 还没有这些内容。

```
git clone https://github.com/Liow824/IT_Learning_Platform.git
cd IT_Learning_Platform
git checkout feat/guided-demo
```

已经有这个文件夹的话，用 `git fetch`、`git checkout feat/guided-demo`、`git pull`。

然后把下面这段贴给 AI：

```
请先读 AGENTS.md、PLAN.md 和 TODO.md。
先不要改文件。用简单的中文告诉我：现在做到哪里、下一个任务是什么、要改哪些文件、怎么检查。
等我说“可以”，只做那一个任务。做完跑检查，告诉我结果，commit 并 push，然后停下来。
```

以后每次只要说：“读 PLAN.md 和 TODO.md，做下一个任务，做完停下来。”

## 这个网站要做到什么

给靠 AI 写代码的人用。他们不用先学完每一种技术，就能看清软件工程的全貌，看懂 AI 说的词，也知道该怎么跟 AI 说。主要有三种人：

| 来的人 | 想做的事 | 网站给他什么 |
| --- | --- | --- |
| 想做新软件 | 从想法开始 | “开始一个项目”：选好做法，得到一段给 AI 的 prompt |
| 软件已经在用 | 找错误、加功能、变快、更新 | 有关的概念；以后有“项目体检” |
| 想学编程语言 | 知道学哪一门、差别在哪里 | 32 种语言、语言差异、学习方法 |

## 现在做到哪里

| 部分 | 状态 | 在哪里 |
| --- | --- | --- |
| 全景地图：56 个概念、9 个领域、4 条实战路线 | 做好，已在 `main` | `map/data/concepts-*.js`、`map/board.js` |
| 开始一个项目：5 种项目、14 个方案、17 组推荐组合 | 做好，没合并；prompt 还没在真的 AI 聊天里试过 | `map/starter.js`、`map/prompt.js`、`map/data/starters.js` |
| 首页的 Demo：手工杯子网店，12 步 | 做好，没合并；使用者还没确认步骤和说明 | `map/demo.js`、`map/data/demo.js` |
| 紫色首页 | 做好，没合并；使用者还没看过 | `map/home.js`、`map/menu.js`、`map/data/home.js` |
| 项目体检 | 只有“从文件认出技术”的规则，没有页面 | `map/checkup.js`、`map/data/detect.js`、[计划](docs/plan/health-check.md) |

每个文件放什么，写在 [README.md](README.md) 的“Changing the map”。

## 接下来按这个次序做

### 1. 紫色首页

**已经做好，等使用者看过。** 要改文字和去处，改 `map/data/home.js`；要改样子，改 `map/map.css` 的 “The home page” 和 “The menu at the side”。

以前一打开就是整张地图，一次看到太多东西。现在先选“做新软件、处理现有软件、学编程语言”，每种只先显示六格，地图放到菜单最后。

使用者选了“第二张紫色的”，也就是参考 roadmap.sh 的样子。当时的样板在 `docs/plan/home-example/index.html`，步骤在 [docs/plan/home-page.md](docs/plan/home-page.md)，都只是记录。

### 2. 试 prompt（要使用者自己做，随时可以做）

1. 打开网站，在“开始一个项目”填一个自己真的想做的项目，复制 prompt。
2. 贴进两个不同的 AI 聊天，例如 ChatGPT 和 Claude，不要用能直接改文件的工具。
3. 看第一个回答。**对的样子**：用自己的话说一遍项目，最多问 5 个问题，然后停下来，没有写代码。
4. 回答问题，让它做第一步。**对的样子**：只做一步，给完整的文件和检查方法，等你说“通过”。
5. 哪一点没做到，就改 `map/prompt-text.js` 里对应的句子，再试一次。

算完成：两个 AI 都做到第 3 和第 4 点。

### 3. 确认 Demo

从头走一遍 12 步，看文字和次序对不对。文字都在 `map/data/demo.js`。原则已经定了：手工杯子网店只用在 Demo，真的表格里只有灰色的提示字；Demo 进行时，后面的页面不能按，例子也不会存下来。

### 4. 合并到 main

第 1 到第 3 项都好了，使用者说可以，才从 `feat/guided-demo` 开 pull request 合并到 `main`。这个分支已经包含 `feat/project-starter` 和 `feat/project-checkup` 的全部内容，那两个分支不用另外合并。

### 5. 项目体检

详细步骤：[docs/plan/health-check.md](docs/plan/health-check.md)。读出一个进行中的项目用了什么，问最多 12 题，再告诉你先改什么、怎么改、哪些不用改。放在合并后面，因为它最大，也需要一个真的项目来试。

### 6. 以后再说

放到网上用链接打开；学习进度标记；其余 20 种语言的“语言差异”内容。

## 还要使用者决定的事

- 真的紫色首页，样子和六格的内容可以吗？
- 推荐组合够不够？还想加哪一种项目？
- 体检第一次用哪个项目来试？最好是正在跑、你也很熟的软件项目，用 JavaScript／TypeScript、Flutter 或 C# 写的。
- 要不要放到网上？

## 已经决定，不用再问

- prompt 由固定规则拼出来，平台里不调用 AI：不用付费，不用密钥，同样的选择得到同样的结果。
- prompt 开头写“我的情况”，不写“你是资深工程师”这种角色。
- 答案只存在自己的浏览器，可以一键清空。没有账号，也没有云端保存。
- 体检不打总分，没有痛点就不建议换技术。

## 哪些事还没证实

- prompt 没有在任何真的 AI 聊天里试过。
- 体检的规则用 17 个网站模板试过，标明“读到”的都对；Flutter 和 C# 只用自己写的小例子试过，没有用过真的项目。

## 两边同时做的时候

每次开始前先 `git pull`，做完马上 push。同一个时间，只让一边改同一个文件。
