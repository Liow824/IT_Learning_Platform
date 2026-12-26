// The home page: the reader picks a situation and sees six places to go. Everything else waits until it is asked for.
//   demo()         starts the guided demo
//   lookup(word)   looks up a word
function createHome({el, button, text, t, go, openConcept, demo, lookup}) {
  const nameOf = id => mapConcepts.find(c => c.id === id).name;
  let place = null, current = mapHome[0], open = false;   // kept while the reader looks elsewhere

  function draw() {
    const tabs = el("div", "home-tabs"), grid = el("div", "home-grid");
    mapHome.forEach(situation => {
      const tab = button("home-tab", text(situation.name), () => { current = situation; open = false; draw(); place.querySelector(".home-tab[aria-pressed=true]").focus({preventScroll: true}); });
      tab.setAttribute("aria-pressed", String(situation === current));
      tabs.append(tab);
    });
    current.squares.forEach(([name, to], i) => {
      const square = button("home-square", text(name), () => to === "demo" ? demo() : to.startsWith("#concept-") ? openConcept(to.slice(9), square) : go(to));
      square.classList.toggle("suggested", i === 0);
      square.classList.toggle("start-project", to === "#start");
      square.classList.toggle("demo-btn", to === "demo");
      grid.append(square);
    });
    if (open) current.more.forEach(id => { const square = button("home-square", text(nameOf(id)), () => openConcept(id, square)); grid.append(square); });
    const more = button("home-more", open ? t("homeLess") : t("homeMore", {n: current.more.length}), () => { open = !open; draw(); place.querySelector(".home-more").focus({preventScroll: true}); });
    more.setAttribute("aria-expanded", String(open));
    place.replaceChildren(el("h2", "home-title", text(current.title)), el("p", "home-lead", text(current.lead)), tabs, grid, more, lookupForm());
  }

  function lookupForm() {
    const form = el("form", "lookup"), label = el("label", "entry-label", t("lookupLabel")), input = el("input"), submit = el("button", "entry-btn", t("lookupButton"));
    input.type = "search"; input.id = "lookupInput"; input.placeholder = t("lookupHint"); input.autocomplete = "off";
    label.htmlFor = input.id;
    submit.type = "submit";
    form.append(label, input, submit);
    form.addEventListener("submit", e => { e.preventDefault(); lookup(input.value); });
    return form;
  }

  return {
    render(root) { place = root; draw(); },
    // The demo points at squares of the first situation.
    showFirst() { current = mapHome[0]; open = false; if (place) draw(); }
  };
}
