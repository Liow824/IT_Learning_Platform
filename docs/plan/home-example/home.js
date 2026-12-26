// Three examples of an easier home page, drawn with the app's own data. Only for choosing; not part of the app.
const HomeMock = (() => {
  const olds = ["home-1", "home-2", "home-3"], homes = ["home-4", ...olds];
  const notes = {
    "compare": null,
    "home-1": {name: "例子 1：先问两题", how: "回答两个问题，首页只留下你需要的四样东西。",
      good: "第一次来的人不用自己找", price: "要先回答才看得到内容，常来的人会嫌多一步", like: "参考 Codecademy：先答 3 个小问题，再推荐课程", url: "https://www.codecademy.com/welcome/find-a-course"},
    "home-2": {name: "例子 2：三张任务卡", how: "一打开就选要做的事，地图先收起来，要看再展开。",
      good: "一眼看懂，常来的人也快", price: "卡片只带到入口，后面的顺序要自己决定", like: "参考 Canva：首页先给几个常用的设计种类，点了就开始", url: "https://www.canva.com/design-school/resources/navigating-the-homepage"},
    "home-3": {name: "例子 3：三条路", how: "选你现在的情况，只显示和它有关的部分，一步一步排好。",
      good: "内容最少，也知道先后", price: "三条路的内容要另外整理，以后也要一起更新", like: "参考 Stripe 文件：“你想做什么，就从这里开始”", url: "https://docs.stripe.com/payments/use-cases/get-started"}
  };
  const icon = {
    make: '<path d="M8 12h48v40H8zM8 22h48"/><path d="M32 29v16M24 37h16"/>',
    fix: '<path d="M8 12h48v40H8zM8 22h48"/><path d="M15 38h9l4-8 7 15 4-7h10"/>',
    learn: '<path d="M22 20 9 32l13 12M42 20l13 12-13 12M36 14l-8 36"/>'
  };
  const goals = [
    {id: "make", accent: "#60a5fa", name: "做一个新软件", what: "从一个想法，到一段可以贴给 AI 的 prompt。"},
    {id: "fix", accent: "#fb923c", name: "处理现有的软件", what: "找错误、加功能、更新上线，不弄坏原来的东西。"},
    {id: "learn", accent: "#4ade80", name: "学编程语言", what: "看 32 种语言各自用来做什么、差别在哪里。"}
  ];
  // ---- Example 1: the second question, and what each answer leads to: [name, why, address] ----
  const start = ["开始一个项目", "填好想法、选好组合，得到一段给 AI 的 prompt。", "#start"], demo = ["看 Demo", "跟着手工杯子网店走 12 步，内容都会自动填好。", "demo"];
  const quiz = {
    make: {ask: "你对写程序有多熟？", answers: [
      ["没写过", "先看一遍别人怎么做", [demo, start, ["给 AI 写清需求", "开始之前，AI 需要知道什么。", "#concept-ai-brief"], ["顾客登录", "看一次点击怎么走到数据库再回来。", "#tour-login-1"]]],
      ["会一点", "直接开始，不懂再查", [start, demo, ["选择编程语言", "先看清几个常见选择和代价。", "#concept-choose-language"], ["顾客下单付款", "看一个完整功能要考虑什么。", "#tour-checkout-1"]]],
      ["很熟", "只看要做的决定", [start, ["系统怎么拆", "以后最难改的一个决定。", "#concept-system-structure"], ["数据库类型", "哪一种适合你的数据。", "#concept-database-type"], ["托管方式", "放在哪里跑，要管多少。", "#concept-hosting"]]]]},
    fix: {ask: "你现在卡在哪里？", answers: [
      ["AI 看不懂我的项目", "每次都要重新解释", [["让 AI 了解项目", "把项目的规矩写下来，AI 才会照着做。", "#concept-ai-context"], ["给 AI 写清需求", "一次说清要改什么、不能动什么。", "#concept-ai-brief"], ["代码怎么分层", "知道每一块放在哪里。", "#concept-code-layering"], ["审查 AI 写的代码", "改完以后怎么检查。", "#concept-ai-review"]]],
      ["出错了，找不到原因", "不知道从哪里看起", [["调试", "一步一步缩小范围，找到出错的地方。", "#concept-debugging"], ["日志与监控", "让软件自己告诉你哪里坏了。", "#concept-monitoring"], ["错误处理", "错误应该在哪里接住。", "#concept-error-handling"], ["发布与回滚", "先退回上一个好的版本。", "#concept-release-strategy"]]],
      ["想加新功能", "怕弄坏原来的", [["让 AI 加一个新功能", "跟着小网店加“收藏商品”，看哪些决定由你做。", "#tour-ai-feature-1"], ["测试层次", "怎么确定旧功能还是好的。", "#concept-testing-levels"], ["版本控制", "改坏了可以回到之前。", "#concept-version-control"], ["数据库迁移", "改数据表，不弄丢资料。", "#concept-migrations"]]],
      ["准备更新上线", "想安全地发布", [["把一次修改发布上线", "从改了一行代码，到每个顾客都用得到。", "#tour-ship-1"], ["自动检查与发布", "每次发布前自动检查。", "#concept-ci-cd"], ["备份与恢复", "出事时资料还在。", "#concept-backup-recovery"], ["发布与回滚", "出问题怎么退回去。", "#concept-release-strategy"]]]]},
    learn: {ask: "你学过编程语言吗？", answers: [
      ["第一次学", "想知道从哪里开始", [["学习方法", "先看清整体，再在重要的地方深入。", "#learn"], ["编程语言", "按用途看 32 种语言，找到适合你的。", "#language"], ["代码怎么运行", "写好的代码怎么变成会动的程序。", "#concept-execution-model"], ["顾客登录", "看代码在真的网站里做什么。", "#tour-login-1"]]],
      ["会一门，想学另一门", "想看哪里不一样", [["语言差异", "同样九个部分，换一门语言怎么写。", "#components"], ["类型系统", "两门语言最容易不同的地方。", "#concept-type-system"], ["包与依赖管理", "新语言的现成工具去哪里找。", "#concept-package-management"], ["编程范式", "换语言时，想法也要跟着换。", "#concept-programming-paradigms"]]],
      ["只想比较一下", "还在选", [["编程语言", "按用途看 32 种语言，比较它们的特点。", "#language"], ["选择编程语言", "常见选择、适合什么、代价是什么。", "#concept-choose-language"], ["语言差异", "一个部分一个部分看细节。", "#components"], ["前端框架", "选了语言，会限制能用的框架。", "#concept-frontend-framework"]]]]}
  };
  // ---- Example 3: each path shows only its own part of the map. Steps are numbered where the order matters. ----
  const tiles = {
    make: {name: "做新软件", title: "想做一个新软件？", lead: "先按紫色的那一格。其他的，用到再看。", list: [
      ["开始一个项目", "#start"], ["先看 Demo", "demo"], ["给 AI 写清需求", "#concept-ai-brief"],
      ["选编程语言", "#concept-choose-language"], ["看例子：顾客下单付款", "#tour-checkout-1"], ["放上网给别人用", "#concept-hosting"]]},
    fix: {name: "处理现有软件", title: "软件已经在用了？", lead: "先让 AI 看懂你的项目，再选你遇到的问题。", list: [
      ["让 AI 看懂我的项目", "#concept-ai-context"], ["出错了，找不到原因", "#concept-debugging"], ["想加一个新功能", "#tour-ai-feature-1"],
      ["打开太慢", "#concept-caching"], ["检查安不安全", "#concept-common-vulnerabilities"], ["把修改发布上线", "#tour-ship-1"]]},
    learn: {name: "学编程语言", title: "想学编程语言？", lead: "先看每种语言用来做什么，再决定学哪一门。", list: [
      ["看 32 种编程语言", "#language"], ["第一次学，从哪里开始", "#learn"], ["比较语言差异", "#components"],
      ["代码怎么运行", "#concept-execution-model"], ["看代码在网站里做什么", "#tour-login-1"], ["选语言要看什么", "#concept-choose-language"]]}
  };
  const paths = {
    make: {tab: "我要从零开始做", ordered: true, steps: [
      ["说清要做什么", "先写下想法和第一版的功能，让 AI 照着做。", ["ai-brief", "domain-modelling"], ["开始一个项目", "#start"]],
      ["选好技术", "不确定就用推荐组合，之后只改你想改的。", ["choose-language", "fullstack-framework", "frontend-framework", "database-type"]],
      ["做出第一版", "先让一个功能从画面走到数据库。", ["http-requests", "data-modelling", "authentication", "version-control"], ["看例子：顾客登录", "#tour-login-1"]],
      ["检查 AI 写的结果", "能跑不等于对，也不等于安全。", ["ai-review", "testing-levels", "common-vulnerabilities"]],
      ["放上网给别人用", "选地方、收好密钥、接上网址。", ["hosting", "config-secrets", "domains-https"]]]},
    fix: {tab: "我的软件已经在跑", steps: [
      ["让 AI 先看懂项目", "AI 不知道你的规矩，就会乱改。", ["ai-context", "code-layering", "ai-brief"], ["项目体检（还没做好）", null]],
      ["找出错误", "先确定坏在哪里，再动手改。", ["debugging", "monitoring", "error-handling"]],
      ["加新功能，不弄坏旧的", "先存一个能回去的版本，再让 AI 改。", ["version-control", "testing-levels", "ai-review", "migrations"], ["看例子：让 AI 加一个新功能", "#tour-ai-feature-1"]],
      ["变快、变安全", "先找最慢的地方，再查有漏洞的依赖。", ["indexing", "caching", "dependency-security", "common-vulnerabilities"]],
      ["更新上线", "出问题时，要能马上退回去。", ["ci-cd", "release-strategy", "backup-recovery"], ["看例子：把一次修改发布上线", "#tour-ship-1"]]]},
    learn: {tab: "我想学编程语言", ordered: true, steps: [
      ["看语言用来做什么", "先按用途找，不用一开始就学语法。", ["choose-language"], ["看 32 种编程语言", "#language"]],
      ["认识九个共同的部分", "每门语言都有这九个部分，只是写法不同。", ["type-system", "error-handling"], ["比较语言差异", "#components"]],
      ["明白代码怎么运行", "知道程序怎么跑，才看得懂错误。", ["execution-model", "async-concurrency", "package-management"]],
      ["学换了语言也有用的知识", "学一次，之后每门语言都用得上。", ["data-structures", "programming-paradigms", "networking"]],
      ["看代码在真的网站里做什么", "跟着一次登录，从画面走到数据库。", [], ["看例子：顾客登录", "#tour-login-1"]]]}
  };

  let last = "home-4", tab = "make", more = false, goal = null, answer = null, path = "make", mapOpen = false;

  function render(root, id, app, still = false) {
    const {el, button, text, go, openConcept} = app;
    const run = address => address === "demo" ? app.demo() : go(address);
    const picture = (name, cls = "hm-icon") => { const s = el("span", cls); s.setAttribute("aria-hidden", "true"); s.innerHTML = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${icon[name]}</svg>`; return s; };
    const add = (node, ...kids) => { node.append(...kids.filter(Boolean)); return node; };
    const tint = (node, accent) => { node.style.setProperty("--accent", accent); return node; };
    const concept = id => mapConcepts.find(c => c.id === id);
    const again = () => { render(root, id, app); root.querySelector("h2")?.focus({preventScroll: true}); };
    const heading = words => { const h = el("h2", "hm-ask", words); h.tabIndex = -1; return h; };

    function lookup() {
      const form = el("form", "lookup hm-lookup"), label = el("label", "entry-label", "AI 说了一个你看不懂的词？"), input = el("input"), submit = el("button", "entry-btn", "查一下");
      input.type = "search"; input.placeholder = "例如 JWT、索引、容器"; input.autocomplete = "off"; input.id = "hm-word" + (still ? "-" + id : ""); label.htmlFor = input.id; submit.type = "submit";
      form.addEventListener("submit", e => { e.preventDefault(); app.lookup(input.value); });
      return add(form, label, input, submit);
    }

    function first() {
      const box = el("div", "hm-quiz"), chosen = still ? null : goal, picked = still ? null : answer;
      const step = chosen === null ? 0 : picked === null ? 1 : 2;
      const bar = el("div", "hm-progress"); bar.setAttribute("aria-hidden", "true");
      [0, 1].forEach(i => bar.append(el("i", i < step ? "done" : i === step ? "now" : "")));
      if (step === 0) {
        const list = el("div", "hm-answers three");
        goals.forEach(g => list.append(add(tint(button("hm-answer big", undefined, () => { goal = g.id; again(); }), g.accent), picture(g.id), el("strong", "", g.name), el("span", "", g.what))));
        add(box, bar, heading("你今天想做什么？"), list, button("clear-btn hm-skip", "跳过，直接看全景地图", () => go("#map")));
      } else if (step === 1) {
        const q = quiz[chosen], list = el("div", "hm-answers" + (q.answers.length === 3 ? " three" : " two"));
        q.answers.forEach(([name, why], i) => list.append(add(tint(button("hm-answer", undefined, () => { answer = i; again(); }), goals.find(g => g.id === chosen).accent), el("strong", "", name), el("span", "", why))));
        add(box, bar, heading(q.ask), list, button("clear-btn hm-skip", "回到上一题", () => { goal = null; again(); }));
      } else {
        const g = goals.find(g => g.id === chosen), [name, , [main, ...more]] = quiz[chosen].answers[picked];
        box.classList.add("result");
        const top = tint(el("section", "hm-main"), g.accent), words = el("div");
        add(words, el("h3", "", main[0]), el("p", "", main[1]), button("entry-btn main-btn hm-go", "从这里开始", () => run(main[2])));
        add(top, picture(chosen), words);
        const list = el("div", "hm-more");
        more.forEach(([n, why, to]) => list.append(add(button("hm-next", undefined, () => run(to)), el("strong", "", n), el("span", "", why))));
        const foot = add(el("div", "hm-foot"), button("entry-btn", "重新回答", () => { goal = answer = null; again(); }), button("entry-btn", "看整张全景地图", () => go("#map")));
        add(box, heading("你可以先做这件事"), el("p", "hm-said", `你选了“${g.name}”和“${name}”。`), top, el("h3", "hm-sub", "接着可以看"), list, lookup(), foot);
      }
      return [box];
    }

    function second() {
      const cards = el("div", "hm-cards");
      const links = {
        make: ["开始一个项目", "#start", [["先看 Demo", "demo"], ["看例子：顾客下单付款", "#tour-checkout-1"]]],
        fix: ["看要处理什么", "#fix", [["出错了，找不到原因", "#concept-debugging"], ["让 AI 加一个新功能", "#tour-ai-feature-1"]]],
        learn: ["看 32 种语言", "#language", [["比较语言差异", "#components"], ["第一次学，从哪里开始", "#learn"]]]
      };
      goals.forEach(g => {
        const [label, to, others] = links[g.id], card = tint(el("section", "hm-card"), g.accent), body = el("div", "hm-card-body"), list = el("div", "hm-links");
        others.forEach(([n, a]) => list.append(button("link-end", n, () => run(a))));
        add(body, el("h3", "", g.name), el("p", "", g.what), button("entry-btn main-btn", label, () => run(to)), list);
        cards.append(add(card, picture(g.id, "hm-scene"), body));
      });
      const whole = el("section", "hm-whole"), regions = el("div", "hm-regions"), open = mapOpen && !still;
      const toggle = button("entry-btn", open ? "收起地图" : "展开整张地图", () => { mapOpen = !mapOpen; const y = scrollY; render(root, id, app); scrollTo(0, y); root.querySelector(".hm-whole .entry-btn").focus({preventScroll: true}); });
      toggle.setAttribute("aria-expanded", String(open));
      add(whole, add(el("div", "hm-whole-head"), add(el("div"), el("h3", "", "全部内容"), el("p", "", `${mapConcepts.length} 个概念，分成 ${mapRegions.length} 个领域。`)), toggle));
      if (open) { const box = el("div"); app.fullMap(box); whole.append(box); }
      else { mapRegions.forEach(r => regions.append(add(tint(button("hm-region", undefined, () => go("#region-" + r.id)), r.accent), el("strong", "", text(r.name)), el("span", "", text(r.question))))); whole.append(regions); }
      return [heading("你今天想做什么？"), cards, lookup(), whole];
    }

    function steps(which) {
      const p = paths[which], g = goals.find(g => g.id === which), list = tint(el(p.ordered ? "ol" : "ul", "hm-steps" + (p.ordered ? " ordered" : "")), g.accent);
      p.steps.forEach(([name, why, ids, action], i) => {
        const item = el("li"), words = el("div", "hm-step-words"), side = el("div", "hm-step-side");
        add(words, el("h3", "", name), el("p", "", why));
        if (action) {
          const b = button("entry-btn" + (i === 0 && action[1] ? " main-btn" : ""), action[0], () => run(action[1]));
          b.disabled = !action[1];
          words.append(b);
        }
        ids.forEach(c => { const b = tint(button("concept-chip", undefined, () => openConcept(c, b)), mapRegions.find(r => r.id === concept(c).region).accent); b.append(el("span", "", text(concept(c).name))); side.append(b); });
        add(item, p.ordered && el("span", "step-number", String(i + 1)), words, side);
        list.append(item);
      });
      return list;
    }
    const countOf = which => new Set(paths[which].steps.flatMap(s => s[2])).size;

    function third() {
      const which = still ? "make" : path, tabs = el("div", "hm-paths");
      goals.forEach(g => {
        const b = tint(button("hm-path", undefined, () => { path = g.id; render(root, id, app); root.querySelector(".hm-path[aria-pressed=true]").focus({preventScroll: true}); }), g.accent);
        b.setAttribute("aria-pressed", String(g.id === which));
        tabs.append(add(b, picture(g.id), el("strong", "", paths[g.id].tab)));
      });
      const foot = add(el("div", "hm-foot"), el("p", "", `这里只显示有关的 ${countOf(which)} 个概念，全部有 ${mapConcepts.length} 个。`), button("entry-btn", "看整张全景地图", () => go("#map")));
      return [heading("你现在是哪一种情况？"), tabs, steps(which), foot, lookup()];
    }

    // The purple one: a menu at the side, three tabs, and only six squares until more is asked for.
    function fourth() {
      const now = tiles[tab], tabs = el("div", "hp-tabs"), grid = el("div", "hp-grid");
      const title = heading(now.title); title.className = "hp-title";
      Object.entries(tiles).forEach(([k, v]) => {
        const b = button("hp-tab", v.name, () => { tab = k; more = false; render(root, id, app); root.querySelector(".hp-tab[aria-pressed=true]").focus({preventScroll: true}); });
        b.setAttribute("aria-pressed", String(k === tab));
        tabs.append(b);
      });
      const square = (name, act, main) => { const b = button("hp-square" + (main ? " main" : ""), undefined, () => act(b)); if (main) b.append(picture(tab)); b.append(el("span", "", name)); grid.append(b); };
      now.list.forEach(([name, to], i) => square(name, () => run(to), i === 0));
      const rest = [...new Set(paths[tab].steps.flatMap(s => s[2]))].filter(c => !now.list.some(([, to]) => to === "#concept-" + c));
      if (more) rest.forEach(c => square(text(concept(c).name), b => openConcept(c, b)));
      const toggle = button("hp-more", more ? "收起来" : `再看 ${rest.length} 个有关的`, () => { more = !more; render(root, id, app); root.querySelector(".hp-more").focus({preventScroll: true}); });
      toggle.setAttribute("aria-expanded", String(more));
      return [title, el("p", "hp-lead", now.lead), tabs, grid, toggle, lookup()];
    }

    function compare() {
      const box = el("div", "hm-compare"), columns = el("div", "hm-columns");
      add(box, el("h1", "", "之前的三个例子"), el("p", "hm-lead", "留着给你对照。点进去还是可以试。"));
      olds.forEach(h => {
        const n = notes[h], column = el("section", "hm-column"), frame = button("hm-frame", undefined, () => go("#" + h)), inside = el("div", "hm-inside " + h);
        frame.setAttribute("aria-label", "打开" + n.name);
        inside.inert = true; inside.setAttribute("aria-hidden", "true");
        render(inside, h, app, true);
        frame.append(inside);
        const facts = el("dl");
        [["好处", n.good], ["代价", n.price]].forEach(([k, v]) => facts.append(el("dt", "", k), el("dd", "", v)));
        const source = el("a", "", n.like); source.href = n.url; source.target = "_blank"; source.rel = "noopener";
        add(column, el("h2", "", n.name), el("p", "", n.how), frame, button("hm-try", "点进去试", () => go("#" + h)), facts, source);
        columns.append(column);
      });
      box.append(columns);
      const fit = new ResizeObserver(() => columns.querySelectorAll(".hm-frame").forEach(f => { const w = innerWidth < 761 ? 390 : 1080; f.firstChild.style.width = w + "px"; f.firstChild.style.zoom = f.clientWidth / w; }));
      fit.observe(columns);
      return [box];
    }

    root.replaceChildren(...{"compare": compare, "home-1": first, "home-2": second, "home-3": third, "home-4": fourth, "fix": () => [steps("fix")]}[id]());
  }

  // The strip above the site, which belongs to the comparison and not to the site.
  function strip(page, {el, button, go}) {
    if (homes.includes(page) || page === "compare" || (page === "map" && last === "map")) last = page;
    let node = document.querySelector(".hm-strip");
    if (!node) { node = el("nav", "hm-strip"); node.setAttribute("aria-label", "首页例子"); document.body.prepend(node); }
    const row = el("div", "hm-strip-row"), group = olds.includes(last) ? "compare" : last;
    [["home-4", "新的：紫色版"], ["compare", "之前的三个例子"], ["map", "现在的首页"]].forEach(([to, name]) => {
      const b = button("", name, () => { last = to; tab = "make"; more = false; goal = answer = null; mapOpen = false; if (location.hash === "#" + to) { strip(to, {el, button, go}); HomeMock.redraw?.(); } else go("#" + to); });
      if (to === group) b.setAttribute("aria-current", "page");
      row.append(b);
    });
    node.replaceChildren(row);
    if (olds.includes(page)) node.append(el("p", "", notes[page].name + "。" + notes[page].how));
    document.body.classList.toggle("purple", last === "home-4");
    side(page, {el, button, go});
    document.body.dataset.page = page;
  }
  // The menu at the side, in place of the list under the title. Small screens keep that list.
  function side(page, {el, button, go}) {
    document.querySelector(".hp-side")?.remove();
    if (last !== "home-4") return;
    const node = el("nav", "hp-side"); node.setAttribute("aria-label", "网站菜单");
    node.append(el("strong", "hp-name", "IT Learning Platform"));
    const draw = {"home-4": "M4 11 12 4l8 7v9h-5v-6H9v6H4z", start: "M12 5v14M5 12h14", tours: "M6 19a2 2 0 1 0 0-.1M18 5a2 2 0 1 0 0-.1M8 18h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7", terms: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13M15.5 15.5 20 20", map: "M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14", learn: "M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.500 12 6zM12 6v13", language: "M8 7l-5 5 5 5M16 7l5 5-5 5", components: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"};
    [["home-4", "首页"], ["start", "开始一个项目"], ["tours", "实战路线"], ["terms", "名词查询"], ["language", "编程语言"], ["components", "语言差异"], ["learn", "学习方法"], ["map", "全景地图"]].forEach(([to, name]) => {
      const b = button("hp-item", undefined, () => go("#" + to));
      b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${draw[to]}"/></svg>`;
      b.append(el("span", "", name));
      if (to === page) b.setAttribute("aria-current", "page");
      node.append(b);
    });
    const first = el("div", "hp-first");
    first.append(el("strong", "", "第一次来？"), el("p", "", "跟着一个例子走 12 步。"), button("", "看 Demo", () => HomeMock.demo()));
    node.append(first);
    document.querySelector(".hm-strip").after(node);
  }
  return {render, strip, home: () => homes.includes(last) ? last : "map", isHome: id => homes.includes(id)};
})();
