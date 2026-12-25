// A route drawn as a journey: every region is a lane, and the steps run from left to right.
//   ids         the concepts on the route, in order
//   open(step)  a step was selected, counted from 1
function createJourney({el, button, text, t, open, openRegion}, ids) {
  const node = el("div", "journey"), lines = createLines(node), chips = [];
  const regionAt = i => mapConcepts.find(c => c.id === ids[i])?.region;
  node.setAttribute("role", "group");
  node.setAttribute("aria-label", t("wholeTour"));
  node.append(lines.node);
  let now = 1;

  // A step followed by another one in the same lane needs a wider column, and so does the last step.
  const columns = ids.map((id, i) => i === ids.length - 1 ? "1.9fr" : regionAt(i) === regionAt(i + 1) ? "2fr" : "1fr").join(" ");
  mapRegions.forEach(region => {
    const lane = el("div", "lane"), list = el("ul", "lane-steps"), own = ids.map((id, i) => i).filter(i => regionAt(i) === region.id);
    lane.dataset.region = region.id;
    lane.style.setProperty("--accent", region.accent);
    list.style.gridTemplateColumns = columns;
    own.forEach((i, k) => {
      const item = el("li"), b = button("concept-chip", undefined, () => open(i + 1));
      item.style.gridColumn = `${i + 1} / ${k < own.length - 1 ? own[k + 1] + 1 : -1}`;
      b.dataset.concept = ids[i];
      b.dataset.step = i + 1;
      b.append(el("span", "step-number", String(i + 1)), el("span", "", text(mapConcepts.find(c => c.id === ids[i]).name)));
      chips[i] = b;
      item.append(b);
      list.append(item);
    });
    lane.append(button("region-name", text(region.name), () => openRegion(region.id)), list);
    node.append(lane);
  });

  function draw() {
    if (!lines.clear()) return;
    chips.slice(1).forEach((b, i) => lines.join(chips[i], b, "step" + (i + 1 < now ? " done" : ""), {straight: true, at: x => x.firstChild}));
  }
  new ResizeObserver(draw).observe(node);

  return {node, show(step) {
    now = step;
    chips.forEach((b, i) => { b.classList.toggle("current", i + 1 === step); b.classList.toggle("ahead", i + 1 > step); });
    draw();
  }};
}
