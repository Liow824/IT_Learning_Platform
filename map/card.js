// The card of one concept, shown in the page's dialog.
//   mark  optional option name (in English) to point out, when the reader came from the word search
function conceptCard({el, button, text, t, isChinese, openConcept, openRegion, openLanguage}, c, mark) {
  const region = mapRegions.find(r => r.id === c.region), decision = c.kind === "decision", d = c.detail;
  const card = el("div", "card");
  card.style.setProperty("--accent", region.accent);
  // The English name helps when the AI or the documentation uses it.
  const nameNodes = value => [el("strong", "", text(value)),
    ...(isChinese() && typeof value !== "string" && value.en !== value.zh ? [englishName(value.en)] : [])];
  function englishName(name) { const n = el("span", "english-name", name); n.lang = "en"; return n; }
  function part(title, ...content) { const s = el("section", "card-part"); s.append(el("h3", "", title), ...content); return s; }
  function row(cls, ...items) { const n = el("div", cls); n.append(...items); return n; }
  const paragraph = value => el("p", "", text(value));

  card.append(header());
  if (d) card.append(row("card-pair", part(t("what"), paragraph(d.what)), part(t("problem"), paragraph(d.problem))));
  card.append(part(t(decision ? "options" : "parts"), decision ? optionTable() : partList()));
  if (d) {
    if (!decision) card.append(row("card-trio", ...["use", "avoid", "cost"].map(key => part(t(key), paragraph(d[key])))));
    const start = part(t(decision ? "startDecision" : "startMechanism"), paragraph(d.start));
    start.classList.add("card-start");
    const shop = part(t("shop"), el("p", "card-example", t("shopNote")), paragraph(d.shop));
    card.append(start, shop, part(t("ai"), row("card-trio ai", ...[["aiTell", d.ai.tell], ["aiAsk", d.ai.ask], ["aiCheck", d.ai.check]].map(([key, value]) => {
      const item = el("div", "ai-item");
      item.append(el("h4", "", t(key)), paragraph(value));
      return item;
    }))));
  } else {
    card.append(el("p", "outline-note", t("outlineNote")));
  }
  card.append(part(t("relations"), relations()), footer());
  return card;

  function header() {
    const head = el("div", "dialog-header"), left = el("div"), trail = el("div", "card-trail"), title = el("h2", "", text(c.name));
    title.id = "detailTitle";
    trail.append(button("card-region", text(region.name), () => openRegion(region.id)), el("span", "card-kind", t(c.kind)));
    left.append(trail, title);
    if (isChinese()) left.append(englishName(c.name.en));
    left.append(el("p", "card-question", text(c.question)));
    head.append(left);
    return head;
  }

  function optionMeaning(o) {
    const nodes = [el("span", "", text(o.what))];
    if (o.examples) nodes.push(el("span", "option-examples", t("examples", {names: o.examples.join(t("listSeparator"))})));
    if (o.languages) {
      const list = el("span", "option-languages");
      o.languages.forEach(name => list.append(button("mini-btn", name, () => openLanguage(name, c))));
      nodes.push(list);
    }
    return nodes;
  }
  function optionClass(o) { return "option" + (mark && MapLogic.textOf(o.name, "en") === mark ? " marked" : ""); }

  function optionTable() {
    const table = el("table", "option-table" + (d ? "" : " short")), head = el("tr"), body = el("tbody"), thead = el("thead");
    const columns = d ? ["colOption", "colWhat", "colPick", "colAvoid", "colCost"] : ["colOption", "colWhat"];
    columns.forEach(key => { const th = el("th", "", t(key)); th.scope = "col"; head.append(th); });
    thead.append(head);
    c.options.forEach(o => {
      const tr = el("tr", optionClass(o)), name = el("th"), what = el("td");
      name.scope = "row";
      name.append(...nameNodes(o.name));
      what.append(...optionMeaning(o));
      tr.append(name, what);
      if (d) ["pick", "avoid", "cost"].forEach(key => tr.append(el("td", "", text(o[key]))));
      [...tr.children].forEach((cell, i) => { cell.dataset.label = t(columns[i]); });
      body.append(tr);
    });
    table.append(thead, body);
    return table;
  }

  function partList() {
    const list = el("dl", "part-list");
    c.options.forEach(o => {
      const item = el("div", optionClass(o)), name = el("dt"), what = el("dd");
      name.append(...nameNodes(o.name));
      what.append(...optionMeaning(o));
      item.append(name, what);
      list.append(item);
    });
    return list;
  }

  function relations() {
    const all = MapLogic.relationsOf(c.id, mapLinks), box = el("div", "relations");
    ["basis", "limits", "partner", "limited", "next"].forEach(role => {
      const some = all.filter(r => r.role === role);
      if (!some.length) return;
      const group = el("div", `relation-group ${some[0].type}`), list = el("ul");
      some.forEach(r => {
        const other = mapConcepts.find(x => x.id === r.id), item = el("li"), b = button("relation", undefined, () => openConcept(r.id));
        b.dataset.concept = r.id;
        b.style.setProperty("--accent", mapRegions.find(x => x.id === other.region).accent);
        b.append(el("strong", "", text(other.name)), el("span", "", text(r.why)));
        item.append(b);
        list.append(item);
      });
      group.append(el("h4", "", t(role)), list);
      box.append(group);
    });
    return box;
  }

  function footer() {
    const foot = el("div", "card-foot");
    const stages = mapStages.filter(s => c.stages.includes(s.id)).map(s => text(s.name)).join(t("listSeparator"));
    foot.append(part(t("stages"), el("p", "", stages)));
    if (d) {
      const list = el("ul", "source-list");
      d.sources.forEach(s => {
        const a = el("a", "", s.title), item = el("li");
        a.href = s.url; a.target = "_blank"; a.rel = "noopener";
        item.append(a);
        list.append(item);
      });
      foot.append(part(t("sources"), list, el("p", "card-checked", t("checked", {date: d.checked}))));
    }
    return foot;
  }
}
