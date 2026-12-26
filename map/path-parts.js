// The pieces that starting a project and reviewing an app have in common.
//   open   a Set with the ids of the folded parts that are open. It belongs to the page, so they stay open when the page is drawn again
function createPathParts({el, button, text, t}) {
  const {middle, top} = StartRules;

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
  function remember(details, id, open) {
    details.open = open.has(id);
    details.addEventListener("toggle", () => { if (details.isConnected) details.open ? open.add(id) : open.delete(id); });
    // The toggle event comes a moment after opening, so a quick next choice would find the part closed again.
    details.firstChild.id = "open-" + id;
    details.firstChild.addEventListener("click", () => { details.open ? open.delete(id) : open.add(id); });
    return details;
  }

  // A page is drawn again after each choice. Call this before, and what it returns after: the keyboard and the panel's scroll stay where they were.
  function keepPlace(root) {
    const focused = root.contains(document.activeElement) && document.activeElement.id, scrolled = root.querySelector(".path-levels > ul")?.scrollTop ?? 0;
    return () => {
      const list = root.querySelector(".path-levels > ul"), row = list?.querySelector(".open");
      if (list) list.scrollTop = scrolled;
      if (row && focused === row.firstChild.id) list.scrollTop = Math.min(Math.max(scrolled, row.offsetTop + row.offsetHeight - list.clientHeight), row.offsetTop);
      if (focused) document.getElementById(focused)?.focus({preventScroll: true});
    };
  }

  // The levels. Only one is open at a time, so the panel never grows by more than one list.
  //   rows  [{aspect, level, total, sum: [{steps, from, reason?}], mine?}]
  function levelPanel(title, rows, opened, toggle, note) {
    const box = el("aside", "path-levels"), list = el("ul");
    list.append(...rows.map(({aspect: {id, name}, level: n, total, sum, mine}) => {
      const row = el("li", "level"), bar = el("span", "level-bar"), word = el("span", "level-word"), head = button("", undefined, () => toggle(id));
      row.classList.toggle("open", opened === id);
      row.classList.toggle("mine", Boolean(mine));
      bar.setAttribute("role", "img");
      bar.setAttribute("aria-label", t("startOf", {n, top}));
      for (let i = 1; i <= top; i++) bar.append(el("i", i <= n ? "on" : ""));
      if (n !== middle) word.append(moved(id, n - middle));
      head.id = "level-" + id;
      head.setAttribute("aria-expanded", String(opened === id));
      head.append(el("span", "level-arrow"), el("span", "level-name", text(name)), bar, word);
      row.append(head);
      if (opened === id) {
        const lines = el("ul", "level-sum"), line = (number, className, title, why) => {
          const item = el("li"), words = el("span");
          words.append(el("strong", "", title), ...(why ? [el("span", "path-why", why)] : []));
          item.append(el("span", className, number), words);
          return item;
        };
        lines.append(line(String(middle), "", t("startMiddle")), ...sum.map(e => line(`${e.steps > 0 ? "+" : "−"}${Math.abs(e.steps)}`, e.steps > 0 ? "plus" : "minus", text(e.from), e.reason && text(e.reason))),
          line("=", "", t("startOf", {n, top}), !sum.length ? t("startNothing") : total > n ? t("startStops", {total, n}) : total < n ? t("startStopsLow", {total, n}) : null));
        row.append(lines);
      }
      return row;
    }));
    box.append(el("h3", "", title), list, el("p", "path-note", note));
    box.setAttribute("aria-label", title);
    return box;
  }

  // A copy button for what "body" shows, and the place where it says how that went.
  function copier(body, content) {
    const said = el("p", "path-said"), copy = button("entry-btn", t("startCopy"), async () => {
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
    return [copy, said];
  }
  function fileBox(name, note, content, open, id = name) {
    const box = el("details", "path-file"), body = el("pre", "", content);
    body.tabIndex = 0;
    body.setAttribute("aria-label", name);
    box.append(el("summary", "", name), ...(note ? [el("p", "", note)] : []), body, ...copier(body, content));
    return remember(box, id, open);
  }

  return {section, pressable, aspectOf, moved, remember, keepPlace, levelPanel, copier, fileBox};
}
