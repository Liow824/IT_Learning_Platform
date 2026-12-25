// The map pages, the page for starting a project and the concept card. The page passes in its own helpers as "app":
//   el, button            make elements
//   locale()              "en" or "zh-CN"
//   go(address, replace)  change the address after # and show what it stands for
//   showCard(card)        put a card in the dialog and open it
//   returnFocusTo(node)   where the keyboard goes when the dialog closes
//   dialogOpen()          whether a dialog is in front of the page
//   showLanguage(language, back), showTechnology(language, technology)   the older dialogs
//   languages, languageText   the language catalogue
//   pagesAbout(region)    buttons for the older pages that belong to a region
function createMapPages(app) {
  const {el, button, go} = app;
  const text = value => MapLogic.textOf(value, app.locale());
  const t = (key, values = {}) => text(mapText[key]).replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
  const isChinese = () => app.locale() === "zh-CN";
  const conceptById = id => mapConcepts.find(c => c.id === id);
  const regionById = id => mapRegions.find(r => r.id === id);
  const regionOf = id => regionById(conceptById(id).region);
  const names = ids => ids.map(id => text(conceptById(id).name)).join(t("listSeparator"));
  const openRegion = id => go(`#region-${id}`);
  const openConcept = (id, opener) => { app.returnFocusTo(opener); go(`#concept-${id}`); };
  const terms = MapLogic.buildTerms({concepts: mapConcepts, languages: app.languages, languageText: app.languageText});

  const starter = createStarter({el, button, text, t, locale: app.locale, openConcept});
  const demo = createDemo({el, button, text, t, go, starter});

  // What the reader was doing, kept while they look elsewhere or switch the language.
  let selected = null, query = "", termRegion = "", marked = null;

  // ---- The whole map ----
  function wholeMap(root) {
    const clear = () => { selected = null; board.select(null); }, readout = createReadout(clear);
    const board = createBoard({el, button, text, t, openRegion, open: openConcept, clear, pointed: id => readout.show(id, selected)});
    const note = el("p", "board-note", t("boardNote", {concepts: mapConcepts.length, regions: mapRegions.length}));
    root.replaceChildren(entry(), readout.node, board.node, note);
    board.select(selected);
    return board;
  }

  function entry() {
    const box = el("div", "map-entry"), routes = el("div", "entry-routes"), list = el("div", "entry-list");
    mapTours.forEach(tour => list.append(button("entry-btn", text(tour.name), () => go(`#tour-${tour.id}-1`))));
    routes.append(el("p", "entry-label", t("firstVisit")), list);
    const form = el("form", "lookup"), label = el("label", "entry-label", t("lookupLabel")), input = el("input"), submit = el("button", "entry-btn", t("lookupButton"));
    input.type = "search"; input.id = "lookupInput"; input.placeholder = t("lookupHint"); input.autocomplete = "off";
    label.htmlFor = input.id;
    submit.type = "submit";
    form.append(label, input, submit);
    form.addEventListener("submit", e => { e.preventDefault(); query = input.value; termRegion = ""; go("#terms"); });
    const start = button("entry-btn main-btn start-project", t("starterEntry"), () => go("#start")), watch = button("entry-btn demo-btn", t("demoEntry"), demo.start);
    const first = el("div", "entry-first");
    first.append(start, watch);
    box.append(first, routes, form);
    return box;
  }

  // The strip above the board: explains the three kinds of line, and names what a concept is connected to.
  function createReadout(onClear) {
    const node = el("div", "readout"), title = el("div", "readout-title"), name = el("strong"), hint = el("span");
    const clear = button("clear-btn", t("clear"), onClear);
    title.append(name, hint, clear);
    const columns = [["before", "linkBefore", "exampleBefore", {basis: "shortBasis", next: "shortNext"}],
      ["shapes", "linkShapes", "exampleShapes", {limits: "shortLimits", limited: "shortLimited"}],
      ["with", "linkWith", "exampleWith", {partner: "shortPartner"}]].map(([type, label, example, roles]) => {
      const column = el("div", `readout-column ${type}`), body = el("div", "readout-names");
      column.append(el("div", "readout-key", t(label)), body);
      return {column, body, example, roles};
    });
    node.append(title, ...columns.map(c => c.column));
    function show(id, kept) {
      const c = id && conceptById(id), all = c ? MapLogic.relationsOf(id, mapLinks) : [];
      name.textContent = c ? text(c.name) : t("readoutTitle");
      hint.textContent = c ? text(c.question) : t("readoutHint");
      clear.hidden = !c || id !== kept;
      columns.forEach(({column, body, example, roles}) => {
        const lines = Object.entries(roles).map(([role, label]) => [label, all.filter(r => r.role === role).map(r => r.id)]).filter(([, ids]) => ids.length);
        body.replaceChildren(...(c ? lines.map(([label, ids]) => el("p", "", t(label, {names: names(ids)}))) : [el("p", "readout-example", t(example))]));
        column.classList.toggle("empty", Boolean(c) && !lines.length);
      });
    }
    return {node, show};
  }

  // ---- One region ----
  function regionPage(root, id) {
    const region = regionById(id), own = mapConcepts.filter(c => c.region === id), page = el("div", "region-page");
    page.style.setProperty("--accent", region.accent);

    const tabs = siblings(t("regionTabs"), button("back-btn", t("backToMap"), () => go("#map")), mapRegions.map(r => {
      const b = button(r.role === "band" ? "tab dot of-band" : "tab dot", text(r.name), () => openRegion(r.id));
      b.style.setProperty("--accent", r.accent);
      return [b, r.id === id];
    }));

    const head = el("div", "region-head");
    head.append(el("h2", "", text(region.name)), el("p", "region-lead", text(region.question)), el("p", "region-intro", text(region.intro)));
    if (region.role === "band") head.append(el("p", "region-intro", t("bandNote")));

    const tiles = el("div", "concept-tiles");
    own.forEach(c => {
      const b = button("concept-tile", undefined, () => openConcept(c.id, b)), options = el("span", "tile-options");
      b.dataset.concept = c.id;
      c.options.forEach(o => options.append(el("span", "", text(o.name))));
      b.append(el("span", "tile-kind", t(c.kind)), el("strong", "", text(c.name)), el("span", "tile-question", text(c.question)), options);
      tiles.append(b);
    });

    page.append(tabs, head, tiles, ...olderPages(id), regionLinks(id), neighbours(region));
    root.replaceChildren(page);
  }

  function olderPages(id) {
    const buttons = app.pagesAbout(id), box = el("section", "region-links"), list = el("div", "start-actions");
    if (!buttons.length) return [];
    list.append(...buttons);
    box.append(el("h3", "", t("olderPages")), list);
    return [box];
  }

  // The way back, followed by the pages next to this one.
  function siblings(label, back, tabs) {
    const nav = el("nav", "tabs");
    nav.setAttribute("aria-label", label);
    nav.append(back, ...tabs.map(([tab, current]) => { if (current) tab.setAttribute("aria-current", "page"); return tab; }));
    return nav;
  }

  function regionLinks(id) {
    const box = el("section", "region-links"), groups = el("div", "region-link-groups");
    box.append(el("h3", "", t("regionLinks")), groups);
    mapRegions.filter(r => r.id !== id).forEach(other => {
      const links = mapLinks.filter(([from, , to]) => {
        const pair = [regionOf(from).id, regionOf(to).id];
        return pair.includes(id) && pair.includes(other.id);
      });
      if (!links.length) return;
      const group = el("div", "region-link-group"), list = el("ul");
      group.style.setProperty("--accent", other.accent);
      links.forEach(([from, type, to, why]) => {
        const item = el("li", type), pair = el("div", "link-pair"), arrow = el("span", "link-arrow");
        const end = conceptId => { const b = button("link-end", text(conceptById(conceptId).name), () => openConcept(conceptId, b)); return b; };
        arrow.setAttribute("role", "img");
        arrow.setAttribute("aria-label", t({before: "linkBefore", shapes: "linkShapes", with: "linkWith"}[type]));
        arrow.title = arrow.getAttribute("aria-label");
        pair.append(end(from), arrow, end(to));
        item.append(pair, el("p", "", text(why)));
        list.append(item);
      });
      group.append(el("h4", "", text(other.name)), list);
      groups.append(group);
    });
    return box;
  }

  function neighbours(region) {
    const layers = mapRegions.filter(r => r.role === "layer"), i = layers.indexOf(region), box = el("div", "neighbours");
    const step = (key, other, why) => {
      const b = button("neighbour", undefined, () => openRegion(other.id));
      b.style.setProperty("--accent", other.accent);
      b.append(el("strong", "", t(key, {name: text(other.name)})), el("span", "", text(why)));
      box.append(b);
    };
    if (i > 0) step("previousLayer", layers[i - 1], layers[i - 1].next);
    if (i >= 0 && i < layers.length - 1) step("nextLayer", layers[i + 1], region.next);
    return box;
  }

  // ---- Routes ----
  function tourList(root) {
    const list = el("div", "tour-list");
    mapTours.forEach(tour => {
      const b = button("tour-item", undefined, () => go(`#tour-${tour.id}-1`)), words = el("span", "tour-words"), strip = el("span", "tour-strip");
      words.append(el("strong", "", text(tour.name)), el("span", "", text(tour.intro)));
      strip.setAttribute("aria-hidden", "true"); // the regions the route passes through, in order
      tour.steps.forEach(([id]) => { const s = el("i"); s.style.background = regionOf(id).accent; strip.append(s); });
      b.append(words, strip, el("span", "tour-count", t("stepCount", {n: tour.steps.length})));
      list.append(b);
    });
    root.replaceChildren(el("p", "learn-intro", text(mapShop.intro)), list);
  }

  // One route. Built once; walking it only changes the step, so the page does not jump.
  function createTour(root, id) {
    const tour = mapTours.find(x => x.id === id), total = tour.steps.length, ids = tour.steps.map(([x]) => x);
    let n = 1;
    const to = step => { if (step >= 1 && step <= total) go(`#tour-${id}-${step}`, true); };
    const page = el("div", "tour-page"), head = el("div", "tour-head");
    head.append(el("h2", "", text(tour.name)), el("p", "region-intro", text(tour.intro)));

    const panel = el("section", "tour-step"), words = el("div", "tour-step-text"), actions = el("div", "tour-actions");
    const count = el("p", "tour-count"), name = el("h3"), story = el("p", "tour-story");
    words.setAttribute("aria-live", "polite");
    words.append(count, name, story);
    const previous = button("entry-btn", t("previousStep"), () => to(n - 1));
    const next = button("entry-btn main-btn", "", () => n < total ? to(n + 1) : go("#tours"));
    const card = button("entry-btn open-card", t("openCard"), () => openConcept(ids[n - 1], card));
    actions.append(previous, next, card);
    panel.append(words, actions);

    const journey = createJourney({el, button, text, t, openRegion, open: to}, ids);
    const list = el("ol", "tour-steps");
    const lines = tour.steps.map(([stepId, what], i) => {
      const item = el("li"), b = button("tour-line", undefined, () => to(i + 1));
      b.style.setProperty("--accent", regionOf(stepId).accent);
      b.append(el("span", "step-number", String(i + 1)), el("strong", "", text(conceptById(stepId).name)), el("span", "", text(what)));
      item.append(b);
      list.append(item);
      return b;
    });
    const tabs = siblings(t("tourTabs"), button("back-btn", t("allTours"), () => go("#tours")),
      mapTours.map(x => [button("tab", text(x.name), () => go(`#tour-${x.id}-1`)), x.id === id]));
    page.append(tabs, head, panel, journey.node, el("h3", "tour-list-title", t("wholeTour")), list);
    root.replaceChildren(page);

    function show(step) {
      n = step;
      panel.style.setProperty("--accent", regionOf(ids[n - 1]).accent);
      count.textContent = t("stepOf", {n, total});
      name.textContent = text(conceptById(ids[n - 1]).name);
      story.textContent = text(tour.steps[n - 1][1]);
      next.textContent = t(n < total ? "nextStep" : "anotherTour");
      if (n === 1 && document.activeElement === previous) next.focus();
      previous.disabled = n === 1;
      lines.forEach((b, i) => { if (i + 1 === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      journey.show(n);
    }
    return {id, page, locale: app.locale(), show, move: by => to(n + by)};
  }

  // ---- Looking up a word ----
  function termsPage(root) {
    const bar = el("div", "term-bar"), input = el("input"), select = el("select"), count = el("p", "term-total"), list = el("ul", "term-list");
    input.type = "search"; input.id = "termSearch"; input.value = query; input.placeholder = t("lookupHint"); input.autocomplete = "off";
    select.id = "termRegion";
    select.append(new Option(t("allRegions"), ""), ...mapRegions.map(r => new Option(text(r.name), r.id)));
    select.value = termRegion;
    const field = (key, control) => { const l = el("label", "", t(key)); l.htmlFor = control.id; const box = el("div", "term-field"); box.append(l, control); return box; };
    bar.append(field("searchLabel", input), field("regionLabel", select));
    count.setAttribute("aria-live", "polite");

    const update = () => {
      query = input.value; termRegion = select.value;
      const found = MapLogic.searchTerms(terms, query, app.locale()).filter(term => !termRegion || (term.concept && regionOf(term.concept).id === termRegion));
      count.textContent = found.length ? t("wordCount", {n: found.length}) : t("nothingFound", {word: query.trim()});
      list.replaceChildren(...found.map(termRow));
    };
    input.addEventListener("input", update);
    select.addEventListener("change", update);
    update();
    root.replaceChildren(bar, count, list);
  }

  function termRow(term) {
    const c = term.concept && conceptById(term.concept), item = el("li");
    const type = {concept: "typeConcept", option: c?.kind === "decision" ? "typeChoice" : "typeTerm", product: "typeTool", language: "typeLanguage"}[term.type];
    const b = button("term", undefined, () => openTerm(term, b)), name = el("span", "term-name");
    b.style.setProperty("--accent", c ? regionOf(c.id).accent : regionById("language").accent);
    name.append(el("strong", "", text(term.name)), el("small", "", t(type)));
    const place = term.type === "concept" ? text(regionOf(c.id).name)
      : c ? t("explainedIn", {name: text(c.name)}) : t("explainedIn", {name: term.type === "language" ? t("catalogue") : term.language});
    const option = term.type === "product" && c && c.options.find(o => o.name === term.option);
    b.append(name, el("span", "term-what", term.what ? text(term.what) : t("exampleOf", {name: text(option.name)})), el("span", "term-place", place));
    item.append(b);
    return item;
  }

  function openTerm(term, opener) {
    if (term.concept) {
      marked = term.option ?? (term.type === "option" ? term.name : null);
      return openConcept(term.concept, opener);
    }
    app.returnFocusTo(opener);
    const language = app.languages.find(l => l.name === term.language);
    if (term.type === "language") app.showLanguage(language);
    else app.showTechnology(language, language.technologies.find(x => x.name === text(term.name)));
  }

  // ---- What the page calls ----
  let board = null, tour = null;
  document.addEventListener("keydown", e => {
    const by = {ArrowLeft: -1, ArrowRight: 1}[e.key];
    if (!by || !tour || app.dialogOpen() || e.altKey || e.ctrlKey || e.metaKey || e.target.closest("input, select")) return;
    e.preventDefault();
    tour.move(by);
  });

  const pages = {
    // Fills one page for an address such as {page: "map", region: "backend"}.
    render(root, route) {
      board = null;
      if (route.tour) {
        if (tour?.id !== route.tour || tour.locale !== app.locale() || !root.contains(tour.page)) tour = createTour(root, route.tour);
        return tour.show(route.step);
      }
      tour = null;
      if (route.region) regionPage(root, route.region);
      else if (route.page === "map") board = wholeMap(root);
      else if (route.page === "start") starter.render(root);
      else if (route.page === "tours") tourList(root);
      else termsPage(root);
    },
    // Called when a page outside the map is shown.
    leave() { board = tour = null; },
    openCard(id) {
      selected = id;
      board?.select(id);
      if (board) app.returnFocusTo(board.chip(id));
      app.showCard(conceptCard({
        el, button, text, t, isChinese, openRegion, openConcept: other => go(`#concept-${other}`),
        openLanguage: (name, from) => app.showLanguage(app.languages.find(l => l.name === name),
          {label: t("backToCard", {name: text(from.name)}), action: () => pages.openCard(id)})
      }, conceptById(id), marked && MapLogic.textOf(marked, "en")));
      marked = null;
    },
    // A button to one place on the map, such as "region-backend" or "concept-caching", for the pages outside it.
    placeButton(place) {
      const region = mapRegions.find(r => place === `region-${r.id}`), concept = mapConcepts.find(c => place === `concept-${c.id}`);
      const b = button("mini-btn dot place", text((region ?? concept).name), () => region ? openRegion(region.id) : openConcept(concept.id, b));
      b.style.setProperty("--accent", (region ?? regionOf(concept.id)).accent);
      return b;
    },
    // Where a tool of the language catalogue is explained on the map, if it is there.
    placeOf(name) {
      const term = terms.find(x => x.concept && MapLogic.textOf(x.name, "en") === name);
      return term && {label: t("onTheMap"), open: () => { marked = term.option ?? term.name; go(`#concept-${term.concept}`); }};
    }
  };
  return pages;
}
