// The page for reviewing an app that already exists: choose its folder, see what is loose, repair it, and take the rule along.
// The folder is read in this browser. What is kept are findings such as "tests: missing", never the text of a file.
// The decisions themselves are made in review-rules.js.
function createReviewer({el, button, text, t}) {
  const storageKey = "project-review";
  const {section, aspectOf, remember, keepPlace, levelPanel, copier, fileBox} = createPathParts({el, button, text, t});
  const {stateOf, commandsOf, filled, listed} = ReviewRules;
  const empty = () => ({name: "", app: 0, apps: [], failed: [], notes: {}});
  let review = load(), own = null;   // own: the reader's review while the example is on the page
  let open = new Set(), level = null, page = null, message = "", troubles = {};

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved?.version === 1 && saved.apps.length && saved.apps[saved.app]) return saved;
    } catch (e) {}
    return empty();
  }
  function save() { if (own) return; try { localStorage.setItem(storageKey, JSON.stringify({...review, version: 1})); } catch (e) {} }

  const app = () => review.apps[review.app];
  const notes = () => review.notes[app().root] ??= ReviewRules.emptyNotes();
  function change(action) { action(notes()); message = ""; save(); render(page); }
  function show(values, focus = "review-title") {
    review = {...empty(), ...values};
    open = new Set(); level = null; troubles = {};
    save();
    render(page);
    document.getElementById(focus)?.focus({preventScroll: true});
  }

  async function readFolder(list) {
    if (!list.length) return;
    const files = [...list].map(file => ({path: file.webkitRelativePath.split("/").slice(1).join("/"), text: () => file.text()})), name = list[0].webkitRelativePath.split("/")[0];
    message = t("reviewReading");
    render(page);
    const {apps, failed} = await ReviewRules.read(files), again = !own && review.name === name;
    // The files say themselves whether a repair is there, so after reading again only the answers they cannot give are kept.
    const kept = again ? Object.fromEntries(Object.entries(review.notes).map(([root, n]) => [root, {...n, fixed: n.fixed.filter(id => reviewChecks.find(c => c.id === id)?.command)}])) : {};
    message = again ? t("reviewReadAgain") : "";
    own = null;
    show({name, apps, failed, notes: kept, app: again ? Math.max(0, apps.findIndex(a => a.root === app().root)) : 0});
  }
  async function example() {
    const {apps} = await ReviewRules.read(Object.entries(reviewExample.files).map(([path, content]) => ({path, text: async () => content})));
    own = review;
    message = "";
    show({name: text(reviewExample.name), apps});
  }

  // ---- The page ----
  function render(root) {
    page = root;
    const restore = keepPlace(root), layout = el("div", "path-page");
    layout.append(...(review.apps.length ? [about(), findings(), guard()] : [choose()]));
    root.replaceChildren(layout);
    restore();
  }

  function status() {
    const line = el("p", "path-note review-status", message);
    line.setAttribute("role", "status");
    return line;
  }
  function picker(className, label) {
    const input = el("input"), pick = button(className, label, () => input.click());
    input.type = "file"; input.webkitdirectory = true; input.hidden = true;
    input.addEventListener("change", () => readFolder(input.files));
    pick.id = "review-pick";
    return [pick, input];
  }
  const act = (id, label, action, className = "mini-btn") => { const b = button(className, label, action); b.id = id; return b; };

  function choose() {
    const row = el("div", "review-buttons"), files = el("details", "path-more"), kinds = el("div", "path-chips"), hand = el("details", "path-more");
    row.append(...picker("entry-btn main-btn", t("reviewPick")), act("review-example", t("reviewExample"), example, "entry-btn"));
    files.append(el("summary", "", t("reviewWhatOpens")), el("p", "path-note", t("reviewOpens")), el("p", "path-note", t("reviewNeverOpens")));
    kinds.append(...["ts", "flutter", "dotnet", "other"].map(type => act("hand-" + type, t("reviewKind_" + type), () => { message = ""; show({name: t("reviewByHandName"), apps: [ReviewRules.byHand(type)]}); }, "path-chip")));
    hand.append(el("summary", "", t("reviewByHand")), el("p", "path-note", t("reviewByHandNote")), kinds);
    return section("review-choose", "reviewChoose", t("reviewPrivate"), el("p", "path-note", t("reviewUploadWord")), row, status(), remember(files, "opens", open), remember(hand, "hand", open));
  }

  function about() {
    const box = el("section", "review-about"), title = el("h2", "", review.name), row = el("div", "review-buttons"), keeps = app().keeps.map(nameOf);
    title.id = "review-title"; title.tabIndex = -1;
    box.append(title);
    if (own) box.append(el("p", "path-note", text(reviewExample.about) + " " + t("reviewIsExample")));
    if (review.apps.length > 1) {
      const label = el("label", "review-which", t("reviewWhich", {n: review.apps.length}) + " "), select = el("select");
      select.id = "review-app";
      select.append(...review.apps.map((a, i) => { const o = el("option", "", a.root || t("reviewMainFolder")); o.value = i; return o; }));
      select.value = review.app;
      select.addEventListener("change", () => { review.app = Number(select.value); level = null; message = ""; troubles = {}; save(); render(page); });
      label.append(select);
      box.append(label);
    }
    if (keeps.length) { const line = el("p", "review-keeps"); line.append(el("strong", "", t("reviewKeeps") + t("colon")), keeps.join(t("listSeparator")) + t("stop"), t("reviewKeepsWhy")); box.append(line); }
    if (review.failed.length) box.append(el("p", "path-note", t("reviewFailed", {files: review.failed.join(t("listSeparator"))})));
    if (own) row.append(act("review-leave", t("reviewLeave"), () => { const back = own; own = null; message = ""; show(back, back.apps.length ? "review-title" : "review-pick"); }, "entry-btn"));
    else row.append(...picker("entry-btn", t(app().seen.tests || review.apps.length > 1 ? "reviewPickAgain" : "reviewPick")), act("review-clear", t("startClear"), () => { message = ""; show(empty(), "review-pick"); }, "clear-btn"));
    box.append(row, status());
    return box;
  }
  // A product is known by its name. A kind, such as "Relational", needs the word it belongs to.
  function nameOf([id, option]) {
    const concept = mapConcepts.find(c => c.id === id), name = concept?.options.find(o => MapLogic.textOf(o.name, "en") === option)?.name ?? option;
    return typeof name === "string" ? name : text(concept.name) + t("colon") + text(name);
  }

  function findings() {
    const all = ReviewRules.offered(app()).map(check => ({check, ...stateOf(check, app(), notes())})), count = state => all.filter(x => x.state === state).length;
    const side = el("div", "path-side"), list = el("div"), levels = ReviewRules.levelsOf(app(), notes()), loose = count("loose"), unknown = count("unknown");
    const box = el("section", "review-findings");
    box.append(el("h2", "", loose ? t(loose === 1 ? "reviewLooseOne" : "reviewLoose", {n: loose}) : t(unknown ? "reviewNoneYet" : "reviewDone")), el("p", "path-note", unknown ? t(unknown === 1 ? "reviewUnknownOne" : "reviewUnknown", {n: unknown}) : t("reviewOrder")));
    for (const group of reviewGroups) {
      const own = all.filter(x => x.check.group === group.id);
      if (!own.length) continue;
      const part = el("section", "review-group");
      part.append(el("h3", "", text(group.name)), el("p", "path-note", text(group.why)), ...own.map(item));
      list.append(part);
    }
    side.append(list, levelPanel(t("reviewLevels"), Object.entries(levels).map(([id, values]) => ({aspect: aspectOf(id), ...values})), level, id => { level = level === id ? null : id; render(page); }, t("reviewLevelsNote")));
    box.append(side);
    return box;
  }

  function item({check, state, proof}) {
    const box = el("section", "review-item " + state), {id} = check, commands = commandsOf(app(), notes()), row = el("div", "review-buttons");
    const title = el("h4", "", state === "unknown" ? t("reviewAsk_" + id) : text(["fine", "fixed"].includes(state) && !(id === "shape" && state === "fixed") ? check.fine : check.loose));
    box.dataset.check = id;
    box.append(el("span", "review-state", t(id === "shape" && state === "fixed" ? "reviewState_recorded" : "reviewState_" + state)), title);
    if (proof && state !== "fixed") box.append(el("p", "review-proof", t(proof[0], listed(proof[1], t))));
    const files = () => ReviewRules.filesFor(check, app(), notes(), text).map(file => fileBox(file.name, file.note && t(file.note), file.text, open, `${id}-${file.name}`));

    if (state === "loose") {
      const steps = el("ol", "review-steps");
      steps.append(...check.steps.map(step => { const line = el("li"); line.append(...withCode(text(step), commands)); return line; }));
      box.append(el("p", "", text(check.risk)), steps, ...(id === "tests" && commands.tools.tests ? [line(commands.tools.tests, "tests-tool")] : []), ...files());
      box.append(fileBox(t("reviewBrief"), t("reviewBriefNote"), ReviewRules.brief(check, app(), notes(), text, t), open, id + "-brief"));
      box.lastChild.classList.add("path-brief");
      row.append(act("done-" + id, t(id === "shape" ? "reviewRecorded" : check.rules.length ? "reviewFixed" : "reviewFixedPlain"), () => change(n => { n.fixed.push(id); delete n.answers[id]; }), "entry-btn"),
        act("accept-" + id, t("reviewAccept"), () => change(n => { n.answers[id] = "accepted"; })));
    }
    if (state === "unknown") {
      box.append(el("p", "", text(check.look)));
      if (check.command) box.append(...ask(check, commands, files));
      else row.append(act("there-" + id, t("reviewThere"), () => change(n => { n.answers[id] = "there"; })), act("missing-" + id, t("reviewMissing"), () => change(n => { n.answers[id] = "missing"; })));
    }
    // The check at the end of the page needs this file, also when nothing was found.
    if (id === "shape" && ["fine", "fixed"].includes(state) && notes().results.shape) box.append(...files());
    if (["fixed", "accepted"].includes(state)) row.append(act("done-" + id, t("reviewUndo"), () => change(n => { n.fixed = n.fixed.filter(x => x !== id); delete n.answers[id]; })));
    else if (notes().results[id] || proof?.[0] === "seenByHand") row.append(act("again-" + id, t("reviewAskAgain"), () => change(n => { delete n.results[id]; delete n.answers[id]; })));
    if (row.children.length) box.append(row);
    return box;
  }

  // Commands stand out from the sentence they are in.
  const withCode = (words, commands) => words.split(/(\{\w+\}|git rm --cached \.env)/).map(part => part.startsWith("{") || part.startsWith("git ") ? el("code", "", filled(part, commands)) : part);
  function line(content, id) {
    const box = el("div", "review-command"), body = el("pre", "path-line", content);
    body.id = "line-" + id; body.tabIndex = 0;
    box.append(body, ...copier(body, content));
    return box;
  }

  // A check that the reader's own computer does: what to prepare, the command, and a place for what it printed.
  function ask(check, commands, files) {
    const {id} = check, parts = [], field = el("textarea"), label = el("label", "", t("reviewPaste")), row = el("div", "review-buttons"), trouble = el("p", "review-trouble", troubles[id] ? t(troubles[id]) : "");
    const take = value => {
      const result = ReviewRules.parse[id](value);
      troubles[id] = !result ? "reviewUnreadable" : result.nothing ? "reviewNothingRead" : "";
      if (troubles[id]) { message = ""; return render(page); }
      change(n => { n.results[id] = result; n.fixed = n.fixed.filter(x => x !== id); delete n.answers[id]; });
      document.querySelector(`[data-check=${id}] .review-buttons button`)?.focus({preventScroll: true});
    };
    if (id === "shape") {
      if (app().folders.length > 1) parts.push(sides());
      parts.push(el("p", "", t("reviewPrepare")), line(commands.tools.shape, "shape-tool"), ...files());
    }
    parts.push(el("p", "", app().root ? t("reviewRunIn", {folder: app().root}) : t("reviewRun")), line(commands[id], id));
    field.id = "paste-" + id; label.htmlFor = field.id; field.rows = 3; field.spellcheck = false;
    trouble.setAttribute("role", "alert");
    row.append(act("read-" + id, t("reviewReadResult"), () => take(field.value.trim() ? field.value : "?"), "entry-btn"), ...(id === "history" ? [act("none-history", t("reviewPrintedNothing"), () => take(""))] : []),
      ...(own ? [act("sample-" + id, t("reviewUseExample"), () => take(reviewExample.results[id]))] : []));
    parts.push(label, field, trouble, row);
    return parts;
  }

  function sides() {
    const now = ReviewRules.sidesOf(app(), notes()), box = el("div", "review-sides");
    box.append(...["from", "to"].map(key => {
      const label = el("label", "", t(key === "from" ? "reviewFrom" : "reviewTo")), select = el("select");
      select.id = "side-" + key;
      select.append(...["", ...app().folders].map(name => { const o = el("option", "", name || t("reviewNoFolder")); o.value = name; return o; }));
      select.value = now[key];
      select.addEventListener("change", () => change(n => { n.sides = {...now, [key]: select.value}; }));
      label.append(select);
      return label;
    }));
    return box;
  }

  // ---- The rules that guard the app from now on ----
  function guard() {
    const file = ReviewRules.checkFile(app(), notes()), rules = ReviewRules.inPlace(app(), notes()), box = el("div");
    if (file) {
      const list = el("ul", "review-rules");
      list.append(...rules.map(id => { const rule = startRules.find(r => r.id === id), line = el("li"); line.append(el("strong", "", text(rule.name)), t("colon"), text(rule.stops)); return line; }));
      box.append(el("p", "", t("reviewGuards")), list, fileBox(file.name, app().ci === "other" ? t("reviewFileOther") : t("reviewFileNote"), file.text, open));
      if (rules.includes("secrets")) box.append(el("p", "path-note", t("reviewLicence")));
    }
    return section("review-guard", "reviewGuardTitle", t(file ? "reviewGuardNote" : app().type === "other" ? "reviewGuardOther" : "reviewGuardNone"), box);
  }

  return {render};
}
