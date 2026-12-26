// The page for starting a project: where it runs, what matters, which way to build it, and the rules to take along.
// What the reader chooses stays in this browser. The decisions themselves are made in start-rules.js.
//   openConcept(id, opener)  opens the card of a concept
function createStarter({el, button, text, t, openConcept}) {
  const storageKey = "project-path";
  const {levelsOf, optionOf, pathOf, top} = StartRules;
  // path: null means the suggestion is followed.
  const empty = () => ({platform: "web", wants: [], path: null, picks: {}, on: [], off: []});
  let answers = load(), open = new Set(), level = null;   // the parts that are open, and the one level that is
  let page = null, own = null;   // where this is shown, and the reader's own answers while the demo borrows the page

  // Saved answers can come from an older version of the page, so only what still exists is taken over.
  function load() {
    const clean = empty();
    let saved;
    try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch (e) {}
    if (!saved || typeof saved !== "object") return clean;
    const known = (list, from) => Array.isArray(list) ? list.filter(id => from.some(x => x.id === id)) : [];
    if (pathPlatforms.some(p => p.id === saved.platform)) clean.platform = saved.platform;
    if (pathOf(saved.path)?.platform === clean.platform) clean.path = saved.path;
    clean.wants = [...new Set(known(saved.wants, pathAspects))].slice(0, 2);
    clean.on = known(saved.on, startRules);
    clean.off = known(saved.off, startRules);
    if (saved.picks && typeof saved.picks === "object") clean.picks = saved.picks;
    return clean;
  }
  function save() { if (own) return; try { localStorage.setItem(storageKey, JSON.stringify(answers)); } catch (e) {} }

  // The demo shows its example here. Nothing of it is saved, and giveBack() returns what the reader had.
  function lend(example, openLevel) {
    own ??= {answers, open, level};
    answers = {...empty(), ...example};
    open = new Set();
    level = openLevel ?? null;
    render(page);
  }
  function giveBack() {
    if (!own) return;
    ({answers, open, level} = own);
    own = null;
    render(page);
  }

  function change(values) { Object.assign(answers, values); save(); render(page); }

  // Everything is drawn again after each choice. The keyboard, open parts and the panel's scroll stay where they were.
  function render(root) {
    page = root;
    const focused = root.contains(document.activeElement) && document.activeElement.id, scrolled = root.querySelector(".path-levels > ul")?.scrollTop ?? 0;
    const suggested = StartRules.suggest(answers.platform, answers.wants), path = pathOf(answers.path) ?? suggested;
    const layout = el("div", "path-page");
    layout.append(platforms(), wants(), cards(path, suggested), parts(path), rules(path), files(path));
    root.replaceChildren(layout);
    const list = root.querySelector(".path-levels > ul"), row = list.querySelector(".open");
    list.scrollTop = scrolled;
    if (row && focused === row.firstChild.id) list.scrollTop = Math.min(Math.max(scrolled, row.offsetTop + row.offsetHeight - list.clientHeight), row.offsetTop);
    if (focused) document.getElementById(focused)?.focus({preventScroll: true});
  }

  function section(name, title, note, ...content) {
    const box = el("section", name);
    box.append(el("h2", "", t(title)), ...(note ? [el("p", "path-note", note)] : []), ...content);
    return box;
  }
  function pressable(className, id, pressed, action, ...content) {
    const b = button(className, undefined, action);
    b.id = id;
    b.setAttribute("aria-pressed", String(pressed));
    b.append(...content);
    return b;
  }
  const aspectOf = id => pathAspects.find(a => a.id === id);
  // Plus and minus in the words of that strength, such as "+ cheaper".
  function moved(id, steps) {
    const aspect = aspectOf(id);
    return el("span", steps > 0 ? "plus" : "minus", `${(steps > 0 ? "+" : "−").repeat(Math.min(2, Math.abs(steps)))} ${text(steps > 0 ? aspect.better : aspect.worse)}`);
  }
  function remember(details, id) {
    details.open = open.has(id);
    details.addEventListener("toggle", () => { if (details.isConnected) details.open ? open.add(id) : open.delete(id); });
    // The toggle event comes a moment after opening, so a quick next choice would find the part closed again.
    details.firstChild.id = "open-" + id;
    details.firstChild.addEventListener("click", () => { details.open ? open.delete(id) : open.add(id); });
    return details;
  }

  function platforms() {
    const list = el("div", "path-cards"), note = pathPlatforms.find(p => p.id === answers.platform).note;
    list.append(...pathPlatforms.map(p => pressable("path-card", "platform-" + p.id, p.id === answers.platform,
      () => change({platform: p.id, path: null, picks: {}}), el("strong", "", text(p.name)), el("span", "", text(p.lead)))));
    return section("path-platforms", "startWhere", null, list, ...(note ? [el("p", "path-note", text(note))] : []));
  }

  function wants() {
    const chips = el("div", "path-chips"), full = answers.wants.length === 2, words = el("dl", "path-meanings"), more = el("details", "path-more");
    chips.append(...pathAspects.map(({id, name}) => {
      const place = answers.wants.indexOf(id), chosen = place >= 0;
      const chip = pressable("path-chip", "want-" + id, chosen, () => {
        if (chosen) change({wants: answers.wants.filter(x => x !== id)});
        else if (!full) change({wants: [...answers.wants, id]});
      }, chosen ? `${place + 1} ${text(name)}` : text(name));
      if (full && !chosen) chip.setAttribute("aria-disabled", "true");
      return chip;
    }));
    words.append(...pathAspects.map(({name, what}) => { const box = el("div"); box.append(el("dt", "", text(name)), el("dd", "", text(what))); return box; }));
    more.append(el("summary", "", t("startMeanings")), words);
    return section("path-wants", "startWants", t("startWantsNote"), chips, remember(more, "meanings"));
  }

  function cards(path, suggested) {
    const list = el("div", "path-cards"), all = StartRules.ofPlatform(answers.platform);
    const fact = (label, value) => { const line = el("span"); line.append(el("b", "", t(label) + t("colon")), value); return line; };
    list.append(...[suggested, ...all.filter(p => p !== suggested)].map(p => {
      // The levels shown here are those of the suggested parts, the same ones the suggestion is made from.
      const levels = levelsOf(p), used = fact("startUsed", text(p.used));
      used.className = "path-used";
      return pressable("path-card", "path-" + p.id, p === path, () => change({path: p.id, picks: {}}),
        el("span", "path-tag", p === suggested ? t(answers.wants.length ? "startSuggestedFor" : "startSuggested") : ""), el("strong", "", text(p.name)), el("span", "path-made", text(p.made)),
        el("span", "", text(p.what)), fact("startFits", text(p.fits)), ...answers.wants.map(id => { const line = el("span", "path-score"); line.append(el("b", "", text(aspectOf(id).name) + t("colon")), t("startOf", {n: levels[id].level, top})); return line; }), used);
    }));
    return section("path-choice", "startPaths", t("startPathsNote"), list);
  }

  function parts(path) {
    const side = el("div", "path-side"), list = el("div");
    const effects = list => {
      const lines = el("ul", "path-effects");
      lines.append(...list.map(([id, steps, reason]) => { const line = el("li"); line.append(el("strong", "", text(aspectOf(id).name)), " ", moved(id, steps), el("span", "path-why", text(reason))); return line; }));
      return lines;
    };
    const itself = el("section", "path-part");
    itself.append(el("h3", "", t("startItself", {name: text(path.name)})), effects(path.effects));
    if (path.source) {
      const line = el("p", "path-note", t("startSource") + t("colon")), link = el("a", "", path.source.title);
      link.href = path.source.url; link.target = "_blank"; link.rel = "noopener noreferrer";
      line.append(link);
      itself.append(line);
    }
    list.append(itself, ...path.parts.map(part => {
      const box = el("section", "path-part"), chips = el("div", "path-chips"), now = optionOf(part, answers.picks), card = button("mini-btn", t("startCard"), () => openConcept(part.card, card));
      box.dataset.part = part.id;
      card.id = "card-" + part.id;
      chips.append(...part.options.map(o => pressable("path-chip", `${part.id}-${o.id}`, o === now, () => change({picks: {...answers.picks, [part.id]: o.id}}), text(o.name))));
      box.append(el("h3", "", text(part.name)), chips, effects(now.effects), card);
      return box;
    }));
    side.append(list, levels(path));
    return section("path-parts", "startParts", null, side);
  }

  // ---- The levels. Only one is open at a time, so the panel never grows by more than one list. ----
  function levels(path) {
    const box = el("aside", "path-levels"), list = el("ul"), all = levelsOf(path, answers.picks);
    list.append(...pathAspects.map(({id, name}) => {
      const {level: n, total, sum} = all[id], row = el("li", "level"), bar = el("span", "level-bar"), word = el("span", "level-word");
      const head = button("", undefined, () => { level = level === id ? null : id; render(page); });
      row.classList.toggle("open", level === id);
      row.classList.toggle("mine", answers.wants.includes(id));
      bar.setAttribute("role", "img");
      bar.setAttribute("aria-label", t("startOf", {n, top}));
      for (let i = 1; i <= top; i++) bar.append(el("i", i <= n ? "on" : ""));
      if (n !== StartRules.middle) word.append(moved(id, n - StartRules.middle));
      head.id = "level-" + id;
      head.setAttribute("aria-expanded", String(level === id));
      head.append(el("span", "level-arrow"), el("span", "level-name", text(name)), bar, word);
      row.append(head);
      if (level === id) {
        const lines = el("ul", "level-sum"), line = (number, className, title, why) => {
          const item = el("li"), words = el("span");
          words.append(el("strong", "", title), ...(why ? [el("span", "path-why", why)] : []));
          item.append(el("span", className, number), words);
          return item;
        };
        lines.append(line(String(StartRules.middle), "", t("startMiddle")), ...sum.map(e => line(`${e.steps > 0 ? "+" : "−"}${Math.abs(e.steps)}`, e.steps > 0 ? "plus" : "minus", text(e.from), text(e.reason))),
          line("=", "", t("startOf", {n, top}), !sum.length ? t("startNothing") : total > n ? t("startStops", {total, n}) : total < n ? t("startStopsLow", {total, n}) : null));
        row.append(lines);
      }
      return row;
    }));
    box.append(el("h3", "", t("startLevels")), list, el("p", "path-note", t("startLevelsNote")));
    box.setAttribute("aria-label", t("startLevels"));
    return box;
  }

  // ---- The rules and their files ----
  function rules(path) {
    const list = el("ul", "path-rules"), chosen = StartRules.chosenRules(path, answers);
    list.append(...StartRules.offered(path, answers.picks).map(rule => {
      const item = el("li"), label = el("label"), box = el("input");
      box.type = "checkbox"; box.id = "rule-" + rule.id; box.checked = chosen.includes(rule.id);
      box.addEventListener("change", () => {
        const without = key => answers[key].filter(id => id !== rule.id);
        change(box.checked ? {on: [...without("on"), rule.id], off: without("off")} : {on: without("on"), off: [...without("off"), rule.id]});
      });
      label.append(box, el("strong", "", text(rule.name)), el("span", "", text(rule.why)), el("span", "", t("startRuleStops") + t("colon") + text(rule.stops)));
      item.append(label);
      return item;
    }));
    return section("path-guard", "startRulesTitle", t("startRulesNote"), list);
  }

  function files(path) {
    const chosen = StartRules.chosenRules(path, answers), list = StartRules.files(path, chosen, text), installs = StartRules.installs(path, chosen), box = el("div");
    if (chosen.includes("border")) box.append(el("p", "path-note", t("startFolders", {list: [path.kit.from.pathNot ?? path.kit.from.path, ...(path.kit.to.path.startsWith("^") ? [path.kit.to.path] : [])].map(x => x.slice(1)).join(t("listSeparator"))})));
    if (installs.length) box.append(el("pre", "path-line", installs.join("\n")));
    box.append(...list.map(file => fileBox(file.name, file.note && t(file.note), file.text)));
    const brief = fileBox(t("startBrief"), t("startBriefNote"), StartRules.brief(path, answers.picks, chosen, text, t), "brief");
    brief.classList.add("path-brief");
    const over = button("clear-btn", t("startClear"), () => { answers = empty(); open.clear(); level = null; save(); render(page); scrollTo({top: 0, behavior: "instant"}); document.getElementById("platform-web").focus({preventScroll: true}); });
    return section("path-files", "startFiles", t(!list.length ? "startNoFiles" : installs.length ? "startFilesNote" : "startFilesPlain"), box, brief, over);
  }

  function fileBox(name, note, content, id = name) {
    const box = el("details", "path-file"), body = el("pre", "", content), said = el("p", "path-said"), copy = button("entry-btn", t("startCopy"), async () => {
      try {
        await navigator.clipboard.writeText(content);
        said.textContent = t("startCopied");
      } catch (e) {
        // Some browsers do not allow copying from a local file. The text is selected, so one key is enough.
        getSelection().selectAllChildren(body);
        said.textContent = t("startCopyYourself");
      }
    });
    said.setAttribute("aria-live", "polite");
    body.tabIndex = 0;
    body.setAttribute("aria-label", name);
    box.append(el("summary", "", name), ...(note ? [el("p", "", note)] : []), body, copy, said);
    return remember(box, id);
  }

  return {render, lend, giveBack};
}
