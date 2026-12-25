// The board: six layers from language to deployment, crossed by three bands that run through all of them.
//   open(id, button)  a concept was selected
//   openRegion(id)    a region name was selected
//   pointed(id|null)  the reader is looking at this concept, or stopped looking
//   clear()           an empty part of the board was selected
function createBoard({el, button, text, t, open, openRegion, pointed, clear}) {
  const node = el("div", "board"), lines = createLines(node), chips = new Map();
  node.setAttribute("role", "group");
  node.setAttribute("aria-label", t("boardLabel"));
  node.append(lines.node);
  let selected = null, shown = null;

  mapRegions.forEach((region, i) => {
    const part = el("section", `map-${region.role}`);
    part.dataset.region = region.id;
    part.style.setProperty("--accent", region.accent);
    const label = el("div", "region-label"), heading = el("h2", "region-heading"), list = el("ul", "region-concepts");
    heading.append(button("region-name", text(region.name), () => openRegion(region.id)));
    label.append(heading, el("p", "region-question", text(region.question)));
    mapConcepts.filter(c => c.region === region.id).forEach(c => { const item = el("li"); item.append(chip(c)); list.append(item); });
    part.append(label, list);
    if (region.next) part.append(el("p", "region-next", text(region.next)));
    // Layers are stacked in rows; the bands stand in the three columns on the right and cross every row.
    if (region.role === "band") part.style.gridArea = `1 / ${i - 4} / span 6`;
    else part.style.gridRow = i + 1;
    node.append(part);
  });

  function chip(c) {
    const b = button("concept-chip" + (c.detail ? " full" : ""), undefined, () => open(c.id, b));
    b.dataset.concept = c.id;
    b.append(el("span", "", text(c.name)));
    chips.set(c.id, b);
    return b;
  }

  // Marks one concept, everything it is connected to, and the lines between them.
  function show(id) {
    shown = id;
    const related = new Set(id ? MapLogic.relationsOf(id, mapLinks).map(r => r.id) : []);
    node.classList.toggle("focused", Boolean(id));
    chips.forEach((b, key) => {
      b.classList.toggle("current", key === id);
      b.classList.toggle("related", related.has(key));
    });
    draw();
    pointed(id);
  }
  function draw() {
    if (!lines.clear() || !shown) return;
    mapLinks.filter(([from, , to]) => from === shown || to === shown)
      .forEach(([from, type, to]) => lines.join(chips.get(from), chips.get(to), type, {arrow: type !== "with"}));
  }

  const conceptAt = target => target?.closest?.("[data-concept]")?.dataset.concept;
  node.addEventListener("pointerover", e => { if (e.pointerType !== "touch" && conceptAt(e.target)) show(conceptAt(e.target)); });
  node.addEventListener("pointerout", e => { if (e.pointerType !== "touch" && conceptAt(e.target) && !conceptAt(e.relatedTarget)) show(selected); });
  node.addEventListener("focusin", e => { if (conceptAt(e.target) && e.target.matches(":focus-visible")) show(conceptAt(e.target)); });
  node.addEventListener("focusout", () => show(selected));
  node.addEventListener("click", e => { if (!e.target.closest("button")) clear(); });
  new ResizeObserver(draw).observe(node);

  // select() keeps a concept marked after the reader looks away.
  return {node, chip: id => chips.get(id), select(id) { selected = id; show(id); }};
}
