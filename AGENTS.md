# 给 AI 工具的说明（Cursor、Codex、Claude 等）

先读 [PLAN.md](PLAN.md)，它写明现在做到哪里、下一步做什么。使用者说简单的中文，请用完整、白话的句子回答，先说结果。

## 规矩

- 这个 App 是普通的 HTML、CSS 和 JavaScript。双击 `language_learning_app_v4.html` 就能用。不加框架、不加编译步骤、不加服务器，也不在平台里调用 AI。
- 每段给人看的文字都要有英文和中文，写成 `{en: "...", zh: "..."}`。用白话写，术语第一次出现要当场解释。不写版本号。
- 概念的 `id` 是网址的一部分，永远不改。选项用“概念 id 加英文名”来指，例如 `["hosting", "App platform (PaaS)"]`，不用第几个。
- 只引用真的打开过的资料，并把 `checked` 写成核对的那一天。
- 项目体检永远不打开 `.env` 和源代码。任何 prompt 都不叫人贴密码或密钥。
- 新的脚本要加进 HTML 的 `<script src>` 清单，数据在前，用到它的程序在后。
- 一次只做一小步。每一步先写检查，再写程序，通过以后马上 commit 并 push，这样换工具或用量用完时不会丢掉进度。
- 每一步做完，更新 `TODO.md` 和 `HISTORY.md`（最新的在最上面）。网址或文件有变，也更新 `README.md`。
- 没有使用者明确同意，不合并到 `main`，也不公开放到网上。

## 检查

- 第一次：`npm install`，然后 `npx playwright install chromium`。
- `npm test`：检查内容和规则，不到一秒。每次修改都跑。
- `npm run test:pages`：在浏览器里真的操作页面。改了页面就跑。
- 检查失败时，先只重跑失败的那个文件，例如 `node --test tests/browser/demo.mjs`。不要为了通过而删掉或跳过检查。
